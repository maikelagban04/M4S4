
    let allBooks = [];
    let cart = [];

    const bookList = document.querySelector("#bookList");
    const searchInput = document.querySelector("#searchInput");
    const cartCount = document.querySelector("#cartCount");
    const cartItems = document.querySelector("#cartItems");
    const totalPrice = document.querySelector("#totalPrice");
    const viewCartBtn = document.querySelector("#viewCartBtn");

    // 🔹 Ottieni i libri (senza async/await)
    fetch("https://striveschool-api.herokuapp.com/books")
      .then(response => response.json())
      .then(data => {
        allBooks = data;
        renderBooks(allBooks);
      })
      .catch(error => console.error("Errore nel caricamento dei libri:", error));

    // 🔹 Funzione per creare e mostrare le card
    function renderBooks(books) {
      bookList.innerHTML = "";

      books.forEach(book => {
        const isAdded = cart.some(item => item.asin === book.asin);

        // colonna
        const col = document.createElement("div");
        col.classList.add("col-sm-6", "col-md-4", "col-lg-3");

        // card
        const card = document.createElement("div");
        card.classList.add("card", "h-100", "shadow-sm");
        if (isAdded) card.classList.add("added");

        // immagine
        const img = document.createElement("img");
        img.classList.add("card-img-top");
        img.src = book.img;
        img.alt = book.title;

        // corpo card
        const cardBody = document.createElement("div");
        cardBody.classList.add("card-body", "d-flex", "flex-column");

        // titolo
        const title = document.createElement("h6");
        title.classList.add("card-title");
        title.textContent = book.title;

        // categoria
        const category = document.createElement("p");
        category.classList.add("text-muted", "mb-1");
        category.textContent = book.category;

        // prezzo
        const price = document.createElement("p");
        price.classList.add("fw-bold", "mb-3");
        price.textContent = "€" + book.price.toFixed(2);

        // bottone aggiungi
        const button = document.createElement("button");
        button.classList.add("btn", "btn-primary", "mt-auto");
        button.textContent = isAdded ? "Nel carrello" : "Aggiungi al carrello";
        button.addEventListener("click", function () {
          addToCart(book.asin);
        });

        // composizione
        cardBody.appendChild(title);
        cardBody.appendChild(category);
        cardBody.appendChild(price);
        cardBody.appendChild(button);

        card.appendChild(img);
        card.appendChild(cardBody);
        col.appendChild(card);
        bookList.appendChild(col);
      });
    }

    // 🔹 Aggiungi libro al carrello
    function addToCart(asin) {
      const book = allBooks.find(b => b.asin === asin);
      if (!cart.includes(book)) {
        cart.push(book);
        renderBooks(allBooks);
        updateCart();
      }
    }

    // 🔹 Aggiorna il carrello
    function updateCart() {
      cartItems.innerHTML = "";
      let total = 0;

      cart.forEach(book => {
        total += book.price;

        const itemDiv = document.createElement("div");
        itemDiv.classList.add("d-flex", "justify-content-between", "border-bottom", "py-2");

        const titleSpan = document.createElement("span");
        titleSpan.textContent = book.title;

        const priceSpan = document.createElement("span");
        priceSpan.textContent = "€" + book.price.toFixed(2);

        itemDiv.appendChild(titleSpan);
        itemDiv.appendChild(priceSpan);
        cartItems.appendChild(itemDiv);
      });

      cartCount.textContent = cart.length;
      totalPrice.textContent = total.toFixed(2);
    }

    // 🔹 Ricerca dinamica (dopo 3 caratteri)
    searchInput.addEventListener("input", function (e) {
      const term = e.target.value.toLowerCase();
      if (term.length > 3) {
        const filtered = allBooks.filter(book =>
          book.title.toLowerCase().includes(term)
        );
        renderBooks(filtered);
      } else {
        renderBooks(allBooks);
      }
    });

    // 🔹 Mostra modal carrello
    viewCartBtn.addEventListener("click", function () {
      const modal = new bootstrap.Modal(document.querySelector("#cartModal"));
      modal.show();
    });
  