// FizzBuzz
//
// Mål: Kombiner løkker, modulo og flere betingelser.
//
// Steg for steg:
// 1. Lag en løkke fra 1 til 100.
// 2. Sjekk først om tallet er delelig på både 3 og 5. Skriv FizzBuzz.
// 3. Sjekk deretter om tallet er delelig på 3. Skriv Fizz.
// 4. Sjekk om tallet er delelig på 5. Skriv Buzz.
// 5. Hvis ingen betingelser stemmer, skriv selve tallet.
// 6. Sjekk spesielt tallene 3, 5, 15 og 30.
//
//eksempel:
// 1
// 2
// Fizz
// 4
// Buzz
// ...
// FizzBuzz (ved 15)
//
// Hint: Bruk % og && sammen med if, else if og else.
//
// Løsningsforslag:


for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}
