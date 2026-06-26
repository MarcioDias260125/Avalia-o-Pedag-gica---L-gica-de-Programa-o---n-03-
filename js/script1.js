//Array
const listaDeLotes = []
const VALOR_METRO_QUADRADO = 550.00 ; // Corrigido para maiúsculas

const formLote = document.getElementById('fomrLote'); 
const listaLotesBody = document.getElementById('listaLotesBody');

function calcularArea(comprimento, largura) {
    return comprimento * largura;
}

function calcularAdicional(valorBase) {
    if (valorBase <= 20000.00) return 0;
    if (valorBase <= 100000.00) return valorBase * 0.05;
    if (valorBase <= 500000.00) return valorBase * 0.10;
    if (valorBase <= 1000000.00) return valorBase * 0.15;
    return valorBase * 0.20;
}

function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function atualizarTabela() {
    listaLotesBody.innerHTML = '';

    for (const lote of listaDeLotes) {
        const linha = document.createElement('tr');
        const textoAdicional = lote.valorAdicional === 0 ? 'Isento' : formatarMoeda(lote.valorAdicional);

        linha.innerHTML = `
            <td>${lote.descricao}</td>
            <td>${lote.comprimento.toFixed(2)} m</td>
            <td>${lote.largura.toFixed(2)} m</td>
            <td>${lote.area.toFixed(2)} m²</td>
            <td>${formatarMoeda(lote.valorBase)}</td>
            <td>${textoAdicional}</td>
        `;

        listaLotesBody.appendChild(linha);
    }
}

// O escopo da função foi corrigido aqui para abraçar todo o cálculo e inserção
formLote.addEventListener('submit', function(event) {
    event.preventDefault(); 

    const descricao = document.getElementById('descricao').value;
    const comprimento = parseFloat(document.getElementById('comprimento').value);
    const largura = parseFloat(document.getElementById('largura').value);

    if (!descricao || isNaN(comprimento) || isNaN(largura)) {
        alert('Por favor, preencha todos os campos corretamente.');
        return;
    }

    const area = calcularArea(comprimento, largura);
    const valorBase = area * VALOR_METRO_QUADRADO;
    const valorAdicional = calcularAdicional(valorBase);

    // Salva o novo lote no array
    const novoLote = {
        descricao,
        comprimento,
        largura,
        area,
        valorBase,
        valorAdicional
    };
    listaDeLotes.push(novoLote);

    // Atualiza a tela e limpa os campos
    atualizarTabela();
    formLote.reset();
});
