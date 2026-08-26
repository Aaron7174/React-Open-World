function Buildings() {

  const buildings = [
    [-20, 5, -20],
    [20, 8, -20],
    [-20, 6, 20],
    [20, 10, 20],
    [30, 5, 0],
    [-30, 7, 0],
    [0, 12, -30],
    [0, 8, 30]
  ];

  return (
    <group>

      {buildings.map((building, index) => {

        const [x, height, z] = building;

        return (
          <mesh
            key={index}
            position={[x, height / 2, z]}
            castShadow
          >

            <boxGeometry
              args={[10, height, 10]}
            />

            <meshStandardMaterial
              color={
                index % 2 === 0
                  ? "#777777"
                  : "#9c9c9c"
              }
            />

          </mesh>
        );

      })}

    </group>
  );
}

export default Buildings;