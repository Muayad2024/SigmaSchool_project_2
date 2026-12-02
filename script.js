class Book {
  constructor(title, author, date, genre, available, rank) {
    this.title = title;
    this.author = author;
    this.date = date;
    this.genre = genre;
    this.available = available;
    this.rank = rank;
  }
}

let books = [
  new Book("Long Walk to Freedom", "Nelson Mandela", "1994", "Biography", true, 5),
  new Book("Man's Search for Meaning", "Viktor E. Frankl", "1946", "Non-fiction", true, 4),
  new Book("The Da Vinci Code", "Dan Brown", "2003", "Thriller", false, 3)
];

// Element objects ====================================================================
const bookForm = document.getElementById('bookForm');  // The form to add the new book
const bookList = document.getElementById('bookList');  // This element will show the books

// Functions ===========================================================================
function deleteBook(index) {
  books.splice(index, 1);
  displayBooks();
}

function displayBooks() {
  bookList.innerHTML = '';

  if (books.length === 0) {
    bookList.innerHTML = '<p class="empty-state">No books available. Create one above!</p>';
    return;
  }

  for (let i = 0; i < books.length; i++) {
    const book = books[i];

    const listItem = document.createElement('li');
    listItem.className = 'card';

    let availabilityText;

    if (book.available) {
      availabilityText = 'Available';
    } else {
      availabilityText = 'Not Available';
    }

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.innerHTML = '&times;';
    deleteBtn.title = 'Delete book';
    // Save the index
    deleteBtn.setAttribute('data-index', i);

    listItem.innerHTML = `
      <div class="card-header">
        <h2 class="card-title">${book.title}</h2>
        <div class="header-actions">
          <span class="badge">${book.genre}</span>
        </div>
      </div>
      <hr class="divider">
      <div class="metadata">
        <p class="author-date">${book.author} &middot; ${book.date}</p>
        <p class="availability">${availabilityText}</p>
      </div>
        <p>The Rank of the book is ${book.rank}/5</p>
    `;

    listItem.appendChild(deleteBtn);

    if (book.available) {
       bookList.appendChild(listItem);
    }
    
  }
}

// Event Listeners ====================================================================
bookForm.addEventListener('submit', function (e) {
  e.preventDefault();  // Prevent the page from reload after submitting a new book

  const newBookObject = new Book(
    document.getElementById('title').value,
    document.getElementById('author').value,
    document.getElementById('date').value,
    document.getElementById('type').value,
    document.getElementById('available').checked,
    document.getElementById('rank').value
  );

  // Push the new book to books array
  books.push(newBookObject);

  displayBooks();

  bookForm.reset();
});


bookList.addEventListener('click', function (e) {
  // Find the delete button (works even if a child element was clicked)
  const btn = e.target.closest('.delete-btn');
  if (!btn) return;

  // Read the index back with getAttribute and cast to a number
  const indexToDelete = Number(btn.getAttribute('data-index'));

  deleteBook(indexToDelete);
});

displayBooks();