// ===== Funções de Controle do Carrinho =====

// Pega o carrinho salvo
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

// Salva o carrinho
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Atualiza a exibição do carrinho
function atualizarCarrinho() {
  const listaCarrinho = document.getElementById("cart-items") || document.getElementById("lista-carrinho");
  const totalElemento = document.getElementById("total");
  const cart = getCart();

  if (!listaCarrinho) return;

  listaCarrinho.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.classList.add("cart-product");

    li.innerHTML = `
      <img src="${item.imagem}" alt="${item.nome}">
      <div class="cart-info">
        <h4>${item.nome}</h4>
        <span>R$ ${item.preco.toFixed(2)}</span><br>
        <span>Quantidade: ${item.quantidade}</span>
      </div>
      <button class="remove-btn" onclick="removerItem(${index})">Remover</button>
    `;

    listaCarrinho.appendChild(li);
    total += item.preco * item.quantidade;
  });

  if (totalElemento) totalElemento.textContent = total.toFixed(2);
}

// Adiciona produto ao carrinho e redireciona para o carrinho
function addToCart({ nome, preco, imagem }) {
  const cart = getCart();
  const existing = cart.find(item => item.nome === nome);

  if (existing) {
    existing.quantidade++;
  } else {
    cart.push({
      nome,
      preco: Number(preco),
      imagem: imagem || "",
      quantidade: 1
    });
  }

  saveCart(cart);

  // ✅ Vai para o carrinho
  window.location.href = "carrinho.html";
}

// Remove item pelo índice
function removerItem(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  atualizarCarrinho(); // Atualiza visualmente
}

// Redireciona para checkout
function finalizarCompra() {
  alert("Redirecionando para o checkout...");
  // Aqui você depois coloca o link real
  window.location.href = "checkout.html";
}


// Atualiza carrinho ao abrir carrinho.html automaticamente
document.addEventListener("DOMContentLoaded", atualizarCarrinho);

// Pesquisar item

function searchProduct() {
    const query = document.getElementById("searchInput").value.trim();

    if (query === "") {
        alert("Digite algo para pesquisar.");
        return;
    }

    // Redireciona para outra página com a pesquisa na URL
    window.location.href = `pesquisa.html?query=${encodeURIComponent(query)}`;
}

// Ativar com ENTER
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("searchInput").addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            searchProduct();
        }
    });
});

