let books = [];
let sortAsc = true;

const BOOK_IMG = "https://m.media-amazon.com/images/I/71ZB18P3inL._SY522_.jpg";

const form = document.getElementById("bookForm");
const bookContainer = document.getElementById("bookContainer");
const sortBtn = document.getElementById("sortBtn");
const filter = document.getElementById("filter");
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const category = document.getElementById("category").value;

    const book = {
        title,
        author,
        category,
        imageUrl: BOOK_IMG
    };

    books.push(book);
    form.reset();
    renderBooks();
});
function renderBooks() {
    bookContainer.innerHTML = "";

    let filtered = books;
    if (filter.value !== "All") {
        filtered = books.filter(b => b.category === filter.value);
    }

    filtered.forEach((book, index) => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${book.imageUrl}">
            <h3>${book.title}</h3>
            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>Category:</strong> ${book.category}</p>
            <button class="delete-btn" onclick="deleteBook(${index})">Delete</button>
        `;

        bookContainer.appendChild(card);
    });
}
function deleteBook(index) {
    books.splice(index, 1);
    renderBooks();
}
sortBtn.addEventListener("click", () => {
    books.sort((a, b) => {
        return sortAsc
            ? a.title.localeCompare(b.title)
            : b.title.localeCompare(a.title);
    });
    sortAsc = !sortAsc;
    sortBtn.textContent = sortAsc ? "Sort: A → Z" : "Sort: Z → A";

    renderBooks();
});
filter.addEventListener("change", () => {
    renderBooks();
});
