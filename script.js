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

function displayBooks (){

}

addBookToLibrary("1984", "Orwell", 328, true);
addBookToLibrary("The Hobbit", "Tolkien", 310, false);

console.log(myLibrary)