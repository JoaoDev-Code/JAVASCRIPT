
// Array dos produtos
const produtos = [
    {
        id: 1,
        nome: 'Hamburguer',
        preco: 25.00,
        imagem: "🍔"
    },
    {
        id: 2,
        nome: 'Pizza',
        preco: 40.00,
        imagem: '🍕'
    },
    {
        id: 3,
        nome: "Batata Frita",
        preco: 12.00,
        imagem: "🍟"
    },
    {
        id: 4,
        nome: "Refrigerante",
        preco: 8.00,
        imagem: '🥤'
    }
];

// Criando o array do carrinho
let carrinho = [];

// Mostrar produtos
function mostrarProdutos() {

    // Selecionando a lista do HTML
    let lista = document.querySelector('#lista-produtos');

    lista.innerHTML = '';

    for(let i = 0; i < produtos.length; i++) {

        lista.innerHTML += `
            <div class="produto">
                <div class="imagem">${produtos[i].imagem}</div>

                <h3>${produtos[i].nome}</h3>

                <p>R$ ${produtos[i].preco.toFixed(2).replace('.', ',')}</p>

                <button id="${produtos[i].id}">
                    Adicionar ao carrinho
                </button>
            </div>
        `;
    }

    // Adicionar evento de clique nos botões
    for(let i = 0; i < produtos.length; i++) {

        let botao = document.getElementById(produtos[i].id);

        botao.addEventListener('click', function() {

            // Adicionando o produto ao carrinho
            adicionarCarrinho(produtos[i].id);

        });
    }
}

// Adicionar produto ao carrinho
function adicionarCarrinho(id) {

    for(let i = 0; i < produtos.length; i++) {

        if(produtos[i].id === id) {

            carrinho.push(produtos[i]);

        }
    }

    mostrarCarrinho();
}

// Mostrar produtos no carrinho
function mostrarCarrinho() {

    const lista = document.querySelector('#lista-carrinho');

    let somaTotalCarrinho = 0;

    // Limpar a lista antes de mostrar novamente
    lista.innerHTML = '';

    // Verificar se o carrinho está vazio
    if(carrinho.length === 0) {

        lista.innerHTML = '<p class="vazio">Seu carrinho está vazio!</p>';

    }

    // Percorrer os produtos do carrinho
    for(let i = 0; i < carrinho.length; i++) {

        lista.innerHTML += `
            <div class="item-carrinho">

                <p>${carrinho[i].imagem} ${carrinho[i].nome}</p>

                <strong>
                    R$ ${carrinho[i].preco.toFixed(2).replace(".", ",")}
                </strong>

            </div>
        `;

        somaTotalCarrinho += carrinho[i].preco;
    }

    // Atualizar quantidade
    document.querySelector('#quantidade').innerHTML = carrinho.length;

    // Atualizar valor total
    document.querySelector('#total').innerHTML =
        'R$ ' + somaTotalCarrinho.toFixed(2).replace(".", ",");
}

// Finalizar pedido
document.querySelector('#finalizar').addEventListener('click', function() {

    if(carrinho.length === 0) {

        alert('Seu carrinho está vazio!');

    } else {

        alert('Pedido realizado com sucesso! Total: R$ ' +
            carrinho.reduce(function(total, produto) {
                return total + produto.preco;
            }, 0).toFixed(2).replace(".", ",")
        );

        carrinho = [];

        mostrarCarrinho();
    }

});

// Chamar as funções
mostrarProdutos();
mostrarCarrinho();
