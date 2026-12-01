class Book {
  constructor(title, author, date, genre, available) {
    this.title = title;
    this.author = author;
    this.date = date;
    this.genre = genre;
    this.available = available;
  }
}


let books = [
  new Book("Long Walk to Freedom", "Nelson Mandela", "1994", "Biography", true),
  new Book("Man's Search for Meaning", "Viktor E. Frankl", "1946", "Non-fiction", true),
  new Book("The Da Vinci Code", "Dan Brown", "2003", "Thriller", false)
];

// Element objects ====================================================================
const bookForm = document.getElementById('bookForm');  // The form to add the new book
const bookList = document.getElementById('bookList');  // This element will show the books

// Functions ===============================================================================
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

  books.forEach((book, index) => {
    const listItem = document.createElement('li');
    listItem.className = 'card';
    
    let availabilityText;
    let availabilityClass;
    
    if (book.available) {
      availabilityText = 'Available';
      availabilityClass = 'tag-available';
    } else {
      availabilityText = 'Not Available';
      availabilityClass = 'tag-not-available';
    }

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.innerHTML = '&times;';
    deleteBtn.title = 'Delete book';
    deleteBtn.setAttribute('aria-label', 'Delete book');
    

    deleteBtn.dataset.index = index;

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
        <p class="availability ${availabilityClass}">${availabilityText}</p>
      </div>
    `;

  
    listItem.appendChild(deleteBtn);
    
    bookList.appendChild(listItem);
  });
}

// Event Listeners =================================================================
bookForm.addEventListener('submit', function (e) {
  e.preventDefault();  // Prevent the page from reload after click submiting new book

  
  const newBook = new Book(
    document.getElementById('title').value,
    document.getElementById('author').value,
    document.getElementById('date').value,
    document.getElementById('type').value,
    document.getElementById('available').checked
  );

  // Push the new book to books array
  books.push(newBook);

  displayBooks();
  
  bookForm.reset();
});


bookList.addEventListener('click', function(e) {
  if (e.target.classList.contains('delete-btn')) {
    const indexToDelete = e.target.dataset.index;

    deleteBook(indexToDelete);
  }
});

displayBooks();