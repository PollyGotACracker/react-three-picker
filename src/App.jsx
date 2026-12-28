import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import BoxScene from "./scenes/BoxScene";
import BreadScene from "./scenes/BreadScene";

const SCENES = {
  bread: { label: "빵", Component: BreadScene },
  box: { label: "상자", Component: BoxScene },
};

export default function App() {
  const [sceneKey, setSceneKey] = useState("bread");
  const [selectedName, setSelectedName] = useState(null);
  const { Component: Scene } = SCENES[sceneKey];

  const changeScene = (key) => {
    setSceneKey(key);
    setSelectedName(null);
  };

  return (
    <main className="app" data-scene={sceneKey}>
      <Canvas shadows="soft" className="canvas" onPointerMissed={() => setSelectedName(null)}>
        <Suspense fallback={null}>
          <Scene selectedName={selectedName} onSelect={setSelectedName} />
        </Suspense>
      </Canvas>

      <h1 className="title">React Three Picker</h1>
      <div className="panel">
        <output className="status" data-selected={selectedName !== null}>
          {selectedName ?? "선택한 물체 없음"}
        </output>
        <div className="scene-switch" role="group" aria-label="장면">
          {Object.entries(SCENES).map(([key, { label }]) => (
            <button
              key={key}
              type="button"
              aria-pressed={key === sceneKey}
              onClick={() => changeScene(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
