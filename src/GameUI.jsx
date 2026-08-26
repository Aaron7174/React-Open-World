import { useState } from "react";

function GameUI() {

  const [health, setHealth] = useState(100);
  const [stamina, setStamina] = useState(100);
  const [xp, setXp] = useState(0);
  const [money, setMoney] = useState(500);

  return (
    <div className="ui">

      <div className="stats">

        <div>
          ❤️ Health: {health}
        </div>

        <div>
          ⚡ Stamina: {stamina}
        </div>

        <div>
          ⭐ XP: {xp}
        </div>

        <div>
          💰 ${money}
        </div>

      </div>

      <div className="mission">

        <h3>MISSION</h3>

        <p>
          Reach the city center
        </p>

        <p>
          Objective: Explore the city
        </p>

      </div>

    </div>
  );
}

export default GameUI;