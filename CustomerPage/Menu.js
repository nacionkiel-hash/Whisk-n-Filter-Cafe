const menu = {
    Coffee: {
        Matcha: [['Matcha Latte', 140]],
        Classic: [['Americano', 90], ['Cappuccino', 120]],
        Signature: [['Spanish Latte', 135]]
    },
    Pastries: [['Croissant', 85], ['Muffin', 70]],
    Snacks: [['Fries', 75], ['Nachos', 110]]
};

const $ = id => document.getElementById(id);
const cart = [];
let category = 'Coffee';

function addRow(list, text, label, onClick) {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', onClick);
    li.append(text, button);
    list.append(li);
}

function showItems() {
    const isCoffee = category === 'Coffee';
    $('typeRow').hidden = !isCoffee;
    const items = isCoffee ? menu.Coffee[$('type').value] : menu[category];
    $('items').replaceChildren();
    items.forEach(([name, price]) =>
        addRow($('items'), `${name} ₱${price}`, 'Add', () => {
            cart.push({ name, price });
            showCart();
        }));
    document.querySelectorAll('#categories button').forEach(b =>
        b.classList.toggle('active', b.dataset.category === category));
}

function showCart() {
    $('cart').replaceChildren();
    cart.forEach((item, i) =>
        addRow($('cart'), `${item.name} ₱${item.price}`, 'Remove', () => {
            cart.splice(i, 1);
            showCart();
        }));
    $('total').textContent = cart.reduce((sum, item) => sum + item.price, 0);
    $('placeOrder').disabled = cart.length === 0;
    $('code').textContent = '';
}

$('categories').addEventListener('click', e => {
    if (!e.target.dataset.category) return;
    category = e.target.dataset.category;
    showItems();
});
$('type').addEventListener('change', showItems);

$('placeOrder').addEventListener('click', () => {
    // Demo only: your server should create this code and save the order.
    const n = crypto.getRandomValues(new Uint32Array(1))[0] % 100000;
    $('code').textContent = 'Show this code to the cashier: ' + String(n).padStart(5, '0');
    $('placeOrder').disabled = true;
});

showItems();
showCart();