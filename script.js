const myLibrary = []

function Book (title, author, pages, read) {
    this.title = title
    this.author = author 
    this.pages = pages
    this.read = read
    this.id = crypto.randomUUID()
}

function addBookToLibrary (title, author, pages, read) {
  let newBook = new Book(title, author, pages, read)
  myLibrary.push(newBook)
}

addBookToLibrary("1984", "Orwell", 328, true);
addBookToLibrary("The Hobbit", "Tolkien", 310, false);
addBookToLibrary("1984", "Orwell", 328, true);
addBookToLibrary("The Hobbit", "Tolkien", 310, false);
addBookToLibrary("1984", "Orwell", 328, true);
addBookToLibrary("The Hobbit", "Tolkien", 310, false);
addBookToLibrary("1984", "Orwell", 328, true);
addBookToLibrary("The Hobbit", "Tolkien", 310, false);

const bookGrid = document.querySelector(".book-grid");

function displayBooks() {
    
    document.querySelectorAll(".book-card").forEach(card => card.remove());
    
    
    myLibrary.forEach(function(book) {
        const bookCard = document.createElement("div");
        bookCard.setAttribute("data-id", book.id);
        bookCard.className = "book-card";
        bookCard.innerHTML = `
            <p>${book.title}</p>
            <p>${book.author}</p>
            <p>${book.pages} pages</p>
        `;
        
        const toggleButton = document.createElement("button");
        toggleButton.textContent = book.read ? "Read" : "Not Read";
        toggleButton.className = book.read ? "book-read" : "book-unread";
        bookCard.appendChild(toggleButton);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        bookCard.appendChild(deleteButton);


        
        bookGrid.appendChild(bookCard);  
    });
}

/* CHANGE STATU */
bookGrid.addEventListener("click", function(event) {
    const card = event.target.closest(".book-card");
    const cardId = card.dataset.id
    const foundBook = myLibrary.find(function(book){
        return book.id === cardId 
    })
    if (event.target.classList.contains("book-read") || 
        event.target.classList.contains("book-unread")) {
        foundBook.read = !foundBook.read;
        displayBooks();
    }
});

/* MODAL */
const newBookButton = document.querySelector("#newbook")
const dialog = document.querySelector("#book-dialog")

newBookButton.addEventListener("click",function(){
    dialog.showModal()
})

/* FORM */
const form = document.querySelector("#book-form");
form.addEventListener("submit", function(event){
    event.preventDefault();
    const bookTitle = document.getElementById("booktitle").value
    const bookAuthor = document.getElementById("author").value
    const bookPages = document.getElementById("pages").value
    const bookRead = document.getElementById("read").checked

    addBookToLibrary(bookTitle, bookAuthor, bookPages, bookRead)
    displayBooks()
    dialog.close()
    form.reset();
})

displayBooks()




