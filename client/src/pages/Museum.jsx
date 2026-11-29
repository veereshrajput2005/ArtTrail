import { Suspense, useEffect, useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Html, OrbitControls, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { ArrowLeft, ArrowUpRight, Expand, Rotate3D, ZoomIn, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../api';

const demoArt = [
  { _id: 'demo-1', title: 'Quiet Geometry', category: 'Abstract', medium: 'Digital', artist: { name: 'Mira Sen' }, image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=1200&q=88', description: 'A study in balance, color and the spaces between forms.' },
  { _id: 'demo-2', title: 'A Study in Stillness', category: 'Painting', medium: 'Oil on canvas', artist: { name: 'Aarav Mehta' }, image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1200&q=88', description: 'A quiet arrangement of color, memory and natural forms.' },
  { _id: 'demo-3', title: 'The Shape of Memory', category: 'Mixed media', medium: 'Mixed media', artist: { name: 'Ira Kapoor' }, image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=1200&q=88', description: 'An imagined landscape assembled from fragments of memory.' },
  { _id: 'demo-4', title: 'After the Rain', category: 'Photography', medium: 'Photography', artist: { name: 'Devika Rao' }, image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1200&q=88', description: 'The studio after the work is done.' },
  { _id: 'demo-5', title: 'Soft Monument', category: 'Sculpture', medium: '3D study', artist: { name: 'Kabir Sethi' }, image: 'https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?w=1200&q=88', description: 'A monumental shape softened by light.' },
  { _id: 'demo-6', title: 'Notes from the Garden', category: 'Painting', medium: 'Acrylic', artist: { name: 'Anaya Bose' }, image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=1200&q=88', description: 'An expressive collection of organic marks and gestures.' },
  { _id: 'demo-7', title: 'Blue Hour', category: 'Digital', medium: 'Digital illustration', artist: { name: 'Rohan Malik' }, image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=1200&q=88', description: 'A color study inspired by the last light of day.' },
  { _id: 'demo-8', title: 'A Place to Begin', category: 'Abstract', medium: 'Mixed media', artist: { name: 'Tara Iyer' }, image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=1200&q=88', description: 'A beginning, left deliberately unfinished.' },
];

const brass = new THREE.MeshPhysicalMaterial({ color: '#4557e8', metalness: 0.78, roughness: 0.27, clearcoat: 0.42 });
const frameBlack = new THREE.MeshStandardMaterial({ color: '#262622', roughness: 0.34, metalness: 0.22 });
const wallMaterial = new THREE.MeshStandardMaterial({ color: '#E7E1D7', roughness: 0.88, metalness: 0.02 });
const panelMaterial = new THREE.MeshStandardMaterial({ color: '#DDD7CC', roughness: 0.86, metalness: 0.025 });
const floorMaterial = new THREE.MeshPhysicalMaterial({ color: '#D7D0C4', roughness: 0.33, metalness: 0.12, clearcoat: 0.36, clearcoatRoughness: 0.32 });
const matMaterial = new THREE.MeshStandardMaterial({ color: '#F8F5EE', roughness: 0.84 });

function ArtworkFrame({ artwork, position, rotation, selected, onSelect, width = 1.48 }) {
  const texture = useTexture(artwork.image);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const height = width * 1.24;

  return (
    <group
      position={position}
      rotation={rotation}
      onClick={(event) => { event.stopPropagation(); onSelect(artwork); }}
      onPointerOver={(event) => { event.stopPropagation(); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { document.body.style.cursor = ''; }}
    >
      {/* Deep shadow frame, warm mat board and a fine brass reveal. */}
      <mesh position={[0, 0, -0.105]} castShadow receiveShadow>
        <boxGeometry args={[width + 0.20, height + 0.20, 0.20]} />
        <meshStandardMaterial color={selected ? '#4557E8' : '#B9AE9B'} metalness={0.74} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.012]} castShadow>
        <boxGeometry args={[width + 0.105, height + 0.105, 0.055]} />
        <primitive object={frameBlack} attach="material" />
      </mesh>
      <mesh position={[0, 0, 0.046]}>
        <planeGeometry args={[width + 0.015, height + 0.015]} />
        <primitive object={matMaterial} attach="material" />
      </mesh>
      <mesh position={[0, 0, 0.055]}>
        <planeGeometry args={[width - 0.105, height - 0.105]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      {/* A subtle glazed surface gives the canvas a finished, protected presentation. */}
      <mesh position={[0, 0, 0.059]}>
        <planeGeometry args={[width - 0.105, height - 0.105]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.035} roughness={0.18} metalness={0.04} clearcoat={0.8} depthWrite={false} />
      </mesh>
      <group position={[0, height / 2 + 0.23, 0.025]}>
        <mesh position={[0, 0.025, 0]}>
          <boxGeometry args={[width * 0.54, 0.035, 0.095]} />
          <primitive object={brass} attach="material" />
        </mesh>
        <pointLight position={[0, -0.02, 0.38]} color="#F07855" intensity={3.2} distance={3.8} decay={2} />
      </group>
      <Html position={[0, -height / 2 - 0.27, 0.04]} center distanceFactor={11}>
        <div className={`museum-art-label ${selected ? 'is-selected' : ''}`}>
          <span>{artwork.title}</span>
          <small>{artwork.artist?.name || 'ArtTrail artist'}</small>
        </div>
      </Html>
    </group>
  );
}

function GalleryArchitecture({ width, depth, height }) {
  const backStrips = Array.from({ length: 7 }, (_, index) => -width / 2 + 1.7 + index * (width - 3.4) / 6);
  const sideStrips = Array.from({ length: 5 }, (_, index) => -depth / 2 + 1.4 + index * (depth - 2.8) / 4);
  return (
    <group>
      {/* Open-front, rectangular gallery with recessed architectural bays. */}
      <mesh position={[0, -0.16, 0]} receiveShadow>
        <boxGeometry args={[width + 0.5, 0.32, depth + 0.5]} />
        <primitive object={floorMaterial} attach="material" />
      </mesh>
      <mesh position={[0, height / 2, -depth / 2]} receiveShadow>
        <boxGeometry args={[width, height, 0.36]} />
        <primitive object={wallMaterial} attach="material" />
      </mesh>
      <mesh position={[-width / 2, height / 2, 0]} receiveShadow>
        <boxGeometry args={[0.36, height, depth]} />
        <primitive object={wallMaterial} attach="material" />
      </mesh>
      <mesh position={[width / 2, height / 2, 0]} receiveShadow>
        <boxGeometry args={[0.36, height, depth]} />
        <primitive object={wallMaterial} attach="material" />
      </mesh>

      {/* Deep inset panels create wall rhythm without competing with the works. */}
      {backStrips.map((x, index) => (
        <group key={`back-panel-${index}`} position={[x, height / 2, -depth / 2 + 0.19]}>
          <mesh>
            <boxGeometry args={[0.026, height - 0.9, 0.035]} />
            <primitive object={brass} attach="material" />
          </mesh>
        </group>
      ))}
      {[-1, 1].flatMap((side) => sideStrips.map((z, index) => (
        <mesh key={`side-panel-${side}-${index}`} position={[side * (width / 2 - 0.19), height / 2, z]}>
          <boxGeometry args={[0.035, height - 0.9, 0.026]} />
          <primitive object={brass} attach="material" />
        </mesh>
      )))}

      {/* Continuous baseboard, cornice and restrained ceiling coves. */}
      <mesh position={[0, 0.22, -depth / 2 + 0.23]}>
        <boxGeometry args={[width - 0.3, 0.19, 0.16]} />
        <meshStandardMaterial color="#C8C0B3" metalness={0.16} roughness={0.4} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={`side-base-${side}`} position={[side * (width / 2 - 0.23), 0.22, 0]}>
          <boxGeometry args={[0.16, 0.19, depth - 0.3]} />
          <meshStandardMaterial color="#C8C0B3" metalness={0.16} roughness={0.4} />
        </mesh>
      ))}
      <mesh position={[0, height - 0.08, -depth / 2 + 0.16]}>
        <boxGeometry args={[width, 0.15, 0.22]} />
        <meshStandardMaterial color="#11130f" roughness={0.42} />
      </mesh>
      <mesh position={[-width / 2 + 0.16, height - 0.1, 0]}>
        <boxGeometry args={[0.18, 0.14, depth]} />
        <meshStandardMaterial color="#11130f" roughness={0.42} />
      </mesh>
      <mesh position={[width / 2 - 0.16, height - 0.1, 0]}>
        <boxGeometry args={[0.18, 0.14, depth]} />
        <meshStandardMaterial color="#11130f" roughness={0.42} />
      </mesh>
      <mesh position={[0, height - 0.18, -depth / 2 + 0.31]}>
        <boxGeometry args={[width - 1, 0.045, 0.07]} />
        <meshStandardMaterial color="#4557E8" emissive="#4557E8" emissiveIntensity={0.55} metalness={0.6} roughness={0.3} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={`cove-${side}`} position={[side * (width / 2 - 0.31), height - 0.18, 0]}>
          <boxGeometry args={[0.07, 0.045, depth - 1]} />
          <meshStandardMaterial color="#4557E8" emissive="#4557E8" emissiveIntensity={0.48} metalness={0.6} roughness={0.3} />
        </mesh>
      ))}

      {/* Floor reveals and a restrained central circulation line. */}
      <mesh position={[0, 0.006, 0]}>
        <boxGeometry args={[0.018, 0.012, depth - 1.2]} />
        <primitive object={brass} attach="material" />
      </mesh>
      <mesh position={[0, 0.007, 0]}>
        <boxGeometry args={[width - 1.2, 0.012, 0.018]} />
        <primitive object={brass} attach="material" />
      </mesh>

      <ambientLight intensity={0.72} color="#e4ddce" />
      <hemisphereLight args={['#f1e7d3', '#11130f', 0.72]} />
      <directionalLight position={[0, height + 3, 4]} intensity={1.2} color="#FFF4E2" />
      <pointLight position={[0, height - 0.7, -depth / 2 + 2]} intensity={15} distance={width * 1.15} color="#F1C9B5" />
      <pointLight position={[-width / 2 + 1.2, height - 0.8, 0]} intensity={9} distance={depth} color="#9DA7EE" />
      <pointLight position={[width / 2 - 1.2, height - 0.8, 0]} intensity={9} distance={depth} color="#9DA7EE" />
    </group>
  );
}

function buildPlacements(artworks, room) {
  const total = artworks.length;
  const backCount = Math.ceil(total * 0.56);
  const sideCount = total - backCount;
  const leftCount = Math.ceil(sideCount / 2);
  const rightCount = sideCount - leftCount;
  const groups = [
    { items: artworks.slice(0, backCount), wall: 'back', length: room.width - 4, maxPerRow: 7 },
    { items: artworks.slice(backCount, backCount + leftCount), wall: 'left', length: room.depth - 4, maxPerRow: 5 },
    { items: artworks.slice(backCount + leftCount), wall: 'right', length: room.depth - 4, maxPerRow: 5 },
  ];
  const placements = [];
  groups.forEach(({ items, wall, length, maxPerRow }) => {
    if (!items.length) return;
    const perRow = Math.min(items.length, maxPerRow);
    items.forEach((artwork, index) => {
      const row = Math.floor(index / perRow);
      const column = index % perRow;
      const rowCount = Math.min(perRow, items.length - row * perRow);
      const gap = length / (rowCount + 1);
      const offset = (column + 1 - (rowCount + 1) / 2) * gap;
      const y = 2.55 + row * 2.38;
      if (wall === 'back') placements.push({ artwork, position: [offset, y, -room.depth / 2 + 0.24], rotation: [0, 0, 0] });
      if (wall === 'left') placements.push({ artwork, position: [-room.width / 2 + 0.24, y, offset], rotation: [0, Math.PI / 2, 0] });
      if (wall === 'right') placements.push({ artwork, position: [room.width / 2 - 0.24, y, offset], rotation: [0, -Math.PI / 2, 0] });
    });
  });
  return placements;
}

function GalleryRoom({ artworks, selected, onSelect, room }) {
  const placements = useMemo(() => buildPlacements(artworks, room), [artworks, room]);
  return (
    <group>
      <GalleryArchitecture width={room.width} depth={room.depth} height={room.height} />
      {placements.map((placement) => (
        <ArtworkFrame
          key={placement.artwork._id}
          {...placement}
          selected={selected?._id === placement.artwork._id}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}

function MuseumScene({ artworks, selected, onSelect, room }) {
  return (
    <>
      <color attach="background" args={['#EEEAE1']} />
      <fog attach="fog" args={['#EEEAE1', room.depth * 0.85, room.width * 2.2]} />
      <GalleryRoom artworks={artworks} selected={selected} onSelect={onSelect} room={room} />
      <Environment preset="studio" environmentIntensity={0.42} />
      <OrbitControls
        makeDefault
        target={[0, 2.45, -1.5]}
        enablePan={false}
        enableDamping
        dampingFactor={0.075}
        minDistance={8.5}
        maxDistance={27}
        minPolarAngle={0.82}
        maxPolarAngle={1.62}
      />
    </>
  );
}

function MuseumLoader() {
  return <Html center><div className="museum-loader-premium"><span /> PREPARING THE EXHIBITION</div></Html>;
}

export default function Museum() {
  const [artworks, setArtworks] = useState(demoArt);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(null);
  const [fullView, setFullView] = useState(false);
  const [showGuide, setShowGuide] = useState(null);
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

  useEffect(() => {
    api.get('/artworks', { params: { all: 'true' } })
      .then((response) => {
        if (Array.isArray(response.data) && response.data.length) setArtworks(response.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!fullView) return undefined;
    const closeOnEscape = (event) => { if (event.key === 'Escape') setFullView(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [fullView]);

  const room = useMemo(() => {
    const total = Math.max(artworks.length, 1);
    const backCount = Math.ceil(total * 0.56);
    const sideCount = Math.ceil((total - backCount) / 2);
    const backRows = Math.ceil(backCount / 7);
    const sideRows = Math.ceil(sideCount / 5);
    return {
      width: 21,
      depth: 18,
      height: Math.max(6.5, 2.55 + Math.max(backRows, sideRows, 1) * 2.38 + 1.15),
    };
  }, [artworks.length]);

  const demoMode = artworks.every((work) => String(work._id).startsWith('demo-'));

  return (
    <div className="museum-page museum-page-premium page-wrap">
      <div className="museum-heading museum-heading-premium">
        <div>
          <span className="eyebrow">ARTTRAIL / THE PERMANENT COLLECTION</span>
          <h1>Art, given<br /><span>room to breathe.</span></h1>
          <p>A quiet, architectural exhibition space. Explore the walls, pause with a canvas and discover the artist behind it.</p>
        </div>
        <div className="museum-heading-mark"><span>01</span><small>THE GALLERIES</small></div>
      </div>

      <div className="museum-meta-bar">
        <span><i /> {loading ? 'Preparing the collection' : `${artworks.length} ${demoMode ? 'preview works' : 'approved works'} on display`}</span>
        <span><Rotate3D size={14} /> DRAG TO EXPLORE <ZoomIn size={14} /> SCROLL TO ZOOM</span>
      </div>

      <div className="museum-stage-premium">
        {webglSupported ? <Canvas
          shadows
          camera={{ position: [0, 3.25, 15.5], fov: 42, near: 0.1, far: 100 }}
          onCreated={({ camera }) => camera.lookAt(0, 2.45, -1.5)}
          dpr={[1, 1.4]}
          gl={{ antialias: true, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.12 }}
        >
          <Suspense fallback={<MuseumLoader />}>
            <MuseumScene artworks={artworks} selected={selected} onSelect={setSelected} room={room} />
          </Suspense>
        </Canvas> : <div className="museum-2d-fallback"><div className="museum-fallback-heading"><span>THE COLLECTION, IN TWO DIMENSIONS</span><p>WebGL is unavailable on this device. You can still browse every approved artwork below.</p></div><div className="museum-fallback-grid">{artworks.slice(0, 8).map((work) => <button key={work._id} onClick={() => setSelected(work)}><img src={work.image} alt={work.title} /><span>{work.title}<small>{work.artist?.name || 'ArtTrail artist'}</small></span></button>)}</div></div>}
        <div className="museum-stage-grain" aria-hidden="true" />
        <div className="museum-stage-corner museum-stage-corner-left"><span>ARTTRAIL / EXHIBITION 001</span><small>THE PERMANENT COLLECTION</small></div>
        <div className="museum-stage-corner museum-stage-corner-right"><span>360°</span><small>AN OPEN MUSEUM</small></div>
        {showGuide && !selected && (
          <div className="museum-guide">
            <button onClick={() => setShowGuide(false)} aria-label="Dismiss guide"><X size={13} /></button>
            <span className="eyebrow">TAKE YOUR TIME</span>
            <p>Drag to look around the exhibition. Scroll to move closer. Select any canvas to discover its story.</p>
          </div>
        )}
      </div>

      {selected && (
        <section className="museum-selected-premium" aria-live="polite">
          <div className="museum-selected-image"><img src={selected.image} alt={selected.title} /></div>
          <div className="museum-selected-copy">
            <span className="eyebrow">{selected.category || 'ARTWORK'} · {selected.medium || 'MIXED MEDIA'}</span>
            <h2>{selected.title}</h2>
            <p className="museum-artist-name">by {selected.artist?.name || 'ArtTrail artist'}</p>
            <p className="museum-description">{selected.description || 'A work from the ArtTrail creative community.'}</p>
            <div className="museum-selected-actions">
              <button className="button button-primary" onClick={() => setFullView(true)}><Expand size={15} /> View artwork</button>
              <Link className="text-link" to={selected._id?.startsWith('demo-') ? '/gallery' : `/artwork/${selected._id}`}>Meet the work <ArrowUpRight size={15} /></Link>
            </div>
          </div>
          <button className="museum-close-premium" onClick={() => setSelected(null)} aria-label="Close artwork details"><X size={18} /></button>
        </section>
      )}

      <div className="museum-footer-note">
        <span>{demoMode ? 'PREVIEW EXHIBITION / SAMPLE ARTWORKS ARE SHOWN UNTIL APPROVED WORKS ARE ADDED.' : 'ONLY CURATOR APPROVED ARTWORKS ARE DISPLAYED IN THE MUSEUM.'}</span>
        <Link to="/gallery">Explore the complete collection <ArrowUpRight size={14} /></Link>
      </div>
      <div className="museum-back"><Link to="/" className="text-link"><ArrowLeft size={15} /> Return to ArtTrail</Link></div>

      {fullView && selected && (
        <div className="art-fullscreen" role="dialog" aria-modal="true" aria-label={`${selected.title} full artwork`} onClick={() => setFullView(false)}>
          <button aria-label="Close full screen" onClick={() => setFullView(false)}><X size={28} /></button>
          <img src={selected.image} alt={selected.title} onClick={(event) => event.stopPropagation()} />
          <div><strong>{selected.title}</strong><span>by {selected.artist?.name || 'ArtTrail artist'}</span></div>
        </div>
      )}
    </div>
  );
}
