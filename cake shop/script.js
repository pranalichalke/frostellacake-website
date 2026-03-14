document.addEventListener('DOMContentLoaded', () => {
  
  const searchIcon = document.querySelector('.search-icon');
  const searchForm = document.querySelector('.search-form');
  const menuIcon = document.querySelector('.menu-icon');
  const navbar = document.querySelector('.navbar');
  const cartIcon = document.querySelector('.cart-icon');
  const cartItemContainer = document.querySelector('.cart-items-container');

  searchIcon.addEventListener('click', () => {
    searchForm.classList.toggle('active');
    cartItemContainer.classList.remove('active');
    navbar.classList.remove('active');
  });

  menuIcon.addEventListener('click', () => {
    navbar.classList.toggle('active');
    searchForm.classList.remove('active');
    cartItemContainer.classList.remove('active');
  });

  cartIcon.addEventListener('click', () => {
    cartItemContainer.classList.toggle('active');
    searchForm.classList.remove('active');
    navbar.classList.remove('active');

  });
  
});