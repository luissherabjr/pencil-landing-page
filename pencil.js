// ---------------------------
// Smooth Scroll Navigation
// ---------------------------
const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    targetSection.scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// ---------------------------
// Navbar Shadow on Scroll
// ---------------------------
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 30) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ---------------------------
// Dark Mode Toggle
// ---------------------------
const themeToggle = document.querySelector('#themeToggle');

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    themeToggle.textContent = '☀';
  } else {
    themeToggle.textContent = '🌙';
  }
});

// ---------------------------
// Product Image Switcher
// ---------------------------
const productButtons = document.querySelectorAll('.pencil-type');
const mainImage = document.querySelector('#mainProductImage');

productButtons.forEach(button => {
  button.addEventListener('click', () => {
    mainImage.src = button.dataset.img;

    productButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
  });
});

// ---------------------------
// Quantity Selector + Price
// ---------------------------
let quantity = 1;
const pricePerPencil = 2;

const quantityDisplay = document.querySelector('#quantity');
const priceDisplay = document.querySelector('#price');
const plusBtn = document.querySelector('#plus');
const minusBtn = document.querySelector('#minus');

function updateCart() {
  quantityDisplay.textContent = quantity;
  priceDisplay.textContent = quantity * pricePerPencil;
}

plusBtn.addEventListener('click', () => {
  quantity++;
  updateCart();
});

minusBtn.addEventListener('click', () => {
  if (quantity > 1) {
    quantity--;
    updateCart();
  }
});

// ---------------------------
// Buy Now Button
// ---------------------------
const buyNowBtn = document.querySelector('#buyNowBtn');

buyNowBtn.addEventListener('click', (e) => {
  e.preventDefault();
  alert(`Thank you for choosing ${quantity} pencil(s)! Total: $${quantity * pricePerPencil}`);
});

// ---------------------------
// Newsletter Form Validation
// ---------------------------
const newsletterForm = document.querySelector('#newsletterForm');
const emailInput = document.querySelector('#email');
const message = document.querySelector('#message');

newsletterForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const emailValue = emailInput.value.trim();

  if (emailValue === '') {
    message.textContent = 'Please enter your email.';
    message.style.color = 'red';
    return;
  }

  if (!emailValue.includes('@') || !emailValue.includes('.')) {
    message.textContent = 'Please enter a valid email address.';
    message.style.color = 'red';
    return;
  }

  message.textContent = 'Subscribed successfully! 🎉';
  message.style.color = 'green';
  emailInput.value = '';
});

// ---------------------------
// Scroll Reveal Animation
// ---------------------------
const revealElements = document.querySelectorAll('.reveal');

function revealOnScroll() {
  revealElements.forEach(element => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      element.classList.add('show');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);