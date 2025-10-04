localStorage.clear();
const container = document.querySelector(".container")
const cartOverlay = document.getElementById("overlay");
const cartDiv = document.getElementById("cart");
let searchBar = document.querySelector("#search").value.toUpperCase
let productList = document.querySelector(".all-products")
let product = document.querySelectorAll(".box")
let productName = document.getElementsByTagName("p")
let cartIcon = document.getElementById("cartIcon")

const products = [
  {
    id: 0,
    image: "./assets/img/p1.png",
    title: "VS Pace Mens Trainers",
    price: 120,
    discount: 50,
  },
  {
    id: 1,
    image: "./assets/img/p2.png",
    title: "Infernus V3",
    price: 100,
    discount: 0,
  },
  {
    id: 2,
    image: "./assets/img/p3.png",
    title: "Alpha All-Purpose Gen Z",
    price: 20,
    discount: 30,
  },
  {
    id: 3,
    image: "./assets/img/p4.png",
    title: "A11 Sky",
    price: 20,
    discount: 15,
  },
  {
    id: 4,
    image: "./assets/img/p5.png",
    title: "Urban Tracks ",
    price: 100,
    discount: 0,
  },
  {
    id: 5,
    image: "./assets/img/p6.png",
    title: "Court Vision",
    price: 20,
    discount: 0,
  },
  {
    id: 6,
    image: "./assets/img/p7.png",
    title: "Classic Core 99",
    price: 20,
    discount: 15,
  },
  {
    id: 7,
    image: "./assets/img/p8.png",
    title: "Quick Pace V2",
    price: 100,
    discount: 10,
  },
  {
    id: 8,
    image: "./assets/img/p9.png",
    title: "Air Max T6 Waterproof ",
    price: 20,
    discount: 0,
  },
  {
    id: 9,
    image: "./assets/img/p10.png",
    title: "High Breed F2",
    price: 20,
    discount: 40,
  },
];

let cart = [];

// دالة عرض المنتجات
const showProduct = () => {
  container.innerHTML = "";
  products.forEach(product => {
    container.innerHTML +=
      `<div class="box">
          <span class="discount ${(product.discount == 0 ? "NotShow" : "show")}">${product.discount}% OFF</span>
          <div class="img-box">
            <img class="images" src=" ${product.image}" />
          </div>
          <div class="bottom">
          <p>${product.title}</p>
            <div><span>$${product.price - ((product.price * product.discount) / 100)}</span><del>${(product.discount == 0) ? "" : "$" + product.price}</del></div>
            <button class="addToCart" data-id="${product.id}">Add to cart</button>
          </div>
        </div>`
  });
  addToCartButtons();
}
showProduct();

function search(value) {
  container.innerHTML = "";
  for (let i = 0; i < products.length; i++) {
    if (products[i].title.includes(value)) {
      container.innerHTML +=
        `<div class="box">
          <span class="discount ${(products[i].discount == 0 ? "NotShow" : "show")}">${products[i].discount}% OFF</span>
          <div class="img-box">
            <img class="images" src=" ${products[i].image}" />
          </div>
          <div class="bottom">
          <p>${products[i].title}</p>
            <div><span>$${products[i].price - ((products[i].price * products[i].discount) / 100)}</span><del>${(products[i].discount == 0) ? "" : "$" + products[i].price}</del></div>
            <button>Add to cart</button>
          </div>
        </div>`
    }
  }

}
// تفعيل الأزرار
function addToCartButtons() {
  const buttons = document.querySelectorAll(".addToCart");
  buttons.forEach(button => {
    button.addEventListener("click", (e) => {
      const id = parseInt(e.target.dataset.id);
      addToCart(id);
    });
  });
}

// إضافة منتج للسلة
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}


cartIcon.addEventListener("click", () => {
  cartOverlay.style.display = "block";
  cartDiv.style.display = "block";
  displayCart();
});

// عرض السلة
function displayCart() {
  if (cart.length === 0) {
    cartDiv.innerHTML = `
      <div class="head">
        <p>My Cart</p>
      </div>
      <div id="cartItem">Your cart is empty</div>
      <p id="total">$0.00</p>`;
    return;
  }

  let total = 0;
  let itemsHTML = cart.map(item => {
    const finalPrice = item.price - (item.price * item.discount / 100);
    total += finalPrice * item.qty;
    return `
      <div class="cart-item">
        <img src="${item.image}" width="50">
        <p>${item.title}</p>
        <p>$${finalPrice} x ${item.qty}</p>
        <button onclick="removeFromCart(${item.id})">Remove</button>
      </div>`;
  }).join("");

  cartDiv.innerHTML = `
    <div class="head">
      <p>My Cart</p>
    </div>
    <div id="cartItem">${itemsHTML}</div>
    <div class="foot">
      <h3>Total:</h3>
      <p id="total">$${total.toFixed(2)}</p>
    </div>`;
}

// إزالة منتج من السلة
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

window.onload = () => {
  const savedCart = JSON.parse(localStorage.getItem("cart"));
  if (savedCart) {
    cart = savedCart;
  }
};

// إغلاق السلة
cartOverlay.addEventListener("click", () => {
  cartOverlay.style.display = "none";
  cartDiv.style.display = "none";
});

