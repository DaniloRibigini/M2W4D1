
let offerta = { title: "Marketing Intern", location: "US, NY, New York" };
let titolo = 'marketing';
let zona = 'ciao';

let titleMinuscolo = offerta.title.toLowerCase()
let locationMinuscolo = offerta.location.toLowerCase()
// let termine = 'n'
// let termineMinuscolo = termine.toLowerCase()
let titoloMinuscolo = titolo.toLowerCase()
let zonaMinuscolo = zona.toLowerCase()

if (titleMinuscolo.includes(titoloMinuscolo) && locationMinuscolo.includes(zonaMinuscolo)) {
    console.log('trovato')
} else {
    console.log('non trovato')
}

