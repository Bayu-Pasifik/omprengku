import { Environment, Lightformer } from '@react-three/drei';

/** Bright morning kitchen light (STYLE.md section 7). The environment is generated locally. */
export default function Lights({ shadows }: { shadows: boolean }) {
  return (
    <>
      <hemisphereLight args={['#ffffff', '#ffe9c7', 0.75]} />
      <directionalLight
        position={[-5, 10, 6]}
        intensity={1.35}
        color="#fff0d6"
        castShadow={shadows}
        shadow-mapSize={[1024, 1024]}
        shadow-intensity={0.32}
        shadow-radius={5}
        shadow-bias={-0.0005}
        shadow-normalBias={0.03}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
      />
      <directionalLight position={[7, 5, 4]} intensity={0.3} color="#e6f3ff" />
      <Environment resolution={128} frames={1} environmentIntensity={0.5}>
        <color attach="background" args={['#d9cdb8']} />
        <Lightformer position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} intensity={1.6} />
        <Lightformer position={[-6, 2, 3]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} color="#fff0d6" intensity={2.2} />
        <Lightformer position={[6, 2, 1]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} color="#cfefff" intensity={1.4} />
        <Lightformer position={[0, 2, 8]} rotation-y={Math.PI} scale={[8, 1.5, 1]} intensity={1.2} />
      </Environment>
    </>
  );
}
