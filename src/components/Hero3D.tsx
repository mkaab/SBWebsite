"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function BuildingPiece({ type, i, target, size }: any) {
    const ref = useRef<THREE.Mesh>(null!);
    
    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        const cycle = 18; 
        const t = time % cycle;
        
        let posX = target.x, posY = target.y, posZ = target.z;
        let rotY = 0, scale = 1, emissiveInt = 0;

        if (type === 'window') emissiveInt = 0.3;

        // 1. ASSEMBLY (0-7s)
        if (t < 7) {
            const stagger = type === 'slab' ? 0 : type === 'column' ? 0.5 : type === 'window' ? 1.0 : 2.0;
            const progress = Math.max(0, Math.min(1, (t - stagger - i * 0.02) / 1.5));
            const eased = 1 - Math.pow(2, -10 * progress);
            posY = THREE.MathUtils.lerp(20, target.y, eased);
            scale = progress;
            rotY = (1 - progress) * Math.PI;
        } 
        // 2. DWELL & SYNCED INTERACTION (7-13s)
        else if (t < 13) {
            const dwellTime = t - 7;
            const speed = 0.8;
            
            // ELEVATOR TRAVEL
            const elevatorTravel = (1 - Math.cos(dwellTime * speed)) * 4.2; 

            if (type === 'elevator') {
                posY = target.y + elevatorTravel;
                emissiveInt = Math.min(2.5, dwellTime * 5); 
            }

            if (type === 'window') {
                const baseGlow = 0.4;
                const elevatorWorldY = -3.5 + elevatorTravel;
                const distance = Math.abs(target.y - elevatorWorldY);
                const pulseIntensity = dwellTime > 0.5 ? Math.max(0, 1 - distance / 1.5) * 2 : 0;
                emissiveInt = baseGlow + pulseIntensity;
                
                if (i % 2 === 0 && dwellTime < 0.6) {
                    emissiveInt = Math.sin(dwellTime * 15) > 0 ? 1 : 0.4;
                }
            }
        }
        // 3. EXPLODE (13-16s)
        else if (t < 16) {
            const progress = Math.max(0, Math.min(1, (t - 13 - i * 0.01) / 1.2));
            const eased = Math.pow(progress, 2);
            posX = target.x + (target.x || (i%2?1:-1)) * 10 * eased;
            posY = target.y + (i % 5 - 2) * 6 * eased;
            posZ = target.z + (target.z || (i%3?1:-1)) * 10 * eased;
            scale = 1 - progress;
            rotY = progress * Math.PI;
        }
        else {
            posY = -100; scale = 0;
        }

        ref.current.position.set(posX, posY, posZ);
        ref.current.rotation.y = rotY;
        ref.current.scale.setScalar(scale);
        if (ref.current.material) {
            (ref.current.material as any).emissiveIntensity = emissiveInt;
        }
    });

    const getMaterial = () => {
        switch(type) {
            case 'slab': return <meshStandardMaterial color="#1e3a8a" metalness={0.6} roughness={0.4} />;
            case 'column': return <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.2} />;
            case 'window': return <meshStandardMaterial color="#3b82f6" emissive="#60a5fa" emissiveIntensity={0.3} metalness={0.9} roughness={0.1} transparent opacity={0.6} />;
            case 'boundary': return <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.5} />;
            case 'roof': return <meshStandardMaterial color="#1e3a8a" metalness={0.8} roughness={0.2} />;
            case 'core': return <meshStandardMaterial color="#1e3a8a" transparent opacity={0.4} />;
            case 'elevator': return <meshStandardMaterial color="#60a5fa" emissive="#60a5fa" emissiveIntensity={0} />;
            default: return <meshStandardMaterial color="#1e3a8a" />;
        }
    };

    return (
        <mesh ref={ref} castShadow receiveShadow>
            <boxGeometry args={size} />
            {getMaterial()}
        </mesh>
    );
}

function PolishedSyncedScene() {
    const elements = useMemo(() => {
        const items: any[] = [];
        let index = 0;
        const floors = 6;
        const baseWidth = 5;

        // 0. INTERNAL CORE (Subtle reduction to stop it from sticking out of the top)
        // Height 9.1, Center 1.05 means it goes from -3.5 to 5.6
        items.push({ type: 'core', size: [1.2, 9.1, 1.2], target: { x: 0, y: 1.05, z: 0 }, i: index++ });

        // 0.1 ELEVATOR
        items.push({ type: 'elevator', size: [0.8, 0.8, 0.8], target: { x: 0, y: -3.5, z: 0 }, i: index++ });

        const wallDist = 4.5;
        items.push({ type: 'boundary', size: [wallDist * 2, 0.4, 0.1], target: { x: 0, y: -3.8, z: wallDist }, i: index++ });
        items.push({ type: 'boundary', size: [wallDist * 2, 0.4, 0.1], target: { x: 0, y: -3.8, z: -wallDist }, i: index++ });
        items.push({ type: 'boundary', size: [0.1, 0.4, wallDist * 2], target: { x: wallDist, y: -3.8, z: 0 }, i: index++ });
        items.push({ type: 'boundary', size: [0.1, 0.4, wallDist * 2], target: { x: -wallDist, y: -3.8, z: 0 }, i: index++ });

        for(let f = 0; f < floors; f++) {
            const currentSize = baseWidth - f * 0.6;
            const targetY = f * 1.5 - 3.5;

            items.push({ type: 'slab', size: [currentSize, 0.1, currentSize], target: { x: 0, y: targetY, z: 0 }, i: index++ });

            const spread = currentSize / 2 - 0.2;
            [[-spread, -spread], [spread, -spread], [-spread, spread], [spread, spread]].forEach(pos => {
                items.push({ type: 'column', size: [0.15, 1.4, 0.15], target: { x: pos[0], y: targetY + 0.7, z: pos[1] }, i: index++ });
            });

            const paneSize = (currentSize - 0.4) / 3;
            for(let p = 0; p < 3; p++) {
                const paneX = (p - 1) * paneSize;
                items.push({ type: 'window', size: [paneSize - 0.05, 1.3, 0.05], target: { x: paneX, y: targetY + 0.7, z: spread }, i: index++ });
                items.push({ type: 'window', size: [paneSize - 0.05, 1.3, 0.05], target: { x: paneX, y: targetY + 0.7, z: -spread }, i: index++ });
                items.push({ type: 'window', size: [0.05, 1.3, paneSize - 0.05], target: { x: spread, y: targetY + 0.7, z: paneX }, i: index++ });
                items.push({ type: 'window', size: [0.05, 1.3, paneSize - 0.05], target: { x: -spread, y: targetY + 0.7, z: paneX }, i: index++ });
            }
        }

        const topSize = baseWidth - (floors - 1) * 0.6;
        const topY = (floors - 1) * 1.5 - 3.5 + 0.75;
        items.push({ type: 'roof', size: [topSize, 0.2, topSize], target: { x: 0, y: topY + 0.7, z: 0 }, i: index++ });

        return items;
    }, []);

    const groupRef = useRef<THREE.Group>(null!);
    useFrame((state) => {
        groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
    });

    return (
        <group ref={groupRef} scale={0.75}>
            {elements.map((el, idx) => (
                <BuildingPiece key={idx} {...el} />
            ))}
        </group>
    );
}

export default function Hero3D() {
  return (
    <div className="w-full h-full min-h-[600px]">
      <Canvas shadows gl={{ alpha: true, antialias: true }}>
        <PerspectiveCamera makeDefault position={[0, 1, 24]} fov={30} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 20, 10]} intensity={2} castShadow />
        <pointLight position={[-10, 10, -10]} intensity={1} color="#60a5fa" />
        
        <PolishedSyncedScene />
        
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}
