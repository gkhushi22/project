const foodItems = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Pizza",
    price: 249,
    rating: 4.5,
    description: "Classic cheese pizza with fresh tomato sauce.",
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3"
  },
  {
    id: 2,
    name: "Veg Burger",
    category: "Burger",
    price: 149,
    rating: 4.3,
    description: "Crispy veg patty with fresh veggies and cheese.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
  },
  {
    id: 3,
    name: "Paneer Butter Masala",
    category: "Indian",
    price: 299,
    rating: 4.7,
    description: "Creamy paneer curry with rich Indian spices.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7"
  },
  {
    id: 4,
    name: "Cold Coffee",
    category: "Drinks",
    price: 99,
    rating: 4.2,
    description: "Refreshing chilled coffee with creamy texture.",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c"
  },
  {
    id: 5,
    name: "Chocolate Cake",
    category: "Dessert",
    price: 199,
    rating: 4.8,
    description: "Rich and moist chocolate cake for sweet cravings.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587"
  },
  {
    id: 6,
    name: "Farmhouse Pizza",
    category: "Pizza",
    price: 349,
    rating: 4.6,
    description: "Loaded pizza with veggies, cheese and herbs.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591"
  },
  {
    id: 7,
    name: "Cheese Burger",
    category: "Burger",
    price: 189,
    rating: 4.4,
    description: "Juicy burger loaded with cheese and sauces.",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349"
  },
  {
    id: 8,
    name: "Biryani",
    category: "Indian",
    price: 279,
    rating: 4.7,
    description: "Flavorful biryani cooked with aromatic spices.",
    image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a"
  }
];

let cart = [];

const foodContainer = document.getElementById("foodContainer");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

function displayFoods(items) {
  foodContainer.innerHTML = "";

  if (items.length === 0) {
    foodContainer.innerHTML = "<h2>No food found 😔</h2>";
    return;
  }

  items.forEach(item => {
    const card = document.createElement("div");
    card.classList.add("food-card");

    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="food-info">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="food-meta">
          <span class="price">₹${item.price}</span>
          <span class="rating">⭐ ${item.rating}</span>
        </div>
        <button class="add-btn" onclick="addToCart(${item.id})">Add to Cart</button>
      </div>
    `;

    foodContainer.appendChild(card);
  });
}

function addToCart(id) {
  const selectedItem = foodItems.find(item => item.id === id);
  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...selectedItem, quantity: 1 });
  }

  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty 🛒</p>";
  }

  cart.forEach(item => {
    total += item.price * item.quantity;

    const cartDiv = document.createElement("div");
    cartDiv.classList.add("cart-item");

    cartDiv.innerHTML = `
      <div class="cart-item-details">
        <h4>${item.name}</h4>
        <p>₹${item.price} x ${item.quantity}</p>
      </div>
      <div class="cart-item-controls">
        <button onclick="changeQuantity(${item.id}, -1)">-</button>
        <span>${item.quantity}</span>
        <button onclick="changeQuantity(${item.id}, 1)">+</button>
        <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
      </div>
    `;

    cartItems.appendChild(cartDiv);
  });

  cartTotal.textContent = total;
}

function changeQuantity(id, change) {
  const item = cart.find(item => item.id === id);
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(item => item.id !== id);
  }

  updateCart();
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

searchInput.addEventListener("input", () => {
  const searchValue = searchInput.value.toLowerCase();
  const activeCategory = document.querySelector(".filter-btn.active").dataset.category;

  let filtered = foodItems.filter(item =>
    item.name.toLowerCase().includes(searchValue)
  );

  if (activeCategory !== "All") {
    filtered = filtered.filter(item => item.category === activeCategory);
  }

  displayFoods(filtered);
});

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    button.classList.add("active");

    const category = button.dataset.category;
    const searchValue = searchInput.value.toLowerCase();

    let filtered = foodItems.filter(item =>
      item.name.toLowerCase().includes(searchValue)
    );

    if (category !== "All") {
      filtered = filtered.filter(item => item.category === category);
    }

    displayFoods(filtered);
  });
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert("🎉 Order placed successfully!");
  cart = [];
  updateCart();
});

displayFoods(foodItems);
updateCart();