export default function shuffleArray(Array) {
    for (let i = Array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let k = Array[i];
        Array[i] = Array[j];
        Array[j] = k;
    }
    return Array;
}   