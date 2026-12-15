import { useEffect, useRef, useState } from 'react';

export type DeviceTier = 'desktop' | 'tablet' | 'mobile';

export interface SceneCapability {
  webglSupported: boolean;
  isSoftwareGl: boolean;
  reducedMotion: boolean;
  deviceTier: DeviceTier;
  lowPowerMode: boolean;
  setLowPowerMode: (val: boolean) => void;
}

export interface LiveMotionState {
  scrollProgress: number; // 0 to 1 across document
  heroVisibility: number; // 1 at top, fades to 0 past hero
  pointerX: number; // -1 to 1
  pointerY: number; // -1 to 1
}

function probeWebGL(): { supported: boolean; isSoftwareGl: boolean } {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { supported: false, isSoftwareGl: false };
  }
  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) {
      return { supported: false, isSoftwareGl: false };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererString = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl =
      /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
        rendererString
      );
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: false };
  }
}

function getDeviceTier(width: number): DeviceTier {
  if (width >= 1024) return 'desktop';
  if (width >= 640) return 'tablet';
  return 'mobile';
}

export function useSceneCapability(): SceneCapability {
  const [probe] = useState(() => probeWebGL());
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [deviceTier, setDeviceTier] = useState<DeviceTier>(() =>
    typeof window !== 'undefined' ? getDeviceTier(window.innerWidth) : 'desktop'
  );
  const [lowPowerMode, setLowPowerMode] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = (e: MediaQueryListEvent) =>
      setReducedMotion(e.matches);
    mq.addEventListener('change', onMotionChange);

    const onResize = () => setDeviceTier(getDeviceTier(window.innerWidth));
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      mq.removeEventListener('change', onMotionChange);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return {
    webglSupported: probe.supported,
    isSoftwareGl: probe.isSoftwareGl,
    reducedMotion,
    deviceTier,
    lowPowerMode,
    setLowPowerMode,
  };
}

/**
 * Tracks scroll progress and pointer coordinates in a mutable ref so
 * Three.js useFrame loops read zero-GC updates without React re-renders.
 */
export function useLiveMotionRef() {
  const motionRef = useRef<LiveMotionState>({
    scrollProgress: 0,
    heroVisibility: 1,
    pointerX: 0,
    pointerY: 0,
  });

  useEffect(() => {
    const updateScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
      const heroHeight = Math.max(480, window.innerHeight * 0.9);
      const heroVisibility = Math.max(0, 1 - scrollY / heroHeight);

      motionRef.current.scrollProgress = progress;
      motionRef.current.heroVisibility = heroVisibility;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
      motionRef.current.pointerX = nx;
      motionRef.current.pointerY = ny;
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return motionRef;
}
