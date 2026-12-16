import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, RotateCcw, Sun, Lamp, Moon, Eye, Layers } from 'lucide-react';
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
  fullBleedHero?: boolean;
}

type FrameFinishId = 'gold' | 'obsidian' | 'oak' | 'wrap';
type LightingMoodId = 'daylight' | 'spotlight' | 'evening';
type CameraPresetId = 'gallery' | 'relief' | 'macro';

const FRAME_PRESETS: Record<
  FrameFinishId,
  { label: string; color: number; metalness: number; roughness: number; swatch: string }
> = {
  gold: { label: '24K Gold', color: 0xc9a86a, metalness: 0.92, roughness: 0.18, swatch: '#C9A86A' },
  obsidian: { label: 'Obsidian', color: 0x241711, metalness: 0.14, roughness: 0.56, swatch: '#2B1A12' },
  oak: { label: 'Nordic Oak', color: 0xd4b499, metalness: 0.04, roughness: 0.68, swatch: '#D4B499' },
  wrap: { label: 'Canvas Wrap', color: 0xf4eee6, metalness: 0.0, roughness: 0.86, swatch: '#F4EEE6' },
};

const LIGHTING_PRESETS: Record<
  LightingMoodId,
  {
    label: string;
    bgHex: number;
    wallHex: number;
    floorHex: number;
    keyColor: number;
    keyIntensity: number;
    spotIntensity: number;
    hemiSky: number;
    hemiGround: number;
    hemiIntensity: number;
    coneOpacity: number;
    exposure: number;
  }
> = {
  evening: {
    label: 'Atelier Noir',
    bgHex: 0x1e1510,
    wallHex: 0x261a14,
    floorHex: 0x1a120d,
    keyColor: 0xffd5a4,
    keyIntensity: 1.9,
    spotIntensity: 5.0,
    hemiSky: 0x7a6254,
    hemiGround: 0x221610,
    hemiIntensity: 0.72,
    coneOpacity: 0.16,
    exposure: 1.05,
  },
  spotlight: {
    label: 'Spotlight',
    bgHex: 0x2d211a,
    wallHex: 0x3b2c23,
    floorHex: 0x241a15,
    keyColor: 0xffe4bd,
    keyIntensity: 2.1,
    spotIntensity: 4.2,
    hemiSky: 0x9c8777,
    hemiGround: 0x34251c,
    hemiIntensity: 0.85,
    coneOpacity: 0.12,
    exposure: 1.08,
  },
  daylight: {
    label: 'Daylight',
    bgHex: 0xdfd5c9,
    wallHex: 0xe6ddd1,
    floorHex: 0xd6cabd,
    keyColor: 0xfff5e8,
    keyIntensity: 2.2,
    spotIntensity: 1.8,
    hemiSky: 0xf7f2eb,
    hemiGround: 0xc5b29e,
    hemiIntensity: 1.05,
    coneOpacity: 0.04,
    exposure: 1.04,
  },
};

const CAMERA_PRESETS: Record<CameraPresetId, { label: string; pos: [number, number, number]; target: [number, number, number] }> = {
  gallery: { label: 'Exhibition', pos: [0.1, 1.85, 5.15], target: [0, 1.72, 0] },
  relief: { label: '3D Angle', pos: [2.45, 2.02, 4.15], target: [0, 1.72, 0] },
  macro: { label: 'Brush Detail', pos: [-1.0, 1.82, 2.55], target: [0, 1.74, 0.08] },
};

// Pre-allocated scratch helpers outside loop (zero GC in tick)
const _vTargetPos = new THREE.Vector3();
const _vTargetLook = new THREE.Vector3();
const _rayMouse = new THREE.Vector2();
const _colorTarget = new THREE.Color();
const _wallColorTarget = new THREE.Color();
const _floorColorTarget = new THREE.Color();

function createPlasterBumpTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 2000; i++) {
      const x = (Math.sin(i * 12.9898) * 0.5 + 0.5) * 512;
      const y = (Math.cos(i * 78.233) * 0.5 + 0.5) * 512;
      const len = 14 + (i % 30);
      const v = 104 + (i % 48);
      ctx.strokeStyle = `rgba(${v},${v},${v},0.36)`;
      ctx.lineWidth = 1.4 + (i % 3);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + len * 0.85, y - len * 0.32);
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
    const grad = ctx.createRadialGradient(128, 128, 14, 128, 128, 128);
    grad.addColorStop(0, 'rgba(10, 6, 4, 0.62)');
    grad.addColorStop(0.55, 'rgba(10, 6, 4, 0.24)');
    grad.addColorStop(1, 'rgba(10, 6, 4, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(canvas);
}

export const WebGLAtelierStage: React.FC<WebGLAtelierStageProps> = ({
  items,
  activeIndex,
  onSelectIndex,
  onInspectProduct,
  onOpenVisualizer,
  currency,
  fullBleedHero = true,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [frameFinish, setFrameFinish] = useState<FrameFinishId>('gold');
  const [lightingMood, setLightingMood] = useState<LightingMoodId>('evening');
  const [cameraPreset, setCameraPreset] = useState<CameraPresetId>('gallery');
  const [explodedView, setExplodedView] = useState(false);
  const [dockExpanded, setDockExpanded] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);

  const stateRef = useRef({
    activeIndex,
    frameFinish,
    lightingMood,
    cameraPreset,
    explodedView,
    transitionActive: false,
    pointerNdcX: 0,
    pointerNdcY: 0,
  });
  const callbacksRef = useRef({ onSelectIndex, onInspectProduct });
  callbacksRef.current = { onSelectIndex, onInspectProduct };

  const sceneApiRef = useRef<{
    updateArtwork: (idx: number) => void;
    updateFrame: (finish: FrameFinishId) => void;
    updateLighting: (mood: LightingMoodId) => void;
    moveToPreset: () => void;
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
    sceneApiRef.current?.moveToPreset();
  }, [cameraPreset]);

  useEffect(() => {
    stateRef.current.explodedView = explodedView;
  }, [explodedView]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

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

    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 660;
    const initialMood = LIGHTING_PRESETS.evening;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = initialMood.exposure;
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
    scene.background = new THREE.Color(initialMood.bgHex);
    scene.fog = new THREE.FogExp2(initialMood.bgHex, 0.042);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    camera.position.set(...CAMERA_PRESETS.gallery.pos);

    const applyCameraCompositionOffset = (w: number, h: number) => {
      if (fullBleedHero && w >= 1024) {
        // Shift vanishing point horizontally into right 62% of viewport so left text block has pure studio room
        camera.setViewOffset(w, h, -Math.round(w * 0.175), 0, w, h);
      } else {
        camera.clearViewOffset();
      }
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    applyCameraCompositionOffset(width, height);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.gallery.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enableZoom = false; // Prevent capturing wheel scroll inside full-bleed page hero
    controls.minDistance = 2.0;
    controls.maxDistance = 7.4;
    controls.minPolarAngle = Math.PI * 0.25;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.minAzimuthAngle = -Math.PI * 0.36;
    controls.maxAzimuthAngle = Math.PI * 0.36;

    // 1. Three-Point Warm/Cool Exhibition Lighting Rig
    const hemiLight = new THREE.HemisphereLight(
      initialMood.hemiSky,
      initialMood.hemiGround,
      initialMood.hemiIntensity
    );
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(initialMood.keyColor, initialMood.keyIntensity);
    keyLight.position.set(3.8, 5.4, 4.6);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    const d = 5.5;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const gallerySpot = new THREE.SpotLight(0xffe1b0, initialMood.spotIntensity, 15, Math.PI / 5, 0.55, 1.4);
    gallerySpot.position.set(0, 4.9, 2.4);
    gallerySpot.target.position.set(0, 1.75, 0);
    scene.add(gallerySpot.target);
    scene.add(gallerySpot);

    const rimLight = new THREE.DirectionalLight(0xe8a08a, 0.9);
    rimLight.position.set(-4.2, 3.3, -3.5);
    scene.add(rimLight);

    // 2. Architectural Limestone Floor, Brass Inlays & Fluted Gallery Pilasters
    const wallBump = createPlasterBumpTexture();
    const floorMat = new THREE.MeshStandardMaterial({
      color: initialMood.floorHex,
      roughness: 0.72,
      metalness: 0.06,
      bumpMap: wallBump,
      bumpScale: 0.004,
    });
    const floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(34, 34), floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    const wallMat = new THREE.MeshStandardMaterial({
      color: initialMood.wallHex,
      roughness: 0.88,
      metalness: 0.02,
      bumpMap: wallBump,
      bumpScale: 0.008,
    });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(20, 7.2, 0.3), wallMat);
    backWall.position.set(0, 3.6, -2.0);
    backWall.receiveShadow = true;
    scene.add(backWall);

    const brassTrimMat = new THREE.MeshPhysicalMaterial({
      color: 0xc9a86a,
      metalness: 0.92,
      roughness: 0.2,
      anisotropy: 0.85,
    });

    // Fluted architectural colonnade pilasters framing the exhibition gallery
    const pilasterGeo = new THREE.BoxGeometry(0.28, 6.2, 0.16);
    [-4.8, -3.6, -1.65, 1.65, 3.6, 4.8].forEach((px) => {
      const col = new THREE.Mesh(pilasterGeo, wallMat);
      col.position.set(px, 3.1, -1.78);
      col.receiveShadow = true;
      col.castShadow = true;
      scene.add(col);
    });

    // Sleek brass exhibition picture rail & floor inlay ring
    const pictureRail = new THREE.Mesh(new THREE.BoxGeometry(14, 0.035, 0.08), brassTrimMat);
    pictureRail.position.set(0, 3.72, -1.68);
    scene.add(pictureRail);

    const floorRingGeo = new THREE.RingGeometry(1.18, 1.21, 64);
    const floorRing = new THREE.Mesh(floorRingGeo, brassTrimMat);
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.set(0, 0.012, 0.02);
    scene.add(floorRing);

    // Soft radial contact shadow under central pedestal
    const shadowTex = createContactShadowTexture();
    const contactPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 2.5),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.58 })
    );
    contactPlane.rotation.x = -Math.PI / 2;
    contactPlane.position.set(0, 0.018, 0.02);
    scene.add(contactPlane);

    // Volumetric Overhead Gallery Light Cone (Custom GLSL ShaderMaterial with soft radial/vertical falloff)
    const beamUniforms = {
      uColor: { value: new THREE.Color(0xffe0ad) },
      uOpacity: { value: initialMood.coneOpacity },
    };
    const beamMat = new THREE.ShaderMaterial({
      uniforms: beamUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          float verticalFade = smoothstep(0.0, 0.45, vUv.y) * smoothstep(1.0, 0.15, vUv.y);
          float alpha = verticalFade * uOpacity;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
    });
    const beamCone = new THREE.Mesh(new THREE.ConeGeometry(2.15, 4.4, 32, 1, true), beamMat);
    beamCone.position.set(0, 2.75, 0.15);
    scene.add(beamCone);

    // 3. Stepped Architectural Travertine Pedestal (grounded flush at y = 0)
    const plinthGroup = new THREE.Group();
    const plinthStoneMat = new THREE.MeshStandardMaterial({
      color: 0xf4eee6,
      roughness: 0.76,
      metalness: 0.02,
      bumpMap: wallBump,
      bumpScale: 0.005,
    });
    const plinthBase = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 0.66), plinthStoneMat);
    plinthBase.position.y = 0.05;
    plinthBase.castShadow = true;
    plinthBase.receiveShadow = true;
    plinthGroup.add(plinthBase);

    const plinthBody = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.56, 0.48), plinthStoneMat);
    plinthBody.position.y = 0.38;
    plinthBody.castShadow = true;
    plinthBody.receiveShadow = true;
    plinthGroup.add(plinthBody);

    const plinthBrassInlay = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.032, 0.51), brassTrimMat);
    plinthBrassInlay.position.y = 0.665;
    plinthGroup.add(plinthBrassInlay);

    const pinGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.24, 14);
    const pinLeft = new THREE.Mesh(pinGeo, brassTrimMat);
    pinLeft.position.set(-0.56, 0.78, 0);
    const pinRight = new THREE.Mesh(pinGeo, brassTrimMat);
    pinRight.position.set(0.56, 0.78, 0);
    plinthGroup.add(pinLeft, pinRight);
    scene.add(plinthGroup);

    // 4. Composite Multi-Part Hero Framed Canvas Assembly (with Exploded Layer Animation!)
    const heroFrameGroup = new THREE.Group();
    heroFrameGroup.position.set(0, 1.78, 0.02);
    scene.add(heroFrameGroup);

    const frameMaterial = new THREE.MeshPhysicalMaterial({
      color: FRAME_PRESETS.gold.color,
      metalness: FRAME_PRESETS.gold.metalness,
      roughness: FRAME_PRESETS.gold.roughness,
      anisotropy: 0.85,
    });
    const chassisMat = new THREE.MeshStandardMaterial({ color: 0x3b261a, roughness: 0.75, metalness: 0.05 });
    const shadowGapMat = new THREE.MeshStandardMaterial({ color: 0x160e0a, roughness: 0.9, metalness: 0.0 });
    const canvasSurfaceMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.66,
      metalness: 0.05,
      bumpMap: wallBump,
      bumpScale: 0.014,
    });

    // Layer 1: Kiln-dried Pinewood Stretcher Chassis
    const backingMesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.044), chassisMat);
    backingMesh.position.z = -0.028;
    backingMesh.castShadow = true;
    heroFrameGroup.add(backingMesh);

    // Layer 2: Floater Shadow-Gap Backing
    const gapRecessMesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.02), shadowGapMat);
    gapRecessMesh.position.z = 0.002;
    heroFrameGroup.add(gapRecessMesh);

    // Layer 3: Sculpted Belgian Linen & Gold Leaf Painting Surface
    const artPlaneMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), canvasSurfaceMat);
    artPlaneMesh.position.z = 0.024;
    artPlaneMesh.castShadow = true;
    artPlaneMesh.receiveShadow = true;
    artPlaneMesh.layers.enable(1);
    artPlaneMesh.userData = { role: 'hero-center' };
    heroFrameGroup.add(artPlaneMesh);

    // Layer 4: 4-Rail Mitered Outer Thin Metallic/Oak Frame
    const railGroup = new THREE.Group();
    heroFrameGroup.add(railGroup);
    const railTop = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), frameMaterial);
    const railBottom = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), frameMaterial);
    const railLeft = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), frameMaterial);
    const railRight = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), frameMaterial);
    [railTop, railBottom, railLeft, railRight].forEach((m) => {
      m.castShadow = true;
      railGroup.add(m);
    });

    function layoutHeroCanvas(aspect: number, isWrap: boolean) {
      const clampedAspect = Math.max(0.66, Math.min(1.65, aspect));
      const baseHeight = clampedAspect >= 1.15 ? 1.56 : 1.88;
      const w = baseHeight * clampedAspect;
      const h = baseHeight;
      const thickness = isWrap ? 0.0 : 0.035;
      const depth = 0.072;

      backingMesh.scale.set(w, h, 1);
      gapRecessMesh.scale.set(w + 0.02, h + 0.02, 1);
      artPlaneMesh.scale.set(w, h, 1);

      heroFrameGroup.position.y = 0.88 + (h + thickness * 2) * 0.5;

      const showRails = !isWrap;
      railGroup.visible = showRails;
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
      [-2.65, 1.86, -0.82, 0.3],
      [2.65, 1.86, -0.82, -0.3],
    ];

    const loader = new THREE.TextureLoader();
    const loadedTextures: THREE.Texture[] = [];

    wingPositions.forEach(([wx, wy, wz, rotY], wIdx) => {
      const targetIdx = (wIdx + 1) % items.length;
      const wg = new THREE.Group();
      wg.position.set(wx, wy, wz);
      wg.rotation.y = rotY;
      scene.add(wg);

      const wingPed = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.94, 20), plinthStoneMat);
      wingPed.position.set(0, -1.42, 0);
      wingPed.castShadow = true;
      wingPed.receiveShadow = true;
      wg.add(wingPed);

      const wBack = new THREE.Mesh(new THREE.BoxGeometry(1.14, 1.38, 0.045), frameMaterial);
      wBack.castShadow = true;
      wg.add(wBack);

      const wMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.72,
        bumpMap: wallBump,
        bumpScale: 0.008,
      });
      const wPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 1.3), wMat);
      wPlane.position.z = 0.026;
      wPlane.layers.enable(1);
      wPlane.userData = { role: 'wing', wingSlot: wIdx };
      wg.add(wPlane);

      wingEntries.push({ group: wg, artMesh: wPlane, mat: wMat, itemIndex: targetIdx });
    });

    // 6. Sculpted Calligraphic Gold Leaf Ribbons framing alcove
    const curveLeft = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.5, 0.35, -1.55),
      new THREE.Vector3(-3.8, 1.65, -1.38),
      new THREE.Vector3(-2.35, 2.95, -1.45),
      new THREE.Vector3(-1.25, 3.48, -1.52),
    ]);
    const curveRight = new THREE.CatmullRomCurve3([
      new THREE.Vector3(4.5, 0.42, -1.55),
      new THREE.Vector3(3.75, 1.8, -1.38),
      new THREE.Vector3(2.25, 3.05, -1.45),
      new THREE.Vector3(1.25, 3.46, -1.52),
    ]);
    scene.add(
      new THREE.Mesh(new THREE.TubeGeometry(curveLeft, 48, 0.014, 10, false), brassTrimMat),
      new THREE.Mesh(new THREE.TubeGeometry(curveRight, 48, 0.014, 10, false), brassTrimMat)
    );

    // 7. InstancedMesh 24K Floating Gold Leaf Flakes (42 delicate motes)
    const moteCount = 42;
    const moteGeo = new THREE.PlaneGeometry(0.032, 0.022);
    const moteMat = new THREE.MeshStandardMaterial({
      color: 0xe3ba6e,
      metalness: 0.92,
      roughness: 0.18,
      side: THREE.DoubleSide,
    });
    const moteInstanced = new THREE.InstancedMesh(moteGeo, moteMat, moteCount);
    moteInstanced.frustumCulled = false;
    const moteSeeds = Array.from({ length: moteCount }, (_, i) => ({
      x: (((i * 73) % 100) / 100) * 6.8 - 3.4,
      y: 0.75 + (((i * 37) % 100) / 100) * 2.8,
      z: -1.1 + (((i * 53) % 100) / 100) * 2.4,
      speed: 0.32 + (i % 6) * 0.11,
      phase: i * 0.65,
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

    // Texture loader with SRGBColorSpace + max anisotropy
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
          });
        }
      });
    }

    // Raycaster & subtle mouse parallax
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    let pointerDownXY = { x: 0, y: 0 };
    let isOrbitDragging = false;

    const onPointerDown = (e: PointerEvent) => {
      isOrbitDragging = true;
      pointerDownXY = { x: e.clientX, y: e.clientY };
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      stateRef.current.pointerNdcX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      stateRef.current.pointerNdcY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };
    const onPointerUp = (e: PointerEvent) => {
      isOrbitDragging = false;
      const dist = Math.hypot(e.clientX - pointerDownXY.x, e.clientY - pointerDownXY.y);
      if (dist > 6) return;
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
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let lightTarget = initialMood;
    let explodeFactor = 0;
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

    const onControlsStart = () => {
      stateRef.current.transitionActive = false;
    };
    controls.addEventListener('start', onControlsStart);

    function tick() {
      if (!running) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Gentle breathing + responsive cursor parallax on hero frame
      const targetParallaxRotY =
        Math.sin(elapsed * 0.45) * 0.025 + (!isOrbitDragging ? stateRef.current.pointerNdcX * 0.045 : 0);
      const targetParallaxRotX = !isOrbitDragging ? -stateRef.current.pointerNdcY * 0.02 : 0;
      heroFrameGroup.rotation.y = THREE.MathUtils.damp(heroFrameGroup.rotation.y, targetParallaxRotY, 4.0, dt);
      heroFrameGroup.rotation.x = THREE.MathUtils.damp(heroFrameGroup.rotation.x, targetParallaxRotX, 4.0, dt);

      // Exploded 3D Layer Separation (smooth damped slide along Z!)
      const targetExplode = stateRef.current.explodedView ? 1.0 : 0.0;
      explodeFactor = THREE.MathUtils.damp(explodeFactor, targetExplode, 6.0, dt);
      backingMesh.position.z = -0.028 - explodeFactor * 0.34;
      gapRecessMesh.position.z = 0.002 - explodeFactor * 0.11;
      artPlaneMesh.position.z = 0.024 + explodeFactor * 0.12;
      railGroup.position.z = explodeFactor * 0.38;

      // Floating 24K gold leaf dust motes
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

      // Damped camera preset transitions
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

      // Damped lighting, wall, floor & beam transition
      const lFactor = 1 - Math.exp(-4.5 * dt);
      _colorTarget.setHex(lightTarget.bgHex);
      _wallColorTarget.setHex(lightTarget.wallHex);
      _floorColorTarget.setHex(lightTarget.floorHex);
      if (scene.background instanceof THREE.Color) scene.background.lerp(_colorTarget, lFactor);
      if (scene.fog instanceof THREE.FogExp2) scene.fog.color.lerp(_colorTarget, lFactor);
      wallMat.color.lerp(_wallColorTarget, lFactor);
      floorMat.color.lerp(_floorColorTarget, lFactor);
      keyLight.intensity = THREE.MathUtils.damp(keyLight.intensity, lightTarget.keyIntensity, 4.5, dt);
      gallerySpot.intensity = THREE.MathUtils.damp(gallerySpot.intensity, lightTarget.spotIntensity, 4.5, dt);
      hemiLight.intensity = THREE.MathUtils.damp(hemiLight.intensity, lightTarget.hemiIntensity, 4.5, dt);
      beamUniforms.uOpacity.value = THREE.MathUtils.damp(beamUniforms.uOpacity.value, lightTarget.coneOpacity, 4.5, dt);
      renderer.toneMappingExposure = THREE.MathUtils.damp(renderer.toneMappingExposure, lightTarget.exposure, 4.5, dt);

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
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
        applyCameraCompositionOffset(w, h);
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
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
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
  }, [fullBleedHero]);

  const currentItem = items[activeIndex] || items[0];
  const price = currency === 'PKR' ? currentItem.product.pricePKR : currentItem.product.priceUSD;

  if (webglFailed) {
    return (
      <div className="relative w-full h-full min-h-[520px] bg-[#1E1510] flex items-center justify-center p-8">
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
    <div className="relative w-full h-full min-h-[520px] select-none bg-[#1E1510]">
      {/* Dedicated Isolated WebGL Canvas Mount */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Top-Right Compact Artwork Exhibition Plaque (No backdrop-blur over WebGL) */}
      <div className="hidden md:flex absolute top-5 right-6 z-20 items-start gap-2.5 pointer-events-none">
        <div
          onClick={() => onInspectProduct(currentItem.product)}
          className="pointer-events-auto cursor-pointer bg-[#FAF7F2]/95 border border-[#C9A86A]/60 rounded-xl px-3.5 py-2 shadow-lg max-w-[260px] hover:bg-white transition-colors"
        >
          <div className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#C9A86A]">
            3D Exhibit · Drag to Orbit
          </div>
          <h3 className="font-serif text-sm text-[#2B1A12] leading-snug truncate">
            {currentItem.product.title}
          </h3>
          <div className="flex items-center gap-2 text-[11px] text-[#3D2B22]/80 mt-0.5 tabular-nums">
            <span>{currentItem.product.dimensions}</span>
            <span aria-hidden="true">·</span>
            <span className="font-bold text-[#2B1A12]">
              {currency === 'PKR' ? `₨ ${price.toLocaleString()}` : `$${price} USD`}
            </span>
          </div>
        </div>

        <button
          onClick={() => onOpenVisualizer(currentItem.product)}
          className="pointer-events-auto px-3 py-2 bg-[#2B1A12] hover:bg-[#3D2B22] text-white text-xs font-semibold rounded-xl shadow-lg flex items-center gap-1.5 cursor-pointer transition-colors shrink-0 border border-[#C9A86A]/50"
          title="Place this painting on empty room walls"
        >
          <Eye className="w-3.5 h-3.5 text-[#E8A08A]" />
          <span>Wall Room View</span>
        </button>
      </div>

      {/* Unified Collapsible Bottom Studio Control Dock (Zero Viewport Occlusion) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[min(95%,920px)] flex flex-col items-center pointer-events-none z-20">
        <button
          onClick={() => setDockExpanded((prev) => !prev)}
          className="pointer-events-auto mb-1.5 px-3 py-1 bg-[#2B1A12] text-[#F5E6D8] hover:text-white text-[10px] font-semibold uppercase tracking-wider rounded-full shadow-md flex items-center gap-1 cursor-pointer border border-[#C9A86A]/55"
        >
          {dockExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
          <span>{dockExpanded ? 'Hide 3D Controls' : '3D Studio Controls'}</span>
        </button>

        {dockExpanded && (
          <div className="pointer-events-auto w-full bg-[#FAF7F2]/95 border border-[#C9A86A]/55 rounded-2xl shadow-2xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            {/* Masterpiece Carousel */}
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

            {/* Frame + Exploded Layers + Lighting + Camera */}
            <div className="flex flex-wrap items-center gap-1.5 ml-auto">
              {/* Exploded 3D Layer Inspection */}
              <button
                onClick={() => setExplodedView((v) => !v)}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-[10px] font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                  explodedView
                    ? 'bg-[#E8A08A] border-[#E8A08A] text-white'
                    : 'bg-[#F2EDE7] border-[#D9B8A0]/60 text-[#2B1A12] hover:bg-white'
                }`}
                title="Separate canvas, shadow-gap, and frame layers in 3D"
              >
                <Layers className="w-3 h-3" />
                <span>{explodedView ? 'Assemble 3D' : 'Explode Layers'}</span>
              </button>

              {/* Thin Frame Swatches */}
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
                    <span className="hidden lg:inline">{FRAME_PRESETS[fid].label}</span>
                  </button>
                ))}
              </div>

              {/* Lighting Mood */}
              <div className="flex items-center gap-1 bg-[#F2EDE7] p-1 rounded-lg border border-[#D9B8A0]/50">
                <button
                  onClick={() => setLightingMood('evening')}
                  title="Atelier Noir & Gold"
                  className={`p-1.5 rounded-md cursor-pointer ${
                    lightingMood === 'evening' ? 'bg-[#2B1A12] text-[#E8A08A]' : 'text-[#3D2B22]'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setLightingMood('spotlight')}
                  title="Warm Gallery Spotlight"
                  className={`p-1.5 rounded-md cursor-pointer ${
                    lightingMood === 'spotlight' ? 'bg-[#2B1A12] text-[#C9A86A]' : 'text-[#3D2B22]'
                  }`}
                >
                  <Lamp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setLightingMood('daylight')}
                  title="Natural Daylight"
                  className={`p-1.5 rounded-md cursor-pointer ${
                    lightingMood === 'daylight' ? 'bg-[#2B1A12] text-white' : 'text-[#3D2B22]'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Camera Angles */}
              <div className="flex items-center gap-1 bg-[#F2EDE7] p-1 rounded-lg border border-[#D9B8A0]/50">
                {(Object.keys(CAMERA_PRESETS) as CameraPresetId[]).map((cid) => (
                  <button
                    key={cid}
                    onClick={() => setCameraPreset(cid)}
                    className={`px-2 py-1 rounded-md text-[10px] font-semibold cursor-pointer whitespace-nowrap ${
                      cameraPreset === cid ? 'bg-[#2B1A12] text-white' : 'text-[#3D2B22] hover:text-[#2B1A12]'
                    }`}
                  >
                    {CAMERA_PRESETS[cid].label}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setExplodedView(false);
                    setCameraPreset('gallery');
                    sceneApiRef.current?.moveToPreset();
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
