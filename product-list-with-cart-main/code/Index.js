const productList = document.querySelector("#product-list");
const cartCount = document.querySelector("#cart-count");
const cartItems = document.querySelector("#cart-items");
const cartEmpty = document.querySelector("#cart-empty");
const cartTotal = document.querySelector("#cart-total");

let cart = [];

const products = [
  {
    image: {
      thumbnail: "../assets/images/image-waffle-thumbnail.jpg",
      mobile: "../assets/images/image-waffle-mobile.jpg",
      tablet: "../assets/images/image-waffle-tablet.jpg",
      desktop: "../assets/images/image-waffle-desktop.jpg"
    },
    name: "Waffle with Berries",
    category: "Waffle",
    price: 6.5
  },
  {
    image: {
      thumbnail: "../assets/images/image-creme-brulee-thumbnail.jpg",
      mobile: "../assets/images/image-creme-brulee-mobile.jpg",
      tablet: "../assets/images/image-creme-brulee-tablet.jpg",
      desktop: "../assets/images/image-creme-brulee-desktop.jpg"
    },
    name: "Vanilla Bean Crème Brûlée",
    category: "Crème Brûlée",
    price: 7
  },
  {
    image: {
      thumbnail: "../assets/images/image-macaron-thumbnail.jpg",
      mobile: "../assets/images/image-macaron-mobile.jpg",
      tablet: "../assets/images/image-macaron-tablet.jpg",
      desktop: "../assets/images/image-macaron-desktop.jpg"
    },
    name: "Macaron Mix of Five",
    category: "Macaron",
    price: 8
  },
  {
    image: {
      thumbnail: "../assets/images/image-tiramisu-thumbnail.jpg",
      mobile: "../assets/images/image-tiramisu-mobile.jpg",
      tablet: "../assets/images/image-tiramisu-tablet.jpg",
      desktop: "../assets/images/image-tiramisu-desktop.jpg"
    },
    name: "Classic Tiramisu",
    category: "Tiramisu",
    price: 5.5
  },
  {
    image: {
      thumbnail: "../assets/images/image-baklava-thumbnail.jpg",
      mobile: "../assets/images/image-baklava-mobile.jpg",
      tablet: "../assets/images/image-baklava-tablet.jpg",
      desktop: "../assets/images/image-baklava-desktop.jpg"
    },
    name: "Pistachio Baklava",
    category: "Baklava",
    price: 4
  },
  {
    image: {
      thumbnail: "../assets/images/image-meringue-thumbnail.jpg",
      mobile: "../assets/images/image-meringue-mobile.jpg",
      tablet: "../assets/images/image-meringue-tablet.jpg",
      desktop: "../assets/images/image-meringue-desktop.jpg"
    },
    name: "Lemon Meringue Pie",
    category: "Pie",
    price: 5
  },
  {
    image: {
      thumbnail: "../assets/images/image-cake-thumbnail.jpg",
      mobile: "../assets/images/image-cake-mobile.jpg",
      tablet: "../assets/images/image-cake-tablet.jpg",
      desktop: "../assets/images/image-cake-desktop.jpg"
    },
    name: "Red Velvet Cake",
    category: "Cake",
    price: 4.5
  },
  {
    image: {
      thumbnail: "../assets/images/image-brownie-thumbnail.jpg",
      mobile: "../assets/images/image-brownie-mobile.jpg",
      tablet: "../assets/images/image-brownie-tablet.jpg",
      desktop: "../assets/images/image-brownie-desktop.jpg"
    },
    name: "Salted Caramel Brownie",
    category: "Brownie",
    price: 4.5
  },
  {
    image: {
      thumbnail: "../assets/images/image-panna-cotta-thumbnail.jpg",
      mobile: "../assets/images/image-panna-cotta-mobile.jpg",
      tablet: "../assets/images/image-panna-cotta-tablet.jpg",
      desktop: "../assets/images/image-panna-cotta-desktop.jpg"
    },
    name: "Vanilla Panna Cotta",
    category: "Panna Cotta",
    price: 6.5
  }
];

function addToCart(product) {
  const existingItem = cart.find((item) => item.name === product.name);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      name: product.name,
      price: product.price,
      quantity: 1
    });
  }

  renderCart();
}

function removeFromCart(productName) {
  cart = cart.filter((item) => item.name !== productName);

  renderCart();
}

function renderCart() {
  cartItems.innerHTML = "";
  cartTotal.innerHTML = "";

  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalQuantity;

  const totalPrice = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  if (cart.length === 0) {
    cartEmpty.style.display = "block";
  } else {
    cartEmpty.style.display = "none";
  }

  cart.forEach((item) => {
    const cartItem = document.createElement("div");
    cartItem.classList.add("cart-item");

    cartItem.innerHTML = `
      <div>
        <h3>${item.name}</h3>
        <p>${item.quantity}x @ $${item.price.toFixed(2)} = $${(item.quantity * item.price).toFixed(2)}</p>
      </div>
      <button class="remove-item">×</button>
    `;

    const removeButton = cartItem.querySelector(".remove-item");

    removeButton.addEventListener("click", () => {
      removeFromCart(item.name);
    });

    cartItems.append(cartItem);
  });

  if (cart.length > 0) {
    cartTotal.innerHTML = `
      <div class="order-total">
        <p>Order Total</p>
        <strong>$${totalPrice.toFixed(2)}</strong>
      </div>
      <button id="confirm-order">Confirm Order</button>
    `;
  }
}

products.forEach((product) => {
  const card = document.createElement("article");
  card.classList.add("product-card");

  card.innerHTML = `
    <img src="${product.image.desktop}" alt="${product.name}">
    <button>Add to Cart</button>
    <p>${product.category}</p>
    <h2>${product.name}</h2>
    <p>$${product.price.toFixed(2)}</p>
  `;

  const button = card.querySelector("button");

  button.addEventListener("click", () => {
    addToCart(product);
  });

  productList.append(card);
});