function Roads() {
  return (
    <group>

      {/* Main road */}
      <mesh
        position={[0, 0.02, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >

        <planeGeometry args={[200, 12]} />

        <meshStandardMaterial color="#292929" />

      </mesh>

      {/* Cross road */}
      <mesh
        position={[0, 0.03, 0]}
        rotation={[-Math.PI / 2, 0, Math.PI / 2]}
      >

        <planeGeometry args={[200, 12]} />

        <meshStandardMaterial color="#292929" />

      </mesh>

    </group>
  );
}

export default Roads;