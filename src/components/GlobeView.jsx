import { useRef, useMemo, useEffect, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';

/* -------- Earth -------- */
function Earth() {
  const ref = useRef();
  const wireRef = useRef();
  const geo = useMemo(() => new THREE.SphereGeometry(2, 80, 80), []);

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.04;
    if (wireRef.current) wireRef.current.rotation.y += dt * 0.04;
  });

  // Generate continent-like patches with vertex colors
  const surfaceGeo = useMemo(() => {
    const g = new THREE.SphereGeometry(2, 80, 80);
    const colors = [];
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const noise = Math.sin(x * 3) * Math.cos(z * 2.5) * Math.sin(y * 4);
      if (noise > 0.15) {
        colors.push(0.06, 0.22, 0.15); // land - dark green/teal
      } else {
        colors.push(0.04, 0.08, 0.2); // ocean - deep blue
      }
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    return g;
  }, []);

  return (
    <group>
      <mesh ref={ref} geometry={surfaceGeo}>
        <meshStandardMaterial vertexColors roughness={0.9} metalness={0.1} />
      </mesh>
      <mesh ref={wireRef} geometry={geo}>
        <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.04} />
      </mesh>
      {/* Atmosphere layers */}
      <mesh scale={1.03}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.04} side={THREE.BackSide} />
      </mesh>
      <mesh scale={1.08}>
        <sphereGeometry args={[2, 48, 48]} />
        <meshBasicMaterial color="#6366f1" transparent opacity={0.02} side={THREE.BackSide} />
      </mesh>
      {/* Grid rings */}
      {[0, Math.PI / 6, -Math.PI / 6, Math.PI / 3, -Math.PI / 3].map((tilt, i) => (
        <mesh key={i} rotation={[Math.PI / 2 + tilt, 0, 0]}>
          <ringGeometry args={[2.01, 2.015, 200]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.06} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

/* -------- Satellites -------- */
function SatelliteMarkers({ satellites, onSelect }) {
  const groupRef = useRef();

  useFrame((_, dt) => {
    if (groupRef.current) groupRef.current.rotation.y += dt * 0.04;
  });

  const markers = useMemo(() => {
    return satellites.map((sat, i) => {
      const phi = (90 - sat.lat) * (Math.PI / 180);
      const theta = (sat.lng + 180) * (Math.PI / 180);
      const r = 2 + (sat.alt || 400) / 2800;
      return {
        ...sat,
        pos: [
          -r * Math.sin(phi) * Math.cos(theta),
          r * Math.cos(phi),
          r * Math.sin(phi) * Math.sin(theta),
        ],
        idx: i,
        isDebris: sat.name?.includes('DEB'),
      };
    });
  }, [satellites]);

  return (
    <group ref={groupRef}>
      {markers.map((m) => (
        <group key={m.idx} position={m.pos} onClick={(e) => { e.stopPropagation(); onSelect?.(m); }}>
          {/* Core dot */}
          <mesh>
            <sphereGeometry args={[0.04, 12, 12]} />
            <meshBasicMaterial color={m.isDebris ? '#f87171' : '#34d399'} />
          </mesh>
          {/* Outer glow */}
          <mesh>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshBasicMaterial color={m.isDebris ? '#f87171' : '#34d399'} transparent opacity={0.15} />
          </mesh>
          {/* Orbit trail ring */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.12, 0.125, 32]} />
            <meshBasicMaterial color={m.isDebris ? '#f87171' : '#34d399'} transparent opacity={0.2} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* -------- Single Debris Piece (3D shape that tumbles) -------- */
function DebrisPiece({ type, radius, angleOffset, inclination, orbitSpeed, tumbleSpeed, scale }) {
  const ref = useRef();
  const angleRef = useRef(angleOffset);

  useFrame((_, dt) => {
    if (!ref.current) return;
    // Orbit around Earth
    angleRef.current += dt * orbitSpeed;
    const a = angleRef.current;
    const x = radius * Math.cos(a);
    const z = radius * Math.sin(a);
    const y = radius * Math.sin(a) * Math.sin(inclination);
    ref.current.position.set(
      x * Math.cos(inclination) - y * Math.sin(inclination) * 0.3,
      radius * Math.sin(a) * Math.sin(inclination),
      z
    );
    // Tumble rotation
    ref.current.rotation.x += dt * tumbleSpeed * 1.3;
    ref.current.rotation.y += dt * tumbleSpeed * 0.9;
    ref.current.rotation.z += dt * tumbleSpeed * 0.7;
  });

  const color = type === 'panel' ? '#8899aa' : type === 'rod' ? '#99aabb' : type === 'cylinder' ? '#7788aa' : '#aabbcc';

  return (
    <group ref={ref} scale={scale}>
      {/* Each type has a different 3D shape */}
      {type === 'panel' && (
        /* Broken solar panel — flat rectangle */
        <mesh>
          <boxGeometry args={[0.12, 0.005, 0.08]} />
          <meshStandardMaterial color="#1a3a5c" metalness={0.8} roughness={0.3} emissive="#0a2040" emissiveIntensity={0.2} />
        </mesh>
      )}
      {type === 'rod' && (
        /* Broken antenna rod — long thin cylinder */
        <mesh>
          <cylinderGeometry args={[0.003, 0.003, 0.15, 6]} />
          <meshStandardMaterial color={color} metalness={0.9} roughness={0.2} />
        </mesh>
      )}
      {type === 'cylinder' && (
        /* Rocket body fragment — short thick cylinder */
        <group>
          <mesh>
            <cylinderGeometry args={[0.025, 0.025, 0.08, 8]} />
            <meshStandardMaterial color="#667788" metalness={0.7} roughness={0.4} />
          </mesh>
          {/* Nozzle cone */}
          <mesh position={[0, -0.05, 0]}>
            <coneGeometry args={[0.028, 0.03, 8]} />
            <meshStandardMaterial color="#556677" metalness={0.6} roughness={0.5} />
          </mesh>
        </group>
      )}
      {type === 'fragment' && (
        /* Irregular fragment — icosahedron (rough rock-like shape) */
        <mesh>
          <icosahedronGeometry args={[0.025, 0]} />
          <meshStandardMaterial color="#8899aa" metalness={0.5} roughness={0.6} />
        </mesh>
      )}
      {type === 'plate' && (
        /* Shielding plate — flat triangle-ish shape */
        <mesh>
          <boxGeometry args={[0.06, 0.003, 0.05]} />
          <meshStandardMaterial color="#9aa5b0" metalness={0.7} roughness={0.35} emissive="#334455" emissiveIntensity={0.1} />
        </mesh>
      )}
      {type === 'satellite' && (
        /* Broken satellite body — box with solar wing */
        <group>
          <mesh>
            <boxGeometry args={[0.04, 0.04, 0.06]} />
            <meshStandardMaterial color="#445566" metalness={0.6} roughness={0.4} />
          </mesh>
          {/* Broken solar wing (only one side) */}
          <mesh position={[0.06, 0, 0]}>
            <boxGeometry args={[0.08, 0.003, 0.04]} />
            <meshStandardMaterial color="#1a2a4a" metalness={0.8} roughness={0.3} emissive="#0a1530" emissiveIntensity={0.3} />
          </mesh>
        </group>
      )}
      {/* Red warning glow for all debris */}
      <mesh>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshBasicMaterial color="#f87171" transparent opacity={0.06} />
      </mesh>
    </group>
  );
}

/* -------- Debris Field (many 3D objects + tiny particle cloud) -------- */
function DebrisField() {
  // Generate different debris objects
  const debrisItems = useMemo(() => {
    const types = ['panel', 'rod', 'cylinder', 'fragment', 'plate', 'satellite', 'fragment', 'rod', 'plate'];
    const items = [];
    for (let i = 0; i < 90; i++) {
      items.push({
        id: i,
        type: types[Math.floor(Math.random() * types.length)],
        radius: 2.15 + Math.random() * 2.6,
        angleOffset: Math.random() * Math.PI * 2,
        inclination: (Math.random() - 0.5) * Math.PI * 0.9,
        orbitSpeed: 0.06 + Math.random() * 0.2,
        tumbleSpeed: 0.5 + Math.random() * 3.5,
        scale: 0.35 + Math.random() * 0.7,
      });
    }
    return items;
  }, []);

  // Also keep tiny particle dust for very small fragments
  const dustRef = useRef();
  const dustCount = 300;
  const dustPositions = useMemo(() => {
    const arr = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = 2.15 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi);
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, []);

  useFrame((_, dt) => { if (dustRef.current) dustRef.current.rotation.y += dt * 0.012; });

  return (
    <group>
      {/* 3D debris objects */}
      {debrisItems.map(d => (
        <DebrisPiece key={d.id} {...d} />
      ))}

      {/* Tiny dust particles */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={dustCount} array={dustPositions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial color="#fb923c" size={0.008} transparent opacity={0.35} sizeAttenuation />
      </points>
    </group>
  );
}

/* -------- Orbit Bands -------- */
function OrbitBands() {
  const bands = [
    { r: 2.25, color: '#38bdf8', opacity: 0.08, label: 'LEO' },
    { r: 3.3, color: '#a78bfa', opacity: 0.05, label: 'MEO' },
    { r: 4.8, color: '#fbbf24', opacity: 0.04, label: 'GEO' },
  ];

  return (
    <>
      {bands.map(b => (
        <group key={b.label}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[b.r - 0.004, b.r + 0.004, 200]} />
            <meshBasicMaterial color={b.color} transparent opacity={b.opacity} side={THREE.DoubleSide} />
          </mesh>
          <mesh rotation={[Math.PI / 2 + 0.5, 0.4, 0]}>
            <ringGeometry args={[b.r - 0.004, b.r + 0.004, 200]} />
            <meshBasicMaterial color={b.color} transparent opacity={b.opacity * 0.5} side={THREE.DoubleSide} />
          </mesh>
          <mesh rotation={[Math.PI / 2 - 0.3, -0.2, 0.3]}>
            <ringGeometry args={[b.r - 0.004, b.r + 0.004, 200]} />
            <meshBasicMaterial color={b.color} transparent opacity={b.opacity * 0.3} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </>
  );
}

/* -------- Camera Setup -------- */
function CameraSetup({ zoomLevel }) {
  const { camera } = useThree();
  useEffect(() => {
    camera.position.set(4.5, 2.5, 4.5);
    camera.lookAt(0, 0, 0);
  }, [camera]);

  useEffect(() => {
    const dist = 7 - zoomLevel * 1.5;
    const target = Math.max(3, Math.min(10, dist));
    camera.position.normalize().multiplyScalar(target);
  }, [zoomLevel, camera]);

  return null;
}

/* -------- Main Component -------- */
export default function GlobeView({ satellites = [], onSelectSatellite, zoomLevel = 2 }) {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <Canvas
        camera={{ fov: 42, near: 0.1, far: 100 }}
        style={{ background: 'transparent' }}
        gl={{ alpha: true, antialias: true }}
      >
        <CameraSetup zoomLevel={zoomLevel} />
        <ambientLight intensity={0.25} />
        <directionalLight position={[5, 3, 5]} intensity={0.7} color="#e0f0ff" />
        <pointLight position={[-5, -3, -5]} intensity={0.15} color="#a78bfa" />
        <pointLight position={[0, 5, 0]} intensity={0.1} color="#38bdf8" />

        <Stars radius={60} depth={60} count={4000} factor={3.5} saturation={0.6} fade speed={0.8} />

        <Earth />
        <SatelliteMarkers satellites={satellites} onSelect={onSelectSatellite} />
        <DebrisField />
        <OrbitBands />

        <OrbitControls
          enableZoom
          enablePan={false}
          minDistance={3}
          maxDistance={14}
          autoRotate
          autoRotateSpeed={0.25}
          enableDamping
          dampingFactor={0.05}
        />
      </Canvas>

      {/* HUD Legend */}
      <div style={{
        position: 'absolute', bottom: 14, left: 14,
        display: 'flex', gap: 14, alignItems: 'center',
      }}>
        {[
          { color: '#34d399', label: 'Active Satellite' },
          { color: '#f87171', label: 'Debris Object' },
          { color: '#8899aa', label: 'Panels / Rods' },
          { color: '#fb923c', label: 'Micro Fragments' },
          { color: '#38bdf8', label: 'LEO' },
          { color: '#a78bfa', label: 'MEO' },
          { color: '#fbbf24', label: 'GEO' },
        ].map(l => (
          <div key={l.label} style={{
            display: 'flex', alignItems: 'center', gap: 5,
            fontSize: 10, color: 'var(--text-muted)',
            fontFamily: 'var(--font-mono)',
          }}>
            <span style={{
              width: 7, height: 7, borderRadius: '50%',
              background: l.color, display: 'inline-block',
              boxShadow: `0 0 6px ${l.color}60`,
            }} />
            {l.label}
          </div>
        ))}
      </div>
    </div>
  );
}
