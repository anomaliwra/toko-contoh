let cart = [];


/* =========================
   TAMBAH PRODUK
========================= */

function addToCart(name, price) {

    const existingProduct = cart.find(
        product => product.name === name
    );

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    updateCart();

    openCart();
}


/* =========================
   UPDATE CART
========================= */

function updateCart() {

    const cartCount =
        document.getElementById("cart-count");

    const cartItems =
        document.getElementById("cart-items");

    const cartTotal =
        document.getElementById("cart-total");


    /* JUMLAH PRODUK */

    let totalQuantity = 0;

    cart.forEach(product => {
        totalQuantity += product.quantity;
    });

    cartCount.textContent = totalQuantity;


    /* KERANJANG KOSONG */

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Keranjang masih kosong.
            </p>
        `;

        cartTotal.textContent = "Rp0";

        return;
    }


    /* TAMPILKAN PRODUK */

    cartItems.innerHTML = "";

    let totalPrice = 0;


    cart.forEach((product, index) => {

        const productTotal =
            product.price * product.quantity;

        totalPrice += productTotal;


        cartItems.innerHTML += `

            <div class="cart-item">

                <div class="cart-item-info">

                    <h4>
                        ${product.name}
                    </h4>

                    <p class="cart-item-price">
                        ${formatRupiah(product.price)}
                        × ${product.quantity}
                    </p>

                </div>

                <strong>
                    ${formatRupiah(productTotal)}
                </strong>

                <button
                    class="remove-item"
                    onclick="removeFromCart(${index})">

                    Hapus

                </button>

            </div>

        `;

    });


    /* TOTAL */

    cartTotal.textContent =
        formatRupiah(totalPrice);
}


/* =========================
   HAPUS PRODUK
========================= */

function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();
}


/* =========================
   FORMAT RUPIAH
========================= */

function formatRupiah(number) {

    return new Intl.NumberFormat(
        "id-ID",
        {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0
        }
    ).format(number);

}


/* =========================
   BUKA CART
========================= */

function openCart() {

    document
        .getElementById("cart-panel")
        .classList.add("active");

    document
        .getElementById("cart-overlay")
        .classList.add("active");

}


/* =========================
   TUTUP CART
========================= */

function closeCart() {

    document
        .getElementById("cart-panel")
        .classList.remove("active");

    document
        .getElementById("cart-overlay")
        .classList.remove("active");

}


/* =========================
   CHECKOUT
========================= */

function checkout() {

    if (cart.length === 0) {

        alert("Keranjang masih kosong!");

        return;
    }


    let message =
        "Halo Admin TOKO CONTOH,%0A%0A";

    message +=
        "Saya ingin membeli:%0A";


    let total = 0;


    cart.forEach(product => {

        const subtotal =
            product.price * product.quantity;

        total += subtotal;


        message +=
            "- " +
            product.name +
            " x" +
            product.quantity +
            " = " +
            formatRupiah(subtotal) +
            "%0A";

    });


    message +=
        "%0ATotal: " +
        formatRupiah(total);


    const nomor =
        "6285758571757";


    const url =
        "https://wa.me/6285758571757" +
        nomor +
        "?text=" +
        message;


    window.open(url, "_blank");
}


/* =========================
   HUBUNGI ADMIN
========================= */

function contactAdmin() {

    const nomor =
        "6285758571757";

    const pesan =
        "Halo Admin TOKO CONTOH, saya ingin bertanya tentang produk.";

    const url =
        "https://wa.me/6285758571757" +
        nomor +
        "?text=" +
        encodeURIComponent(pesan);

    window.open(url, "_blank");
}

/* =========================
   SEARCH & FILTER
========================= */

function filterProducts() {

    const searchInput =
        document.getElementById("search-input");

    const categoryFilter =
        document.getElementById("category-filter");

    const searchText =
        searchInput.value.toLowerCase();

    const selectedCategory =
        categoryFilter.value;


    const products =
        document.querySelectorAll(".product-card");


    products.forEach(product => {

        const name =
            product.dataset.name.toLowerCase();

        const category =
            product.dataset.category;


        const matchName =
            name.includes(searchText);

        const matchCategory =
            selectedCategory === "all" ||
            category === selectedCategory;


        if (matchName && matchCategory) {

            product.classList.remove("hidden");

        } else {

            product.classList.add("hidden");

        }

    });

}

/* =========================
   PRODUCT DETAIL
========================= */

let selectedProduct = null;

let selectedQuantity = 1;


/* OPEN DETAIL */

function openProductDetail(card) {

    selectedProduct = {

        name: card.dataset.name,

        category: card.dataset.category,

        price: getProductPrice(card),

        image: card.querySelector("img").src

    };


    selectedQuantity = 1;


    document.getElementById("detail-name")
        .textContent = selectedProduct.name;

    document.getElementById("detail-category")
        .textContent = selectedProduct.category;

    document.getElementById("detail-price")
        .textContent =
        formatRupiah(selectedProduct.price);

    document.getElementById("detail-image")
        .src = selectedProduct.image;


    document.getElementById("detail-description")
        .textContent =
        "Produk berkualitas pilihan dari TOKO CONTOH. Cocok digunakan untuk kebutuhan sehari-hari.";


    document.getElementById("detail-quantity")
        .textContent = selectedQuantity;


    document.getElementById("product-detail")
        .classList.add("active");

    document.getElementById("product-detail-overlay")
        .classList.add("active");

}


/* GET PRICE */

function getProductPrice(card) {

    const priceText =
        card.querySelector(".price").textContent;

    const number =
        priceText.replace(/[^0-9]/g, "");

    return Number(number);

}


/* CHANGE QUANTITY */

function changeQuantity(amount) {

    selectedQuantity += amount;


    if (selectedQuantity < 1) {
        selectedQuantity = 1;
    }


    if (selectedQuantity > 10) {
        selectedQuantity = 10;
    }


    document.getElementById("detail-quantity")
        .textContent = selectedQuantity;

}


/* ADD DETAIL TO CART */

function addDetailToCart() {

    if (!selectedProduct) {
        return;
    }


    for (let i = 0; i < selectedQuantity; i++) {

        addToCart(
            selectedProduct.name,
            selectedProduct.price
        );

    }


    closeProductDetail();

}


/* CLOSE DETAIL */

function closeProductDetail() {

    document.getElementById("product-detail")
        .classList.remove("active");

    document.getElementById("product-detail-overlay")
        .classList.remove("active");

}