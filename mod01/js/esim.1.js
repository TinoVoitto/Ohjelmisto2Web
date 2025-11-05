console.log('moro');

let emptyArray = [];

/*taulukko array*/
let items = [1, 2, 3, {name: 'tino'}, [0,1,2], 'merkkijono']
console.log(items)

//viitataan indeksillä alkioon
console.log(items[3]);
/*alkion arvoa voidaan muuttaa indeksin avulla*/
items[0] = 99;
console.log(items)

items[9] = 'Olen uusi alkio'
console.log(items);

/*välissä on nyt määrittelemätön alkio, ei undefined*/
console.log(items[6]);

let fruits = ['banana', 'mango','apple', 'pear'];
console.log(fruits);
console.log('Taulukon pituus: ', fruits.length);



let elem = document.querySelector('#heading');
console.log(elem);
console.dir(elem);
elem.innerText = 'Mod2 esimerkit';

/*Tayulukon looppaus eri tavoin:
* for: yleinen tapa, tarvitaan indeksi*/
console.log('---------------------------');
console.log('Perinteinen FOR loop')

for (let i = 0; i < fruits.length; i++) {
    console.log(`Fruit ${i+1} is ${fruits[i]}`)
}
//nopeampi tapa iteroida ilman indeksiä
console.log('---------------------------');
console.log('Läpikäynti for / of rakenneteella, jolla saadaan aarvot');

for (let fruit of fruits) {
    console.log(fruit);
}

console.log('---------------------------');
console.log('Läpikäynti for / in rakenteella, jolla saadaan arvot ja index');

//harvemmin käytetään taulukoiden kanssa

for (const index in fruits) {
    console.log(index);
}

/*
* sort() sorts the array alphabetically
* reverse() reverses the items in array
* shift() deletes and returns  the last item in the array
* pop() deletes and returns last item in the array
* push(value) adds the value at the end of the array, multiple values seperately
* includes(value) checks whether the array contains given value*/

fruits.sort()
console.log(fruits);
fruits.reverse()
console.log(fruits);

//ei toimi numeroiden kanssa
const ages = [2300, 28, 33, 19, 2000];
ages.sort();
console.log(ages);

//tämä toimii numeroiden kanssa
ages.sort((a, b) => a - b)
console.log(ages);
ages.sort((a, b) => b - a)
console.log(ages);

//shift() poistetaan taulukon eka arvo ja otetaan muuttuja talteen
let hedelmat = ['banana', 'mango','apple', 'pear'];

const hedelma = hedelmat.shift();
console.log('poistettiin', hedelma)
console.log(hedelmat);

hedelmat.unshift('kiwi');
console.log(hedelmat)

//samakuin shift mutta vika
const vika = hedelmat.pop();
console.log('Poistettiin', vika)
console.log(hedelmat)

hedelmat.push('satsuma', 'mandariini');
console.log(hedelmat);

//includes tarkistaa onko arvo taulukossa ja palauttaa true/false
console.log(hedelmat.includes('kiwi'));

/*object literal
 samankaltainen kuin sanakirja pythonissa*/
const duck = {
    name: 'Aku'
}

console.log(duck);
duck[name] = "Aku Ankka";
console.log(duck);

console.log(duck.name);
duck.name = 'Iines Ankka';
console.log(duck)

duck.profession = "Working like a duck";

duck.profession = "Swimming like a duck";
console.log(duck);

let tervehdys = `Moi ${duck.name}`
console.log(tervehdys)

delete duck.profession;
console.log(duck)

const duck2 = {
    name: 'Roope Ankka',
    age: 80,
    getInfo: function() {
        return this.name + ' on ' + this.age + '-vuotias';
    }
}

let info = duck2.getInfo();
console.log(info);

/*JS funktiot!
* Ns. perinteinen funktion määrittely*/
function greet(name) {
    const greeting = `Moikka ${name}`;
    console.log(`Moikka ${name}`)
    return greeting
}

console.log(greet('Tino'));

/*arrow / nuoli -funktio, edellistä yksinkertaisempi
* uudempi ja moderni tapa jäyttää funktioita
* voidaan kirjoittaa yksirivisenä, tällöin ei palauteta
* käytetään return sanaa
* kutsutaan määrittelyn jälkeen (vs function)*/

const nuoliFunktio = () => {
    console.log('nuoli funktio');
}
nuoliFunktio();


const numerot = [12,4,44,535,6,4,90,0]
numerot.forEach((num, index) => {
    console.log(`Indeksi on ${index}, arvo on ${num}`);
});
console.log(`moro`)