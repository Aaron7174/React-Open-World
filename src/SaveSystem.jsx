export function saveGame(data) {

  localStorage.setItem(
    "openWorldSave",
    JSON.stringify(data)
  );

  console.log("Game Saved");
}


export function loadGame() {

  const data =
    localStorage.getItem("openWorldSave");

  if (!data) {

    console.log("No save found");

    return null;
  }

  return JSON.parse(data);
}


export function deleteSave() {

  localStorage.removeItem(
    "openWorldSave"
  );

  console.log("Save Deleted");
}