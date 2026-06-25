const pages = {
  home: document.getElementById('homePage'),
  login: document.getElementById('loginPage'),
  signup: document.getElementById('signupPage'),
  shop: document.getElementById('shopPage'),
  cart: document.getElementById('cartPage'),
  compare: document.getElementById('comparePage'),
  settings: document.getElementById('settingsPage'),
};

const navButtons = Array.from(document.querySelectorAll('.nav-button'));
const loginButton = document.getElementById('loginButton');
const signupButton = document.getElementById('signupButton');
const logoutButton = document.getElementById('logoutButton');
const greeting = document.getElementById('greeting');
const ctaLogin = document.getElementById('ctaLogin');
const ctaSignup = document.getElementById('ctaSignup');
const goSignup = document.getElementById('goSignup');
const goLogin = document.getElementById('goLogin');
const loginSubmit = document.getElementById('loginSubmit');
const signupSubmit = document.getElementById('signupSubmit');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const signupName = document.getElementById('signupName');
const signupEmail = document.getElementById('signupEmail');
const signupPassword = document.getElementById('signupPassword');
const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');
const calorieRange = document.getElementById('calorieRange');
const calorieValue = document.getElementById('calorieValue');
const veganCheckbox = document.getElementById('veganCheckbox');
const organicCheckbox = document.getElementById('organicCheckbox');
const priceRange = document.getElementById('priceRange');
const priceValue = document.getElementById('priceValue');
const resetFilters = document.getElementById('resetFilters');
const productsGrid = document.getElementById('productsGrid');
const compareList = document.getElementById('compareList');
const compareTable = document.getElementById('compareTable');
const cartList = document.getElementById('cartList');
const cartTotal = document.getElementById('cartTotal');
const cardName = document.getElementById('cardName');
const cardNumber = document.getElementById('cardNumber');
const cardExpiry = document.getElementById('cardExpiry');
const cardCvc = document.getElementById('cardCvc');
const paymentButton = document.getElementById('paymentButton');
const paymentMessage = document.getElementById('paymentMessage');
const darkModeToggle = document.getElementById('darkModeToggle');
const notificationsToggle = document.getElementById('notificationsToggle');
const dietSelect = document.getElementById('dietSelect');
const saveSettings = document.getElementById('saveSettings');

const allProducts = [
  {
    id: 1,
    name: 'Organic Blueberry Smoothie',
    category: 'Beverage',
    calories: 180,
    price: 6,
    vegan: true,
    organic: true,
    protein: '4g',
    fiber: '5g',
    description: 'A refreshing smoothie packed with antioxidants.',
  },
  {
    id: 2,
    name: 'Kale & Quinoa Salad',
    category: 'Grain',
    calories: 220,
    price: 9,
    vegan: true,
    organic: false,
    protein: '8g',
    fiber: '6g',
    description: 'Nutritious greens with quinoa and toasted seeds.',
  },
  {
    id: 3,
    name: 'Almond Butter Energy Balls',
    category: 'Snack',
    calories: 160,
    price: 5,
    vegan: true,
    organic: true,
    protein: '6g',
    fiber: '4g',
    description: 'Healthy snack bites made with almonds and oats.',
  },
  {
    id: 4,
    name: 'Greek Yogurt Parfait',
    category: 'Snack',
    calories: 190,
    price: 7,
    vegan: false,
    organic: false,
    protein: '12g',
    fiber: '3g',
    description: 'Creamy yogurt layered with fresh fruit and granola.',
  },
  {
    id: 5,
    name: 'Avocado Toast',
    category: 'Snack',
    calories: 210,
    price: 8,
    vegan: true,
    organic: false,
    protein: '6g',
    fiber: '7g',
    description: 'Whole-grain toast topped with creamy avocado.',
  },
  {
    id: 6,
    name: 'Mango Chia Pudding',
    category: 'Fruit',
    calories: 170,
    price: 6,
    vegan: true,
    organic: true,
    protein: '5g',
    fiber: '8g',
    description: 'Sweet mango and chia seeds for a nutrient-rich treat.',
  },
  {
    id: 7,
    name: 'Spinach Protein Wrap',
    category: 'Protein',
    calories: 250,
    price: 10,
    vegan: false,
    organic: false,
    protein: '14g',
    fiber: '5g',
    description: 'Lean protein wrapped in spinach and whole-wheat tortilla.',
  },
  {
    id: 8,
    name: 'Apple Cinnamon Oatmeal',
    category: 'Grain',
    calories: 200,
    price: 6,
    vegan: true,
    organic: false,
    protein: '7g',
    fiber: '6g',
    description: 'Warm oats with apple, cinnamon, and honey notes.',
  },
];

const state = {
  selectedIds: [],
  cartIds: [],
  user: null,
  settings: {
    darkMode: false,
    notifications: false,
    diet: 'any',
  },
};

function showPage(pageName) {
  Object.keys(pages).forEach((page) => {
    pages[page].classList.toggle('hidden', page !== pageName);
  });
}

function updateAuthUI() {
  const loggedIn = Boolean(state.user);
  greeting.textContent = loggedIn ? `Hello, ${state.user.name}` : 'Welcome!';
  loginButton.classList.toggle('hidden', loggedIn);
  signupButton.classList.toggle('hidden', loggedIn);
  logoutButton.classList.toggle('hidden', !loggedIn);
}

function selectProduct(id) {
  if (state.selectedIds.includes(id)) {
    state.selectedIds = state.selectedIds.filter((itemId) => itemId !== id);
  } else if (state.selectedIds.length < 3) {
    state.selectedIds.push(id);
  }
  renderProducts();
  renderCompare();
}

function getFilteredProducts() {
  const search = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;
  const maxCalories = Number(calorieRange.value);
  const maxPrice = Number(priceRange.value);
  const veganOnly = veganCheckbox.checked;
  const organicOnly = organicCheckbox.checked;
  const dietPreference = dietSelect.value;

  return allProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search) || product.description.toLowerCase().includes(search);
    const matchesCategory = category === 'all' || product.category === category;
    const matchesCalories = product.calories <= maxCalories;
    const matchesPrice = product.price <= maxPrice;
    const matchesVegan = !veganOnly || product.vegan;
    const matchesOrganic = !organicOnly || product.organic;
    const matchesDiet = dietPreference === 'any'
      || (dietPreference === 'vegan' && product.vegan)
      || (dietPreference === 'vegetarian' && (product.vegan || !product.vegan));
    return matchesSearch && matchesCategory && matchesCalories && matchesPrice && matchesVegan && matchesOrganic && matchesDiet;
  });
}

function renderProducts() {
  const filtered = getFilteredProducts();
  productsGrid.innerHTML = filtered.map((product) => {
    const selected = state.selectedIds.includes(product.id);
    const inCart = state.cartIds.includes(product.id);
    return `<article class="product-card">
      <div class="badge-row">
        <span class="badge">${product.category}</span>
        ${product.vegan ? '<span class="badge">Vegan</span>' : ''}
        ${product.organic ? '<span class="badge">Organic</span>' : ''}
      </div>
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p><strong>Calories:</strong> ${product.calories} kcal</p>
      <p><strong>Protein:</strong> ${product.protein} • <strong>Fiber:</strong> ${product.fiber}</p>
      <p><strong>Price:</strong> $${product.price.toFixed(2)}</p>
      <div class="product-actions">
        <button onclick="selectProduct(${product.id})">${selected ? 'Remove from Compare' : 'Add to Compare'}</button>
        <button onclick="toggleCartItem(${product.id})">${inCart ? 'Remove from List' : 'Add to List'}</button>
      </div>
    </article>`;
  }).join('');

  if (!filtered.length) {
    productsGrid.innerHTML = '<p>No healthy foods match those filters. Try changing a filter.</p>';
  }
}

function renderCompare() {
  const selectedProducts = allProducts.filter((product) => state.selectedIds.includes(product.id));
  compareList.innerHTML = selectedProducts.map((product) => {
    return `<div class="compare-card">
      <h3>${product.name}</h3>
      <p><strong>Category:</strong> ${product.category}</p>
      <p><strong>Calories:</strong> ${product.calories} kcal</p>
      <p><strong>Price:</strong> $${product.price.toFixed(2)}</p>
      <p><strong>Vegan:</strong> ${product.vegan ? 'Yes' : 'No'}</p>
      <p><strong>Organic:</strong> ${product.organic ? 'Yes' : 'No'}</p>
    </div>`;
  }).join('');

  if (!selectedProducts.length) {
    compareList.innerHTML = '<p>Select items from the shop page to compare them here.</p>';
  }

  if (selectedProducts.length) {
    compareTable.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Feature</th>
          ${selectedProducts.map((product) => `<th>${product.name}</th>`).join('')}
        </tr>
      </thead>
      <tbody>
        <tr><td>Category</td>${selectedProducts.map((product) => `<td>${product.category}</td>`).join('')}</tr>
        <tr><td>Calories</td>${selectedProducts.map((product) => `<td>${product.calories} kcal</td>`).join('')}</tr>
        <tr><td>Price</td>${selectedProducts.map((product) => `<td>$${product.price.toFixed(2)}</td>`).join('')}</tr>
        <tr><td>Vegan</td>${selectedProducts.map((product) => `<td>${product.vegan ? 'Yes' : 'No'}</td>`).join('')}</tr>
        <tr><td>Organic</td>${selectedProducts.map((product) => `<td>${product.organic ? 'Yes' : 'No'}</td>`).join('')}</tr>
        <tr><td>Protein</td>${selectedProducts.map((product) => `<td>${product.protein}</td>`).join('')}</tr>
        <tr><td>Fiber</td>${selectedProducts.map((product) => `<td>${product.fiber}</td>`).join('')}</tr>
      </tbody>
    </table>`;
  } else {
    compareTable.innerHTML = '';
  }
}

function getCartProducts() {
  return allProducts.filter((product) => state.cartIds.includes(product.id));
}

function toggleCartItem(id) {
  if (state.cartIds.includes(id)) {
    state.cartIds = state.cartIds.filter((itemId) => itemId !== id);
  } else {
    state.cartIds.push(id);
  }
  renderProducts();
  renderCart();
  persistPreferences();
}

function renderCart() {
  const cartItems = getCartProducts();
  if (!cartItems.length) {
    cartList.innerHTML = '<p>Your shopping list is empty. Add items from the shop.</p>';
    cartTotal.textContent = '0.00';
    return;
  }

  cartList.innerHTML = cartItems.map((product) => {
    return `<div class="compare-card">
      <h3>${product.name}</h3>
      <p><strong>Price:</strong> $${product.price.toFixed(2)}</p>
      <p><strong>Calories:</strong> ${product.calories} kcal</p>
      <p><strong>Vegan:</strong> ${product.vegan ? 'Yes' : 'No'}</p>
      <button onclick="toggleCartItem(${product.id})">Remove from List</button>
    </div>`;
  }).join('');

  const total = cartItems.reduce((sum, product) => sum + product.price, 0);
  cartTotal.textContent = total.toFixed(2);
}

function processPayment() {
  if (!cardName.value || !cardNumber.value || !cardExpiry.value || !cardCvc.value) {
    paymentMessage.textContent = 'Please fill in all payment fields.';
    paymentMessage.style.color = '#d9534f';
    return;
  }

  const cardNumberClean = cardNumber.value.replace(/\s+/g, '');
  if (!/^\d{16}$/.test(cardNumberClean) || !/^\d{3,4}$/.test(cardCvc.value) || !/^\d{2}\/\d{2}$/.test(cardExpiry.value)) {
    paymentMessage.textContent = 'Enter valid card number, expiry, and CVC.';
    paymentMessage.style.color = '#d9534f';
    return;
  }

  if (!getCartProducts().length) {
    paymentMessage.textContent = 'Add items to your shopping list before paying.';
    paymentMessage.style.color = '#d9534f';
    return;
  }

  paymentMessage.textContent = `Payment successful! Thank you, ${state.user ? state.user.name : 'customer'}.`;
  paymentMessage.style.color = '#2a9d8f';
  state.cartIds = [];
  persistPreferences();
  renderProducts();
  renderCart();
}

function applySettings() {
  document.body.classList.toggle('dark-mode', state.settings.darkMode);
  darkModeToggle.checked = state.settings.darkMode;
  notificationsToggle.checked = state.settings.notifications;
  dietSelect.value = state.settings.diet;
}

function saveSettingsState() {
  state.settings.darkMode = darkModeToggle.checked;
  state.settings.notifications = notificationsToggle.checked;
  state.settings.diet = dietSelect.value;
  applySettings();
  renderProducts();
  persistPreferences();
  alert('Settings saved');
}

function resetFilterControls() {
  searchInput.value = '';
  categorySelect.value = 'all';
  calorieRange.value = 300;
  calorieValue.textContent = '300';
  veganCheckbox.checked = false;
  organicCheckbox.checked = false;
  priceRange.value = 15;
  priceValue.textContent = '15';
  renderProducts();
}

function loadSavedPreferences() {
  const savedSettings = window.localStorage.getItem('betterBiteSettings');
  const savedUser = window.localStorage.getItem('betterBiteUser');
  const savedCart = window.localStorage.getItem('betterBiteCart');
  if (savedSettings) {
    state.settings = JSON.parse(savedSettings);
  }
  if (savedUser) {
    state.user = JSON.parse(savedUser);
  }
  if (savedCart) {
    state.cartIds = JSON.parse(savedCart);
  }
}

function persistPreferences() {
  window.localStorage.setItem('betterBiteSettings', JSON.stringify(state.settings));
  if (state.user) {
    window.localStorage.setItem('betterBiteUser', JSON.stringify(state.user));
  } else {
    window.localStorage.removeItem('betterBiteUser');
  }
  window.localStorage.setItem('betterBiteCart', JSON.stringify(state.cartIds));
}

function navigateTo(page) {
  showPage(page);
  if (page === 'shop') {
    renderProducts();
  }
  if (page === 'compare') {
    renderCompare();
  }
  if (page === 'cart') {
    renderCart();
  }
}

function login() {
  if (!loginEmail.value || !loginPassword.value) {
    alert('Please enter email and password');
    return;
  }
  state.user = { name: loginEmail.value.split('@')[0], email: loginEmail.value };
  persistPreferences();
  updateAuthUI();
  loginEmail.value = '';
  loginPassword.value = '';
  navigateTo('home');
}

function signup() {
  if (!signupName.value || !signupEmail.value || !signupPassword.value) {
    alert('Fill in all fields to sign up');
    return;
  }
  state.user = { name: signupName.value, email: signupEmail.value };
  persistPreferences();
  updateAuthUI();
  signupName.value = '';
  signupEmail.value = '';
  signupPassword.value = '';
  navigateTo('home');
}

function logout() {
  state.user = null;
  persistPreferences();
  updateAuthUI();
  navigateTo('home');
}

function init() {
  loadSavedPreferences();
  applySettings();
  updateAuthUI();
  renderProducts();
  renderCompare();

  navButtons.forEach((button) => {
    button.addEventListener('click', () => navigateTo(button.dataset.page));
  });

  loginButton.addEventListener('click', () => showPage('login'));
  signupButton.addEventListener('click', () => showPage('signup'));
  logoutButton.addEventListener('click', logout);
  ctaLogin.addEventListener('click', () => showPage('login'));
  ctaSignup.addEventListener('click', () => showPage('signup'));
  goSignup.addEventListener('click', () => showPage('signup'));
  goLogin.addEventListener('click', () => showPage('login'));
  loginSubmit.addEventListener('click', login);
  signupSubmit.addEventListener('click', signup);

  searchInput.addEventListener('input', renderProducts);
  categorySelect.addEventListener('change', renderProducts);
  calorieRange.addEventListener('input', () => {
    calorieValue.textContent = calorieRange.value;
    renderProducts();
  });
  priceRange.addEventListener('input', () => {
    priceValue.textContent = priceRange.value;
    renderProducts();
  });
  veganCheckbox.addEventListener('change', renderProducts);
  organicCheckbox.addEventListener('change', renderProducts);
  resetFilters.addEventListener('click', resetFilterControls);

  saveSettings.addEventListener('click', () => {
    saveSettingsState();
  });
  paymentButton.addEventListener('click', processPayment);
}

window.selectProduct = selectProduct;
window.toggleCartItem = toggleCartItem;
init();
