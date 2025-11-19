const luzes = [
    { id: 'luz-vermelha', duracao: 3000 }, // 3 segundos
    { id: 'luz-amarela', duracao: 1000 },  // 1 segundo
    { id: 'luz-verde', duracao: 4000 }    // 4 segundos
];

let indiceLuzAtual = 0; // Começa no vermelho (índice 0)

function desativarTodasAsLuzes() {
    // Remove a classe 'ativo' de todas as luzes
    document.querySelectorAll('.luz').forEach(luz => {
        luz.classList.remove('ativo');
    });
}

function mudarLuz() {
    // 1. Desativa a luz atual
    desativarTodasAsLuzes();

    // 2. Obtém os dados da próxima luz
    const luzAtual = luzes[indiceLuzAtual];

    // 3. Ativa a próxima luz (adiciona a classe 'ativo' no elemento HTML)
    const elementoLuz = document.getElementById(luzAtual.id);
    if (elementoLuz) {
        elementoLuz.classList.add('ativo');
    }

    // 4. Calcula o índice da próxima luz (usa o operador módulo % para fazer o loop 0, 1, 2, 0, 1, 2...)
    indiceLuzAtual = (indiceLuzAtual + 1) % luzes.length;
}

// Inicializa a primeira mudança de luz imediatamente
mudarLuz();

// Inicia o ciclo do semáforo, chamando a função 'mudarLuz' a cada X milissegundos
// Nota: Para simular o tempo real do semáforo, usamos a duração TOTAL de todas as luzes.
const duracaoTotal = luzes.reduce((soma, luz) => soma + luz.duracao, 0);

// Esta implementação usaria setTimeout encadeado para respeitar as durações individuais
function iniciarCicloSemaforo() {
    const luz = luzes[indiceLuzAtual];
    
    // Ativa a luz e espera sua duração
    desativarTodasAsLuzes();
    const elementoLuz = document.getElementById(luz.id);
    if (elementoLuz) {
        elementoLuz.classList.add('ativo');
    }

    // Passa para a próxima luz no próximo ciclo
    indiceLuzAtual = (indiceLuzAtual + 1) % luzes.length;

    // Define o tempo que a luz atual ficará acesa antes de chamar a próxima
    setTimeout(iniciarCicloSemaforo, luz.duracao);
}

// Inicia o ciclo a partir do vermelho (índice 0)
iniciarCicloSemaforo();