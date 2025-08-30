document.addEventListener('DOMContentLoaded', () => {
    const bookForm = document.getElementById('bookForm');
    const incompleteBookList = document.getElementById('incompleteBookList');
    const completeBookList = document.getElementById('completeBookList');
    const searchBookForm = document.getElementById('searchBook');
  
    bookForm.addEventListener('submit', addBook);
    searchBookForm.addEventListener('submit', searchBook);
  
    function addBook(event) {
      event.preventDefault();
  
      const title = document.getElementById('bookFormTitle').value;
      const author = document.getElementById('bookFormAuthor').value;
      const year = parseInt(document.getElementById('bookFormYear').value);
      const isComplete = document.getElementById('bookFormIsComplete').checked;
  
      const book = {
        id: Date.now(),
        title,
        author,
        year,
        isComplete
      };
  
      saveBook(book);
      renderBooks();
      bookForm.reset();
    }
  
    function saveBook(book) {
      let books = getBooks();
      books.push(book);
      localStorage.setItem('books', JSON.stringify(books));
    }
  
    function getBooks() {
      return JSON.parse(localStorage.getItem('books')) || [];
    }
  
    function renderBooks(books = getBooks()) {
      incompleteBookList.innerHTML = '';
      completeBookList.innerHTML = '';
  
      books.forEach(book => {
        const bookElement = createBookElement(book);
        if (book.isComplete) {
          completeBookList.appendChild(bookElement);
        } else {
          incompleteBookList.appendChild(bookElement);
        }
      });
    }
  
    function createBookElement(book) {
      const bookElement = document.createElement('div');
      bookElement.setAttribute('data-bookid', book.id);
      bookElement.setAttribute('data-testid', 'bookItem');
  
      bookElement.innerHTML = `
        <h3 data-testid="bookItemTitle">${book.title}</h3>
        <p data-testid="bookItemAuthor">Penulis: ${book.author}</p>
        <p data-testid="bookItemYear">Tahun: ${book.year}</p>
        <div>
          <button data-testid="bookItemIsCompleteButton">${book.isComplete ? 'Belum selesai dibaca' : 'Selesai dibaca'}</button>
          <button data-testid="bookItemDeleteButton">Hapus Buku</button>
          <button data-testid="bookItemEditButton">Edit Buku</button>
        </div>
      `;
  
      const completeButton = bookElement.querySelector('[data-testid="bookItemIsCompleteButton"]');
      const deleteButton = bookElement.querySelector('[data-testid="bookItemDeleteButton"]');
      const editButton = bookElement.querySelector('[data-testid="bookItemEditButton"]');
  
      completeButton.addEventListener('click', () => toggleCompleteBook(book.id));
      deleteButton.addEventListener('click', () => deleteBook(book.id));
      editButton.addEventListener('click', () => editBook(book.id));
  
      return bookElement;
    }
  
    function toggleCompleteBook(id) {
      let books = getBooks();
      books = books.map(book => {
        if (book.id === id) {
          book.isComplete = !book.isComplete;
        }
        return book;
      });
      localStorage.setItem('books', JSON.stringify(books));
      renderBooks();
    }
  
    function deleteBook(id) {
      let books = getBooks();
      books = books.filter(book => book.id !== id);
      localStorage.setItem('books', JSON.stringify(books));
      renderBooks();
    }
  
    function editBook(id) {
      let books = getBooks();
      const book = books.find(book => book.id === id);
      if (book) {
        document.getElementById('bookFormTitle').value = book.title;
        document.getElementById('bookFormAuthor').value = book.author;
        document.getElementById('bookFormYear').value = book.year;
        document.getElementById('bookFormIsComplete').checked = book.isComplete;
  
        deleteBook(id);
      }
    }
  
    function searchBook(event) {
      event.preventDefault();
  
      const searchTitle = document.getElementById('searchBookTitle').value.toLowerCase();
      let books = getBooks();
      books = books.filter(book => book.title.toLowerCase().includes(searchTitle));
      renderBooks(books);
    }
  
    renderBooks();
  });
