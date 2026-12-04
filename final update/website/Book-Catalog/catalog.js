// Show only the books that match the category and price filters
function showBooks() {
  const category = document.getElementById('category').value;
  const min = Number(document.getElementById('minPrice').value) || 0;
  const max = Number(document.getElementById('maxPrice').value) || 999999;

  let html = '';

  getData('books', []).forEach(function (book) {
    const rightCategory = category == 'All' || book.category == category;
    const rightPrice = book.price >= min && book.price <= max;

    if (rightCategory && rightPrice) {
      html += bookCard(book);
    }
  });

  document.getElementById('bookList').innerHTML = html || '<p>No books found.</p>';
}

showBooks();
