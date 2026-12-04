// The book id is in the address: details.html?id=3
const id = new URLSearchParams(location.search).get('id');
const book = getBook(id);

if (!book) {
  document.getElementById('details').innerHTML = '<p>Book not found.</p>';
} else {
  document.title = book.title + ' | Pages';

  let stockText = '<span class="out">Out of stock</span>';
  let disabled = 'disabled';

  if (book.stock > 0) {
    stockText = '<span class="ok">' + book.stock + ' in stock</span>';
    disabled = '';
  }

  document.getElementById('details').innerHTML = `
    <img src="${book.image}" alt="${book.title}">
    <div class="info">
      <h1>${book.title}</h1>
      <p>by ${book.author}</p>
      <p class="price">${book.price} EGP</p>
      <p>Category: ${book.category} | Published: ${book.year}</p>
      <p>Availability: ${stockText}</p>
      <p>${book.description}</p>
      <button class="btn" ${disabled} onclick="addToCart(${book.id})">Add to Cart</button>
    </div>`;
}
