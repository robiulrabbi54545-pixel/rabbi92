import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { DeviceTier, LiveMotionState } from '../../hooks/useSceneCapability';
import { StaticCyberFallback } from './StaticCyberFallback';

interface HeroCyberGlobe3DProps {
  motionRef: MutableRefObject<LiveMotionState>;
  deviceTier: DeviceTier;
  isSoftwareGl: boolean;
  reducedMotion: boolean;
}

const _dummy = new THREE.Object3D();
const _vecA = new THREE.Vector3();
const _vecB = new THREE.Vector3();

function fibonacciSpherePoints(count: number, radius: number): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / Math.max(1, count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    pts.push(
      new THREE.Vector3(
        Math.cos(theta) * r * radius,
        y * radius,
        Math.sin(theta) * r * radius
      )
    );
  }
  return pts;
}

function StudioSetup({
  onContextLost,
  onContextRestored,
}: {
  onContextLost: () => void;
  onContextRestored: () => void;
}) {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const envTex = pmrem.fromScene(room, 0.04).texture;
    scene.environment = envTex;
    room.dispose();
    pmrem.dispose();

    const canvasEl = gl.domElement;
    const handleLost = (e: Event) => {
      e.preventDefault();
      onContextLost();
    };
    const handleRestored = () => {
      onContextRestored();
    };
    canvasEl.addEventListener('webglcontextlost', handleLost);
    canvasEl.addEventListener('webglcontextrestored', handleRestored);

    return () => {
      canvasEl.removeEventListener('webglcontextlost', handleLost);
      canvasEl.removeEventListener('webglcontextrestored', handleRestored);
      scene.environment = null;
      envTex.dispose();
    };
  }, [gl, scene, onContextLost, onContextRestored]);

  return null;
}

function SubtleEditorialGlobe({
  motionRef,
  deviceTier,
  reducedMotion,
}: {
  motionRef: MutableRefObject<LiveMotionState>;
  deviceTier: DeviceTier;
  reducedMotion: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const spinRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const crystalRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  const packetsRef = useRef<THREE.InstancedMesh>(null);

  const radius = 1.45;
  const nodeCount = deviceTier === 'desktop' ? 18 : 12;
  const arcCount = deviceTier === 'desktop' ? 6 : 4;
  const particleCount = deviceTier === 'desktop' ? 85 : 45;

  const resources = useMemo(() => {
    const innerGeo = new THREE.SphereGeometry(radius * 0.96, 28, 20);
    const wireGeo = new THREE.IcosahedronGeometry(radius, 2);
    const ringGeo = new THREE.TorusGeometry(radius * 1.24, 0.014, 10, 84);
    const nodeGeo = new THREE.SphereGeometry(0.036, 10, 10);
    const packetGeo = new THREE.SphereGeometry(0.028, 8, 8);

    // Soft geometric 3-part crystal accent
    const crystalCoreGeo = new THREE.OctahedronGeometry(0.16, 0);
    const crystalCageGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(0.28, 0.28, 0.28));
    const crystalCollarGeo = new THREE.TorusGeometry(0.22, 0.008, 8, 28);

    const innerMat = new THREE.MeshStandardMaterial({
      color: '#F4F5F7',
      roughness: 0.35,
      metalness: 0.15,
      transparent: true,
      opacity: 0.65,
    });
    const wireMat = new THREE.MeshBasicMaterial({
      color: '#94A3B8',
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const ringMat = new THREE.MeshStandardMaterial({
      color: '#E91E36',
      emissive: '#E91E36',
      emissiveIntensity: 0.35,
      roughness: 0.25,
      metalness: 0.6,
    });
    const nodeMat = new THREE.MeshStandardMaterial({
      color: '#E91E36',
      emissive: '#E91E36',
      emissiveIntensity: 0.45,
      roughness: 0.2,
      metalness: 0.4,
    });
    const packetMat = new THREE.MeshBasicMaterial({
      color: '#151515',
    });
    const arcMat = new THREE.MeshBasicMaterial({
      color: '#E91E36',
      transparent: true,
      opacity: 0.45,
    });
    const crystalCoreMat = new THREE.MeshStandardMaterial({
      color: '#E91E36',
      emissive: '#E91E36',
      emissiveIntensity: 0.25,
      roughness: 0.2,
      metalness: 0.75,
    });
    const crystalCageMat = new THREE.LineBasicMaterial({
      color: '#64748B',
      transparent: true,
      opacity: 0.55,
    });

    const nodePositions = fibonacciSpherePoints(nodeCount, radius * 1.01);
    const arcCurves: THREE.QuadraticBezierCurve3[] = [];
    const arcGeos: THREE.TubeGeometry[] = [];

    for (let i = 0; i < arcCount; i++) {
      const a = nodePositions[i % nodePositions.length];
      const b = nodePositions[(i * 4 + 5) % nodePositions.length];
      _vecA.copy(a).add(b).multiplyScalar(0.5);
      _vecA.normalize().multiplyScalar(radius * 1.22);
      const curve = new THREE.QuadraticBezierCurve3(
        a.clone(),
        _vecA.clone(),
        b.clone()
      );
      arcCurves.push(curve);
      arcGeos.push(new THREE.TubeGeometry(curve, 24, 0.007, 6, false));
    }

    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const s1 = Math.sin(i * 13.7) * 43758.5;
      const s2 = Math.sin(i * 39.1) * 23421.6;
      const s3 = Math.sin(i * 71.9) * 19283.4;
      pPositions[i * 3] = ((s1 - Math.floor(s1)) - 0.5) * 6.5;
      pPositions[i * 3 + 1] = ((s2 - Math.floor(s2)) - 0.5) * 5.2;
      pPositions[i * 3 + 2] = ((s3 - Math.floor(s3)) - 0.5) * 3.2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(pPositions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: '#E91E36',
      size: 0.045,
      transparent: true,
      opacity: 0.48,
      sizeAttenuation: true,
      depthWrite: false,
    });

    return {
      innerGeo,
      wireGeo,
      ringGeo,
      nodeGeo,
      packetGeo,
      crystalCoreGeo,
      crystalCageGeo,
      crystalCollarGeo,
      innerMat,
      wireMat,
      ringMat,
      nodeMat,
      packetMat,
      arcMat,
      crystalCoreMat,
      crystalCageMat,
      nodePositions,
      arcCurves,
      arcGeos,
      particleGeo,
      particleMat,
    };
  }, [arcCount, nodeCount, particleCount]);

  useEffect(() => {
    const mesh = nodesRef.current;
    if (!mesh) return;
    resources.nodePositions.forEach((pos, idx) => {
      _dummy.position.copy(pos);
      _dummy.scale.setScalar(0.85 + (idx % 3) * 0.18);
      _dummy.updateMatrix();
      mesh.setMatrixAt(idx, _dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [resources.nodePositions]);

  useEffect(() => {
    return () => {
      resources.innerGeo.dispose();
      resources.wireGeo.dispose();
      resources.ringGeo.dispose();
      resources.nodeGeo.dispose();
      resources.packetGeo.dispose();
      resources.crystalCoreGeo.dispose();
      resources.crystalCageGeo.dispose();
      resources.crystalCollarGeo.dispose();
      resources.innerMat.dispose();
      resources.wireMat.dispose();
      resources.ringMat.dispose();
      resources.nodeMat.dispose();
      resources.packetMat.dispose();
      resources.arcMat.dispose();
      resources.crystalCoreMat.dispose();
      resources.crystalCageMat.dispose();
      resources.arcGeos.forEach((g) => g.dispose());
      resources.particleGeo.dispose();
      resources.particleMat.dispose();
    };
  }, [resources]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const motion = motionRef.current;

    if (rootRef.current) {
      rootRef.current.position.x = THREE.MathUtils.damp(
        rootRef.current.position.x,
        motion.pointerX * 0.25,
        4,
        dt
      );
      rootRef.current.position.y = THREE.MathUtils.damp(
        rootRef.current.position.y,
        motion.pointerY * 0.18,
        4,
        dt
      );
    }

    if (spinRef.current) {
      const autoSpin = reducedMotion ? 0 : t * 0.16;
      const scrollSpin = motion.scrollProgress * Math.PI * 0.9;
      spinRef.current.rotation.y = THREE.MathUtils.damp(
        spinRef.current.rotation.y,
        autoSpin + scrollSpin + motion.pointerX * 0.3,
        4,
        dt
      );
      spinRef.current.rotation.x = THREE.MathUtils.damp(
        spinRef.current.rotation.x,
        0.16 - motion.pointerY * 0.22,
        4,
        dt
      );
    }

    if (!reducedMotion) {
      if (ringRef.current) {
        ringRef.current.rotation.z += dt * 0.22;
      }
      if (particlesRef.current) {
        particlesRef.current.rotation.y += dt * 0.04;
      }
      if (crystalRef.current) {
        crystalRef.current.position.y = 1.25 + Math.sin(t * 1.1) * 0.12;
        crystalRef.current.rotation.y += dt * 0.5;
        crystalRef.current.rotation.x += dt * 0.25;
      }
      const packets = packetsRef.current;
      if (packets) {
        for (let i = 0; i < resources.arcCurves.length; i++) {
          const p = (t * (0.25 + (i % 3) * 0.08) + i * 0.28) % 1;
          resources.arcCurves[i].getPointAt(p, _vecB);
          _dummy.position.copy(_vecB);
          _dummy.scale.setScalar(1);
          _dummy.updateMatrix();
          packets.setMatrixAt(i, _dummy.matrix);
        }
        packets.instanceMatrix.needsUpdate = true;
      }
    }
  });

  return (
    <group ref={rootRef}>
      <group ref={spinRef}>
        <mesh geometry={resources.innerGeo} material={resources.innerMat} />
        <mesh geometry={resources.wireGeo} material={resources.wireMat} />
        <instancedMesh
          ref={nodesRef}
          args={[resources.nodeGeo, resources.nodeMat, nodeCount]}
        />
        {resources.arcGeos.map((geo, i) => (
          <mesh key={i} geometry={geo} material={resources.arcMat} />
        ))}
        <instancedMesh
          ref={packetsRef}
          args={[resources.packetGeo, resources.packetMat, arcCount]}
          frustumCulled={false}
        />
      </group>

      <mesh
        ref={ringRef}
        geometry={resources.ringGeo}
        material={resources.ringMat}
        rotation={[Math.PI * 0.36, Math.PI * 0.12, 0]}
      />

      <group ref={crystalRef} position={[-1.75, 1.25, 0.3]}>
        <mesh
          geometry={resources.crystalCoreGeo}
          material={resources.crystalCoreMat}
        />
        <lineSegments
          geometry={resources.crystalCageGeo}
          material={resources.crystalCageMat}
        />
        <mesh
          geometry={resources.crystalCollarGeo}
          material={resources.ringMat}
          rotation={[Math.PI / 2, 0, 0]}
        />
      </group>

      <points
        ref={particlesRef}
        geometry={resources.particleGeo}
        material={resources.particleMat}
      />
    </group>
  );
}

export default function HeroCyberGlobe3D({
  motionRef,
  deviceTier,
  isSoftwareGl,
  reducedMotion,
}: HeroCyberGlobe3DProps) {
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return <StaticCyberFallback />;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <Canvas
        dpr={isSoftwareGl ? 1 : [1, 1.6]}
        camera={{ position: [0, 0, 4.9], fov: 44, near: 0.1, far: 30 }}
        gl={{
          antialias: !isSoftwareGl,
          powerPreference: 'high-performance',
          alpha: true,
        }}
        onCreated={({ gl }) => {
          gl.outputColorSpace = THREE.SRGBColorSpace;
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.setClearAlpha(0);
        }}
      >
        <StudioSetup
          onContextLost={() => setContextLost(true)}
          onContextRestored={() => setContextLost(false)}
        />
        <hemisphereLight args={['#FFFFFF', '#CBD5E1', 0.85]} />
        <directionalLight position={[4, 5, 5]} intensity={1.1} color="#FFFFFF" />
        <pointLight
          position={[-3, -2, 3]}
          intensity={0.9}
          distance={12}
          color="#E91E36"
        />

        <SubtleEditorialGlobe
          motionRef={motionRef}
          deviceTier={deviceTier}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
