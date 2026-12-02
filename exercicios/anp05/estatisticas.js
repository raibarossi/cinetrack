export function mediaNotas(lista) {
    if (lista.length === 0) {
        return 0;
    }

    const soma = lista.reduce((total, filme) => {
        return total + filme.nota;
    }, 0);

    return Math.round((soma / lista.length) * 10) / 10;
}

export function contagemPorStatus(lista) {
    return lista.reduce((contagem, filme) => {
        contagem[filme.status]++;
        return contagem;
    }, {
        assistido: 0,
        assistindo: 0,
        quero: 0
    });
}

export function ordenarPorNota(lista) {
    return [...lista].sort((a, b) => {
        return b.nota - a.nota;
    });
}