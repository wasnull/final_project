function showCart() {
  const cart = getCart();

  if (cart.length == 0) {
    document.getElementById('cartBox').innerHTML =
      '<div class="box"><p>Your cart is empty.</p><a class="btn" href="../Book-Catalog/catalog.html">Browse books</a></div>';
    return;
  }

  let html = '';

  cart.forEach(function (line) {
    const book = getBook(line.id);

    html += `
      <div class="row">
        <img src="${book.image}" alt="${book.title}">
        <div class="info">
          <b>${book.title}</b><br>
          <span class="muted">${book.price} EGP each</span>
        </div>
        <div class="qty">
          <button onclick="changeQty(${book.id}, -1)">-</button>
          <span>${line.qty}</span>
          <button onclick="changeQty(${book.id}, 1)">+</button>
        </div>
        <b class="price">${book.price * line.qty} EGP</b>
        <button class="btn red small" onclick="removeBook(${book.id})">Remove</button>
      </div>`;
  });

  html += `
    <div class="cart-total">
      <h2>Total: ${cartTotal()} EGP</h2>
      <a class="btn" href="../Checkout/checkout.html">Proceed to Checkout</a>
    </div>`;

  document.getElementById('cartBox').innerHTML = html;
}

function changeQty(id, change) {
  const cart = getCart();
  const line = cart.find(l => l.id == id);
  const book = getBook(id);
  const newQty = line.qty + change;

  if (newQty < 1) return;

  if (newQty > book.stock) {
    alert('Only ' + book.stock + ' copies in stock.');
    return;
  }

  line.qty = newQty;
  saveData('cart', cart);
  showCart();
  showHeader();
}

function removeBook(id) {
  saveData('cart', getCart().filter(line => line.id != id));
  showCart();
  showHeader();
}

showCart();
