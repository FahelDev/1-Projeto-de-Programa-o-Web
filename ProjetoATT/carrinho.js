// carrinho.js
document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "xxl_cart";
  const listaEl = document.getElementById("lista-carrinho");
  const totalEl = document.getElementById("total");
  const btnCheckout = document.getElementById("btnCheckout");

  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    const countEl = document.getElementById("cart-count");
    if (countEl) {
      const totalQty = cart.reduce((s, it) => s + (it.quantidade || 0), 0);
      countEl.textContent = totalQty;
    }
  }

  function formatBR(value) {
    return value.toFixed(2).replace(".", ",");
  }

  function renderCart() {
    const cart = getCart();
    listaEl.innerHTML = "";
    if (!cart.length) {
      listaEl.innerHTML = `<li style="padding:20px;background:#fff;border-radius:10px;">Seu carrinho está vazio.</li>`;
      totalEl.textContent = "0,00";
      return;
    }

    let total = 0;
    cart.forEach((item, idx) => {
      const preco = Number(item.preco) || 0;
      const quantidade = item.quantidade || 1;
      const subtotal = preco * quantidade;
      total += subtotal;

      const li = document.createElement("li");
      li.className = "cart-product";
      li.innerHTML = `
        <img src="${item.imagem}" alt="${item.nome}">
        <div class="cart-info">
          <h4>${item.nome}</h4>
          ${item.tamanho ? `<p>Tamanho: <strong>${item.tamanho}</strong></p>` : ""}
          <span>Preço unitário: R$ ${formatBR(preco)}</span>
          <div style="margin-top:8px; display:flex; align-items:center; gap:8px;">
            <button class="qty-btn" data-action="minus" data-idx="${idx}">−</button>
            <span style="margin:0 10px">${quantidade}</span>
            <button class="qty-btn" data-action="plus" data-idx="${idx}">+</button>
          </div>
        </div>
        <div style="text-align:right">
          <div style="font-weight:600">Subtotal: R$ ${formatBR(subtotal)}</div>
          <button class="remove-btn" data-idx="${idx}">Remover</button>
        </div>
      `;
      listaEl.appendChild(li);
    });

    totalEl.textContent = formatBR(total);
    attachCartButtons();
  }

  function attachCartButtons() {
    // remover
    document.querySelectorAll(".remove-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        let cart = getCart();
        cart.splice(idx, 1);
        saveCart(cart);
        renderCart();
      });
    });

    // alterar quantidade
    document.querySelectorAll(".qty-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        const action = btn.dataset.action;
        let cart = getCart();
        if (!cart[idx]) return;
        if (action === "plus") cart[idx].quantidade = (cart[idx].quantidade || 1) + 1;
        if (action === "minus") {
          cart[idx].quantidade = (cart[idx].quantidade || 1) - 1;
          if (cart[idx].quantidade < 1) cart[idx].quantidade = 1;
        }
        saveCart(cart);
        renderCart();
      });
    });
  }

  // 🔽 Redirecionamento suave para o checkout
  if (btnCheckout) {
    btnCheckout.addEventListener("click", () => {
      const cart = getCart();
      if (!cart.length) {
        alert("Seu carrinho está vazio. Adicione produtos antes de finalizar a compra!");
        return;
      }

      // efeito visual antes do redirecionamento
      btnCheckout.textContent = "Redirecionando...";
      btnCheckout.disabled = true;
      btnCheckout.style.opacity = "0.7";

      setTimeout(() => {
        window.location.href = "checkout.html";
      }, 800);
    });
  }

  renderCart();
});
