import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, RotateCcw, Sun, Lamp, Moon, Eye } from 'lucide-react';
import { Product, Currency } from '../types';
import { resolveAssetUrl } from '../utils/assets';

export interface WebGLShowcaseItem {
  product: Product;
  shortLabel: string;
}

interface WebGLAtelierStageProps {
  items: WebGLShowcaseItem[];
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
  onInspectProduct: (product: Product) => void;
  onOpenVisualizer: (product: Product) => void;
  currency: Currency;
}

type FrameFinishId = 'gold' | 'obsidian' | 'oak' | 'wrap';
type LightingMoodId = 'daylight' | 'spotlight' | 'evening';
type CameraPresetId = 'gallery' | 'relief' | 'macro';

const FRAME_PRESETS: Record<
  FrameFinishId,
  { label: string; color: number; metalness: number; roughness: number; swatch: string }
> = {
  gold: { label: '24K Gold', color: 0xc9a86a, metalness: 0.92, roughness: 0.2, swatch: '#C9A86A' },
  obsidian: { label: 'Obsidian', color: 0x241711, metalness: 0.12, roughness: 0.58, swatch: '#2B1A12' },
  oak: { label: 'Nordic Oak', color: 0xd4b499, metalness: 0.04, roughness: 0.68, swatch: '#D4B499' },
  wrap: { label: 'Canvas Wrap', color: 0xf4eee6, metalness: 0.0, roughness: 0.85, swatch: '#F4EEE6' },
};

const LIGHTING_PRESETS: Record<
  LightingMoodId,
  {
    label: string;
    bgHex: number;
    keyColor: number;
    keyIntensity: number;
    spotIntensity: number;
    hemiSky: number;
    hemiGround: number;
    hemiIntensity: number;
    exposure: number;
  }
> = {
  daylight: {
    label: 'Daylight',
    bgHex: 0xebe3d9,
    keyColor: 0xfff5e8,
    keyIntensity: 2.1,
    spotIntensity: 1.2,
    hemiSky: 0xf7f2eb,
    hemiGround: 0xcab8a4,
    hemiIntensity: 1.05,
    exposure: 1.08,
  },
  spotlight: {
    label: 'Spotlight',
    bgHex: 0xded4c7,
    keyColor: 0xffe4b8,
    keyIntensity: 1.5,
    spotIntensity: 3.6,
    hemiSky: 0xe6ddd3,
    hemiGround: 0x8f7b6a,
    hemiIntensity: 0.72,
    exposure: 1.02,
  },
  evening: {
    label: 'Gold Hour',
    bgHex: 0x2b1e18,
    keyColor: 0xffc688,
    keyIntensity: 1.7,
    spotIntensity: 4.4,
    hemiSky: 0x6a554b,
    hemiGround: 0x241711,
    hemiIntensity: 0.55,
    exposure: 0.96,
  },
};

const CAMERA_PRESETS: Record<CameraPresetId, { label: string; pos: [number, number, number]; target: [number, number, number] }> = {
  gallery: { label: 'Gallery View', pos: [0, 1.85, 5.1], target: [0, 1.72, 0] },
  relief: { label: '3D Angle', pos: [2.35, 2.05, 4.15], target: [0, 1.72, 0] },
  macro: { label: 'Brush Detail', pos: [-1.05, 1.8, 2.55], target: [0, 1.75, 0.08] },
};

// Pre-allocated scratch helpers outside loop (zero GC in tick)
const _vTargetPos = new THREE.Vector3();
const _vTargetLook = new THREE.Vector3();
const _rayMouse = new THREE.Vector2();
const _colorTarget = new THREE.Color();

function createPlasterBumpTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 512, 512);
    // Fine linen weave + directional palette-knife strokes
    for (let i = 0; i < 1800; i++) {
      const x = (Math.sin(i * 12.9898) * 0.5 + 0.5) * 512;
      const y = (Math.cos(i * 78.233) * 0.5 + 0.5) * 512;
      const len = 14 + (i % 28);
      const v = 105 + (i % 46);
      ctx.strokeStyle = `rgba(${v},${v},${v},0.35)`;
      ctx.lineWidth = 1.5 + (i % 3);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + len * 0.85, y - len * 0.35);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 128);
    grad.addColorStop(0, 'rgba(32, 18, 12, 0.42)');
    grad.addColorStop(0.5, 'rgba(32, 18, 12, 0.16)');
    grad.addColorStop(1, 'rgba(32, 18, 12, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

export const WebGLAtelierStage: React.FC<WebGLAtelierStageProps> = ({
  items,
  activeIndex,
  onSelectIndex,
  onInspectProduct,
  onOpenVisualizer,
  currency,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [frameFinish, setFrameFinish] = useState<FrameFinishId>('gold');
  const [lightingMood, setLightingMood] = useState<LightingMoodId>('daylight');
  const [cameraPreset, setCameraPreset] = useState<CameraPresetId>('gallery');
  const [dockExpanded, setDockExpanded] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);

  // Sync refs for imperative Three.js scene bridge without tearing down canvas
  const stateRef = useRef({
    activeIndex,
    frameFinish,
    lightingMood,
    cameraPreset,
    transitionActive: false,
  });
  const callbacksRef = useRef({ onSelectIndex, onInspectProduct });
  callbacksRef.current = { onSelectIndex, onInspectProduct };

  const sceneApiRef = useRef<{
    updateArtwork: (idx: number) => void;
    updateFrame: (finish: FrameFinishId) => void;
    updateLighting: (mood: LightingMoodId) => void;
    moveToPreset: (preset: CameraPresetId) => void;
  } | null>(null);

  useEffect(() => {
    stateRef.current.activeIndex = activeIndex;
    sceneApiRef.current?.updateArtwork(activeIndex);
  }, [activeIndex]);

  useEffect(() => {
    stateRef.current.frameFinish = frameFinish;
    sceneApiRef.current?.updateFrame(frameFinish);
  }, [frameFinish]);

  useEffect(() => {
    stateRef.current.lightingMood = lightingMood;
    sceneApiRef.current?.updateLighting(lightingMood);
  }, [lightingMood]);

  useEffect(() => {
    stateRef.current.cameraPreset = cameraPreset;
    sceneApiRef.current?.moveToPreset(cameraPreset);
  }, [cameraPreset]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Detect software WebGL per threejs/SKILL.md
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param) || '');
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 540;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = LIGHTING_PRESETS.daylight.exposure;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    const onContextRestored = () => {
      setWebglFailed(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    const initialBg = LIGHTING_PRESETS.daylight.bgHex;
    scene.background = new THREE.Color(initialBg);
    scene.fog = new THREE.FogExp2(initialBg, 0.038);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    camera.position.set(...CAMERA_PRESETS.gallery.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.gallery.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.0;
    controls.maxDistance = 7.4;
    controls.minPolarAngle = Math.PI * 0.25;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.minAzimuthAngle = -Math.PI * 0.36;
    controls.maxAzimuthAngle = Math.PI * 0.36;

    // 2. Three-Point Warm/Cool Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(
      LIGHTING_PRESETS.daylight.hemiSky,
      LIGHTING_PRESETS.daylight.hemiGround,
      LIGHTING_PRESETS.daylight.hemiIntensity
    );
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(
      LIGHTING_PRESETS.daylight.keyColor,
      LIGHTING_PRESETS.daylight.keyIntensity
    );
    keyLight.position.set(3.8, 5.4, 4.6);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    const d = 5;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const gallerySpot = new THREE.SpotLight(0xffe1b0, LIGHTING_PRESETS.daylight.spotIntensity, 14, Math.PI / 5, 0.55, 1.5);
    gallerySpot.position.set(0, 4.6, 2.5);
    gallerySpot.target.position.set(0, 1.75, 0);
    scene.add(gallerySpot.target);
    scene.add(gallerySpot);

    const rimLight = new THREE.DirectionalLight(0xe8a08a, 0.75);
    rimLight.position.set(-4, 3.2, -3.5);
    scene.add(rimLight);

    // 3. Architectural Gallery Floor, Plinth & Back Plaster Alcove
    const floorMat = new THREE.MeshStandardMaterial({ color: 0xe3d8cb, roughness: 0.85, metalness: 0.02 });
    const floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(28, 28), floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    // Back gallery plaster wall panel
    const wallBump = createPlasterBumpTexture();
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0xe9dfd2,
      roughness: 0.9,
      metalness: 0.0,
      bumpMap: wallBump,
      bumpScale: 0.008,
    });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(16, 6.2, 0.25), wallMat);
    backWall.position.set(0, 3.1, -1.85);
    backWall.receiveShadow = true;
    scene.add(backWall);

    // Architectural brass baseboard & picture rail
    const brassTrimMat = new THREE.MeshPhysicalMaterial({
      color: 0xc9a86a,
      metalness: 0.92,
      roughness: 0.22,
      anisotropy: 0.8,
    });
    const pictureRail = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.04, 0.08), brassTrimMat);
    pictureRail.position.set(0, 3.62, -1.68);
    scene.add(pictureRail);

    // Contact shadow plane grounded on floor
    const shadowTex = createContactShadowTexture();
    const contactPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.8, 2.2),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.5 })
    );
    contactPlane.rotation.x = -Math.PI / 2;
    contactPlane.position.set(0, 0.015, 0.02);
    scene.add(contactPlane);

    // Grounded Architectural Limestone Pedestal (bottom-center flush at y = 0)
    const plinthGroup = new THREE.Group();
    const plinthStoneMat = new THREE.MeshStandardMaterial({
      color: 0xf4eee6,
      roughness: 0.78,
      metalness: 0.02,
      bumpMap: wallBump,
      bumpScale: 0.005,
    });
    const plinthBase = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.1, 0.62), plinthStoneMat);
    plinthBase.position.y = 0.05;
    plinthBase.castShadow = true;
    plinthBase.receiveShadow = true;
    plinthGroup.add(plinthBase);

    const plinthBody = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.56, 0.46), plinthStoneMat);
    plinthBody.position.y = 0.38;
    plinthBody.castShadow = true;
    plinthBody.receiveShadow = true;
    plinthGroup.add(plinthBody);

    const plinthBrassInlay = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.035, 0.49), brassTrimMat);
    plinthBrassInlay.position.y = 0.665;
    plinthGroup.add(plinthBrassInlay);

    // Two sleek vertical studio brass display cradle pins holding the framed masterpiece
    const pinGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.24, 14);
    const pinLeft = new THREE.Mesh(pinGeo, brassTrimMat);
    pinLeft.position.set(-0.55, 0.78, 0);
    const pinRight = new THREE.Mesh(pinGeo, brassTrimMat);
    pinRight.position.set(0.55, 0.78, 0);
    plinthGroup.add(pinLeft, pinRight);
    scene.add(plinthGroup);

    // 4. Composite Multi-Part Hero Framed Canvas Assembly (8 distinct sub-parts)
    const heroFrameGroup = new THREE.Group();
    heroFrameGroup.position.set(0, 1.78, 0.02);
    scene.add(heroFrameGroup);

    const frameMaterial = new THREE.MeshPhysicalMaterial({
      color: FRAME_PRESETS.gold.color,
      metalness: FRAME_PRESETS.gold.metalness,
      roughness: FRAME_PRESETS.gold.roughness,
      anisotropy: 0.85,
    });
    const chassisMat = new THREE.MeshStandardMaterial({ color: 0x261a14, roughness: 0.82, metalness: 0.05 });
    const shadowGapMat = new THREE.MeshStandardMaterial({ color: 0x18100c, roughness: 0.9, metalness: 0.0 });
    const canvasSurfaceMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.68,
      metalness: 0.04,
      bumpMap: wallBump,
      bumpScale: 0.012,
    });

    const backingMesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.045), chassisMat);
    backingMesh.position.z = -0.025;
    backingMesh.castShadow = true;
    heroFrameGroup.add(backingMesh);

    const gapRecessMesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.02), shadowGapMat);
    gapRecessMesh.position.z = 0.002;
    heroFrameGroup.add(gapRecessMesh);

    const artPlaneMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), canvasSurfaceMat);
    artPlaneMesh.position.z = 0.024;
    artPlaneMesh.castShadow = true;
    artPlaneMesh.receiveShadow = true;
    artPlaneMesh.layers.enable(1);
    artPlaneMesh.userData = { role: 'hero-center' };
    heroFrameGroup.add(artPlaneMesh);

    // 4-rail mitered thin outer frame rails
    const railTop = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), frameMaterial);
    const railBottom = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), frameMaterial);
    const railLeft = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), frameMaterial);
    const railRight = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), frameMaterial);
    [railTop, railBottom, railLeft, railRight].forEach((m) => {
      m.castShadow = true;
      heroFrameGroup.add(m);
    });

    function layoutHeroCanvas(aspect: number, isWrap: boolean) {
      const clampedAspect = Math.max(0.65, Math.min(1.65, aspect));
      const baseHeight = clampedAspect >= 1.15 ? 1.55 : 1.85;
      const w = baseHeight * clampedAspect;
      const h = baseHeight;
      const thickness = isWrap ? 0.0 : 0.036;
      const depth = 0.068;

      backingMesh.scale.set(w, h, 1);
      gapRecessMesh.scale.set(w + 0.02, h + 0.02, 1);
      artPlaneMesh.scale.set(w, h, 1);

      // Update cradle height so canvas rests flush on top of pins (~0.88)
      heroFrameGroup.position.y = 0.88 + (h + thickness * 2) * 0.5;

      const showRails = !isWrap;
      [railTop, railBottom, railLeft, railRight].forEach((r) => (r.visible = showRails));
      if (showRails) {
        const gap = 0.012;
        const outerW = w + gap * 2 + thickness * 2;
        const outerH = h + gap * 2 + thickness * 2;
        railTop.scale.set(outerW, thickness, depth);
        railTop.position.set(0, outerH / 2 - thickness / 2, 0.008);

        railBottom.scale.set(outerW, thickness, depth);
        railBottom.position.set(0, -outerH / 2 + thickness / 2, 0.008);

        railLeft.scale.set(thickness, outerH - thickness * 2, depth);
        railLeft.position.set(-outerW / 2 + thickness / 2, 0, 0.008);

        railRight.scale.set(thickness, outerH - thickness * 2, depth);
        railRight.position.set(outerW / 2 - thickness / 2, 0, 0.008);
      }
    }

    // 5. Flanking Interactive Side Showcase Wings (clickable via Raycaster!)
    const wingEntries: {
      group: THREE.Group;
      artMesh: THREE.Mesh;
      mat: THREE.MeshStandardMaterial;
      itemIndex: number;
    }[] = [];

    const wingPositions: [number, number, number, number][] = [
      [-2.75, 1.85, -0.82, 0.28],
      [2.75, 1.85, -0.82, -0.28],
    ];

    const loader = new THREE.TextureLoader();
    const loadedTextures: THREE.Texture[] = [];

    wingPositions.forEach(([wx, wy, wz, rotY], wIdx) => {
      const targetIdx = (wIdx + 1) % items.length;
      const wg = new THREE.Group();
      wg.position.set(wx, wy, wz);
      wg.rotation.y = rotY;
      scene.add(wg);

      // Slim studio pedestal under wing
      const wingPed = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.9, 18), plinthStoneMat);
      wingPed.position.set(0, -1.4, 0);
      wingPed.castShadow = true;
      wingPed.receiveShadow = true;
      wg.add(wingPed);

      const wBack = new THREE.Mesh(new THREE.BoxGeometry(1.16, 1.38, 0.05), frameMaterial);
      wBack.castShadow = true;
      wg.add(wBack);

      const wMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.72,
        bumpMap: wallBump,
        bumpScale: 0.008,
      });
      const wPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 1.3), wMat);
      wPlane.position.z = 0.028;
      wPlane.layers.enable(1);
      wPlane.userData = { role: 'wing', wingSlot: wIdx };
      wg.add(wPlane);

      wingEntries.push({ group: wg, artMesh: wPlane, mat: wMat, itemIndex: targetIdx });
    });

    // 6. Sculpted Calligraphic Gold Ribbons (TubeGeometry) framing backdrop alcove
    const curveLeft = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.2, 0.4, -1.55),
      new THREE.Vector3(-3.6, 1.6, -1.42),
      new THREE.Vector3(-2.3, 2.85, -1.48),
      new THREE.Vector3(-1.4, 3.35, -1.52),
    ]);
    const curveRight = new THREE.CatmullRomCurve3([
      new THREE.Vector3(4.2, 0.5, -1.55),
      new THREE.Vector3(3.5, 1.75, -1.4),
      new THREE.Vector3(2.2, 2.95, -1.48),
      new THREE.Vector3(1.3, 3.32, -1.52),
    ]);
    const ribbonLeft = new THREE.Mesh(new THREE.TubeGeometry(curveLeft, 48, 0.012, 8, false), brassTrimMat);
    const ribbonRight = new THREE.Mesh(new THREE.TubeGeometry(curveRight, 48, 0.012, 8, false), brassTrimMat);
    scene.add(ribbonLeft, ribbonRight);

    // 7. InstancedMesh Floating 24K Gold Leaf Motes (28 delicate studio particles)
    const moteCount = 28;
    const moteGeo = new THREE.PlaneGeometry(0.032, 0.022);
    const moteMat = new THREE.MeshStandardMaterial({
      color: 0xd9b36c,
      metalness: 0.9,
      roughness: 0.2,
      side: THREE.DoubleSide,
    });
    const moteInstanced = new THREE.InstancedMesh(moteGeo, moteMat, moteCount);
    moteInstanced.frustumCulled = false;
    const moteSeeds = Array.from({ length: moteCount }, (_, i) => ({
      x: ((i * 73) % 100) / 100 * 6.4 - 3.2,
      y: 0.8 + ((i * 37) % 100) / 100 * 2.5,
      z: -1.1 + ((i * 53) % 100) / 100 * 2.2,
      speed: 0.35 + (i % 5) * 0.12,
      phase: i * 0.7,
    }));
    const dummy = new THREE.Object3D();
    moteSeeds.forEach((s, i) => {
      dummy.position.set(s.x, s.y, s.z);
      dummy.rotation.set(s.phase, s.phase * 1.4, 0);
      dummy.updateMatrix();
      moteInstanced.setMatrixAt(i, dummy.matrix);
    });
    moteInstanced.computeBoundingSphere();
    scene.add(moteInstanced);

    // Texture helper with SRGBColorSpace + max anisotropy
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const texCache = new Map<string, THREE.Texture>();

    function applyProductTexture(idx: number) {
      const item = items[idx] || items[0];
      const url = resolveAssetUrl(item.product.image);
      const isWrap = stateRef.current.frameFinish === 'wrap';

      const onTexReady = (tex: THREE.Texture) => {
        const img = tex.image as { width?: number; height?: number } | undefined;
        const aspect = img && img.width && img.height ? img.width / img.height : 0.85;
        canvasSurfaceMat.map = tex;
        canvasSurfaceMat.needsUpdate = true;
        layoutHeroCanvas(aspect, isWrap);
        requestRender();
      };

      const cached = texCache.get(url);
      if (cached) {
        onTexReady(cached);
      } else {
        loader.load(url, (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = maxAniso;
          texCache.set(url, tex);
          loadedTextures.push(tex);
          if (stateRef.current.activeIndex === idx) {
            onTexReady(tex);
          }
        });
      }

      // Sync side wings to neighboring artworks
      wingEntries.forEach((we, wIdx) => {
        const nIdx = (idx + wIdx + 1) % items.length;
        we.itemIndex = nIdx;
        const nUrl = resolveAssetUrl(items[nIdx].product.image);
        const wCached = texCache.get(nUrl);
        if (wCached) {
          we.mat.map = wCached;
          we.mat.needsUpdate = true;
        } else {
          loader.load(nUrl, (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.anisotropy = maxAniso;
            texCache.set(nUrl, tex);
            loadedTextures.push(tex);
            we.mat.map = tex;
            we.mat.needsUpdate = true;
            requestRender();
          });
        }
      });
    }

    // Raycaster interaction on canvas (click center to inspect product, click wings to swap!)
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    let pointerDownXY = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownXY = { x: e.clientX, y: e.clientY };
    };
    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - pointerDownXY.x, e.clientY - pointerDownXY.y);
      if (dist > 6) return; // was drag orbit, not click
      const rect = renderer.domElement.getBoundingClientRect();
      _rayMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _rayMouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(_rayMouse, camera);
      const hits = raycaster.intersectObjects([artPlaneMesh, ...wingEntries.map((w) => w.artMesh)], false);
      if (hits.length > 0) {
        const hitData = hits[0].object.userData;
        if (hitData.role === 'hero-center') {
          callbacksRef.current.onInspectProduct(items[stateRef.current.activeIndex].product);
        } else if (hitData.role === 'wing') {
          const targetIdx = wingEntries[hitData.wingSlot]?.itemIndex ?? 0;
          callbacksRef.current.onSelectIndex(targetIdx);
        }
      }
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // Pre-warm shaders once on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Lighting & preset smooth damping targets
    let lightTarget = LIGHTING_PRESETS.daylight;
    let frameId = 0;
    let running = true;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (!running) return;
        const st = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (st === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const requestRender = () => {
      // Continuous gallery loop drives smooth dust motes & damping; trigger immediately if needed
    };

    const onControlsStart = () => {
      stateRef.current.transitionActive = false;
    };
    controls.addEventListener('start', onControlsStart);

    function tick() {
      if (!running) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Gentle float on gold leaf motes & subtle breathing on hero frame
      heroFrameGroup.rotation.y = Math.sin(elapsed * 0.45) * 0.025;
      for (let i = 0; i < moteCount; i++) {
        const s = moteSeeds[i];
        dummy.position.set(
          s.x + Math.sin(elapsed * s.speed + s.phase) * 0.08,
          s.y + Math.cos(elapsed * s.speed * 0.8 + s.phase) * 0.06,
          s.z
        );
        dummy.rotation.set(elapsed * 0.4 + s.phase, elapsed * 0.6 + s.phase, 0);
        dummy.updateMatrix();
        moteInstanced.setMatrixAt(i, dummy.matrix);
      }
      moteInstanced.instanceMatrix.needsUpdate = true;

      // Exponentially damp camera preset transition
      if (stateRef.current.transitionActive) {
        const preset = CAMERA_PRESETS[stateRef.current.cameraPreset];
        _vTargetPos.set(...preset.pos);
        _vTargetLook.set(...preset.target);
        const factor = 1 - Math.exp(-5.5 * dt);
        camera.position.lerp(_vTargetPos, factor);
        controls.target.lerp(_vTargetLook, factor);
        if (camera.position.distanceTo(_vTargetPos) < 0.015) {
          stateRef.current.transitionActive = false;
        }
      }

      // Smoothly damp lighting mood
      const lFactor = 1 - Math.exp(-4.5 * dt);
      _colorTarget.setHex(lightTarget.bgHex);
      if (scene.background instanceof THREE.Color) {
        scene.background.lerp(_colorTarget, lFactor);
      }
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.lerp(_colorTarget, lFactor);
      }
      keyLight.intensity = THREE.MathUtils.damp(keyLight.intensity, lightTarget.keyIntensity, 4.5, dt);
      gallerySpot.intensity = THREE.MathUtils.damp(gallerySpot.intensity, lightTarget.spotIntensity, 4.5, dt);
      hemiLight.intensity = THREE.MathUtils.damp(hemiLight.intensity, lightTarget.hemiIntensity, 4.5, dt);
      renderer.toneMappingExposure = THREE.MathUtils.damp(renderer.toneMappingExposure, lightTarget.exposure, 4.5, dt);

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    sceneApiRef.current = {
      updateArtwork: (idx) => applyProductTexture(idx),
      updateFrame: (finish) => {
        const fp = FRAME_PRESETS[finish];
        frameMaterial.color.setHex(fp.color);
        frameMaterial.metalness = fp.metalness;
        frameMaterial.roughness = fp.roughness;
        frameMaterial.needsUpdate = true;
        applyProductTexture(stateRef.current.activeIndex);
      },
      updateLighting: (mood) => {
        lightTarget = LIGHTING_PRESETS[mood];
        keyLight.color.setHex(lightTarget.keyColor);
        hemiLight.color.setHex(lightTarget.hemiSky);
        hemiLight.groundColor.setHex(lightTarget.hemiGround);
      },
      moveToPreset: () => {
        stateRef.current.transitionActive = true;
      },
    };

    applyProductTexture(stateRef.current.activeIndex);
    tick();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    return () => {
      running = false;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      ro.disconnect();
      controls.removeEventListener('start', onControlsStart);
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      wallBump.dispose();
      shadowTex.dispose();
      envTex.dispose();
      loadedTextures.forEach((t) => t.dispose());
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.InstancedMesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      sceneApiRef.current = null;
    };
  }, []);

  const currentItem = items[activeIndex] || items[0];
  const price = currency === 'PKR' ? currentItem.product.pricePKR : currentItem.product.priceUSD;

  if (webglFailed) {
    return (
      <div className="relative w-full h-[460px] sm:h-[540px] lg:h-[600px] rounded-2xl overflow-hidden bg-[#EAE2D7] border border-[#C9A86A]/40 flex items-center justify-center p-8">
        <div
          onClick={() => onInspectProduct(currentItem.product)}
          className="cursor-pointer p-1.5 bg-[#C9A86A] shadow-2xl max-h-full max-w-full"
        >
          <img
            src={resolveAssetUrl(currentItem.product.image)}
            alt={currentItem.product.title}
            className="max-h-[420px] w-auto object-contain bg-[#FAF7F2] p-1"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[480px] sm:h-[560px] lg:h-[620px] rounded-2xl overflow-hidden border border-[#C9A86A]/45 shadow-2xl bg-[#EAE2D7] select-none">
      {/* Dedicated Isolated WebGL Canvas Mount */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Minimal Top-Left Curated Artwork Plaque (No Backdrop-Filter over WebGL) */}
      <div className="absolute top-4 left-4 right-4 sm:right-auto pointer-events-none flex items-start justify-between gap-3">
        <div
          onClick={() => onInspectProduct(currentItem.product)}
          className="pointer-events-auto cursor-pointer bg-[#FAF7F2]/95 border border-[#C9A86A]/60 rounded-xl px-4 py-2.5 shadow-md max-w-xs hover:bg-white transition-colors"
        >
          <div className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#C9A86A]">
            Interactive 3D Atelier · Drag to Orbit
          </div>
          <h3 className="font-serif text-base sm:text-lg text-[#2B1A12] leading-snug truncate">
            {currentItem.product.title}
          </h3>
          <div className="flex items-center gap-2 text-xs text-[#3D2B22]/80 mt-0.5 tabular-nums">
            <span>{currentItem.product.dimensions}</span>
            <span aria-hidden="true">·</span>
            <span className="font-bold text-[#2B1A12]">
              {currency === 'PKR' ? `₨ ${price.toLocaleString()}` : `$${price} USD`}
            </span>
          </div>
        </div>

        <button
          onClick={() => onOpenVisualizer(currentItem.product)}
          className="pointer-events-auto px-3.5 py-2 bg-[#2B1A12] hover:bg-[#3D2B22] text-white text-xs font-semibold rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer transition-colors shrink-0 border border-[#C9A86A]/40"
          title="Test this artwork on multiple room walls"
        >
          <Eye className="w-3.5 h-3.5 text-[#E8A08A]" />
          <span className="hidden sm:inline">View on Wall</span>
        </button>
      </div>

      {/* Unified Collapsible Bottom Studio Control Dock (Zero Viewport Occlusion) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[min(94%,820px)] flex flex-col items-center pointer-events-none z-20">
        <button
          onClick={() => setDockExpanded((prev) => !prev)}
          className="pointer-events-auto mb-1.5 px-3 py-1 bg-[#2B1A12] text-[#F5E6D8] hover:text-white text-[10px] font-semibold uppercase tracking-wider rounded-full shadow-md flex items-center gap-1 cursor-pointer border border-[#C9A86A]/50"
        >
          {dockExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
          <span>{dockExpanded ? 'Hide 3D Controls' : '3D Studio Controls'}</span>
        </button>

        {dockExpanded && (
          <div className="pointer-events-auto w-full bg-[#FAF7F2]/95 border border-[#C9A86A]/50 rounded-2xl shadow-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5 text-xs">
            {/* Masterpiece Selector */}
            <div className="flex items-center gap-1 overflow-x-auto max-w-full">
              {items.map((item, idx) => (
                <button
                  key={item.product.id}
                  onClick={() => onSelectIndex(idx)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activeIndex === idx
                      ? 'bg-[#2B1A12] text-white'
                      : 'text-[#3D2B22] hover:bg-[#F5E6D8]'
                  }`}
                >
                  {item.shortLabel}
                </button>
              ))}
            </div>

            {/* Frame Swatches + Lighting + Camera Reset */}
            <div className="flex flex-wrap items-center gap-2 ml-auto">
              {/* Thin Frame Finish */}
              <div className="flex items-center gap-1 bg-[#F2EDE7] p-1 rounded-lg border border-[#D9B8A0]/50">
                {(Object.keys(FRAME_PRESETS) as FrameFinishId[]).map((fid) => (
                  <button
                    key={fid}
                    onClick={() => setFrameFinish(fid)}
                    title={FRAME_PRESETS[fid].label}
                    className={`flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                      frameFinish === fid ? 'bg-white text-[#2B1A12] shadow-xs' : 'text-[#3D2B22]/80 hover:text-[#2B1A12]'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/25 shrink-0"
                      style={{ backgroundColor: FRAME_PRESETS[fid].swatch }}
                    />
                    <span className="hidden md:inline">{FRAME_PRESETS[fid].label}</span>
                  </button>
                ))}
              </div>

              {/* Lighting Mood */}
              <div className="flex items-center gap-1 bg-[#F2EDE7] p-1 rounded-lg border border-[#D9B8A0]/50">
                <button
                  onClick={() => setLightingMood('daylight')}
                  title="Daylight Gallery"
                  className={`p-1.5 rounded-md cursor-pointer ${
                    lightingMood === 'daylight' ? 'bg-[#2B1A12] text-white' : 'text-[#3D2B22]'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setLightingMood('spotlight')}
                  title="Warm Spotlight"
                  className={`p-1.5 rounded-md cursor-pointer ${
                    lightingMood === 'spotlight' ? 'bg-[#2B1A12] text-[#C9A86A]' : 'text-[#3D2B22]'
                  }`}
                >
                  <Lamp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setLightingMood('evening')}
                  title="Evening Gold Hour"
                  className={`p-1.5 rounded-md cursor-pointer ${
                    lightingMood === 'evening' ? 'bg-[#2B1A12] text-[#E8A08A]' : 'text-[#3D2B22]'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Camera Angles */}
              <div className="flex items-center gap-1 bg-[#F2EDE7] p-1 rounded-lg border border-[#D9B8A0]/50">
                {(Object.keys(CAMERA_PRESETS) as CameraPresetId[]).map((cid) => (
                  <button
                    key={cid}
                    onClick={() => setCameraPreset(cid)}
                    className={`px-2 py-1 rounded-md text-[10px] font-semibold cursor-pointer whitespace-nowrap ${
                      cameraPreset === cid ? 'bg-[#E8A08A] text-white' : 'text-[#3D2B22] hover:text-[#2B1A12]'
                    }`}
                  >
                    {CAMERA_PRESETS[cid].label}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setCameraPreset('gallery');
                    sceneApiRef.current?.moveToPreset('gallery');
                  }}
                  title="Reset 3D camera"
                  className="p-1 text-[#3D2B22] hover:text-[#2B1A12] cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
