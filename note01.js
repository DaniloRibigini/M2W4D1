//1 capire se un termine è contenuto in una stringa .includes
//2 come trovare le parole sia maiuscole che minuscole case insensitive



let stringa = "questo e un esercizio";
let stringaMinuscolo = stringa.toLowerCase()
let stringaMaiuscolo = stringa.toUpperCase()
let termine = 'Un'
let termineMinuscolo = termine.toLowerCase()



if (stringaMinuscolo.includes(termineMinuscolo)) {
    console.log(termine + ' e presente')
} else {
    console.log('questo non è presente')
}


