document.addEventListener("DOMContentLoaded", () => {

const produtos = [
  {
    id: 1,
    nome: "Vestido Floral Aurora",
    categoria: "vestido",
    preco: 159.9,
    tamanhos: ["P", "M", "G"],
    material: "Viscose leve",
    cor: "Branco floral",
    descricao: "Vestido leve com estampa floral, perfeito para dias quentes e looks delicados.",
    imagem: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=900&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=900&auto=format&fit=crop"
    ]
  },
  {
    id: 2,
    nome: "Blusa Linho Serena",
    categoria: "blusa",
    preco: 89.9,
    tamanhos: ["P", "M", "G", "GG"],
    material: "Linho com viscose",
    cor: "Off-white",
    descricao: "Blusa fresquinha com toque rústico e sofisticado, ideal para composições minimalistas.",
    imagem: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=900&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=900&auto=format&fit=crop"
    ]
  },
  {
    id: 3,
    nome: "Calça Alfaiataria Clara",
    categoria: "calca",
    preco: 189.9,
    tamanhos: ["36", "38", "40", "42"],
    material: "Crepe alfaiataria",
    cor: "Areia",
    descricao: "Calça de corte reto com cintura alta, proporcionando elegância e conforto para o trabalho ou eventos sociais.",
    imagem: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=900&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=900&auto=format&fit=crop"
    ]
  },
  {
    id: 4,
    nome: "Bolsa Palha Sol",
    categoria: "acessorio",
    preco: 119.9,
    tamanhos: ["Único"],
    material: "Palha natural trançada",
    cor: "Bege natural",
    descricao: "Bolsa artesanal com design redondo, o acessório indispensável para um dia de sol ou passeio ao ar livre.",
    imagem: "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=900&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=900&auto=format&fit=crop"
    ]
  },
  {
    id: 5,
    nome: "Vestido Midi Rosé",
    categoria: "vestido",
    preco: 179.9,
    tamanhos: ["P", "M", "G"],
    material: "Seda sintética",
    cor: "Rosé",
    descricao: "Vestido midi com caimento fluido e brilho suave, ideal para jantares e ocasiões especiais.",
    imagem: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=900&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=900&auto=format&fit=crop"
    ]
  },
  {
    id: 6,
    nome: "Camisa Oversized Nuvem",
    categoria: "blusa",
    preco: 129.9,
    tamanhos: ["P", "M", "G"],
    material: "Algodão premium",
    cor: "Azul bebê",
    descricao: "Camisa com modelagem ampla e tecido respirável, trazendo um ar moderno e despojado ao seu look.",
    imagem: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=900&auto=format&fit=crop",
    galeria: [
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=900&auto=format&fit=crop"
    ]
  }
];

const modalProdutoElemento = document.getElementById("modalProduto");
const modalProduto = new bootstrap.Modal(modalProdutoElemento);

const modalProdutoTitulo = document.getElementById("modalProdutoTitulo");
const modalProdutoImagem = document.getElementById("modalProdutoImagem");
const modalProdutoGaleria = document.getElementById("modalProdutoGaleria");
const modalProdutoCategoria = document.getElementById("modalProdutoCategoria");
const modalProdutoNome = document.getElementById("modalProdutoNome");
const modalProdutoPreco = document.getElementById("modalProdutoPreco");
const modalProdutoDescricao = document.getElementById("modalProdutoDescricao");
const modalProdutoMaterial = document.getElementById("modalProdutoMaterial");
const modalProdutoCor = document.getElementById("modalProdutoCor");
const modalProdutoTamanhos = document.getElementById("modalProdutoTamanhos");
const modalProdutoAviso = document.getElementById("modalProdutoAviso");
const modalAdicionarCarrinho = document.getElementById("modalAdicionarCarrinho");
const modalComprarAgora = document.getElementById("modalComprarAgora");

let produtoSelecionadoModal = null;
let tamanhoSelecionadoModal = null;

let categoriaAtual = "todos";
let termoBusca = "";

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
let cupomAplicado = JSON.parse(localStorage.getItem("cupomAplicado")) || null;

function salvarCarrinho() {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

const campoBusca = document.getElementById("campoBusca");
const listaProdutos = document.getElementById("listaProdutos");
const contadorCarrinho = document.getElementById("contadorCarrinho");
const itensCarrinho = document.getElementById("itensCarrinho");
const totalCarrinho = document.getElementById("totalCarrinho");

const cupomInput = document.getElementById("cupomInput");
const aplicarCupom = document.getElementById("aplicarCupom");
const mensagemCupom = document.getElementById("mensagemCupom");
const removerCupom = document.getElementById("removerCupom");

const abrirCarrinho = document.getElementById("abrirCarrinho");
const fecharCarrinho = document.getElementById("fecharCarrinho");
const carrinhoDrawer = document.getElementById("carrinhoDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const limparCarrinho = document.getElementById("limparCarrinho");
const confirmarLimparCarrinho = document.getElementById("confirmarLimparCarrinho");
const finalizarPedido = document.getElementById("finalizarPedido");
const continuarComprando = document.getElementById("continuarComprando");

const botoesFiltro = document.querySelectorAll(".filter-btn");

const modalConfirmacao = new bootstrap.Modal(
  document.getElementById("modalConfirmacao")
);

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

window.abrirModalProduto = function (produtoId) {
  const produto = produtos.find((item) => item.id === produtoId);

  if (!produto) return;

  produtoSelecionadoModal = produto;
  tamanhoSelecionadoModal = null;

  modalProdutoTitulo.textContent = produto.nome;
  modalProdutoImagem.src = produto.imagem;
  modalProdutoImagem.alt = produto.nome;
  modalProdutoCategoria.textContent = produto.categoria;
  modalProdutoNome.textContent = produto.nome;
  modalProdutoPreco.textContent = formatarPreco(produto.preco);
  modalProdutoDescricao.textContent = produto.descricao || "Descrição do produto em breve.";
  modalProdutoMaterial.textContent = produto.material || "Não informado";
  modalProdutoCor.textContent = produto.cor || "Não informado";

  modalProdutoAviso.classList.add("d-none");

  const galeria = produto.galeria && produto.galeria.length > 0
    ? produto.galeria
    : [produto.imagem];

  modalProdutoGaleria.innerHTML = galeria
    .map((imagem, index) => `
      <button 
        type="button" 
        class="product-modal__thumb ${index === 0 ? "active" : ""}"
        data-imagem="${imagem}"
      >
        <img src="${imagem}" alt="${produto.nome}" />
      </button>
    `)
    .join("");

  modalProdutoTamanhos.innerHTML = produto.tamanhos
    .map((tamanho) => `
      <button 
        type="button" 
        class="product-card__size modal-size-option"
        data-tamanho="${tamanho}"
      >
        ${tamanho}
      </button>
    `)
    .join("");

  modalProduto.show();
};

function renderizarProdutos(categoria = "todos") {
  listaProdutos.innerHTML = "";

  const produtosFiltrados = produtos.filter((produto) => {
    const correspondeCategoria =
      categoria === "todos" || produto.categoria === categoria;

    const correspondeBusca =
      produto.nome.toLowerCase().includes(termoBusca.toLowerCase()) ||
      produto.categoria.toLowerCase().includes(termoBusca.toLowerCase());

    return correspondeCategoria && correspondeBusca;
  });

  if (produtosFiltrados.length === 0) {
    listaProdutos.innerHTML = `
      <div class="col-12">
        <p class="text-center text-muted">
          Nenhuma peça encontrada.
        </p>
      </div>
    `;
    return;
  }

  produtosFiltrados.forEach((produto) => {
    const tamanhosHTML = produto.tamanhos
      .map((tamanho) => `
        <button 
          class="product-card__size size-option" 
          data-produto-id="${produto.id}" 
          data-tamanho="${tamanho}"
          type="button"
        >
          ${tamanho}
        </button>
      `)
      .join("");

    const card = document.createElement("div");
    card.className = "col-md-6 col-lg-4";

    card.innerHTML = `
      <article class="product-card" onclick="abrirModalProduto(${produto.id})">
        <img
          src="${produto.imagem}"
          alt="${produto.nome}"
          class="product-card__image"
        />

        <div class="product-card__body">
          <span class="product-card__category">${produto.categoria}</span>

          <h3 class="product-card__title">${produto.nome}</h3>

          <p class="product-card__price">${formatarPreco(produto.preco)}</p>

          <div class="product-card__sizes">
            ${tamanhosHTML}
          </div>

          <button 
            class="btn btn-primary w-100" 
            onclick="event.stopPropagation(); adicionarAoCarrinho(${produto.id})"
            >
            Adicionar ao carrinho
          </button>

          <p class="product-card__warning d-none" id="aviso-${produto.id}">
            Escolha um tamanho antes de adicionar.
          </p>
        </div>
      </article>
    `;

    listaProdutos.appendChild(card);
  });
}

function obterTamanhoSelecionado(produtoId) {
  const tamanhoSelecionado = document.querySelector(
    `.size-option.active[data-produto-id="${produtoId}"]`
  );

  return tamanhoSelecionado ? tamanhoSelecionado.dataset.tamanho : null;
}

window.adicionarAoCarrinho = function (produtoId) {
  const produto = produtos.find((item) => item.id === produtoId);
  const tamanhoSelecionado = obterTamanhoSelecionado(produtoId);
  const aviso = document.getElementById(`aviso-${produtoId}`);

  if (!tamanhoSelecionado) {
    aviso.classList.remove("d-none");
    return;
  }

  aviso.classList.add("d-none");

  const itemExistente = carrinho.find(
    (item) => item.id === produtoId && item.tamanho === tamanhoSelecionado
  );

  if (itemExistente) {
    itemExistente.quantidade += 1;
  } else {
    carrinho.push({
      ...produto,
      tamanho: tamanhoSelecionado,
      quantidade: 1
    });
  }

  atualizarCarrinho();
  abrirDrawerCarrinho();
};

function removerDoCarrinho(produtoId, tamanho) {
  carrinho = carrinho.filter(
    (item) => !(item.id === produtoId && item.tamanho === tamanho)
  );

  atualizarCarrinho();
}

function aumentarQuantidade(produtoId, tamanho) {
  const item = carrinho.find(
    (produto) => produto.id === produtoId && produto.tamanho === tamanho
  );

  if (item) {
    item.quantidade += 1;
  }

  atualizarCarrinho();
}

function diminuirQuantidade(produtoId, tamanho) {
  const item = carrinho.find(
    (produto) => produto.id === produtoId && produto.tamanho === tamanho
  );

  if (!item) return;

  if (item.quantidade === 1) {
    removerDoCarrinho(produtoId, tamanho);
  } else {
    item.quantidade -= 1;
  }

  atualizarCarrinho();
}

function limparTodoCarrinho() {
  if (carrinho.length === 0) return;

  fecharDrawerCarrinho(); // FECHA O CARRINHO

  setTimeout(() => {
    modalConfirmacao.show();
  }, 200); // pequeno delay pra animação
}

function salvarCupom() {
  localStorage.setItem("cupomAplicado", JSON.stringify(cupomAplicado));
}

function aplicarCupomDesconto() {
  const codigo = cupomInput.value.trim().toUpperCase();

  if (!codigo) {
    mensagemCupom.textContent = "Digite um cupom para aplicar.";
    mensagemCupom.className = "coupon-message error";
    return;
  }

  if (codigo === "SARAH10") {
    cupomAplicado = {
      codigo: "SARAH10",
      tipo: "percentual",
      valor: 10
    };

    mensagemCupom.textContent = "Cupom SARAH10 aplicado: 10% de desconto.";
    mensagemCupom.className = "coupon-message success";
    removerCupom.classList.remove("d-none");

    salvarCupom();
    atualizarCarrinho();
    return;
  }

  mensagemCupom.textContent = "Cupom inválido.";
  mensagemCupom.className = "coupon-message error";
}

function removerCupomAplicado() {
  cupomAplicado = null;
  localStorage.removeItem("cupomAplicado");

  cupomInput.value = "";
  mensagemCupom.textContent = "";
  mensagemCupom.className = "coupon-message";
  removerCupom.classList.add("d-none");

  atualizarCarrinho();
}

function atualizarCarrinho() {
  itensCarrinho.innerHTML = "";

  if (carrinho.length === 0) {
    itensCarrinho.innerHTML = `
      <p class="text-muted text-center mt-4">
        Seu carrinho está vazio.
      </p>
    `;
  }

  carrinho.forEach((item) => {
    const itemHTML = document.createElement("div");
    itemHTML.className = "cart-item";

    itemHTML.innerHTML = `
      <img src="${item.imagem}" alt="${item.nome}" />

      <div class="cart-item__info">
        <h4>${item.nome}</h4>
        <p>Tamanho: ${item.tamanho}</p>
        <p>${formatarPreco(item.preco)}</p>

        <div class="cart-item__actions">
          <button onclick="diminuirQuantidade(${item.id}, '${item.tamanho}')">-</button>
          <span>${item.quantidade}</span>
          <button onclick="aumentarQuantidade(${item.id}, '${item.tamanho}')">+</button>

          <button onclick="removerDoCarrinho(${item.id}, '${item.tamanho}')">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </div>
    `;

    itensCarrinho.appendChild(itemHTML);
  });

  const quantidadeTotal = carrinho.reduce((total, item) => total + item.quantidade, 0);

  const subtotal = carrinho.reduce(
  (total, item) => total + item.preco * item.quantidade,
  0
);

let desconto = 0;

if (cupomAplicado && cupomAplicado.tipo === "percentual") {
  desconto = subtotal * (cupomAplicado.valor / 100);
}

const valorTotal = subtotal - desconto;

contadorCarrinho.textContent = quantidadeTotal;

totalCarrinho.innerHTML = `
  <div class="cart-values">
    <span>Subtotal: ${formatarPreco(subtotal)}</span>
    ${
      desconto > 0
        ? `<span class="discount">Desconto: -${formatarPreco(desconto)}</span>`
        : ""
    }
    <strong>Total: ${formatarPreco(valorTotal)}</strong>
  </div>
`;

  salvarCarrinho();
}

function abrirDrawerCarrinho() {
  carrinhoDrawer.classList.add("active");
  cartOverlay.classList.add("active");
}

function fecharDrawerCarrinho() {
  carrinhoDrawer.classList.remove("active");
  cartOverlay.classList.remove("active");
}

function finalizarPedidoWhatsApp() {
  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio.");
    return;
  }

  const telefoneLoja = "5544997155447";

  const itensPedido = carrinho
    .map((item) => {
      return `- ${item.nome} | Tam: ${item.tamanho} | Qtd: ${item.quantidade} | ${formatarPreco(item.preco)}`;
    })
    .join("%0A");

  const subtotal = carrinho.reduce(
  (total, item) => total + item.preco * item.quantidade,
    0
    );

    let desconto = 0;

    if (cupomAplicado && cupomAplicado.tipo === "percentual") {
    desconto = subtotal * (cupomAplicado.valor / 100);
    }

  const valorTotal = subtotal - desconto;

  const mensagem = `
    Olá! Gostaria de finalizar este pedido:%0A%0A
    ${itensPedido}%0A%0A
    Subtotal: ${formatarPreco(subtotal)}%0A
    ${desconto > 0 ? `Cupom: ${cupomAplicado.codigo} | Desconto: -${formatarPreco(desconto)}%0A` : ""}
    Total: ${formatarPreco(valorTotal)}
    `;

  const url = `https://wa.me/${telefoneLoja}?text=${mensagem}`;

  window.open(url, "_blank");

    carrinho = [];
    salvarCarrinho();
    atualizarCarrinho();
}

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach((item) => item.classList.remove("active"));

    botao.classList.add("active");

    categoriaAtual = botao.dataset.category;
    renderizarProdutos(categoriaAtual);
  });
});

campoBusca.addEventListener("input", () => {
  termoBusca = campoBusca.value.trim();
  renderizarProdutos(categoriaAtual);
});

abrirCarrinho.addEventListener("click", abrirDrawerCarrinho);
fecharCarrinho.addEventListener("click", fecharDrawerCarrinho);
cartOverlay.addEventListener("click", fecharDrawerCarrinho);
aplicarCupom.addEventListener("click", aplicarCupomDesconto);

cupomInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    aplicarCupomDesconto();
  }
});

removerCupom.addEventListener("click", removerCupomAplicado);
limparCarrinho.addEventListener("click", limparTodoCarrinho);
confirmarLimparCarrinho.addEventListener("click", () => {
  carrinho = [];
  atualizarCarrinho();

  modalConfirmacao.hide();
});


finalizarPedido.addEventListener("click", finalizarPedidoWhatsApp);
continuarComprando.addEventListener("click", fecharDrawerCarrinho);

listaProdutos.addEventListener("click", (event) => {
  if (!event.target.classList.contains("size-option")) return;

  event.stopPropagation();
  
  const produtoId = event.target.dataset.produtoId;

  const botoesDoProduto = document.querySelectorAll(
    `.size-option[data-produto-id="${produtoId}"]`
  );

  botoesDoProduto.forEach((botao) => botao.classList.remove("active"));

  event.target.classList.add("active");

  const aviso = document.getElementById(`aviso-${produtoId}`);
  aviso.classList.add("d-none");
});

modalProdutoGaleria.addEventListener("click", (event) => {
  const thumb = event.target.closest(".product-modal__thumb");

  if (!thumb) return;

  modalProdutoImagem.src = thumb.dataset.imagem;

  document
    .querySelectorAll(".product-modal__thumb")
    .forEach((item) => item.classList.remove("active"));

  thumb.classList.add("active");
});

modalProdutoTamanhos.addEventListener("click", (event) => {
  const botao = event.target.closest(".modal-size-option");

  if (!botao) return;

  tamanhoSelecionadoModal = botao.dataset.tamanho;

  document
    .querySelectorAll(".modal-size-option")
    .forEach((item) => item.classList.remove("active"));

  botao.classList.add("active");
  modalProdutoAviso.classList.add("d-none");
});

modalAdicionarCarrinho.addEventListener("click", () => {
  if (!produtoSelecionadoModal) return;

  if (!tamanhoSelecionadoModal) {
    modalProdutoAviso.classList.remove("d-none");
    return;
  }

  const itemExistente = carrinho.find(
    (item) =>
      item.id === produtoSelecionadoModal.id &&
      item.tamanho === tamanhoSelecionadoModal
  );

  if (itemExistente) {
    itemExistente.quantidade += 1;
  } else {
    carrinho.push({
      ...produtoSelecionadoModal,
      tamanho: tamanhoSelecionadoModal,
      quantidade: 1
    });
  }

  atualizarCarrinho();
  modalProduto.hide();
  abrirDrawerCarrinho();
});

modalComprarAgora.addEventListener("click", () => {
  if (!produtoSelecionadoModal) return;

  if (!tamanhoSelecionadoModal) {
    modalProdutoAviso.classList.remove("d-none");
    return;
  }

  const itemExistente = carrinho.find(
    (item) =>
      item.id === produtoSelecionadoModal.id &&
      item.tamanho === tamanhoSelecionadoModal
  );

  if (itemExistente) {
    itemExistente.quantidade += 1;
  } else {
    carrinho.push({
      ...produtoSelecionadoModal,
      tamanho: tamanhoSelecionadoModal,
      quantidade: 1
    });
  }

  atualizarCarrinho();
  modalProduto.hide();
  abrirDrawerCarrinho();
});

modalProdutoImagem.addEventListener("mousemove", (e) => {
  const rect = modalProdutoImagem.getBoundingClientRect();

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const xPercent = (x / rect.width) * 100;
  const yPercent = (y / rect.height) * 100;

  modalProdutoImagem.style.transformOrigin = `${xPercent}% ${yPercent}%`;
  modalProdutoImagem.style.transform = "scale(1.8)";
});

modalProdutoImagem.addEventListener("mouseleave", () => {
  modalProdutoImagem.style.transform = "scale(1)";
  modalProdutoImagem.style.transformOrigin = "center";
});

renderizarProdutos();
atualizarCarrinho();

});