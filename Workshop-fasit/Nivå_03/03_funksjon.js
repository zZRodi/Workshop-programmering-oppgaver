// Funksjon
//
// Mål: Bruk parametere og return.
//
// Steg for steg:
// 1. Lag en funksjon med navnet add.
// 2. Gi funksjonen to parametere, a og b.
// 3. Regn ut summen inne i funksjonen og returner den.
// 4. Kall funksjonen med 5 og 3. Lagre resultatet i en variabel.
// 5. Skriv ut resultatet og test også med 10 og 20 samt -2 og 2.
//
//
// Hint: return sender en verdi tilbake til stedet der funksjonen ble kalt.
//
// Løsningsforslag:


function add(a, b) {
    return a + b;
}
const result = add(5, 3);
console.log(result);
console.log(add(10, 20));
console.log(add(-2, 2));
