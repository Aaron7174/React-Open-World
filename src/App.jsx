import { Canvas } from "@react-three/fiber";
import { Sky, PointerLockControls } from "@react-three/drei";
import { Suspense } from "react";

import World from "./components/World";
import Player from "./components/Player";
import Vehicle from "./components/Vehicle";
import NPC from "./components/NPC";
import GameUI from "./components/GameUI";

import "./App.css";

function App() {
  return (
    <div className="game">

      <Canvas
        shadows
        camera={{
          position: [0, 5, 10],
          fov: 60
        }}
      >

        <Suspense fallback={null}>

          {/* Lighting */}
          <ambientLight intensity={0.5} />

          <directionalLight
            position={[20, 30, 10]}
            intensity={2}
            castShadow
          />

          <Sky
            sunPosition={[100, 50, 100]}
            turbidity={8}
            rayleigh={2}
          />

          {/* World */}
          <World />

          {/* Player */}
          <Player />

          {/* Vehicle */}
          <Vehicle position={[5, 1, 5]} />

          {/* NPCs */}
          <NPC position={[10, 0.5, 10]} />
          <NPC position={[-10, 0.5, -10]} />
          <NPC position={[15, 0.5, -5]} />

          <PointerLockControls />

        </Suspense>

      </Canvas>

      <GameUI />

    </div>
  );
}

export default App;