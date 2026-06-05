const inputnome = document.getElementById('nomeingrediente');
const inputpreco = document.getElementById('precoembalagem');
const inputtotal = document.getElementById('pesototal');
const inputusado = document.getElementById('pesousado');
const btnadicionar = document.getElementById('btnadicionar');
const corpotabela = document.getElementById('corpotabela');
const txtcustototal = document.getElementById('custototalfinal');

//lista para guardar os ingredientes
let listaingredientes = [];

//função pra calcular custo proporcional de um só item
function calcularcustoitem(preco, total, usado) {
    return (preco / total) * usado;
}

//função para atualizar a tabela
function atualizarinterface() {
    corpotabela.innerHTML = '';

    let custototalreceita = 0;

    listaingredientes.forEach((ingrediente, index) => {
        custototalreceita += ingrediente.custoproporcional;

        const linha = document.createElement('tr');

        linha.innerHTML = `
            <td>${ingrediente.nome}</td>
            <td>${ingrediente.quantidadeusada}g/ml</td>
            <td>${ingrediente.custoproporcional.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL'})}</td>
            <td></td>
        `;

        const botaodeletar = document.createElement('button');
        botaodeletar.innerText = 'Remover';
        botaodeletar.className = 'btn-deletar';

        botaodeletar.addEventListener('click', () => {
            removeringrediente(index);
        });

        linha.querySelector('td:last-child').appendChild(botaodeletar);

        corpotabela.appendChild(linha);
    });

    //atualiza o custo total final da receita
    txtcustototal.innerText = custototalreceita.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
}

//função para adicionar ingredientes ao array
function adicionaringrediente() {
    const nome = inputnome.value.trim();
    const preco = parseFloat(inputpreco.value);
    const total = parseFloat(inputtotal.value);
    const usado = parseFloat(inputusado.value);

    //validação
    if (!nome || isNaN(preco) || isNaN(total) || isNaN(usado) || total <= 0 || usado <= 0) {
        alert('Por favor, preencha os campos com valores válidos.');
        return;
    }

    //calcula o custo do ingrediente específico
    const custoproporcional = calcularcustoitem(preco, total, usado);

    //cria o objeto do ingrediente
    const novoingrediente = {
        nome: nome,
        quantidadeusada: usado,
        custoproporcional: custoproporcional
    };

    //salva o objeto na lista
    listaingredientes.push(novoingrediente);

    //atualiza a tela
    atualizarinterface();

    //limpa os campos para inserir o próximo ingrediente
    inputnome.value = '';
    inputpreco.value = '';
    inputtotal.value = '';
    inputusado.value = '';
    inputnome.focus();
}

function removeringrediente(index) {
    listaingredientes.splice(index, 1);
    atualizarinterface();
}

btnadicionar.addEventListener('click', adicionaringrediente);