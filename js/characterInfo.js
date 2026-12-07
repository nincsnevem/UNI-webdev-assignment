import {characterInfoCard} from "./card.js";

const characterInfo = document.querySelector("section.character-info");

const parameters = new URLSearchParams(window.location.search);
const id = Number(parameters.get("id"));

const loadCharacter = async function(number){
  const response = await fetch(`https://rickandmortyapi.com/api/character/${number}`);
  const obj = await response.json();

  return obj
}



while (characterInfo.hasChildNodes()) {
  characterInfo.removeChild(characterInfo.firstChild);
}



characterInfo.append(characterInfoCard(await loadCharacter(id)));
