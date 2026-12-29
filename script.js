const addToCartButtons = document.querySelectorAll('.add-to-cart');
const cartItemsList = document.getElementById('cart-items');
const totalPriceElement = document.getElementById('total-price');
const placeOrderButton = document.getElementById('place-order');

let cart = [];

const renderCart = () => {
  cartItemsList.innerHTML = '';
  let totalPrice = 0;

  cart.forEach((item, index) => {
    totalPrice += item.price;
    const li = document.createElement('li');
    const text = document.createElement('span');
    text.textContent = `${item.name} - $${item.price.toFixed(2)}`;
    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'remove-btn';
    removeBtn.textContent = 'Remove';
    removeBtn.addEventListener('click', () => {
      cart.splice(index, 1);
      renderCart();
    });
    li.appendChild(text);
    li.appendChild(removeBtn);
    cartItemsList.appendChild(li);
  });

  totalPriceElement.textContent = totalPrice.toFixed(2);
  placeOrderButton.disabled = cart.length === 0;
};

addToCartButtons.forEach((button) => {
  button.addEventListener('click', (event) => {
    const itemName = event.currentTarget.dataset.name;
    const itemPrice = parseFloat(event.currentTarget.dataset.price);
    cart.push({ name: itemName, price: itemPrice });
    renderCart();
  });
});

placeOrderButton.addEventListener('click', () => {
  if (cart.length === 0) return;
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  alert(`Order placed successfully! Total: $${total.toFixed(2)}`);
  cart = [];
  renderCart();
});
