
const products = [
  { id:1, nama:'Mie Spesial', harga:15000, gambar:'img/produk1.jpg' },
  { id:2, nama:'Es Teh', harga:20000, gambar:'img/produk2.jpg' },
  { id:3, nama:'Dinsum', harga:5000, gambar:'img/produk3.jpg' },
  { id:4, nama:'Jus Alpokat', harga:12000, gambar:'img/produk4.jpg' },
  { id:5, nama:'Chiken', harga:10000, gambar:'img/produk5.jpg' },
  { id:6, nama:'Air Mineral', harga:5000, gambar:'img/produk6.jpg' },
];

const menuList = document.getElementById('menuList');
const totalPriceEl = document.getElementById('totalPrice');
const buyBtn = document.getElementById('buyBtn');
const searchInput = document.getElementById('searchInput');

let quantities = {}; 


products.forEach(p => quantities[p.id] = 0);


function renderProducts(list) {
  menuList.innerHTML = '';
  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${p.gambar}" alt="${p.nama}">
      <div class="info">
        <h3>${p.nama}</h3>
        <p>Rp ${formatNumber(p.harga)}</p>
      </div>
      <div class="qty-controls">
        <button class="dec" data-id="${p.id}">-</button>
        <div class="qty-num" id="qty-${p.id}">${quantities[p.id]}</div>
        <button class="inc" data-id="${p.id}">+</button>
      </div>
    `;
    menuList.appendChild(card);
  });

  // tambahkan event listener
  document.querySelectorAll('.inc').forEach(btn => {
    btn.addEventListener('click', e => {
      const id = Number(e.currentTarget.dataset.id);
      quantities[id]++;
      updateQtyUI(id);
      updateTotal();
    });
  });
  document.querySelectorAll('.dec').forEach(btn => {
    btn.addEventListener('click', e => {
      const id = Number(e.currentTarget.dataset.id);
      if (quantities[id] > 0) quantities[id]--;
      updateQtyUI(id);
      updateTotal();
    });
  });
}

function updateQtyUI(id) {
  const el = document.getElementById(`qty-${id}`);
  if (el) el.textContent = quantities[id];
}

function updateTotal() {
  let total = 0;
  for (const p of products) {
    total += p.harga * (quantities[p.id] || 0);
  }
  totalPriceEl.textContent = `Rp ${formatNumber(total)}`;
}

// tombol beli
buyBtn.addEventListener('click', () => {
  // ambil item yg qty > 0
  const cart = products
    .filter(p => quantities[p.id] > 0)
    .map(p => ({ id: p.id, nama: p.nama, harga: p.harga, gambar: p.gambar, qty: quantities[p.id] }));

  // simpan di sessionStorage
  sessionStorage.setItem('cart', JSON.stringify(cart));
  // pindah ke halaman konfirmasi
  window.location.href = 'confirm.html';
});

// search
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase().trim();
    if (!q) renderProducts(products);
    else {
      const filtered = products.filter(p => p.nama.toLowerCase().includes(q));
      renderProducts(filtered);
    }
  });
}

// format number
function formatNumber(n) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// initial render
renderProducts(products);
updateTotal();
