const params = new URLSearchParams(location.search);

if (params.get('mode') == 'register') {
  showRegister();
}

function showRegister() {
  document.getElementById('loginForm').style.display = 'none';
  document.getElementById('registerForm').style.display = 'block';
}

function showLogin() {
  document.getElementById('loginForm').style.display = 'block';
  document.getElementById('registerForm').style.display = 'none';
}

// After login: go back to the page the visitor wanted, or to home (admin goes to the dashboard)
function goNext(user) {
  const next = params.get('next');

  if (next) {
    location.href = '../' + next;
  } else if (user.role == 'admin') {
    location.href = '../Admin-Dashboard/admin.html';
  } else {
    location.href = '../Home/home.html';
  }
}

function doLogin(event) {
  event.preventDefault();

  const user = login(document.getElementById('loginEmail').value, document.getElementById('loginPassword').value);

  if (!user) {
    alert('Wrong email or password.');
    return;
  }
  goNext(user);
}

function doRegister(event) {
  event.preventDefault();

  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const password = document.getElementById('regPassword').value;
  const users = getData('users', []);

  if (users.find(u => u.email == email)) {
    alert('This email is already registered. Please login.');
    return;
  }

  users.push({
    id: Date.now(),
    name: document.getElementById('regName').value.trim(),
    email: email,
    password: password,
    phone: '',
    address: '',
    role: 'customer'
  });
  saveData('users', users);

  const user = login(email, password); // log in right away
  goNext(user);
}
