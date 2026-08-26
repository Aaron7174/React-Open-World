function Vehicle({ position }) {

  return (
    <group position={position}>

      {/* Car body */}
      <mesh castShadow>

        <boxGeometry
          args={[4, 1, 2]}
        />

        <meshStandardMaterial
          color="#d32f2f"
        />

      </mesh>

      {/* Roof */}
      <mesh position={[0, 0.8, 0]}>

        <boxGeometry
          args={[2, 0.8, 1.8]}
        />

        <meshStandardMaterial
          color="#222222"
        />

      </mesh>

      {/* Wheels */}
      <mesh
        position={[-1.4, -0.6, 1]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <cylinderGeometry args={[0.5, 0.5, 0.4, 16]} />
        <meshStandardMaterial color="#111111" />
      </mesh>

      <mesh
        position={[1.4, -0.6, 1]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <cylinderGeometry args={[0.5, 0.5, 0.4, 16]} />
        <meshStandardMaterial color="#111111" />
      </mesh>

    </group>
  );
}

export default Vehicle;