import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

function NPC({ position }) {

  const npc = useRef();

  useFrame((state, delta) => {

    if (!npc.current) return;

    npc.current.position.x +=
      Math.sin(state.clock.elapsedTime) *
      delta;
  });

  return (
    <mesh
      ref={npc}
      position={position}
    >

      <capsuleGeometry args={[0.4, 1, 4, 8]} />

      <meshStandardMaterial
        color="#ff9800"
      />

    </mesh>
  );
}

export default NPC;