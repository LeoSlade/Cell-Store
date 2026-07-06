// ========================================
// Slade Cell - JavaScript
// Desenvolvido por Leo
// ========================================

console.log("Script da Slade Cell carregado com sucesso!");

// ========================================
// FUNÇÕES DO CARRINHO
// ========================================

function obterCarrinho() {
    return JSON.parse(localStorage.getItem("carrinho")) || [];
}

function salvarCarrinho(carrinho) {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

function adicionarAoCarrinho(nomeProduto, precoProduto, imagemProduto) {

    let carrinho = obterCarrinho();

    const produtoExistente = carrinho.find(produto => produto.nome === nomeProduto);

    if (produtoExistente) {

        produtoExistente.quantidade++;

    } else {

        carrinho.push({
            nome: nomeProduto,
            preco: precoProduto,
            imagem: imagemProduto,
            quantidade: 1
        });

    }

    salvarCarrinho(carrinho);

    console.log(carrinho);

}

function removerProduto(nomeProduto) {

    let carrinho = obterCarrinho();

    carrinho = carrinho.filter(produto => produto.nome !== nomeProduto);

    salvarCarrinho(carrinho);

    mostrarCarrinho();

}

function limparCarrinho() {

    localStorage.removeItem("carrinho");

    mostrarCarrinho();

}

function finalizarCompra() {

    const carrinho = obterCarrinho();

    if (carrinho.length === 0) {

        alert("Seu carrinho está vazio!");

        return;

    }

    alert("🎉 Compra realizada com sucesso!\n\nObrigado por comprar na Slade Cell!");

    localStorage.removeItem("carrinho");

    mostrarCarrinho();

}

function atualizarBotoesCarrinho() {

    const botaoLimpar = document.querySelector("#limparCarrinho");
    const botaoFinalizar = document.querySelector("#finalizarCompra");

    if (!botaoLimpar || !botaoFinalizar) return;

    const carrinho = obterCarrinho();

    const vazio = carrinho.length === 0;

    botaoLimpar.disabled = vazio;
    botaoFinalizar.disabled = vazio;

}

function mostrarCarrinho() {

    const listaCarrinho = document.querySelector("#listaCarrinho");

    if (!listaCarrinho) return;

    const totalCarrinho = document.querySelector("#totalCarrinho");

    listaCarrinho.innerHTML = "";

    let carrinho = obterCarrinho();

    if (carrinho.length === 0) {

        listaCarrinho.innerHTML = `
            <div class="item">
                <h3>🛒 Seu carrinho está vazio.</h3>
                <p>Adicione alguns produtos para começar sua compra.</p>
            </div>
        `;

        totalCarrinho.textContent = "Total: R$ 0,00";

        atualizarBotoesCarrinho();

        return;

    }

    let total = 0;

    carrinho.forEach(produto => {

        const preco = Number(
            produto.preco
                .replace("R$", "")
                .replace(".", "")
                .replace(",", ".")
                .replace(" à vista", "")
        );

        total += preco * produto.quantidade;

        listaCarrinho.innerHTML += `
            <div class="item">

                <img src="${produto.imagem}" alt="${produto.nome}" width="120">

                <h3>${produto.nome}</h3>

                <p>${produto.preco}</p>

                <p>Quantidade: ${produto.quantidade}</p>

                <button class="remover" data-nome="${produto.nome}">
                    ❌ Remover
                </button>

            </div>
        `;

    });

    totalCarrinho.textContent =
        `Total: R$ ${total.toLocaleString("pt-BR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })}`;

    const botoesRemover = document.querySelectorAll(".remover");

    botoesRemover.forEach(botao => {

        botao.addEventListener("click", () => {

            removerProduto(botao.dataset.nome);

        });

    });

    atualizarBotoesCarrinho();

}

// ========================================
// PÁGINA INICIAL
// ========================================

const paginaInicial = document.querySelector(".hero");

if (paginaInicial) {

    const botaoComprar = paginaInicial.querySelector(".comprar");

    botaoComprar.addEventListener("click", () => {

        window.location.href = "produtos.html";

    });

}

// ========================================
// PÁGINA PRODUTOS
// ========================================

const botoesComprar = document.querySelectorAll(".produto .comprar, .hero-produto .comprar");

botoesComprar.forEach(botao => {

    botao.addEventListener("click", () => {

        const produto = botao.parentElement;

        const nomeProduto = produto.querySelector(".nome").textContent;
        const precoProduto = produto.querySelector(".preco").textContent;
        const imagemProduto = produto.querySelector("img").getAttribute("src");

        adicionarAoCarrinho(nomeProduto, precoProduto, imagemProduto);

        alert("Produto adicionado ao carrinho!");

    });

});

// ========================================
// EVENTOS DOS BOTÕES DO CARRINHO
// ========================================

const botaoLimpar = document.querySelector("#limparCarrinho");

if (botaoLimpar) {

    botaoLimpar.addEventListener("click", () => {

        if (confirm("Deseja realmente limpar todo o carrinho?")) {

            limparCarrinho();

        }

    });

}

const botaoFinalizar = document.querySelector("#finalizarCompra");

if (botaoFinalizar) {

    botaoFinalizar.addEventListener("click", () => {

        finalizarCompra();

    });

}

// ========================================
// INICIALIZAÇÃO
// ========================================

mostrarCarrinho();