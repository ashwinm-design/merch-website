
document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("cart-list");
  const clearBtn = document.getElementById("clear-cart");

  if (!list) return;

  renderCartPage();

  list.addEventListener("click", (e) => {
    const removeBtn = e.target.closest(".btn-remove");
    const qtyBtn = e.target.closest(".qty-btn");

    if (removeBtn) {
      const id = Number(removeBtn.dataset.id);
      removeFromCart(id);
      updateCartBadge();
      renderCartPage();
      showToast("Item removed from cart");
    }

    if (qtyBtn) {
      const id = Number(qtyBtn.dataset.id);
      const action = qtyBtn.dataset.action;
      const cart = getCart();
      const item = cart.find((i) => i.id === id);
      if (!item) return;
      const newQty = action === "inc" ? item.qty + 1 : item.qty - 1;
      updateCartQuantity(id, newQty);
      updateCartBadge();
      renderCartPage();
    }
  });

  list.addEventListener("change", (e) => {
    if (e.target.classList.contains("qty-input")) {
      const id = Number(e.target.dataset.id);
      const qty = Number(e.target.value) || 1;
      updateCartQuantity(id, qty);
      updateCartBadge();
      renderCartPage();
    }
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      clearCart();
      updateCartBadge();
      renderCartPage();
      showToast("Cart cleared");
    });
  }
});
