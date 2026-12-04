const user = requireLogin();

if (user) {
  document.getElementById('profEmail').value = user.email;
  document.getElementById('profName').value = user.name;
  document.getElementById('profPhone').value = user.phone;
  document.getElementById('profAddress').value = user.address;
}

function saveProfile(event) {
  event.preventDefault();

  const users = getData('users', []);
  const me = users.find(u => u.id == user.id);

  me.name = document.getElementById('profName').value.trim();
  me.phone = document.getElementById('profPhone').value.trim();
  me.address = document.getElementById('profAddress').value.trim();

  saveData('users', users);
  showHeader();
  alert('Profile saved');
}
