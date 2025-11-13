// Productos disponibles
const productos = [
  {
    id: 1,
    nombre: 'Hoodie “Black Street”',
    categoria: 'Hoodies',
    precio: 120000,
    imagen: 'https://whitmanstore.com.co/cdn/shop/files/HoodieMujerClasicoNegro1.jpg?v=1723224470'
  },
  {
    id: 2,
    nombre: 'Hoodie “Retro Gray”',
    categoria: 'Hoodies',
    precio: 115000,
    imagen: 'https://hourscollection.com/cdn/shop/files/DropShoulderHoodie-Grey-productphoto_1_600x600_crop_center.png?v=1762197948'
  },
  {
    id: 3,
    nombre: 'Gorra “NYC Flat”',
    categoria: 'Gorras',
    precio: 75000,
    imagen: 'https://static.caphunters.ie/13507-large_default/new-era-flat-brim-59fifty-essential-new-york-yankees-mlb-black-fitted-cap.webp'
  },
  {
    id: 4,
    nombre: 'Gorra “Classic White”',
    categoria: 'Gorras',
    precio: 70000,
    imagen: 'https://www.hurlintongco.com/wp-content/uploads/1-6.webp'
  },
  {
    id: 5,
    nombre: 'Buso Oversize “Storm”',
    categoria: 'Busos oversize',
    precio: 95000,
    imagen: 'https://acdn-us.mitiendanube.com/stores/001/015/914/products/butterfly-hoodie-macana-brothers-1-22e5a256a910779f9a17134662970837-480-0.jpeg'
  },
  {
    id: 6,
    nombre: 'Buso Oversize “Skyline”',
    categoria: 'Busos oversize',
    precio: 99000,
    imagen: 'https://http2.mlstatic.com/D_720337-MLA84504224327_052025-O.jpg'
  }
];

const contenedor = document.getElementById('productos');
const carritoLista = document.getElementById('carrito-lista');
const totalElemento = document.getElementById('total');
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

function renderProductos(lista) {
  contenedor.innerHTML = '';
  lista.forEach(p => {
    const div = document.createElement('div');
    div.className = 'producto';
    div.innerHTML = `
      <img src="${p.imagen}" alt="${p.nombre}">
      <h3>${p.nombre}</h3>
      <p>${new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(p.precio)}</p>
      <button class="agregar" data-id="${p.id}">Agregar</button>
    `;
    contenedor.appendChild(div);
  });
}

function actualizarCarrito() {
  carritoLista.innerHTML = '';
  let total = 0;
  carrito.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.nombre} x${item.cantidad}`;
    carritoLista.appendChild(li);
    total += item.precio * item.cantidad;
  });
  totalElemento.textContent = `Total: ${new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(total)}`;
  localStorage.setItem('carrito', JSON.stringify(carrito));

  const paypalContainer = document.getElementById('paypal-button-container');
  paypalContainer.style.display = total > 0 ? 'block' : 'none';
}

document.addEventListener('click', e => {
  if (e.target.classList.contains('agregar')) {
    const id = parseInt(e.target.dataset.id);
    const producto = productos.find(p => p.id === id);
    const item = carrito.find(i => i.id === id);
    if (item) {
      item.cantidad++;
    } else {
      carrito.push({ ...producto, cantidad: 1 });
    }
    actualizarCarrito();
  }

  if (e.target.classList.contains('filter-btn')) {
    const categoria = e.target.dataset.category;
    if (categoria === 'all') {
      renderProductos(productos);
    } else {
      renderProductos(productos.filter(p => p.categoria === categoria));
    }
  }
});

// Render inicial
renderProductos(productos);
actualizarCarrito();

// PayPal Sandbox
paypal.Buttons({
  createOrder: (data, actions) => {
    let total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
    return actions.order.create({
      purchase_units: [{
        amount: { value: (total / 4000).toFixed(2) } // Ejemplo COP -> USD
      }]
    });
  },
  onApprove: (data, actions) => {
    return actions.order.capture().then(() => {
      alert('¡Compra realizada con éxito!');
      carrito = [];
      actualizarCarrito();
    });
  }
}).render('#paypal-button-container');
