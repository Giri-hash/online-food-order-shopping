// ---------------------------
// 10 Food Items
// ---------------------------
const menu = [
    { id: 1, name: "Dosa", price: 60, img: "images/dosa.jpg" },
    { id: 2, name: "Idly", price: 40, img: "images/idly.jpg" },
    { id: 3, name: "Parotta", price: 70, img: "images/parotta.jpg" },
    { id: 4, name: "Biryani", price: 100, img: "images/biryani.jpg" },
    { id: 5, name: "Chapathi", price: 65, img: "images/chapathi.jpg" },
    { id: 6, name: "Poori", price: 70, img: "images/poori.jpg" },
    { id: 7, name: "Fried Rice", price: 90, img: "images/friedrice.jpg" },
    { id: 8, name: "Meals", price: 85, img: "images/meals.jpg" },
    { id: 9, name: "Tea", price: 15, img: "images/tea.jpg" },
    { id: 10, name: "Coffee", price: 20, img: "images/coffee.jpg" }
];


// ---------------------------
// LOAD MENU PAGE
// ---------------------------
if (document.getElementById("menuList")) {
    menu.forEach(item => {
        document.getElementById("menuList").innerHTML += `
            <div class="menu-card">
                <img src="${item.img}">
                <h2>${item.name}</h2>
                <p class="price">Rs: ${item.price}</p>

                <button class="btn" onclick="quickAddToCart(${item.id})">Add to Cart</button>

                <br><br>
                <a class="btn" href="hotel-details.html?id=${item.id}">View Details</a>
            </div>`;
    });
}


// ---------------------------
// QUICK ADD TO CART (BUTTON ON PRODUCT CARD)
// ---------------------------
function quickAddToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const food = menu.find(x => x.id == id);

    const exists = cart.find(item => item.id == id);

    if (exists) {
        exists.qty += 1;
    } else {
        cart.push({
            id: food.id,
            name: food.name,
            img: food.img,
            price: food.price,
            qty: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(food.name + " added to cart!");
}


// ---------------------------
// LOAD DETAILS PAGE
// ---------------------------
if (document.getElementById("foodDetails")) {
    const id = new URLSearchParams(window.location.search).get("id");
    const food = menu.find(f => f.id == id);

    document.getElementById("foodDetails").innerHTML = `
        <img src="${food.img}" style="width:100%; border-radius:12px;">
        <h1>${food.name}</h1>
        <p class="price">Rs: ${food.price}</p>

        Quantity:
        <input type="number" id="qty" min="1" value="1">

        <br><br>
        <button class="btn" onclick="addToCart(${food.id})">Add to Cart</button>
    `;
}


// ---------------------------
// ADD TO CART (DETAILS PAGE BUTTON)
// ---------------------------
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(id) {
    const qty = Number(document.getElementById("qty").value);
    const food = menu.find(x => x.id == id);

    const exists = cart.find(item => item.id == id);

    if (exists) {
        exists.qty += qty;
    } else {
        cart.push({
            id: food.id,
            name: food.name,
            img: food.img,
            price: food.price,
            qty
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.location.href = "booking.html";
}


// ---------------------------
// LOAD CART PAGE
// ---------------------------
if (document.getElementById("cartData")) loadCart();

function loadCart() {
    cart = JSON.parse(localStorage.getItem("cart")) || [];
    let html = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.qty * item.price;

        html += `
        <div class="cart-item">
            <img src="${item.img}" style="width:120px; border-radius:10px;">
            <h3>${item.name}</h3>
            <p>Price: Rs: ${item.price}</p>
            <p>Qty: ${item.qty}</p>

            <button class="btn" onclick="changeQty(${index}, 1)">+</button>
            <button class="btn" onclick="changeQty(${index}, -1)">-</button>
            <button class="btn" style="background:red;" onclick="removeItem(${index})">Remove</button>
        </div>
        `;
    });

    html += `
        <h2>Total Amount: Rs: ${total}</h2>
        <a href="confirm.html" class="btn">Place Order</a>
    `;

    document.getElementById("cartData").innerHTML = html;
}


// ---------------------------
// CART QUANTITY UPDATE
// ---------------------------
function changeQty(i, change) {
    cart[i].qty += change;

    if (cart[i].qty <= 0) {
        cart.splice(i, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}


// ---------------------------
// REMOVE ITEM FROM CART
// ---------------------------
function removeItem(i) {
    cart.splice(i, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}
