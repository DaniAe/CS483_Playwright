interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

let cart: CartItem[] = [];
let idCounter = 1;

const nameInput = document.getElementById('nameInput') as HTMLInputElement;
const priceInput = document.getElementById('priceInput') as HTMLInputElement;
const cartList = document.getElementById('cartList') as HTMLUListElement;
const totalDisplay = document.getElementById('totalDisplay') as HTMLDivElement;

document.getElementById('addBtn')!.addEventListener('click', addItem);
document
  .getElementById('discountBtn')!
  .addEventListener('click', applyDiscount);
document.getElementById('clearBtn')!.addEventListener('click', clearCart);

function addItem() {
  const name = nameInput.value.trim();
  const price = Number(priceInput.value);

  if (!name || price <= 0) return;

  cart.push({
    id: idCounter++,
    name,
    price,
    quantity: 1,
  });

  nameInput.value = '';
  priceInput.value = '';
  render();
}

function updateQuantity(id: number, diff: number) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;

  item.quantity = Math.max(1, item.quantity + diff);
  render();
}

function removeItem(id: number) {
  cart = cart.filter((i) => i.id !== id);
  render();
}

function applyDiscount() {
  cart.forEach((i) => (i.price = Number((i.price * 0.9).toFixed(2))));
  render();
}

function clearCart() {
  cart = [];
  render();
}

function calculateTotal(): number {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function render() {
  cartList.innerHTML = '';
  for (const item of cart) {
    const li = document.createElement('li');
    li.innerHTML = `
      ${item.name} - $${item.price} x ${item.quantity}
      <button class="qtyPlus" data-id="${item.id}">+</button>
      <button class="qtyMinus" data-id="${item.id}">-</button>
      <button class="removeBtn" data-id="${item.id}">Remove</button>
    `;
    cartList.appendChild(li);
  }

  document.querySelectorAll('.qtyPlus').forEach((btn) =>
    btn.addEventListener('click', (e) => {
      const id = Number((e.target as HTMLElement).getAttribute('data-id'));
      updateQuantity(id, 1);
    })
  );

  document.querySelectorAll('.qtyMinus').forEach((btn) =>
    btn.addEventListener('click', (e) => {
      const id = Number((e.target as HTMLElement).getAttribute('data-id'));
      updateQuantity(id, -1);
    })
  );

  document.querySelectorAll('.removeBtn').forEach((btn) =>
    btn.addEventListener('click', (e) => {
      const id = Number((e.target as HTMLElement).getAttribute('data-id'));
      removeItem(id);
    })
  );

  totalDisplay.textContent = `$${calculateTotal().toFixed(2)}`;
}
