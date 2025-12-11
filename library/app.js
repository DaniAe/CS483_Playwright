let books = [
    { id: 1, title: '1984', author: 'George Orwell', checkedOut: false },
    { id: 2, title: 'Dune', author: 'Frank Herbert', checkedOut: false },
];
const bookList = document.getElementById('bookList');
const addBtn = document.getElementById('addBtn');
const newTitle = document.getElementById('newTitle');
const newAuthor = document.getElementById('newAuthor');
function renderBooks() {
    bookList.innerHTML = '';
    books.forEach((book) => {
        const div = document.createElement('div');
        div.className = 'book';
        div.textContent = `${book.title} — ${book.author}`;
        const btn = document.createElement('button');
        btn.textContent = book.checkedOut ? 'Return' : 'Check Out';
        btn.onclick = () => toggleCheckout(book.id);
        div.appendChild(btn);
        bookList.appendChild(div);
    });
}
function toggleCheckout(id) {
    const book = books.find((b) => b.id === id);
    if (!book)
        return;
    book.checkedOut = !book.checkedOut;
    renderBooks();
}
addBtn.onclick = () => {
    if (!newTitle.value.trim() || !newAuthor.value.trim())
        return;
    books.push({
        id: Date.now(),
        title: newTitle.value,
        author: newAuthor.value,
        checkedOut: false,
    });
    newTitle.value = '';
    newAuthor.value = '';
    renderBooks();
};
renderBooks();
