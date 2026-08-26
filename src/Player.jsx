import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Player() {

  const player = useRef();

  const keys = useRef({
    w: false,
    a: false,
    s: false,
    d: false,
    shift: false,
    space: false
  });

  const velocity = useRef(new THREE.Vector3());

  useEffect(() => {

    const down = (event) => {

      const key = event.key.toLowerCase();

      if (key === "w") keys.current.w = true;
      if (key === "a") keys.current.a = true;
      if (key === "s") keys.current.s = true;
      if (key === "d") keys.current.d = true;
      if (key === "shift") keys.current.shift = true;
      if (key === " ") keys.current.space = true;

    };

    const up = (event) => {

      const key = event.key.toLowerCase();

      if (key === "w") keys.current.w = false;
      if (key === "a") keys.current.a = false;
      if (key === "s") keys.current.s = false;
      if (key === "d") keys.current.d = false;
      if (key === "shift") keys.current.shift = false;
      if (key === " ") keys.current.space = false;

    };

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);

    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };

  }, []);

  useFrame((state, delta) => {

    if (!player.current) return;

    const speed =
      keys.current.shift
        ? 10
        : 5;

    velocity.current.set(0, 0, 0);

    if (keys.current.w)
      velocity.current.z -= speed;

    if (keys.current.s)
      velocity.current.z += speed;

    if (keys.current.a)
      velocity.current.x -= speed;

    if (keys.current.d)
      velocity.current.x += speed;

    player.current.position.x +=
      velocity.current.x * delta;

    player.current.position.z +=
      velocity.current.z * delta;

    /* Jump */

    if (
      keys.current.space &&
      player.current.position.y <= 0.5
    ) {

      player.current.position.y = 3;

    }

    /* Gravity */

    if (player.current.position.y > 0.5) {

      player.current.position.y -=
        10 * delta;

    }

    if (player.current.position.y < 0.5) {

      player.current.position.y = 0.5;

    }

  });

  return (
    <mesh
      ref={player}
      position={[0, 0.5, 10]}
      castShadow
    >

      <capsuleGeometry args={[0.5, 1, 4, 8]} />

      <meshStandardMaterial color="#1565c0" />

    </mesh>
  );
}

export default Player;