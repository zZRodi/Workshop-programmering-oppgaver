// Inventory
//
// Mål: Lagre og endre en liste med gjenstander.
//
// Steg for steg:
// 1. Lag en array kalt inventory med Sword, Shield, Potion, Bow og Armor.
// 2. Skriv ut hele arrayen.
// 3. Legg til Helmet på slutten av arrayen.
// 4. Fjern Potion fra arrayen.
// 5. Bruk en løkke til å skrive ut en gjenstand per linje.
// 6. Kontroller at listen fortsatt har fem gjenstander/verdier.
//
// eksempel:
// Sword
// Shield
// Bow
// Armor
// Helmet (etter endringene)
//
// Hint: Undersøk push(), indexOf(), splice() og for...of.
//
// Løsningsforslag:


const inventory = ["Sword", "Shield", "Potion", "Bow", "Armor"];
console.log(inventory);
inventory.push("Helmet");
const index = inventory.indexOf("Potion");
if (index !== -1) {
    inventory.splice(index, 1);
}
for (const item of inventory) {
    console.log(item);
}
