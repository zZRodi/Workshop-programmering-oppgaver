import { readFile, writeFile } from 'node:fs/promises';
const file = new URL('./spillere.json', import.meta.url);
export async function savePlayers(players) {
    try {
        await writeFile(file, JSON.stringify(players, null, 2), 'utf8');
        return true;
    } catch (error) {
        console.error("Kunne ikke lagre:", error.message);
        return false;
    }
}
export async function loadPlayers() {
    try {
        const data = JSON.parse(await readFile(file, 'utf8'));
        if (!Array.isArray(data)) throw new Error("Forventet en array");
        return data;
    } catch (error) {
        console.error("Kunne ikke lese:", error.message);
        return null;
    }
}
