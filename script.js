// MiniMarvels products
const products = [
  { id: 1, name: 'Baby Onesie', price: 15, image: './images/Baby Bamboo Christmas Onesie Zipper green and white.jpg' },
  { id: 2, name: 'Soft Toy', price: 20, image: './images/Baby warmer 3.jpeg'},
  { id: 3, name: 'Baby Blanket', price: 25, image: './images/2025 Art Christmas Tree Family Pyjamas Santa Claus Xmas PJs Matching Christmas Pajamas Family Dog Clothes Bags.jpg' },
  { id: 4, name: 'Baby Bottle', price: 10, image: './images/Baby hood warm main.jpeg' }
];

const cart = [];

// Display products
function displayProducts() {
  const productsDiv = document.getElementById('products');
  productsDiv.innerHTML = '';
  
  products.forEach(product => {
    const productDiv = document.createElement('div');
    productDiv.classList.add('product');
    productDiv.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>$${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productsDiv.appendChild(productDiv);
  });
}

// Add product to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  displayCart();
}

// Display cart items
function displayCart() {
  const cartDiv = document.getElementById('cart');
  cartDiv.innerHTML = '';
  let total = 0;
  
  cart.forEach(item => {
    total += item.price;
    const itemDiv = document.createElement('div');
    itemDiv.textContent = `${item.name} - $${item.price}`;
    cartDiv.appendChild(itemDiv);
  });
  
  const totalDiv = document.createElement('div');
  totalDiv.innerHTML = `<strong>Total: $${total}</strong>`;
  cartDiv.appendChild(totalDiv);
}

// Initialize store
displayProducts();
