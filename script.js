// Checkpoint 1: Create a class called Book with the fields title, author, genre, and availability
class Book {
  constructor(title, author, date, genre, available) {
    this.title = title;
    this.author = author;
    this.date = date;
    this.genre = genre;
    this.available = available;
  }
}

// Checkpoint 1: Create a books array of objects and use the class for at least 3 books
let books = [
  new Book("Long Walk to Freedom", "Nelson Mandela", "1994", "Biography", true),
  new Book("Man's Search for Meaning", "Viktor E. Frankl", "1946", "Non-fiction", true),
  new Book("The Da Vinci Code", "Dan Brown", "2003", "Thriller", false)
];

// Variables
const bookList = document.getElementById('bookList');
const cardForm = document.getElementById('cardForm');

// Checkpoint 1: Loop through books array and display each book
function displayBooks() {
  bookList.innerHTML = '';

  if (books.length === 0) {
    bookList.innerHTML = '<p class="empty-state">No books available. Create one above!</p>';
    return;
  }

  books.forEach((book, index) => {
    // Checkpoint 3: Update the ordered lists into book cards with styling
    const listItem = document.createElement('li');
    listItem.className = 'card';
    
    // Checkpoint 3: Display author and availability status
    let availabilityText;
    let availabilityClass;
    
    if (book.available) {
      availabilityText = 'Available';
      availabilityClass = 'tag-available';
    } else {
      availabilityText = 'Not Available';
      availabilityClass = 'tag-not-available';
    }

    // 1. Create the Delete button dynamically
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.innerHTML = '&times;';
    deleteBtn.title = 'Delete book';
    deleteBtn.setAttribute('aria-label', 'Delete book');

    // 2. Attach the event listener to the button
    deleteBtn.addEventListener('click', function() {
      deleteBook(index);
    });

    // 3. Build the rest of the card's HTML (without the delete button)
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

    // 4. Append the delete button to the list item
    listItem.appendChild(deleteBtn);
    
    // 5. Append the completed list item to the main list
    bookList.appendChild(listItem);
  });
}

// Checkpoint 2: Add interaction to add a book
cardForm.addEventListener('submit', function (e) {
  e.preventDefault();

  // Create a new book object from the inputs
  const newBook = new Book(
    document.getElementById('title').value,
    document.getElementById('author').value,
    document.getElementById('date').value,
    document.getElementById('type').value,
    document.getElementById('available').checked
  );

  // Update the books list
  books.push(newBook);
  
  // Update the displayed collection
  displayBooks();
  
  // Reset form
  cardForm.reset();
});

// Function to delete a book
function deleteBook(index) {
  books.splice(index, 1);
  displayBooks();
}

// Run the function to display books on load
displayBooks();