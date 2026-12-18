import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Brush,
  RotateCcw,
  Undo2,
  Download,
  Sparkles,
  Film,
  ArrowRight,
} from 'lucide-react';
import { resolveAssetUrl } from '../utils/assets';

interface AtelierPaintingFilmProps {
  onOpenCustomStudio: () => void;
  onExploreGallery: () => void;
}

interface FilmChapter {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  caption: string;
  toolUsed: string;
  durationSec: number;
  image: string;
  kenClass: string;
}

const FILM_CHAPTERS: FilmChapter[] = [
  {
    id: 'sculpt',
    index: '01',
    title: 'Sculpting Wet Relief',
    shortTitle: 'Sculpting',
    caption:
      'Thick marble-dust gypsum paste is swept across raw Belgian linen with a tempered steel palette knife, carving organic crests that catch daylight.',
    toolUsed: 'Steel Palette Knife · Gypsum Quartz Paste',
    durationSec: 8,
    image: '/assets/atelier/film_step_plaster_sculpt.jpg',
    kenClass: 'animate-ken-pan-right',
  },
  {
    id: 'ink',
    index: '02',
    title: 'Painting the Curves',
    shortTitle: 'Brushwork',
    caption:
      'Once the relief partially sets, steady sable brushwork lays glossy obsidian-black and earth pigment strokes directly over elevated texture.',
    toolUsed: 'Fine Sable Brush · Satin Archival Ink',
    durationSec: 8,
    image: '/assets/atelier/film_step_calligraphy_ink.jpg',
    kenClass: 'animate-ken-slow',
  },
  {
    id: 'gold',
    index: '03',
    title: 'Applying 24K Gold Leaf',
    shortTitle: 'Gold Leaf',
    caption:
      'Whisper-thin sheets of genuine Italian gold leaf are brushed gently onto sculpted ridges with a soft squirrel-hair gilder’s brush.',
    toolUsed: 'Squirrel-Hair Gilder Brush · 24K Gold Leaf',
    durationSec: 8,
    image: '/assets/atelier/film_step_gold_leaf.jpg',
    kenClass: 'animate-ken-zoom-out',
  },
  {
    id: 'varnish',
    index: '04',
    title: 'Final Satin Varnish',
    shortTitle: 'Finish',
    caption:
      'A translucent anti-UV museum varnish locks every delicate flake and impasto ridge, giving the finished canvas a quiet heirloom glow.',
    toolUsed: 'Wide Bristle Brush · Archival Satin Glaze',
    durationSec: 8,
    image: '/assets/atelier/film_step_varnish_finish.jpg',
    kenClass: 'animate-ken-pan-left',
  },
];

const TOTAL_FILM_SECONDS = FILM_CHAPTERS.reduce((sum, c) => sum + c.durationSec, 0);

type StudioMediumId = 'plaster' | 'ink' | 'gold' | 'terracotta';

interface StrokePoint {
  x: number;
  y: number;
  r: number;
}

interface RecordedStroke {
  medium: StudioMediumId;
  size: number;
  points: StrokePoint[];
}

const STUDIO_MEDIUMS: {
  id: StudioMediumId;
  label: string;
  swatch: string;
  description: string;
}[] = [
  {
    id: 'plaster',
    label: 'Plaster Relief',
    swatch: '#F2EAE0',
    description: 'Sculpted raised gypsum waves with directional highlight',
  },
  {
    id: 'ink',
    label: 'Sumi Ink',
    swatch: '#1B1411',
    description: 'Glossy satin black calligraphic brush curves',
  },
  {
    id: 'gold',
    label: '24K Gold Leaf',
    swatch: '#D4AF5A',
    description: 'Hand-laid metallic gold flakes & shimmer specks',
  },
  {
    id: 'terracotta',
    label: 'Terracotta',
    swatch: '#C97F63',
    description: 'Warm mineral earth pigment brush',
  },
];

function formatTime(sec: number): string {
  const clamped = Math.max(0, Math.floor(sec));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const AtelierPaintingFilm: React.FC<AtelierPaintingFilmProps> = ({
  onOpenCustomStudio,
  onExploreGallery,
}) => {
  const [activeTab, setActiveTab] = useState<'film' | 'canvas'>('film');

  // --- Documentary Film Player State ---
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [speed, setSpeed] = useState<number>(1);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const playerShellRef = useRef<HTMLDivElement>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const noiseGainRef = useRef<GainNode | null>(null);

  // Derive active chapter from elapsedSec
  let acc = 0;
  let activeChapterIdx = 0;
  let chapterLocalSec = 0;
  for (let i = 0; i < FILM_CHAPTERS.length; i++) {
    const ch = FILM_CHAPTERS[i];
    if (elapsedSec < acc + ch.durationSec || i === FILM_CHAPTERS.length - 1) {
      activeChapterIdx = i;
      chapterLocalSec = Math.max(0, elapsedSec - acc);
      break;
    }
    acc += ch.durationSec;
  }
  const activeChapter = FILM_CHAPTERS[activeChapterIdx];

  // Auto-advance playback clock
  useEffect(() => {
    if (activeTab !== 'film' || !isPlaying) return;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastTime) / 1000) * speed;
      lastTime = now;
      setElapsedSec((prev) => {
        const next = prev + dt;
        return next >= TOTAL_FILM_SECONDS ? 0 : next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeTab, isPlaying, speed]);

  // Ambient floating 24K gold dust & studio sunlight motes inside film viewport
  useEffect(() => {
    if (activeTab !== 'film') return;
    const canvas = particleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.clientWidth || 1200;
      canvas.height = canvas.clientHeight || 675;
    };
    resize();
    window.addEventListener('resize', resize);

    const motes = Array.from({ length: 42 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.7 + Math.random() * 2.1,
      vx: 0.12 + Math.random() * 0.35,
      vy: -0.18 + Math.random() * 0.32,
      alpha: 0.18 + Math.random() * 0.45,
      isGold: i % 2 === 0,
      phase: Math.random() * Math.PI * 2,
    }));

    let raf = 0;
    const draw = (t: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isGoldChapter = activeChapterIdx === 2;

      for (const m of motes) {
        if (isPlaying) {
          m.x += m.vx * speed;
          m.y += m.vy * speed + Math.sin(t * 0.001 + m.phase) * 0.08;
        }
        if (m.x > canvas.width + 10) m.x = -10;
        if (m.y > canvas.height + 10) m.y = -10;
        if (m.y < -10) m.y = canvas.height + 10;

        const twinkle = 0.55 + 0.45 * Math.sin(t * 0.003 + m.phase);
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * (isGoldChapter ? 1.25 : 1), 0, Math.PI * 2);
        const alpha = m.alpha * twinkle * (isGoldChapter ? 1.35 : 0.7);
        ctx.fillStyle = m.isGold
          ? `rgba(232, 198, 120, ${Math.min(0.9, alpha)})`
          : `rgba(255, 245, 230, ${Math.min(0.6, alpha * 0.7)})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [activeTab, isPlaying, speed, activeChapterIdx]);

  // Subtle synthesized brush-on-linen / plaster studio soundscape (muted by default)
  useEffect(() => {
    const shouldPlayAudio = !isMuted && isPlaying && activeTab === 'film';
    if (!shouldPlayAudio) {
      if (noiseGainRef.current && audioCtxRef.current) {
        noiseGainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.2);
      }
      return;
    }

    try {
      if (!audioCtxRef.current) {
        const AudioCtor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtor();
        const bufferSize = ctx.sampleRate * 2;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let b0 = 0;
        let b1 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99 * b0 + white * 0.04;
          b1 = 0.95 * b1 + white * 0.08;
          data[i] = (b0 + b1) * 0.5;
        }
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 680;
        filter.Q.value = 0.9;

        const gain = ctx.createGain();
        gain.gain.value = 0;

        source.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        source.start();

        audioCtxRef.current = ctx;
        noiseGainRef.current = gain;
      }

      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
      if (noiseGainRef.current) {
        noiseGainRef.current.gain.setTargetAtTime(0.06, audioCtxRef.current.currentTime, 0.35);
      }
    } catch {
      // gracefully ignore audio restriction
    }
  }, [isMuted, isPlaying, activeTab]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const toggleFullscreen = () => {
    if (!playerShellRef.current) return;
    if (!document.fullscreenElement) {
      playerShellRef.current.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const jumpToChapter = (idx: number) => {
    const startSec = FILM_CHAPTERS.slice(0, idx).reduce((sum, c) => sum + c.durationSec, 0);
    setElapsedSec(startSec);
    setIsPlaying(true);
  };

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setElapsedSec(ratio * TOTAL_FILM_SECONDS);
  };

  // --- Interactive Live Painting Easel Canvas ---
  const paintCanvasRef = useRef<HTMLCanvasElement>(null);
  const [medium, setMedium] = useState<StudioMediumId>('plaster');
  const [brushSize, setBrushSize] = useState<number>(20);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isReplaying, setIsReplaying] = useState(false);
  const [strokeCount, setStrokeCount] = useState(0);
  const strokesRef = useRef<RecordedStroke[]>([]);
  const currentStrokeRef = useRef<RecordedStroke | null>(null);
  const replayTimerRef = useRef<number | null>(null);

  const drawLinenBackground = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#E9DFD1');
    grad.addColorStop(0.55, '#DFD3C2');
    grad.addColorStop(1, '#CFC0AA');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle woven Belgian linen grain lines
    ctx.save();
    ctx.strokeStyle = 'rgba(110, 88, 66, 0.06)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 6) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 6) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    // Warm sunlit vignette
    const sun = ctx.createRadialGradient(w * 0.22, h * 0.18, 20, w * 0.5, h * 0.5, w * 0.85);
    sun.addColorStop(0, 'rgba(255, 248, 232, 0.35)');
    sun.addColorStop(1, 'rgba(60, 42, 28, 0.22)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }, []);

  const renderStrokeSegment = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      p0: StrokePoint,
      p1: StrokePoint,
      med: StudioMediumId,
      size: number
    ) => {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (med === 'plaster') {
        // Soft directional cast shadow for real 3D raised relief feel
        ctx.strokeStyle = 'rgba(85, 65, 48, 0.28)';
        ctx.lineWidth = size * 1.15;
        ctx.beginPath();
        ctx.moveTo(p0.x + 3.5, p0.y + 4.5);
        ctx.lineTo(p1.x + 3.5, p1.y + 4.5);
        ctx.stroke();

        // Main creamy gypsum body
        ctx.strokeStyle = '#F2EAE0';
        ctx.lineWidth = size;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();

        // Knife ridge specular highlight
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.lineWidth = Math.max(2, size * 0.26);
        ctx.beginPath();
        ctx.moveTo(p0.x - size * 0.18, p0.y - size * 0.2);
        ctx.lineTo(p1.x - size * 0.18, p1.y - size * 0.2);
        ctx.stroke();

        // Subtle scraped groove texture
        ctx.strokeStyle = 'rgba(180, 158, 134, 0.32)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(p0.x + size * 0.16, p0.y + size * 0.12);
        ctx.lineTo(p1.x + size * 0.16, p1.y + size * 0.12);
        ctx.stroke();
      } else if (med === 'ink') {
        ctx.strokeStyle = 'rgba(22, 16, 13, 0.94)';
        ctx.lineWidth = Math.max(3, size * 0.48);
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();

        // Slight wet glossy sheen highlight
        ctx.strokeStyle = 'rgba(255, 245, 232, 0.16)';
        ctx.lineWidth = Math.max(1, size * 0.1);
        ctx.beginPath();
        ctx.moveTo(p0.x - 1.2, p0.y - 1.2);
        ctx.lineTo(p1.x - 1.2, p1.y - 1.2);
        ctx.stroke();
      } else if (med === 'gold') {
        // Metallic base stroke
        const gGrad = ctx.createLinearGradient(p0.x - size, p0.y - size, p1.x + size, p1.y + size);
        gGrad.addColorStop(0, '#9E7630');
        gGrad.addColorStop(0.45, '#E5C572');
        gGrad.addColorStop(0.8, '#C29846');
        gGrad.addColorStop(1, '#F3DF9E');
        ctx.strokeStyle = gGrad;
        ctx.lineWidth = size * 0.72;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();

        // Scattered organic gold-leaf flakes
        const flakeCount = 4;
        for (let i = 0; i < flakeCount; i++) {
          const fx = p1.x + (Math.random() - 0.5) * size * 1.15;
          const fy = p1.y + (Math.random() - 0.5) * size * 1.15;
          ctx.fillStyle = Math.random() > 0.4 ? 'rgba(247, 224, 152, 0.85)' : 'rgba(176, 130, 52, 0.75)';
          ctx.save();
          ctx.translate(fx, fy);
          ctx.rotate(Math.random() * Math.PI);
          ctx.fillRect(-2.5, -1.8, 5 + Math.random() * 4, 3 + Math.random() * 3);
          ctx.restore();
        }
      } else {
        // Warm terracotta earth pigment
        ctx.strokeStyle = 'rgba(120, 62, 42, 0.25)';
        ctx.lineWidth = size * 1.05;
        ctx.beginPath();
        ctx.moveTo(p0.x + 2, p0.y + 3);
        ctx.lineTo(p1.x + 2, p1.y + 3);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(201, 127, 99, 0.86)';
        ctx.lineWidth = size * 0.86;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(236, 184, 158, 0.42)';
        ctx.lineWidth = size * 0.22;
        ctx.beginPath();
        ctx.moveTo(p0.x - size * 0.14, p0.y - size * 0.14);
        ctx.lineTo(p1.x - size * 0.14, p1.y - size * 0.14);
        ctx.stroke();
      }
      ctx.restore();
    },
    []
  );

  const redrawAll = useCallback(() => {
    const canvas = paintCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawLinenBackground(ctx, canvas.width, canvas.height);
    for (const s of strokesRef.current) {
      for (let i = 1; i < s.points.length; i++) {
        renderStrokeSegment(ctx, s.points[i - 1], s.points[i], s.medium, s.size);
      }
    }
  }, [drawLinenBackground, renderStrokeSegment]);

  // Initialize linen canvas & preload a gorgeous gentle live brush sample
  const runAutoPaintDemo = useCallback(() => {
    const canvas = paintCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (replayTimerRef.current) {
      cancelAnimationFrame(replayTimerRef.current);
      replayTimerRef.current = null;
    }

    const w = canvas.width;
    const h = canvas.height;
    const demoStrokes: RecordedStroke[] = [
      // Wave 1: Plaster relief arc
      {
        medium: 'plaster',
        size: 30,
        points: Array.from({ length: 42 }, (_, i) => {
          const t = i / 41;
          return {
            x: w * 0.12 + t * w * 0.76,
            y: h * 0.62 - Math.sin(t * Math.PI * 1.4) * h * 0.16,
            r: 30,
          };
        }),
      },
      // Wave 2: Parallel sculpted plaster wave
      {
        medium: 'plaster',
        size: 26,
        points: Array.from({ length: 40 }, (_, i) => {
          const t = i / 39;
          return {
            x: w * 0.16 + t * w * 0.68,
            y: h * 0.44 - Math.sin(t * Math.PI * 1.2 + 0.5) * h * 0.12,
            r: 26,
          };
        }),
      },
      // Terracotta horizon arc
      {
        medium: 'terracotta',
        size: 28,
        points: Array.from({ length: 30 }, (_, i) => {
          const t = i / 29;
          return {
            x: w * 0.28 + t * w * 0.42,
            y: h * 0.72 + Math.cos(t * Math.PI) * 18,
            r: 28,
          };
        }),
      },
      // Gold leaf sweeping accent curve
      {
        medium: 'gold',
        size: 18,
        points: Array.from({ length: 36 }, (_, i) => {
          const t = i / 35;
          return {
            x: w * 0.22 + t * w * 0.56,
            y: h * 0.53 - Math.sin(t * Math.PI * 1.35) * h * 0.14,
            r: 18,
          };
        }),
      },
      // Expressive ink calligraphic arc
      {
        medium: 'ink',
        size: 16,
        points: Array.from({ length: 44 }, (_, i) => {
          const t = i / 43;
          const angle = t * Math.PI * 1.65 - 0.8;
          return {
            x: w * 0.5 + Math.cos(angle) * w * 0.16,
            y: h * 0.43 + Math.sin(angle) * h * 0.18,
            r: 16,
          };
        }),
      },
    ];

    strokesRef.current = demoStrokes;
    setStrokeCount(demoStrokes.length);
    setIsReplaying(true);
    drawLinenBackground(ctx, w, h);

    let sIdx = 0;
    let pIdx = 1;
    const step = () => {
      if (sIdx >= demoStrokes.length) {
        setIsReplaying(false);
        replayTimerRef.current = null;
        return;
      }
      const st = demoStrokes[sIdx];
      renderStrokeSegment(ctx, st.points[pIdx - 1], st.points[pIdx], st.medium, st.size);
      pIdx += 1;
      if (pIdx >= st.points.length) {
        sIdx += 1;
        pIdx = 1;
      }
      replayTimerRef.current = requestAnimationFrame(step);
    };
    replayTimerRef.current = requestAnimationFrame(step);
  }, [drawLinenBackground, renderStrokeSegment]);

  useEffect(() => {
    if (activeTab !== 'canvas') return;
    const canvas = paintCanvasRef.current;
    if (!canvas) return;
    if (canvas.width !== 1120 || canvas.height !== 630) {
      canvas.width = 1120;
      canvas.height = 630;
    }
    if (strokesRef.current.length === 0) {
      runAutoPaintDemo();
    } else {
      redrawAll();
    }
    return () => {
      if (replayTimerRef.current) {
        cancelAnimationFrame(replayTimerRef.current);
        replayTimerRef.current = null;
      }
    };
  }, [activeTab, redrawAll, runAutoPaintDemo]);

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>): StrokePoint => {
    const canvas = paintCanvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
      r: brushSize,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isReplaying) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getCanvasPoint(e);
    const newStroke: RecordedStroke = {
      medium,
      size: brushSize,
      points: [pt],
    };
    currentStrokeRef.current = newStroke;
    setIsDrawing(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !currentStrokeRef.current || !paintCanvasRef.current) return;
    const ctx = paintCanvasRef.current.getContext('2d');
    if (!ctx) return;
    const pt = getCanvasPoint(e);
    const pts = currentStrokeRef.current.points;
    const prev = pts[pts.length - 1];
    pts.push(pt);
    renderStrokeSegment(ctx, prev, pt, currentStrokeRef.current.medium, currentStrokeRef.current.size);
  };

  const handlePointerUp = () => {
    if (currentStrokeRef.current && currentStrokeRef.current.points.length > 1) {
      strokesRef.current = [...strokesRef.current, currentStrokeRef.current];
      setStrokeCount(strokesRef.current.length);
    }
    currentStrokeRef.current = null;
    setIsDrawing(false);
  };

  const handleReplay = () => {
    const canvas = paintCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (strokesRef.current.length === 0) {
      runAutoPaintDemo();
      return;
    }

    if (replayTimerRef.current) cancelAnimationFrame(replayTimerRef.current);
    setIsReplaying(true);
    drawLinenBackground(ctx, canvas.width, canvas.height);

    const queue = strokesRef.current;
    let sIdx = 0;
    let pIdx = 1;
    const tick = () => {
      if (sIdx >= queue.length) {
        setIsReplaying(false);
        replayTimerRef.current = null;
        return;
      }
      const st = queue[sIdx];
      renderStrokeSegment(ctx, st.points[pIdx - 1], st.points[pIdx], st.medium, st.size);
      pIdx += 1;
      if (pIdx >= st.points.length) {
        sIdx += 1;
        pIdx = 1;
      }
      replayTimerRef.current = requestAnimationFrame(tick);
    };
    replayTimerRef.current = requestAnimationFrame(tick);
  };

  const handleUndo = () => {
    if (isReplaying) return;
    strokesRef.current = strokesRef.current.slice(0, -1);
    setStrokeCount(strokesRef.current.length);
    redrawAll();
  };

  const handleClear = () => {
    if (replayTimerRef.current) {
      cancelAnimationFrame(replayTimerRef.current);
      replayTimerRef.current = null;
    }
    setIsReplaying(false);
    strokesRef.current = [];
    setStrokeCount(0);
    const canvas = paintCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) drawLinenBackground(ctx, canvas.width, canvas.height);
  };

  const handleDownloadSketch = () => {
    const canvas = paintCanvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'peachy-canvas-studio-sketch.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const overallPercent = (elapsedSec / TOTAL_FILM_SECONDS) * 100;

  return (
    <section
      id="atelier-film"
      className="py-16 lg:py-24 bg-[#140D0A] text-[#FAF7F2] border-b border-[#C9A86A]/30 relative overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        {/* Section Editorial Header + Mode Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/12 pb-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.26em] font-medium text-[#C9A86A]">
              Inside the Studio · Handcrafted Live
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#FAF7F2] leading-[1.08] text-balance">
              Feel Every Stroke Come Alive on Canvas.
            </h2>
            <p className="text-sm text-[#F5E6D8]/75 font-light max-w-xl">
              Watch our studio process unfold from wet marble-dust gypsum to shimmering 24K Italian
              gold leaf — or pick up the palette knife and paint directly on Belgian linen.
            </p>
          </div>

          {/* Functional Segmented Tab Switcher */}
          <div className="inline-flex items-center p-1 bg-white/6 border border-white/14 self-start lg:self-end shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('film')}
              className={`px-4 py-2.5 text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'film'
                  ? 'bg-[#E8A08A] text-[#1A0F0A]'
                  : 'text-[#F5E6D8]/80 hover:text-white'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>Atelier Film</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('canvas')}
              className={`px-4 py-2.5 text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'canvas'
                  ? 'bg-[#E8A08A] text-[#1A0F0A]'
                  : 'text-[#F5E6D8]/80 hover:text-white'
              }`}
            >
              <Brush className="w-3.5 h-3.5" />
              <span>Paint Live</span>
            </button>
          </div>
        </div>

        {/* === MODE 1: CINEMATIC DOCUMENTARY PAINTING FILM === */}
        {activeTab === 'film' && (
          <div className="space-y-5">
            <div
              ref={playerShellRef}
              className="relative aspect-16/9 w-full overflow-hidden border border-[#C9A86A]/35 bg-[#0E0907] shadow-2xl select-none"
            >
              {/* Cross-fading Cinema Photography with Smooth Camera Motion */}
              {FILM_CHAPTERS.map((ch, idx) => {
                const isCurrent = idx === activeChapterIdx;
                return (
                  <div
                    key={ch.id}
                    aria-hidden={!isCurrent}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                      isCurrent ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
                    }`}
                  >
                    <img
                      key={`${ch.id}-${isCurrent ? 'play' : 'idle'}`}
                      src={resolveAssetUrl(ch.image)}
                      alt={ch.title}
                      className={`w-full h-full object-cover object-center ${
                        isCurrent && isPlaying ? ch.kenClass : ''
                      }`}
                      style={{
                        animationPlayState: isPlaying ? 'running' : 'paused',
                      }}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                );
              })}

              {/* Ambient Sunlit Gold Dust Particles Layer */}
              <canvas
                ref={particleCanvasRef}
                aria-hidden="true"
                className="absolute inset-0 w-full h-full pointer-events-none z-10"
              />

              {/* Subtle Cinema Vignette & Bottom Contrast Scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D0806]/90 via-transparent to-[#0D0806]/35 pointer-events-none z-10"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 film-grain-overlay opacity-60 pointer-events-none z-10"
              />

              {/* Clickable center play/pause surface */}
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause atelier film' : 'Play atelier film'}
                className="absolute inset-0 z-10 cursor-pointer flex items-center justify-center group"
              >
                {!isPlaying && (
                  <span className="w-18 h-18 rounded-full bg-[#140D0A]/80 border border-[#C9A86A] text-[#FAF7F2] flex items-center justify-center shadow-2xl transition-transform group-hover:scale-105">
                    <Play className="w-7 h-7 fill-[#C9A86A] text-[#C9A86A] ml-1" />
                  </span>
                )}
              </button>

              {/* Top-left subtle documentary chapter marker */}
              <div className="absolute top-5 left-5 sm:top-7 sm:left-7 z-20 pointer-events-none flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-[#FAF7F2]/85">
                <span className="font-mono tabular-nums text-[#C9A86A]">
                  Chapter {activeChapter.index} / 0{FILM_CHAPTERS.length}
                </span>
                <span aria-hidden="true" className="opacity-45">
                  ·
                </span>
                <span className="hidden sm:inline font-light">{activeChapter.toolUsed}</span>
              </div>

              {/* Bottom Cinema Narration + Scrubber Bar */}
              <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-7 space-y-4">
                <div className="max-w-xl space-y-1.5 pointer-events-none">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF7F2] font-normal leading-tight">
                    {activeChapter.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F5E6D8]/85 font-light leading-relaxed">
                    {activeChapter.caption}
                  </p>
                </div>

                {/* Interactive Timeline Scrubber */}
                <div
                  onClick={handleScrub}
                  role="slider"
                  aria-label="Film timeline"
                  aria-valuemin={0}
                  aria-valuemax={TOTAL_FILM_SECONDS}
                  aria-valuenow={Math.round(elapsedSec)}
                  tabIndex={0}
                  className="h-2.5 flex items-center cursor-pointer group"
                >
                  <div className="relative w-full h-[3px] bg-white/25 group-hover:h-[5px] transition-all">
                    <div
                      className="h-full bg-[#C9A86A]"
                      style={{ width: `${overallPercent}%` }}
                    />
                    {/* Chapter tick marks */}
                    {[25, 50, 75].map((pct) => (
                      <span
                        key={pct}
                        aria-hidden="true"
                        className="absolute top-1/2 -translate-y-1/2 w-[2px] h-2 bg-[#140D0A]/80"
                        style={{ left: `${pct}%` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Transport Controls Row */}
                <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      className="w-9 h-9 bg-[#FAF7F2]/12 hover:bg-[#FAF7F2]/22 border border-white/20 flex items-center justify-center text-white cursor-pointer transition-colors"
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4 fill-white ml-0.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsMuted((m) => !m)}
                      className="w-9 h-9 bg-[#FAF7F2]/10 hover:bg-[#FAF7F2]/20 border border-white/20 flex items-center justify-center text-white cursor-pointer transition-colors"
                      aria-label={isMuted ? 'Enable ambient brush sound' : 'Mute studio audio'}
                      title={isMuted ? 'Turn on subtle brush ambience' : 'Mute ambience'}
                    >
                      {isMuted ? (
                        <VolumeX className="w-4 h-4 text-white/70" />
                      ) : (
                        <Volume2 className="w-4 h-4 text-[#C9A86A]" />
                      )}
                    </button>

                    <span className="font-mono tabular-nums text-[11px] text-[#F5E6D8]/85 pl-1">
                      {formatTime(elapsedSec)} / {formatTime(TOTAL_FILM_SECONDS)}
                    </span>
                  </div>

                  {/* Right Speed + Fullscreen */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center border border-white/20 bg-black/35">
                      {[0.5, 1, 1.5].map((spd) => (
                        <button
                          key={spd}
                          type="button"
                          onClick={() => setSpeed(spd)}
                          className={`px-2.5 py-1.5 text-[11px] font-mono tabular-nums cursor-pointer transition-colors ${
                            speed === spd
                              ? 'bg-[#C9A86A] text-[#140D0A] font-semibold'
                              : 'text-white/75 hover:text-white'
                          }`}
                        >
                          {spd}×
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={toggleFullscreen}
                      className="w-9 h-9 bg-[#FAF7F2]/10 hover:bg-[#FAF7F2]/20 border border-white/20 flex items-center justify-center text-white cursor-pointer transition-colors"
                      aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen film'}
                    >
                      {isFullscreen ? (
                        <Minimize2 className="w-4 h-4" />
                      ) : (
                        <Maximize2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Clickable Chapter Strip Directly Beneath Film */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {FILM_CHAPTERS.map((ch, idx) => {
                const isActive = idx === activeChapterIdx;
                const chPct = isActive
                  ? Math.min(100, (chapterLocalSec / ch.durationSec) * 100)
                  : idx < activeChapterIdx
                  ? 100
                  : 0;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => jumpToChapter(idx)}
                    className={`text-left p-4 border transition-colors cursor-pointer space-y-2.5 ${
                      isActive
                        ? 'bg-[#211610] border-[#C9A86A]'
                        : 'bg-[#19110D] border-white/10 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-mono tabular-nums text-[#C9A86A]">{ch.index}</span>
                      <span className="text-white/45 font-mono tabular-nums">
                        {ch.durationSec}s
                      </span>
                    </div>
                    <div className="font-serif text-lg text-[#FAF7F2] font-normal leading-snug">
                      {ch.shortTitle}
                    </div>
                    <div className="h-[2px] w-full bg-white/12 overflow-hidden">
                      <div
                        className="h-full bg-[#E8A08A] transition-[width] duration-100"
                        style={{ width: `${chPct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* === MODE 2: INTERACTIVE LIVE PAINTING EASEL === */}
        {activeTab === 'canvas' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Main Linen Canvas Easel */}
              <div className="lg:col-span-9 flex flex-col">
                <div className="relative bg-[#1E140F] p-3 sm:p-4 border border-[#C9A86A]/45 shadow-2xl">
                  <div className="relative aspect-16/9 w-full overflow-hidden border border-[#8C6D4F]/40">
                    <canvas
                      ref={paintCanvasRef}
                      onPointerDown={handlePointerDown}
                      onPointerMove={handlePointerMove}
                      onPointerUp={handlePointerUp}
                      onPointerLeave={handlePointerUp}
                      className="w-full h-full block touch-none cursor-crosshair"
                    />
                    {isReplaying && (
                      <div className="absolute top-4 left-4 bg-[#140D0A]/85 border border-[#C9A86A]/70 text-[#FAF7F2] px-3 py-1.5 text-[11px] font-medium tracking-wide pointer-events-none">
                        Replaying brush strokes live...
                      </div>
                    )}
                  </div>
                </div>
                <p className="mt-2.5 text-xs text-[#F5E6D8]/65 font-light flex items-center justify-between gap-4">
                  <span>
                    Drag across the Belgian linen canvas with your mouse or finger to sculpt raised
                    relief, brush ink, or lay 24K gold leaf.
                  </span>
                  <span className="font-mono tabular-nums text-[#C9A86A] shrink-0">
                    {strokeCount} {strokeCount === 1 ? 'stroke' : 'strokes'}
                  </span>
                </p>
              </div>

              {/* Studio Tools & Palette Panel */}
              <div className="lg:col-span-3 bg-[#1D140F] border border-white/12 p-5 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div className="space-y-2.5">
                    <div className="text-[11px] uppercase tracking-[0.22em] text-[#C9A86A] font-medium">
                      Studio Medium
                    </div>
                    <div className="space-y-2">
                      {STUDIO_MEDIUMS.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setMedium(m.id)}
                          className={`w-full text-left p-2.5 border transition-colors cursor-pointer flex items-center gap-3 ${
                            medium === m.id
                              ? 'bg-[#2C1E16] border-[#C9A86A]'
                              : 'bg-black/20 border-white/10 hover:border-white/25'
                          }`}
                        >
                          <span
                            className="w-6 h-6 rounded-full border border-white/30 shrink-0"
                            style={{ backgroundColor: m.swatch }}
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-[#FAF7F2]">{m.label}</div>
                            <div className="text-[10px] text-[#F5E6D8]/60 truncate">
                              {m.description}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Brush Size Control */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="uppercase tracking-[0.22em] text-[#C9A86A] font-medium">
                        Knife Width
                      </span>
                      <span className="font-mono tabular-nums text-[#F5E6D8]/80">
                        {brushSize}px
                      </span>
                    </div>
                    <input
                      type="range"
                      min={8}
                      max={42}
                      value={brushSize}
                      onChange={(e) => setBrushSize(Number(e.target.value))}
                      className="w-full accent-[#C9A86A] cursor-pointer"
                    />
                  </div>
                </div>

                {/* Live Replay / Undo / Save Actions */}
                <div className="space-y-2 pt-3 border-t border-white/10">
                  <button
                    type="button"
                    onClick={handleReplay}
                    disabled={isReplaying}
                    className="w-full py-2.5 px-3 bg-[#E8A08A] hover:bg-[#d88972] disabled:opacity-60 text-[#1A0F0A] text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Replay Painting</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleUndo}
                      className="py-2 px-2 bg-white/8 hover:bg-white/15 border border-white/15 text-[#FAF7F2] text-[11px] font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Undo2 className="w-3.5 h-3.5" />
                      <span>Undo</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleClear}
                      className="py-2 px-2 bg-white/8 hover:bg-white/15 border border-white/15 text-[#FAF7F2] text-[11px] font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Clear</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleDownloadSketch}
                    className="w-full py-2 px-3 border border-[#C9A86A]/55 text-[#F5E6D8] hover:text-white hover:border-[#C9A86A] text-[11px] font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Save Sketch PNG</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quiet Bottom Commission CTA Strip */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
          <div className="text-[#F5E6D8]/75 font-light">
            Want HK to paint your chosen verse, palette, or exact wall dimensions live in studio?
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenCustomStudio}
              className="px-5 py-2.5 bg-[#E8A08A] hover:bg-[#d88972] text-[#1A0F0A] text-xs font-semibold flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Commission Custom Painting</span>
            </button>
            <button
              type="button"
              onClick={onExploreGallery}
              className="px-4 py-2.5 border border-white/25 hover:border-[#C9A86A] text-[#FAF7F2] text-xs font-medium flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
            >
              <span>Shop Ready Works</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
