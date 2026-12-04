const user = requireLogin();

if (user) {
  startCheckout();
}

function startCheckout() {
  if (getCart().length == 0) {
    document.getElementById('checkoutBox').innerHTML =
      '<div class="box"><p>Your cart is empty.</p><a class="btn" href="../Book-Catalog/catalog.html">Browse books</a></div>';
    return;
  }

  // Fill the form with the profile data
  document.getElementById('shipName').value = user.name;
  document.getElementById('shipPhone').value = user.phone;
  document.getElementById('shipAddress').value = user.address;

  showSummary();
}

function getShipping() {
  return Number(document.querySelector('input[name="shipping"]:checked').value);
}

function showSummary() {
  let html = '';

  getCart().forEach(function (line) {
    const book = getBook(line.id);
    html += `<div class="row-sum"><span>${book.title} x${line.qty}</span><b>${book.price * line.qty}</b></div>`;
  });

  const shipping = getShipping();

  html += `
    <div class="row-sum"><span>Shipping</span><b>${shipping == 0 ? 'Free' : shipping + ' EGP'}</b></div>
    <div class="row-sum"><b>Total</b><b>${cartTotal() + shipping} EGP</b></div>`;

  document.getElementById('summary').innerHTML = html;
}

function placeOrder(event) {
  event.preventDefault();

  const cart = getCart();

  // 1. Check the stock before confirming the order
  for (let i = 0; i < cart.length; i++) {
    const book = getBook(cart[i].id);
    if (cart[i].qty > book.stock) {
      alert('Not enough stock for "' + book.title + '". Only ' + book.stock + ' left.');
      return;
    }
  }

  // 2. Reduce the stock and collect the order items
  const books = getData('books', []);
  const items = [];

  cart.forEach(function (line) {
    const book = books.find(b => b.id == line.id);
    book.stock -= line.qty;
    items.push({ id: book.id, title: book.title, price: book.price, qty: line.qty });
  });

  saveData('books', books);

  // 3. Save the order
  const orders = getData('orders', []);
  const shipping = getShipping();

  const order = {
    id: orders.length + 1,
    userId: user.id,
    date: new Date().toLocaleDateString(),
    items: items,
    shipping: shipping,
    total: cartTotal() + shipping,
    name: document.getElementById('shipName').value,
    phone: document.getElementById('shipPhone').value,
    city: document.getElementById('shipCity').value,
    address: document.getElementById('shipAddress').value,
    status: 'Pending'
  };

  orders.push(order);
  saveData('orders', orders);
  saveData('cart', []);

  alert('Order placed! Your order number is #' + order.id);
  location.href = '../My-Orders/orders.html';
}
