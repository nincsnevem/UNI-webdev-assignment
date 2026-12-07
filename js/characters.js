import {characterCard} from "./card.js";

const charactersSection = document.querySelector("section.characters");
const search = document.querySelector("#name-input");
let characterGender = "";
let characterName = "";
const genderInput = document.querySelector("#gender")
const searchButton = document.querySelector("#search-button");
let page = 1;
const pages = [];

const filterList = function(n, name,gender){
    if(n.name.toLowerCase().includes(name.toLowerCase()) && n.gender.includes(gender)){
        return n
    }
}




const loadPage = async function(page,name,gender){

    try{
        const response = await fetch(`https://rickandmortyapi.com/api/character/?page=${page}`);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const charcterList = await response.json();

        Object.values(charcterList)[1].filter(n => filterList(n,name, gender)).forEach(element => {
        charactersSection.append(characterCard(element));
        });

    }
    catch (error){
        console.error(error);
    }
}




const cleanPage = function(){
    while (charactersSection.hasChildNodes()) {
    charactersSection.removeChild(charactersSection.firstChild);
    }
}
const resetPages = async function(){
    cleanPage();
    page = 1;
    await loadPage(page, characterName, characterGender);
}

await resetPages();

const loadButton = document.querySelector("button.load-button");
loadButton.addEventListener("click", async () => {
    page += 1;
    await loadPage(page, characterName, characterGender);
});

search.addEventListener("input", async (event) => {
    characterName = event.target.value
    await resetPages();
});

searchButton.addEventListener("click", async () => {
    characterGender = genderInput.value;
    await resetPages();
});













