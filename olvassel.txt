Rick and Morty Wiki

Kosár-Nagy Márk - USMNQD


A weboldal egy Rick és Morty wiki oldal ahol a sorozatban szereolő
karaktereket lehet böngészni, és megnézni a tulajdonságaikat. Az adatok kérésre 
https://rickandmortyapi.com-ot használtam fel, adatokat pedig a 
https://jsonplaceholder.typicode.com/posts -ra küldtem





JavaScript 

js/card.js           - egy objektumot felhasználva ad vissza kész DOM elemeket
js/characters.js     - Lekéri a karaktereket "page"-enként az api-ról
                       ezeket a card.js scriptet használva DOM elemmé alakítja
                       majd egymásután fűzi, illetve a keresést/filterezés hajt végre 
                       ezek között
js/characterInfo.js  - az url-ből kiolvassa az adott karaker id-jét és a card.js scriptet meghívva lerendereli

js/form.js           - elküldi POST segítségével a kérdőív adatait, illetve a rating csúszka értékét kiírja egy <p>-be
js/random.js         - egy random id-jű karakter oldalra dob át a generate buttonnal


AI napló

Tool: Claude Code (Claude Opus 5.5), 2026-12-04
  - Asked for: a review of the project against the assignment requirements
    (list of problems only, no changes).

  - Asked for: renaming the JS/ and Img/ folders to js/ and img/ and changing
    every absolute (/...) and ../ path in the HTML and CSS to relative paths.



Forrás:

- Range input generálása: https://range-input-css.netlify.app
- Form elemek : https://www.w3schools.com/css/css_form_elements.asp
- MDN CSS random():
  https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/random
- Rick and Morty API: https://rickandmortyapi.com/documentation
- Google Fonts (Cantarell): https://fonts.google.com
- Wubba Lubba Dub Dub font (Fonts/WubbaLubbaDubDub.ttf) a google Fonts-ról
- Képek: 
https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfx04c12r4Viv2YjqFttKV7RwldDgsm57sNAsm43evBQ&s=10
https://pngimg.com/uploads/rick_morty/rick_morty_PNG35.png
https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHaHdPgfIiPRWIwUAbPoS5O0hY1PS3KLx-Am0ErNTHIQ&s=10
- Háttér SVG (blob-scatter-haikei.svg): haikei.app

