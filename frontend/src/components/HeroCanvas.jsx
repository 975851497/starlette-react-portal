import { useRef, useMemo } from 'react';
import { Canvas, useFrame,useThree } from '@react-three/fiber';
import * as THREE from 'three';

// 1. 创建相机控制器组件
function CameraController({ progress }) {
  const { camera } = useThree();

  useFrame(() => {
    const angle = (progress - 0.5) * Math.PI;
    const x = Math.sin(angle * 0.5) * 100; // 可选：轻微左右摆动
    const y = Math.sin(angle) * 300;
    const z = Math.cos(angle) * 500 + 200; // 避免穿模

    camera.position.set(x, y, z);
    camera.lookAt(0, 0, 0); // 始终看向宇宙中心
  });

  return null;
}
// 自定义粒子组件
function Stars({ progress }) {
    const meshRef = useRef();
    const points = useMemo(() => {
        const count = 2000;
        const positions = new Float32Array(count * 3);
        const depths = new Float32Array(count); // 存储 Z 深度，用于动画

        for (let i = 0; i < count; i++) {
            // 随机位置（球形分布）
            const radius = 100 + Math.random() * 800;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);

            positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);     // x
            positions[i * 3 + 1] = radius * Math.cos(phi);                   // y
            positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta); // z

            depths[i] = positions[i * 3 + 2]; // 记录原始 Z
        }
        return { positions, depths };
    }, []);

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.1; // 每秒转 0.1 弧度
        }
    });

    return (
        <points ref={meshRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={points.positions.length / 3}
                    array={points.positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                color="white"
                size={1.5}
                sizeAttenuation
                transparent
                opacity={0.8}
            />
        </points>
    );
}

// 主画布组件
export function HeroCanvas({ progress }) {
    // 相机视角随滚动变化
    console.log('Camera progress input:', progress);
    const cameraPosition = useMemo(() => {
        console.log('Recalculating camera position...');
        const angle = (progress - 0.5) * Math.PI;
        return [
            Math.sin(angle * 0.7) * 100, // 轻微左右晃动
            Math.sin(angle) * 300,
            Math.cos(angle) * 500 + 200   // 整体后移，避免穿模
        ];
    }, [progress]);
console.log('Using camera position:', cameraPosition); //
    return (
        <div className="fixed inset-0 z-10">
            <Canvas
                camera={{
                    // position: cameraPosition,
                    fov: 75,
                    near: 1,
                    far: 2000,
                }}
                gl={{ antialias: true, alpha: false }}
            >
                <CameraController progress={progress} />
                <fog attach="fog" args={['#000', 800, 1500]} />
                <Stars radiusRange={[50, 200]} speed={0.3} progress={progress}/>
                <Stars radiusRange={[200, 600]} speed={0.1} progress={progress}/>
                <Stars radiusRange={[600, 1200]} speed={0.03} progress={progress}/>
                {/* 可添加环境光等 */}
                <ambientLight intensity={0.2} />
            </Canvas>
        </div>
    );
}