import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useCursor } from "@react-three/drei";
import { MathUtils } from "three";

const HIGHLIGHT_COLOR = "#ff3b1f";
const SELECTED_INTENSITY = 0.6;
const HOVERED_INTENSITY = 0.12;
const MAX_CLICK_DISTANCE_PX = 2;

const isMotionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const TRANSITION_SPEED = isMotionReduced ? 1000 : 10;

export default function SelectableMesh({
  name,
  isSelected,
  onSelect,
  liftHeight,
  labelPosition,
  children,
  ...meshProps
}) {
  const liftRef = useRef(null);
  const meshRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  useCursor(isHovered);

  useFrame((_, delta) => {
    const { material } = meshRef.current;
    const intensity = isSelected ? SELECTED_INTENSITY : isHovered ? HOVERED_INTENSITY : 0;
    const height = isSelected ? liftHeight : 0;

    material.emissive.set(HIGHLIGHT_COLOR);
    material.emissiveIntensity = MathUtils.damp(
      material.emissiveIntensity,
      intensity,
      TRANSITION_SPEED,
      delta,
    );
    liftRef.current.position.y = MathUtils.damp(
      liftRef.current.position.y,
      height,
      TRANSITION_SPEED,
      delta,
    );
  });

  const handleClick = (event) => {
    event.stopPropagation();
    // delta: 포인터를 누른 위치부터 뗀 위치까지의 거리
    if (event.delta <= MAX_CLICK_DISTANCE_PX) onSelect(name);
  };

  const handlePointerOver = (event) => {
    event.stopPropagation();
    setIsHovered(true);
  };

  return (
    <group ref={liftRef}>
      <mesh
        ref={meshRef}
        name={name}
        castShadow
        receiveShadow
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={() => setIsHovered(false)}
        {...meshProps}
      >
        {children}
      </mesh>
      {isSelected && (
        <Html center position={labelPosition} zIndexRange={[10, 0]} className="mesh-label">
          {name}
        </Html>
      )}
    </group>
  );
}
