function Trees() {

  const trees = [];

  for (let i = 0; i < 40; i++) {

    const x = (Math.random() - 0.5) * 180;
    const z = (Math.random() - 0.5) * 180;

    trees.push(
      <group key={i} position={[x, 0, z]}>

        {/* Trunk */}
        <mesh position={[0, 1.5, 0]}>
          <cylinderGeometry args={[0.3, 0.4, 3]} />

          <meshStandardMaterial color="#704214" />
        </mesh>

        {/* Leaves */}
        <mesh position={[0, 4, 0]}>
          <sphereGeometry args={[2, 16, 16]} />

          <meshStandardMaterial color="#168a32" />
        </mesh>

      </group>
    );
  }

  return <group>{trees}</group>;
}

export default Trees;