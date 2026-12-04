// Show the first 4 books as featured books
let html = '';

getData('books', []).slice(0, 4).forEach(function (book) {
  html += bookCard(book);
});

document.getElementById('featured').innerHTML = html;
