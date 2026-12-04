const user = requireLogin();

if (user) {
  showOrders();
}

function showOrders() {
  let html = '';

  getData('orders', []).forEach(function (order) {
    if (order.userId != user.id) return;

    let items = '';
    order.items.forEach(function (item) {
      items += `<p>${item.title} x${item.qty} - ${item.price * item.qty} EGP</p>`;
    });

    // new orders go first
    html = `
      <div class="box order">
        <div class="order-top">
          <b>Order #${order.id} <span class="muted">(${order.date})</span></b>
          <b>Status: ${order.status}</b>
        </div>
        ${items}
        <p class="muted">Ship to: ${order.name}, ${order.address}, ${order.city} - ${order.phone}</p>
        <p><b>Total: ${order.total} EGP</b> (shipping: ${order.shipping == 0 ? 'Free' : order.shipping + ' EGP'})</p>
      </div>` + html;
  });

  document.getElementById('ordersBox').innerHTML =
    html || '<div class="box"><p>You have no orders yet.</p><a class="btn" href="../Book-Catalog/catalog.html">Browse books</a></div>';
}
