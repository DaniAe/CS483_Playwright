var cart = [];
var idCounter = 1;
var nameInput = document.getElementById('nameInput');
var priceInput = document.getElementById('priceInput');
var cartList = document.getElementById('cartList');
var totalDisplay = document.getElementById('totalDisplay');
document.getElementById('addBtn').addEventListener('click', addItem);
document
    .getElementById('discountBtn')
    .addEventListener('click', applyDiscount);
document.getElementById('clearBtn').addEventListener('click', clearCart);
function addItem() {
    var name = nameInput.value.trim();
    var price = Number(priceInput.value);
    if (!name || price <= 0)
        return;
    cart.push({
        id: idCounter++,
        name: name,
        price: price,
        quantity: 1,
    });
    nameInput.value = '';
    priceInput.value = '';
    render();
}
function updateQuantity(id, diff) {
    var item = cart.find(function (i) { return i.id === id; });
    if (!item)
        return;
    item.quantity = Math.max(1, item.quantity + diff);
    render();
}
function removeItem(id) {
    cart = cart.filter(function (i) { return i.id !== id; });
    render();
}
function applyDiscount() {
    cart.forEach(function (i) { return (i.price = Number((i.price * 0.9).toFixed(2))); });
    render();
}
function clearCart() {
    cart = [];
    render();
}
function calculateTotal() {
    return cart.reduce(function (sum, item) { return sum + item.price * item.quantity; }, 0);
}
function render() {
    cartList.innerHTML = '';
    for (var _i = 0, cart_1 = cart; _i < cart_1.length; _i++) {
        var item = cart_1[_i];
        var li = document.createElement('li');
        li.innerHTML = "\n      ".concat(item.name, " - $").concat(item.price, " x ").concat(item.quantity, "\n      <button class=\"qtyPlus\" data-id=\"").concat(item.id, "\">+</button>\n      <button class=\"qtyMinus\" data-id=\"").concat(item.id, "\">-</button>\n      <button class=\"removeBtn\" data-id=\"").concat(item.id, "\">Remove</button>\n    ");
        cartList.appendChild(li);
    }
    // rebind each time
    document.querySelectorAll('.qtyPlus').forEach(function (btn) {
        return btn.addEventListener('click', function (e) {
            var id = Number(e.target.getAttribute('data-id'));
            updateQuantity(id, 1);
        });
    });
    document.querySelectorAll('.qtyMinus').forEach(function (btn) {
        return btn.addEventListener('click', function (e) {
            var id = Number(e.target.getAttribute('data-id'));
            updateQuantity(id, -1);
        });
    });
    document.querySelectorAll('.removeBtn').forEach(function (btn) {
        return btn.addEventListener('click', function (e) {
            var id = Number(e.target.getAttribute('data-id'));
            removeItem(id);
        });
    });
    totalDisplay.textContent = "$".concat(calculateTotal().toFixed(2));
}
