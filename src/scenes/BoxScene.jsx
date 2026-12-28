import { ContactShadows, OrbitControls, PerspectiveCamera, RoundedBox } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import SelectableMesh from "../components/SelectableMesh";
import { getBoxLayout } from "../utils/boxLayout";
import { getCameraDistanceScale } from "../utils/cameraDistance";

const BOX_COUNT = 12;
const ROW_COUNT = 2;
const BOX_SIZE = 6;
const FLOOR_THICKNESS = 1;
const TAPE_WIDTH = 1.2;
const TAPE_OFFSET = 0.04;
const CAMERA_POSITION = [-22, 26, 50];

const boxGeometry = new RoundedBoxGeometry(BOX_SIZE, BOX_SIZE, BOX_SIZE, 4, 0.25);
const { positions, floorWidth, floorLength } = getBoxLayout({
  boxCount: BOX_COUNT,
  rowCount: ROW_COUNT,
  boxSize: BOX_SIZE,
});

export default function BoxScene({ selectedName, onSelect }) {
  const aspect = useThree(({ size }) => size.width / size.height);
  const distanceScale = getCameraDistanceScale(aspect);

  return (
    <>
      <PerspectiveCamera
        makeDefault
        fov={40}
        position={CAMERA_POSITION.map((value) => value * distanceScale)}
      />
      <hemisphereLight args={["#ffffff", "#93a7bf", 1.8]} />
      <directionalLight
        castShadow
        position={[-25, 40, 25]}
        intensity={2.8}
        shadow-mapSize={[2048, 2048]}
        shadow-radius={5}
        shadow-normalBias={0.1}
      >
        <orthographicCamera attach="shadow-camera" args={[-40, 40, 40, -40, 1, 120]} />
      </directionalLight>
      <OrbitControls enablePan={false} maxPolarAngle={Math.PI / 2.2} minDistance={30} maxDistance={160} />

      {positions.map(([x, z], index) => {
        const name = `BOX${index + 1}`;
        return (
          <SelectableMesh
            key={name}
            name={name}
            isSelected={name === selectedName}
            onSelect={onSelect}
            liftHeight={2.5}
            labelPosition={[x, BOX_SIZE + 2.5, z]}
            geometry={boxGeometry}
            position={[x, BOX_SIZE / 2, z]}
          >
            <meshStandardMaterial color="#c9985f" roughness={0.85} />
            <mesh receiveShadow>
              <boxGeometry args={[TAPE_WIDTH, BOX_SIZE + TAPE_OFFSET, BOX_SIZE + TAPE_OFFSET]} />
              <meshStandardMaterial color="#ecd2a4" roughness={0.5} />
            </mesh>
          </SelectableMesh>
        );
      })}

      <RoundedBox
        args={[floorWidth, FLOOR_THICKNESS, floorLength]}
        radius={0.4}
        position={[0, -FLOOR_THICKNESS / 2, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#f5f8fc" roughness={0.9} />
      </RoundedBox>
      <ContactShadows
        position={[0, -FLOOR_THICKNESS, 0]}
        scale={90}
        blur={2.2}
        opacity={0.4}
        far={12}
        color="#2b3c55"
      />
    </>
  );
}
