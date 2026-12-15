// Touchstone 4 - Bakery interactivity, validation, and client-side storage

// Two arrays used to manage data across the feature and the form.
const products = [
  {
    id: 'signature',
    name: 'Signature Loaf',
    emoji: '\uD83C\uDF5E',
    description: 'Naturally leavened country loaf with a crackling crust.'
  },
  {
    id: 'daily',
    name: 'Daily Bread',
    emoji: '\uD83E\uDD56',
    description: 'A soft everyday loaf for sandwiches and toast.'
  },
  {
    id: 'croissant',
    name: 'Butter Croissant',
    emoji: '\uD83E\uDD50',
    description: 'Flaky, golden, and baked fresh each morning.'
  }
];

const requiredFields = ['name', 'message'];
const FAVORITE_KEY = 'bakeryFavorite';

function renderProducts() {
  const list = document.getElementById('product-list');
  if (!list) {
    return;
  }
  products.forEach(function (product) {
    const item = document.createElement('li');
    const label = document.createElement('span');
    label.textContent = product.emoji + ' ' + product.name + ' - ' + product.description;
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Save favorite';
    button.addEventListener('click', function () {
      saveFavorite(product);
    });
    item.appendChild(label);
    item.appendChild(button);
    list.appendChild(item);
  });
  loadFavorite();
}

function saveFavorite(product) {
  localStorage.setItem(FAVORITE_KEY, product.name);
  updateFavoriteMessage(product.name);
}

function loadFavorite() {
  const saved = localStorage.getItem(FAVORITE_KEY);
  if (saved) {
    updateFavoriteMessage(saved);
  }
}

function updateFavoriteMessage(name) {
  const message = document.getElementById('favorite-message');
  if (message) {
    message.textContent = 'Your saved favorite: ' + name + '. We will have it ready for you!';
  }
}

function setupFormValidation() {
  const form = document.getElementById('contact-form');
  if (!form) {
    return;
  }
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (validateForm()) {
      showSuccess();
    }
  });
  requiredFields.concat(['email', 'phone']).forEach(function (id) {
    const field = document.getElementById(id);
    if (field) {
      field.addEventListener('input', function () {
        clearError(id);
      });
    }
  });
}

function validateForm() {
  let valid = true;
  requiredFields.forEach(function (id) {
    const field = document.getElementById(id);
    if (!field || field.value.trim() === '') {
      showError(id, 'This field is required.');
      valid = false;
    }
  });

  const email = document.getElementById('email');
  if (email && email.value.trim() !== '') {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      showError('email', 'Please enter a valid email address, like name@example.com.');
      valid = false;
    }
  }

  const phone = document.getElementById('phone');
  if (phone && phone.value.trim() !== '') {
    const phonePattern = /^[0-9()+\-\s]{7,}$/;
    if (!phonePattern.test(phone.value.trim())) {
      showError('phone', 'Please enter a valid phone number using numbers, spaces, +, -, or parentheses.');
      valid = false;
    }
  }

  return valid;
}

function showError(id, message) {
  const errorEl = document.getElementById(id + '-error');
  if (errorEl) {
    errorEl.textContent = message;
  }
}

function clearError(id) {
  const errorEl = document.getElementById(id + '-error');
  if (errorEl) {
    errorEl.textContent = '';
  }
}

function showSuccess() {
  const nameField = document.getElementById('name');
  const message = document.getElementById('form-message');
  if (message) {
    const userName = nameField ? nameField.value.trim() : '';
    message.textContent = 'Thank you' + (userName ? ', ' + userName : '') + '! Your message has been received.';
  }
}

document.addEventListener('DOMContentLoaded', function () {
  renderProducts();
  setupFormValidation();
});
