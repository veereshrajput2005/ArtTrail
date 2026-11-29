import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

const palettes = {
  gallery: { primary: '#4557E8', secondary: '#F07855', highlight: '#D5E96D', stone: '#D9D2C4' },
  studio: { primary: '#E87552', secondary: '#4557E8', highlight: '#D5E96D', stone: '#D9D2C4' },
  atelier: { primary: '#4557E8', secondary: '#D5E96D', highlight: '#F07855', stone: '#D9D2C4' },
  curator: { primary: '#D5E96D', secondary: '#4557E8', highlight: '#F07855', stone: '#D9D2C4' },
  auth: { primary: '#4557E8', secondary: '#F07855', highlight: '#D5E96D', stone: '#D9D2C4' },
  detail: { primary: '#F07855', secondary: '#4557E8', highlight: '#D5E96D', stone: '#D9D2C4' },
};

function Sculpture({ mood, palette }) {
  const group = useRef();
  const orb = useRef();
  const ring = useRef();
  const block = useRef();
  const reduceMotion = useRef(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => { reduceMotion.current = query.matches; };
    update();
    query.addEventListener?.('change', update);
    return () => query.removeEventListener?.('change', update);
  }, []);
  useFrame((state, delta) => {
    if (!group.current || reduceMotion.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, Math.sin(t * 0.22) * 0.22, 2, delta);
    group.current.position.y = Math.sin(t * 0.7) * 0.055;
    if (orb.current) orb.current.rotation.x += delta * 0.18;
    if (ring.current) ring.current.rotation.z = Math.sin(t * 0.35) * 0.13;
    if (block.current) block.current.rotation.y = t * 0.12;
  });

  return (
    <group ref={group}>
      <mesh position={[0, -1.12, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.02, 1.14, 0.22, 64]} />
        <meshStandardMaterial color="#E4DED1" roughness={0.38} metalness={0.08} />
      </mesh>
      <mesh position={[0, -0.98, 0]}>
        <cylinderGeometry args={[0.76, 0.86, 0.08, 64]} />
        <meshStandardMaterial color={palette.stone} roughness={0.32} metalness={0.16} />
      </mesh>
      <Float speed={1.1} rotationIntensity={0.14} floatIntensity={0.18}>
        <mesh ref={orb} position={[0.06, 0.12, 0.08]} castShadow>
          {mood === 'atelier' ? <icosahedronGeometry args={[0.78, 1]} /> : <dodecahedronGeometry args={[0.78, 1]} />}
          <meshPhysicalMaterial color={palette.primary} roughness={0.22} metalness={0.18} clearcoat={0.8} clearcoatRoughness={0.16} />
        </mesh>
      </Float>
      <mesh ref={ring} rotation={[0.72, 0.15, 0.2]} position={[0.12, 0.1, 0]}>
        <torusGeometry args={[1.02, 0.055, 18, 120]} />
        <meshStandardMaterial color={palette.secondary} metalness={0.62} roughness={0.24} />
      </mesh>
      <mesh position={[-0.75, 0.92, -0.12]} rotation={[0.1, 0.18, -0.28]}>
        <torusGeometry args={[0.34, 0.055, 16, 80]} />
        <meshStandardMaterial color={palette.highlight} metalness={0.34} roughness={0.3} />
      </mesh>
      <mesh ref={block} position={[0.9, -0.2, -0.18]} rotation={[0.3, 0.15, 0.1]} castShadow>
        <boxGeometry args={[0.48, 0.48, 0.48]} />
        <meshStandardMaterial color={palette.stone} roughness={0.38} metalness={0.08} />
      </mesh>
      <mesh position={[0, -1.26, 0]}>
        <cylinderGeometry args={[1.05, 1.05, 0.035, 64]} />
        <meshStandardMaterial color={palette.primary} roughness={0.3} metalness={0.4} />
      </mesh>
    </group>
  );
}

function Easel({ palette }) {
  return (
    <group position={[0.98, -0.1, 0.18]} rotation={[0, -0.16, 0]}>
      <mesh position={[0, 0.3, -0.18]} rotation={[0.08, 0, 0]}>
        <boxGeometry args={[0.96, 1.18, 0.1]} />
        <meshStandardMaterial color="#B9A98E" roughness={0.76} />
      </mesh>
      <mesh position={[0, 0.3, -0.11]}>
        <boxGeometry args={[0.82, 1.04, 0.04]} />
        <meshStandardMaterial color={palette.primary} roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.75, -0.2]} rotation={[0.1, 0, 0]}>
        <boxGeometry args={[0.08, 1.62, 0.08]} />
        <meshStandardMaterial color="#806F58" roughness={0.7} />
      </mesh>
      <mesh position={[-0.48, -0.4, -0.12]} rotation={[0, 0, -0.13]}>
        <boxGeometry args={[0.06, 1.5, 0.06]} />
        <meshStandardMaterial color="#806F58" roughness={0.7} />
      </mesh>
      <mesh position={[0.48, -0.4, -0.12]} rotation={[0, 0, 0.13]}>
        <boxGeometry args={[0.06, 1.5, 0.06]} />
        <meshStandardMaterial color="#806F58" roughness={0.7} />
      </mesh>
    </group>
  );
}

function GalleryArch({ palette }) {
  return (
    <group position={[-0.65, 0.04, -0.34]}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[1.12, 0.09, 18, 100, Math.PI]} />
        <meshStandardMaterial color="#D5CCBC" roughness={0.43} />
      </mesh>
      <mesh position={[-1.12, -0.63, 0]}>
        <boxGeometry args={[0.18, 1.26, 0.2]} />
        <meshStandardMaterial color="#D5CCBC" roughness={0.43} />
      </mesh>
      <mesh position={[1.12, -0.63, 0]}>
        <boxGeometry args={[0.18, 1.26, 0.2]} />
        <meshStandardMaterial color="#D5CCBC" roughness={0.43} />
      </mesh>
      <mesh position={[0, -0.1, -0.22]}>
        <boxGeometry args={[1.64, 1.1, 0.07]} />
        <meshStandardMaterial color={palette.primary} roughness={0.36} />
      </mesh>
      <mesh position={[0.05, -0.1, -0.16]}>
        <boxGeometry args={[1.32, 0.84, 0.035]} />
        <meshStandardMaterial color={palette.secondary} roughness={0.35} />
      </mesh>
    </group>
  );
}

function SceneObjects({ mood, palette }) {
  return (
    <>
      <color attach="background" args={['#EEEAE1']} />
      <fog attach="fog" args={['#EEEAE1', 7, 14]} />
      <ambientLight intensity={1.05} color="#FFF9EF" />
      <hemisphereLight args={['#FFF8EE', '#A69A88', 0.72]} />
      <directionalLight castShadow position={[3, 5, 4]} intensity={2.15} color="#FFF3D9" shadow-mapSize={[1024, 1024]} />
      <pointLight position={[-3, 2, 2]} intensity={18} color={palette.secondary} distance={8} />
      <pointLight position={[2.4, 1, -2]} intensity={20} color={palette.primary} distance={8} />
      <mesh position={[0, -1.43, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[4.5, 80]} />
        <meshStandardMaterial color="#E7E1D6" roughness={0.86} />
      </mesh>
      {mood === 'atelier' ? <Easel palette={palette} /> : mood === 'gallery' || mood === 'detail' ? <GalleryArch palette={palette} /> : null}
      <Sculpture mood={mood} palette={palette} />
      <Environment preset="studio" environmentIntensity={0.52} />
    </>
  );
}

export default function ImmersiveScene({ mood = 'gallery', className = '' }) {
  const palette = useMemo(() => palettes[mood] || palettes.gallery, [mood]);
  const [webglSupported, setWebglSupported] = useState(null);
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      const supported = Boolean(context);
      context?.getExtension('WEBGL_lose_context')?.loseContext();
      setWebglSupported(supported);
    } catch { setWebglSupported(false); }
  }, []);
  return (
    <div className={`immersive-scene ${className}`} aria-label={`Decorative ${mood} sculpture`}>
      {webglSupported ? <Canvas shadows camera={{ position: [0, 0.4, 5.8], fov: 39 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}>
        <Suspense fallback={null}>
          <SceneObjects mood={mood} palette={palette} />
        </Suspense>
      </Canvas> : <div className={`scene-fallback scene-fallback-${mood}`} aria-hidden="true"><span /><i /><b /></div>}
      <span className="scene-index">ARTTRAIL / OBJECT STUDY 0{Object.keys(palettes).indexOf(mood) + 1}</span>
    </div>
  );
}
