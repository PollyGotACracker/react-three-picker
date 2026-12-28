import { ContactShadows, OrbitControls, PerspectiveCamera, RoundedBox, useGLTF } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import SelectableMesh from "../components/SelectableMesh";
import { getCameraDistanceScale } from "../utils/cameraDistance";
import breadPackUrl from "../assets/bread-pack/bread-pack.glb?url";

const BREAD_NAMES = {
  bread: "Rye Bread",
  bread001: "Pineapple Bun",
  bread002: "Long Baguette",
  bread003: "Short Baguette",
};

const MODEL_SCALE = 10;
const BREAD_BOTTOM = 0.41;
const BREAD_CENTER_X = 1.25;
const BOARD_SIZE = [7.8, 0.3, 5.6];
const CAMERA_POSITION = [3.5, 7, 9];

export default function BreadScene({ selectedName, onSelect }) {
  const { nodes } = useGLTF(breadPackUrl);
  const aspect = useThree(({ size }) => size.width / size.height);
  const distanceScale = getCameraDistanceScale(aspect);

  return (
    <>
      <PerspectiveCamera
        makeDefault
        fov={40}
        position={CAMERA_POSITION.map((value) => value * distanceScale)}
      />
      <hemisphereLight args={["#fff4e0", "#c98d55", 1.6]} />
      <directionalLight
        castShadow
        position={[-5, 9, 4]}
        intensity={3.2}
        color="#ffe2b8"
        shadow-mapSize={[2048, 2048]}
        shadow-radius={6}
        shadow-normalBias={0.03}
      />
      <OrbitControls enablePan={false} maxPolarAngle={Math.PI / 2.2} minDistance={6} maxDistance={30} />

      <group position={[-BREAD_CENTER_X, BREAD_BOTTOM, 0]}>
        {Object.entries(BREAD_NAMES).map(([nodeName, breadName]) => {
          const { geometry, material, position, quaternion, scale } = nodes[nodeName];
          const x = position.x * MODEL_SCALE;
          return (
            <SelectableMesh
              key={nodeName}
              name={breadName}
              isSelected={breadName === selectedName}
              onSelect={onSelect}
              liftHeight={0.5}
              labelPosition={[x, 1, 0]}
              geometry={geometry}
              material={material}
              position={[x, 0, 0]}
              quaternion={quaternion}
              scale={scale.x * MODEL_SCALE}
            />
          );
        })}
      </group>

      <RoundedBox args={BOARD_SIZE} radius={0.12} position={[0, -BOARD_SIZE[1] / 2, 0]} receiveShadow>
        <meshStandardMaterial color="#8f5f3a" roughness={0.75} />
      </RoundedBox>
      <ContactShadows position={[0, -BOARD_SIZE[1], 0]} scale={16} blur={2.4} opacity={0.45} far={3} color="#5b3416" />
    </>
  );
}
