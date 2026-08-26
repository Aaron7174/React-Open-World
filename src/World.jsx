

import Buildings from "./Buildings";
import Trees from "./Trees";
import Roads from "./Roads";

function World() {
  return (
    <group>

      {/* Terrain */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[200, 200]} />

        <meshStandardMaterial
          color="#3c8f3c"
        />
      </mesh>

      {/* Roads */}
      <Roads />

      {/* Buildings */}
      <Buildings />

      {/* Trees */}
      <Trees />

    </group>
  );
}

export default World;