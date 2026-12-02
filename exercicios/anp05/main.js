import { filmesIniciais } from "./filmes.js";

import {
    mediaNotas,
    contagemPorStatus,
    ordenarPorNota
} from "./estatisticas.js";

console.log("Filmes originais:");
console.log(filmesIniciais);

console.log("Média das notas:");
console.log(mediaNotas(filmesIniciais));

console.log("Contagem por status:");
console.log(contagemPorStatus(filmesIniciais));

const filmesOrdenados = ordenarPorNota(filmesIniciais);

console.log("Filmes ordenados pela nota:");
console.log(filmesOrdenados);

console.log("Array original depois da ordenação:");
console.log(filmesIniciais);