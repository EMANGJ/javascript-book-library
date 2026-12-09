const myLibrary = [];

function Book( title, author, pages, read) {
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.id = crypto.randomUUID();
}

Book.prototype.toogleRead = function() {
    this.read = !this.read;
}


function addBookToLibrary( title, author, pages, read) {
  const newBook = new Book ( title, author, pages, read);

    myLibrary.push(newBook);
}

// addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, false);
// console.log(myLibrary);

const libraryContainer = document.querySelector("#library-container");

function displayBooks() {
    libraryContainer.innerHTML = " ";

    myLibrary.forEach((book) => {

        const bookCard = document.createElement("div");
        bookCard.dataset.id = book.id;
        bookCard.classList.add("book-card");

        const title = document.createElement("h2");
        title.textContent = `Title: ${book.title}`;

        const author = document.createElement("p");
        author.textContent = `Author: ${book.author}`;

        const pages = document.createElement("p");
        pages.textContent = `Pages: ${book.pages}`;

        const status = document.createElement("p");
        status.textContent = book.read ? "I have read the book" : "Not read yet";

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", () => {

            const bookId = bookCard.dataset.id;

            const bookIndex = myLibrary.findIndex((item) => item.id === bookId);

            if (bookIndex !== -1) {
                myLibrary.splice(bookIndex, 1);
            }

            displayBooks();
            console.log(myLibrary);
        });

       const toogleButton = document.createElement("button");
        toogleButton.textContent = book.read ? "Mark as unread" : "Mark as read";
        
        toogleButton.addEventListener("click", () => {
            book.toogleRead();
            displayBooks();
        });

        bookCard.append(
            title,
            author,
            pages, 
            status, 
            removeButton,
            toogleButton
        );

        libraryContainer.appendChild(bookCard);

    });

}


// addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, false);

// addBookToLibrary("Atomic Habits", "James Clear", 320, true);

// addBookToLibrary("Clean Code", "Robert C. Martin", 464, false);

// displayBooks();

// console.log(displayBooks());


const newBookButton = document.querySelector("#new-book-btn");

const bookDialog = document.querySelector("#book-dialog");

const bookForm = document.querySelector("#book-form");

const cancelButton = document.querySelector("#cancel-btn");

newBookButton.addEventListener("click", () => {
    bookDialog.showModal();
});

cancelButton.addEventListener("click", () => {
    bookForm.reset();
    bookDialog.close();
});

bookForm.addEventListener("submit", (event) => {

    event.preventDefault();
    const formData = new FormData(bookForm);

    const title = formData.get("title").trim();
    const author = formData.get("author").trim();
    const pages = Number(formData.get("pages"));
    const read = formData.get("read") === "on";

    addBookToLibrary(title, author, pages, read);

    displayBooks();

    bookForm.reset();

    bookDialog.close();

})

