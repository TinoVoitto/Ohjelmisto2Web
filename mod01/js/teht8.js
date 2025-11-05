//Tehtävän 8 js koodi

'use strict';
//Kysytään käyttäjältä tarv. lähtötiedot

const alku:number = +prompt("Anna aloitusvuosi: ")
const loppu : number = +prompt("Anna loppuvuosi: ")

//Käydään läpi kaikki vuodet yksitellen alkuvuodesta loppuvuoteen
//Muuttuja vuosi saa yksitellen kaikki em. arvot
for(let vuosi = alku; vuosi <= loppu; vuosi++){
    //onko vuosi karkausvuosi?´Vuosi jaollinen 400:lla tai jaollinen 4:llä ja ei 100:lla
    if ( if (vuosi % 400 == 0) )
}