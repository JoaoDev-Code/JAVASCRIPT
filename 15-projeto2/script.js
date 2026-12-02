
// ==========================================
// 🍔 LANCHONETE DO JS
// Sistema completo de pedidos
// ==========================================


// 1. ARRAY DOS PRODUTOS

const produtos = [
    {
        id: 1,
        nome: "Hambúrguer",
        preco: 25.00,
        imagem: "🍔",
        categoria: "Lanches",
        descricao: "Hambúrguer artesanal de qualidade."
    },
    {
        id: 2,
        nome: "Pizza",
        preco: 40.00,
        imagem: "🍕",
        categoria: "Lanches",
        descricao: "Pizza com queijo e molho artesanal."
    },
    {
        id: 3,
        nome: "Batata Frita",
        preco: 12.00,
        imagem: "🍟",
        categoria: "Acompanhamentos",
        descricao: "Batatas crocantes e saborosas."
    },
    {
        id: 4,
        nome: "Refrigerante",
        preco: 8.00,
        imagem: "🥤",
        categoria: "Bebidas",
        descricao: "Bebida gelada."
    },
    {
        id: 5,
        nome: "Hot Dog",
        preco: 15.00,
        imagem: "🌭",
        categoria: "Lanches",
        descricao: "Cachorro-quente completo."
    },
    {
        id: 6,
        nome: "Sorvete",
        preco: 10.00,
        imagem: "🍦",
        categoria: "Sobremesas",
        descricao: "Sorvete cremoso."
    },
    {
        id: 7,
        nome: "Suco Natural",
        preco: 9.00,
        imagem: "🧃",
        categoria: "Bebidas",
        descricao: "Suco natural refrescante."
    },
    {
        id: 8,
        nome: "Brownie",
        preco: 12.00,
        imagem: "🍫",
        categoria: "Sobremesas",
        descricao: "Brownie de chocolate."
    }
];


// 2. CONFIGURAÇÕES

const taxaEntrega = 5.00;

let categoriaSelecionada = "Todos";

let pesquisa = "";


// 3. CARRINHO E LOCALSTORAGE

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];


// 4. ELEMENTOS DO HTML

const listaProdutos = document.querySelector("#lista-produtos");

const listaCarrinho = document.querySelector("#lista-carrinho");

const quantidade = document.querySelector("#quantidade");

const total = document.querySelector("#total");

const botaoFinalizar = document.querySelector("#finalizar");


// 5. FORMATAÇÃO DE PREÇOS

function formatarPreco(valor) {

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

}


// 6. NOTIFICAÇÕES

function notificar(mensagem) {

    let aviso = document.querySelector("#aviso");

    if (!aviso) {

        aviso = document.createElement("div");

        aviso.id = "aviso";

        document.body.appendChild(aviso);

        aviso.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #222;
            color: white;
            padding: 15px 22px;
            border-radius: 8px;
            z-index: 9999;
            box-shadow: 0 3px 10px #0003;
        `;
    }

    aviso.innerHTML = mensagem;

    aviso.style.display = "block";

    clearTimeout(aviso.timer);

    aviso.timer = setTimeout(function() {

        aviso.style.display = "none";

    }, 2500);

}


// 7. CRIAR BARRA DE PESQUISA E FILTROS

function criarControles() {

    let controles = document.querySelector("#controles");

    if (!controles) {

        controles = document.createElement("div");

        controles.id = "controles";

        listaProdutos.parentElement.insertBefore(
            controles,
            listaProdutos
        );

        controles.innerHTML = `
            <input
                type="text"
                id="pesquisa"
                placeholder="🔎 Pesquisar produto..."
            >

            <div id="categorias"></div>
        `;

        const campoPesquisa = document.querySelector("#pesquisa");

        campoPesquisa.style.cssText = `
            width: 100%;
            padding: 12px;
            border: 1px solid #ddd;
            border-radius: 8px;
            margin-bottom: 15px;
            font-size: 15px;
        `;

        campoPesquisa.addEventListener("input", function() {

            pesquisa = this.value.toLowerCase();

            mostrarProdutos();

        });

    }

    mostrarCategorias();

}


// 8. MOSTRAR CATEGORIAS

function mostrarCategorias() {

    const categorias = document.querySelector("#categorias");

    categorias.innerHTML = "";

    let listaCategorias = ["Todos"];

    for (let i = 0; i < produtos.length; i++) {

        if (!listaCategorias.includes(produtos[i].categoria)) {

            listaCategorias.push(produtos[i].categoria);

        }

    }

    for (let i = 0; i < listaCategorias.length; i++) {

        let botao = document.createElement("button");

        botao.innerHTML = listaCategorias[i];

        botao.style.margin = "4px";

        if (categoriaSelecionada === listaCategorias[i]) {

            botao.style.backgroundColor = "#333";

        }

        botao.addEventListener("click", function() {

            categoriaSelecionada = listaCategorias[i];

            mostrarCategorias();

            mostrarProdutos();

        });

        categorias.appendChild(botao);

    }

}


// 9. MOSTRAR PRODUTOS

function mostrarProdutos() {

    listaProdutos.innerHTML = "";

    let encontrados = 0;

    for (let i = 0; i < produtos.length; i++) {

        let produto = produtos[i];

        let correspondeCategoria =
            categoriaSelecionada === "Todos" ||
            produto.categoria === categoriaSelecionada;

        let correspondePesquisa =
            produto.nome.toLowerCase().includes(pesquisa);

        if (correspondeCategoria && correspondePesquisa) {

            encontrados++;

            listaProdutos.innerHTML += `
                <div class="produto">

                    <div class="imagem">
                        ${produto.imagem}
                    </div>

                    <h3>${produto.nome}</h3>

                    <p>${produto.descricao}</p>

                    <strong>
                        ${formatarPreco(produto.preco)}
                    </strong>

                    <br><br>

                    <button data-adicionar="${produto.id}">
                        Adicionar ao carrinho
                    </button>

                </div>
            `;

        }

    }

    if (encontrados === 0) {

        listaProdutos.innerHTML = `
            <p>Nenhum produto encontrado.</p>
        `;

    }

    // Eventos dos botões de adicionar

    const botoes = document.querySelectorAll("[data-adicionar]");

    for (let i = 0; i < botoes.length; i++) {

        botoes[i].addEventListener("click", function() {

            let id = Number(this.dataset.adicionar);

            adicionarCarrinho(id);

        });

    }

}


// 10. ADICIONAR AO CARRINHO

function adicionarCarrinho(id) {

    for (let i = 0; i < produtos.length; i++) {

        if (produtos[i].id === id) {

            let encontrado = false;

            for (let j = 0; j < carrinho.length; j++) {

                if (carrinho[j].id === id) {

                    carrinho[j].quantidade++;

                    encontrado = true;

                }

            }

            if (encontrado === false) {

                carrinho.push({
                    ...produtos[i],
                    quantidade: 1
                });

            }

            salvarCarrinho();

            mostrarCarrinho();

            notificar(produtos[i].nome + " adicionado!");

        }

    }

}


// 11. AUMENTAR QUANTIDADE

function aumentarQuantidade(id) {

    for (let i = 0; i < carrinho.length; i++) {

        if (carrinho[i].id === id) {

            carrinho[i].quantidade++;

        }

    }

    salvarCarrinho();

    mostrarCarrinho();

}


// 12. DIMINUIR QUANTIDADE

function diminuirQuantidade(id) {

    for (let i = 0; i < carrinho.length; i++) {

        if (carrinho[i].id === id) {

            carrinho[i].quantidade--;

            if (carrinho[i].quantidade <= 0) {

                carrinho.splice(i, 1);

            }

            break;

        }

    }

    salvarCarrinho();

    mostrarCarrinho();

}


// 13. REMOVER PRODUTO

function removerProduto(id) {

    for (let i = 0; i < carrinho.length; i++) {

        if (carrinho[i].id === id) {

            carrinho.splice(i, 1);

            break;

        }

    }

    salvarCarrinho();

    mostrarCarrinho();

    notificar("Produto removido!");

}


// 14. SALVAR CARRINHO

function salvarCarrinho() {

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

}


// 15. MOSTRAR CARRINHO

function mostrarCarrinho() {

    listaCarrinho.innerHTML = "";

    let subtotal = 0;

    let totalItens = 0;

    if (carrinho.length === 0) {

        listaCarrinho.innerHTML = `
            <p class="vazio">
                Seu carrinho está vazio!
            </p>
        `;

    }

    for (let i = 0; i < carrinho.length; i++) {

        let produto = carrinho[i];

        let valorProduto = produto.preco * produto.quantidade;

        subtotal += valorProduto;

        totalItens += produto.quantidade;

        listaCarrinho.innerHTML += `
            <div class="item-carrinho">

                <div>

                    <p>
                        ${produto.imagem} ${produto.nome}
                    </p>

                    <strong>
                        ${formatarPreco(valorProduto)}
                    </strong>

                    <div style="margin-top: 10px;">

                        <button data-diminuir="${produto.id}">
                            -
                        </button>

                        <strong style="margin: 0 10px;">
                            ${produto.quantidade}
                        </strong>

                        <button data-aumentar="${produto.id}">
                            +
                        </button>

                        <button
                            data-remover="${produto.id}"
                            style="background: #c0392b; margin-left: 5px;"
                        >
                            X
                        </button>

                    </div>

                </div>

            </div>
        `;

    }

    // Calcular entrega e total

    let entrega = carrinho.length > 0 ? taxaEntrega : 0;

    let valorTotal = subtotal + entrega;

    // Atualizar informações

    quantidade.innerHTML = totalItens;

    total.innerHTML = formatarPreco(valorTotal);

    atualizarResumo(subtotal, entrega);

    // Eventos dos botões do carrinho

    const aumentar = document.querySelectorAll("[data-aumentar]");

    const diminuir = document.querySelectorAll("[data-diminuir]");

    const remover = document.querySelectorAll("[data-remover]");

    for (let i = 0; i < aumentar.length; i++) {

        aumentar[i].addEventListener("click", function() {

            aumentarQuantidade(Number(this.dataset.aumentar));

        });

    }

    for (let i = 0; i < diminuir.length; i++) {

        diminuir[i].addEventListener("click", function() {

            diminuirQuantidade(Number(this.dataset.diminuir));

        });

    }

    for (let i = 0; i < remover.length; i++) {

        remover[i].addEventListener("click", function() {

            removerProduto(Number(this.dataset.remover));

        });

    }

}


// 16. ATUALIZAR RESUMO

function atualizarResumo(subtotal, entrega) {

    let resumo = document.querySelector(".resumo");

    let informacoes = document.querySelector("#informacoes");

    if (!informacoes) {

        informacoes = document.createElement("div");

        informacoes.id = "informacoes";

        resumo.insertBefore(
            informacoes,
            resumo.querySelector("h3")
        );

    }

    informacoes.innerHTML = `
        <p>Subtotal: ${formatarPreco(subtotal)}</p>

        <p>Taxa de entrega: ${formatarPreco(entrega)}</p>
    `;

}


// 17. LIMPAR CARRINHO

function limparCarrinho() {

    if (carrinho.length === 0) {

        notificar("O carrinho já está vazio!");

        return;

    }

    let confirmar = confirm("Deseja realmente limpar o carrinho?");

    if (confirmar) {

        carrinho = [];

        salvarCarrinho();

        mostrarCarrinho();

        notificar("Carrinho limpo!");

    }

}


// Criar botão de limpar

function criarBotaoLimpar() {

    let botao = document.querySelector("#limpar");

    if (!botao) {

        botao = document.createElement("button");

        botao.id = "limpar";

        botao.innerHTML = "Limpar carrinho";

        botao.style.cssText = `
            width: 100%;
            margin-top: 10px;
            background: #555;
        `;

        botao.addEventListener("click", limparCarrinho);

        botaoFinalizar.parentElement.appendChild(botao);

    }

}


// 18. FINALIZAR PEDIDO

function finalizarPedido() {

    if (carrinho.length === 0) {

        alert("Seu carrinho está vazio!");

        return;

    }

    let subtotal = 0;

    let resumoPedido = "🍔 LANCHONETE DO JS\n\n";

    resumoPedido += "RESUMO DO PEDIDO:\n";

    for (let i = 0; i < carrinho.length; i++) {

        let produto = carrinho[i];

        let valor = produto.preco * produto.quantidade;

        subtotal += valor;

        resumoPedido +=
            produto.nome + " x" + produto.quantidade +
            " - " + formatarPreco(valor) + "\n";

    }

    let entrega = taxaEntrega;

    let valorTotal = subtotal + entrega;

    resumoPedido += "\nSubtotal: " + formatarPreco(subtotal);

    resumoPedido += "\nEntrega: " + formatarPreco(entrega);

    resumoPedido += "\nTOTAL: " + formatarPreco(valorTotal);

    resumoPedido += "\n\nDeseja confirmar seu pedido?";

    let confirmar = confirm(resumoPedido);

    if (confirmar) {

        alert(
            "Pedido realizado com sucesso!\n\n" +
            "Total: " + formatarPreco(valorTotal) +
            "\n\nObrigado pela preferência! ❤️"
        );

        carrinho = [];

        salvarCarrinho();

        mostrarCarrinho();

    }

}


// 19. EVENTO DO BOTÃO FINALIZAR

botaoFinalizar.addEventListener("click", finalizarPedido);


// 20. INICIALIZAR SISTEMA

criarControles();

criarBotaoLimpar();

mostrarProdutos();

mostrarCarrinho();
