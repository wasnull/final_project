function getData(key, fallback) {
  const text = localStorage.getItem('pages_' + key);
  return text ? JSON.parse(text) : fallback;
}

function saveData(key, value) {
  localStorage.setItem('pages_' + key, JSON.stringify(value));
}

const defaultBooks = [
  { id: 1, title: 'A Game of Thrones', author: 'George R.R. Martin', category: 'Fiction', price: 350, stock: 10, year: 1996, image: '../photos/A_Game_of_Thrones.jpg', description: 'The first book in A Song of Ice and Fire, about the noble families fighting for the Iron Throne.' },
  { id: 2, title: 'A Clash of Kings', author: 'George R.R. Martin', category: 'Fiction', price: 370, stock: 8, year: 1998, image: '../photos/A_Clash_of_Kings.jpg', description: 'The War of the Five Kings begins as several rulers fight for control of Westeros.' },
  { id: 3, title: 'A Storm of Swords', author: 'George R.R. Martin', category: 'Fiction', price: 400, stock: 12, year: 2000, image: '../photos/A_Storm_of_Swords.jpg', description: 'A dramatic fantasy novel full of battles, political conflicts and unexpected betrayals.' },
  { id: 4, title: 'A Dance with Dragons', author: 'George R.R. Martin', category: 'Fiction', price: 420, stock: 9, year: 2011, image: '../photos/A_Dance_with_Dragons.jpg', description: 'Daenerys struggles to rule Meereen while Jon Snow faces challenges at the Wall.' },
  { id: 5, title: 'The 7 Habits of Highly Effective People', author: 'Stephen R. Covey', category: 'Self-Help', price: 280, stock: 15, year: 1989, image: '../photos/The_7_Habits_of_Highly_Effective_People.jpg', description: 'A bestselling book about personal growth, leadership and developing effective habits.' },
  { id: 6, title: 'Atomic Habits', author: 'James Clear', category: 'Self-Help', price: 220, stock: 12, year: 2018, image: '../photos/Atomic_Habit.jpg', description: 'A practical guide to building good habits and making small improvements every day.' },
  { id: 7, title: 'The 48 Laws of Power', author: 'Robert Greene', category: 'Self-Help', price: 300, stock: 10, year: 1998, image: '../photos/The_48_Laws_of_Power.jpg', description: 'A book exploring power, strategy and human behavior through historical examples.' },
  { id: 8, title: 'Rich Dad Poor Dad', author: 'Robert T. Kiyosaki', category: 'Self-Help', price: 250, stock: 14, year: 1997, image: '../photos/Rich_Dad_Poor_Dad.jpg', description: 'A popular book about financial education, investing and the difference between assets and liabilities.' },
  { id: 9, title: 'The Alchemist', author: 'Paulo Coelho', category: 'Fiction', price: 190, stock: 11, year: 1988, image: '../photos/The_Alchemist.jpg', description: 'A young shepherd travels across the desert in search of treasure and his personal dream.' },
  { id: 10, title: '1984', author: 'George Orwell', category: 'Fiction', price: 200, stock: 13, year: 1949, image: '../photos/1984.jpg', description: 'A dystopian novel about surveillance, political control and a society ruled by Big Brother.' },
  { id: 11, title: 'Harry Potter and the Philosopher’s Stone', author: 'J.K. Rowling', category: 'Fiction', price: 280, stock: 20, year: 1997, image: '../photos/Harry_Potter_and_the_Philosopher_s_Stone.jpg', description: 'The first adventure of Harry Potter as he discovers the magical world and attends Hogwarts.' },
  { id: 12, title: 'Sapiens: A Brief History of Humankind', author: 'Yuval Noah Harari', category: 'History', price: 320, stock: 9, year: 2011, image: '../photos/A_Brief_History_of_Humankind.jpg', description: 'An exploration of human history, from early humans to the development of modern civilization.' },
  { id: 13, title: 'A Brief History of Time', author: 'Stephen Hawking', category: 'Science', price: 150, stock: 7, year: 1988, image: '../photos/A_Brief_History_of_Time.jpg', description: 'A fascinating introduction to the universe, black holes, space and the nature of time.' }
];

if (!getData('books')) {
  saveData('books', defaultBooks);
} else {
  const savedBooks = getData('books', []);
  let changed = false;
  savedBooks.forEach(function (book) {
    const original = defaultBooks.find(d => d.id == book.id);
    if (original && book.image != original.image && /^\.\.\/photos\//.test(book.image || '')) {
      book.image = original.image;
      changed = true;
    }
  });
  if (changed) saveData('books', savedBooks);
}

const missingImage = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="300"><rect width="100%" height="100%" fill="#eee"/><text x="50%" y="50%" text-anchor="middle" fill="#888" font-family="sans-serif" font-size="18">No cover</text></svg>');
document.addEventListener('error', function (e) {
  if (e.target.tagName == 'IMG' && e.target.src != missingImage) {
    e.target.src = missingImage;
  }
}, true);

if (!getData('users')) {
  saveData('users', [{ id: 1, name: 'Admin', email: 'admin@books.com', password: 'admin', phone: '', address: '', role: 'admin' }]);
}

//Books
function getBook(id) {
  return getData('books', []).find(book => book.id == id);
}

function bookCard(book) {
  return `
    <a class="card" href="../Book-Details/details.html?id=${book.id}">
      <img src="${book.image}" alt="${book.title}">
      <h3>${book.title}</h3>
      <p>${book.author}</p>
      <p class="price">${book.price} EGP</p>
    </a>`;
}

// Login
function getUser() {
  const id = getData('userId');
  return getData('users', []).find(user => user.id == id);
}

function login(email, password) {
  const user = getData('users', []).find(u => u.email == email.trim().toLowerCase() && u.password == password);
  if (user) {
    saveData('userId', user.id);
  }
  return user;
}

function logout() {
  localStorage.removeItem('pages_userId');
  location.href = '../Home/home.html';
}

// If nobody is logged in
function requireLogin() {
  const user = getUser();
  if (!user) {
    const page = location.pathname.split('/').slice(-2).join('/');
    location.href = '../Authentication/auth.html?next=' + page;
  }
  return user;
}

function getCart() {
  return getData('cart', []).filter(line => getBook(line.id)); // ignore deleted books
}

function addToCart(id) {
  const book = getBook(id);
  const cart = getCart();
  const line = cart.find(l => l.id == id);

  if (line) {
    if (line.qty >= book.stock) {
      alert('Only ' + book.stock + ' copies in stock.');
      return;
    }
    line.qty++;
  } else {
    cart.push({ id: book.id, qty: 1 });
  }

  saveData('cart', cart);
  showHeader();
  alert('Added to cart');
}

function cartTotal() {
  let total = 0;
  getCart().forEach(function (line) {
    total += getBook(line.id).price * line.qty;
  });
  return total;
}

//Header and footer
function showHeader() {
  const user = getUser();

  let count = 0;
  getCart().forEach(line => count += line.qty);

  let userLinks = `
    <a href="../Authentication/auth.html">Login</a>
    <a href="../Authentication/auth.html?mode=register">Register</a>`;

  if (user) {
    userLinks = `
      <a href="../Profile/profile.html">${user.name}</a>
      <a href="#" onclick="logout()">Logout</a>`;
    if (user.role == 'admin') {
      userLinks = '<a href="../Admin-Dashboard/admin.html">Admin</a>' + userLinks;
    }
  }

  document.getElementById('header').innerHTML = `
    <div class="header">
      <a class="logo" href="../Home/home.html"> Pages</a>
      <nav>
        <a href="../Home/home.html">Home</a>
        <a href="../Book-Catalog/catalog.html">Books</a>
        <a href="../My-Orders/orders.html">My Orders</a>
        <a href="../Shopping-Cart/cart.html">Cart (${count})</a>
        ${userLinks}
      </nav>
    </div>`;
}

showHeader();
document.getElementById('footer').innerHTML = '<div class="footer">© 2026 Pages Online Bookstore</div>';
