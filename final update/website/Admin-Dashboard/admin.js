const admin = requireLogin();
let editId = 0; // id of the book we are editing (0 = adding a new book)

if (admin && admin.role != 'admin') {
  location.href = '../Home/home.html'; // customers cannot open this page
}

if (admin && admin.role == 'admin') {
  showBooks();
  showOrders();
}

// ----- Books -----
function showBooks() {
  let html = '<tr><th>Title</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr>';

  getData('books', []).forEach(function (book) {
    html += `
      <tr>
        <td>${book.title}</td>
        <td>${book.category}</td>
        <td>${book.price} EGP</td>
        <td>
          <input type="number" min="0" id="stock${book.id}" value="${book.stock}">
          <button class="btn small" onclick="updateStock(${book.id})">Update</button>
        </td>
        <td>
          <button class="btn small" onclick="editBook(${book.id})">Edit</button>
          <button class="btn small red" onclick="deleteBook(${book.id})">Delete</button>
        </td>
      </tr>`;
  });

  document.getElementById('booksTable').innerHTML = html;
}

function saveBook(event) {
  event.preventDefault();

  const books = getData('books', []);

  const data = {
    title: document.getElementById('bookTitle').value.trim(),
    author: document.getElementById('bookAuthor').value.trim(),
    category: document.getElementById('bookCategory').value,
    price: Number(document.getElementById('bookPrice').value),
    stock: Number(document.getElementById('bookStock').value),
    year: Number(document.getElementById('bookYear').value),
    image: document.getElementById('bookImage').value.trim(),
    description: document.getElementById('bookDescription').value.trim()
  };

  if (editId) {
    Object.assign(books.find(b => b.id == editId), data); // update the old book
  } else {
    data.id = Date.now();
    books.push(data); // add a new book
  }

  saveData('books', books);
  clearForm();
  showBooks();
}

function editBook(id) {
  const book = getBook(id);
  editId = id;

  document.getElementById('formTitle').textContent = 'Edit Book';
  document.getElementById('bookTitle').value = book.title;
  document.getElementById('bookAuthor').value = book.author;
  document.getElementById('bookCategory').value = book.category;
  document.getElementById('bookPrice').value = book.price;
  document.getElementById('bookStock').value = book.stock;
  document.getElementById('bookYear').value = book.year;
  document.getElementById('bookImage').value = book.image;
  document.getElementById('bookDescription').value = book.description;

  window.scrollTo(0, 0);
}

function clearForm() {
  editId = 0;
  document.getElementById('bookForm').reset();
  document.getElementById('formTitle').textContent = 'Add New Book';
}

function deleteBook(id) {
  if (!confirm('Delete this book?')) return;

  saveData('books', getData('books', []).filter(book => book.id != id));
  showBooks();
}

function updateStock(id) {
  const books = getData('books', []);
  books.find(b => b.id == id).stock = Number(document.getElementById('stock' + id).value);

  saveData('books', books);
  alert('Stock updated');
}

// ----- Orders -----
function showOrders() {
  const statuses = ['Pending', 'Shipped', 'Delivered', 'Cancelled'];
  let html = '<tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr>';

  getData('orders', []).forEach(function (order) {
    let items = '';
    order.items.forEach(item => items += item.title + ' x' + item.qty + '<br>');

    let options = '';
    statuses.forEach(function (status) {
      options += `<option ${status == order.status ? 'selected' : ''}>${status}</option>`;
    });

    // a cancelled order cannot be changed again
    const locked = order.status == 'Cancelled' ? 'disabled' : '';

    html += `
      <tr>
        <td>#${order.id}<br><span class="muted">${order.date}</span></td>
        <td>${order.name}<br><span class="muted">${order.phone}<br>${order.address}, ${order.city}</span></td>
        <td>${items}</td>
        <td>${order.total} EGP</td>
        <td><select ${locked} onchange="changeStatus(${order.id}, this.value)">${options}</select></td>
      </tr>`;
  });

  if (getData('orders', []).length == 0) {
    html += '<tr><td colspan="5">No orders yet.</td></tr>';
  }

  document.getElementById('ordersTable').innerHTML = html;
}

function changeStatus(id, status) {
  const orders = getData('orders', []);
  const order = orders.find(o => o.id == id);

  // Cancelling an order puts its books back in stock
  if (status == 'Cancelled') {
    const books = getData('books', []);
    order.items.forEach(function (item) {
      const book = books.find(b => b.id == item.id);
      if (book) book.stock += item.qty;
    });
    saveData('books', books);
  }

  order.status = status;
  saveData('orders', orders);
  showOrders();
  showBooks();
}
