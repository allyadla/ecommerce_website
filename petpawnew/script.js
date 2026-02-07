/* Data (initial) */

const DEFAULT_PRODUCTS = [
  { id:'p1', title:'Makanan Kucing Royal Soft 2kg', price:85000, img:'images/makanan_kucing_2kg.png', desc:'Rendah lemak, cocok untuk kucing indoor.'},
  { id:'p2', title:'Makanan Kucing Tuna Crunch 1kg', price:52000, img:'images/makanan_kucing.png', desc:'Crunchy tuna premium penuh nutrisi.'},
  { id:'p3', title:'Makanan Anjing Adult Salmon 5kg', price:240000, img:'images/makanan_anjing_adult_salmon.png', desc:'Protein salmon tinggi untuk bulu & kulit.'},
  { id:'p4', title:'Dog Treats Beef Stick 500gr', price:35000, img:'images/DogTreats.png', desc:'Cemilan sehat untuk anjing dewasa & puppy.'},
  { id:'p5', title:'Pasir Kucing Premium 10L', price:77000, img:'images/Pasirkucing10L.png', desc:'Pasir wangi gumpal, anti bau & hemat.'},
  { id:'p6', title:'Shampoo Kucing Chamomile 250ml', price:30000, img:'images/shampo_kucing.png', desc:'Formula lembut, mengurangi rontok.'},
  { id:'p7', title:'Kalung Anjing Anti Kutu', price:55000, img:'images/KalungAntiKutu.png', desc:'Perlindungan anjing dari kutu hingga 3 bulan.'},
  { id:'p17', title:'Kalung Kucing Anti Kutu', price:45000, img:'images/KalungKucingAntiKutu.png', desc:'Melindungi kucing dari kutu hingga 3 bulan.'},
  { id:'p8', title:'Vitamin Multivit Kucing & Anjing', price:45000, img:'images/vitaminkucing.png', desc:'Meningkatkan nafsu makan & imunitas.'},
  { id:'p9', title:'Vitamin Multivit Anjing', price:55000, img:'images/vitaminanjing.png', desc:'Meningkatkan nafsu makan & imunitas anabul.'},
  { id:'p14', title:'Drontal Dog 1 Tablet', price:13000, img:'images/Obatcacinganjing.png', desc:'Obat cacing untuk anjing.'},
  { id:'p15', title:'O-Cing Cat 1 Tablet', price:12000, img:'images/Obatcacingkucing.png', desc:'Obat cacing untuk kucing.'},
  { id:'p11', title:'Baju Jas Kucing / Anjing', price:73402, img:'images/JasHewan.png', desc:'Baju jas ukuran M–XL.'},
  { id:'p12', title:'Mangkuk Makan Bulat', price:10000, img:'images/Mangkuk.png', desc:'Mangkuk anti licin & anti semut.'},
  { id:'p13', title:'Mainan Bola Kucing', price:20000, img:'images/mainan_bola.png', desc:'Mainan bola untuk anabul.'},
  { id:'p16', title:'Kandang Lipat Portabel', price:30000, img:'images/kandang_lipat_portabel.png', desc:'Kandang portabel untuk anabul.'}
];


const DEFAULT_GROOMING = [
  { id:'g1', title:'Grooming Basic', price:70000, img:'images/BasicGrooming.png', desc:'Mandi, blow, potong kuku, pembersihan telinga.'},
  { id:'g2', title:'Grooming Premium', price:120000, img:'images/Premiumgrooming.png', desc:'Spa bulu + perawatan kulit + parfum premium.'},
  { id:'g3', title:'Grooming Anti Kutu', price:150000, img:'images/Groomingkutu.png', desc:'Shampoo anti kutu + treatment anti parasit.'},
  { id:'g4', title:'Grooming Fluffy Care', price:110000, img:'images/groomingfluf.png', desc:'Untuk bulu panjang, anti kusut + fluffy styling.'},
  { id:'g5', title:'Paket Puppy/Kitten', price:60000, img:'images/puppykitten.png', desc:'Perawatan khusus bayi hewan, ekstra lembut.'}
];

const DEFAULT_BOARDING = [
  { id:'b1', title:'Penitipan Harian', price:120000, img:'images/Penitipanharian.png', desc:'Area bermain, update foto harian.'},
  { id:'b2', title:'Penitipan Mingguan', price:700000, img:'images/PenitipanMingguan.png', desc:'Termasuk makanan & perawatan ringan.'}
];

// Helper: Load dari localStorage, jika kosong atau rusak, seed dengan default
function loadOrSeed(key, defaults) {
  let data;
  try {
    data = JSON.parse(localStorage.getItem(key) || 'null');
  } catch (e) {
    data = null;
  }
  if (!Array.isArray(data) || data.length === 0) {
    data = defaults.slice();  // gunakan copy default
    localStorage.setItem(key, JSON.stringify(data));  // seed ke localStorage
    console.log(`Data ${key} di-seed ulang dari default`);
  }
  return data;
}

// Load dan seed data saat app start
let PRODUCTS = loadOrSeed('pp_products', DEFAULT_PRODUCTS);
let GROOMING = loadOrSeed('pp_grooming', DEFAULT_GROOMING);
let BOARDING = loadOrSeed('pp_boarding', DEFAULT_BOARDING);

/* CART */
let CART = JSON.parse(localStorage.getItem('pp_cart') || '[]');

let currentProductFilter = 'all';

function getProductCategory(item){
  const t = (item.title || '').toLowerCase();

  if (
    t.includes('kalung') ||
    t.includes('sisir') ||
    t.includes('aksesoris') ||
    t.includes('collar') ||
    t.includes('toys') ||
    t.includes('mainan') ||
    t.includes('baju') ||
    t.includes('mangkuk') ||
    t.includes('bola') 
  ){
    return 'aksesoris';
  }

  if (t.includes('kucing')) return 'kucing';
  if (t.includes('anjing') || t.includes('dog')) return 'anjing';

  return 'aksesoris';
}

function renderProducts(){
  const pg = document.getElementById('productsGrid');
  if (!pg) return console.warn('productsGrid tidak ditemukan');
  pg.innerHTML = "";

  let list = PRODUCTS;
  if (currentProductFilter !== 'all') {
    list = PRODUCTS.filter(p => getProductCategory(p) === currentProductFilter);
  }

  list.forEach(p => pg.appendChild(createCard(p,'product')));
}

function filterProducts(cat){
  currentProductFilter = cat;

  renderProducts();

  document.querySelectorAll("[data-filter-cat]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filterCat === cat);
  });
}

/* Utilities & renderers */
function formatRupiah(n){
  return 'Rp' + (n||0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function escapeHtml(s){
  return (s+'').replace(/[&<>"']/g, m => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[m]));
}

function escapeJs(s){
  return (s+'').replace(/'/g,"\\'").replace(/"/g,'\\"');
}

function createCard(item, mode){
  const el = document.createElement('article');

  // card-product, card-grooming, card-boarding
  el.className = 'card card-' + mode;

  // normalize image path: remove leading ../ or ./ so paths work from site root
  const imgSrc = (item.img || '').replace(/^(?:\.\/|\.\.\/)+/, '');

  el.innerHTML = `
    <img class="thumb" src="${imgSrc}" alt="${escapeHtml(item.title)}">
    <h3>${escapeHtml(item.title)}</h3>
    <p>${escapeHtml(item.desc)}</p>
    <div class="meta">
      <div class="price">${formatRupiah(item.price)}</div>
      <div>
        ${mode === 'product'
          ? `<button class="btn" onclick="addToCart('${escapeJs(item.id)}')">Tambah</button>`
          : mode === 'grooming'
          ? `<button class="btn" onclick="openBooking('${escapeJs(item.id)}')">Booking</button>`
          : `<button class="btn" onclick="openBoardingBooking('${escapeJs(item.id)}')">Booking</button>`}
      </div>
    </div>`;
  return el;
}


function renderAll(){
  const pg = document.getElementById('productsGrid');
  const gg = document.getElementById('groomingGrid');
  const bg = document.getElementById('boardingGrid');
  if(pg){
    renderProducts();
  }
  if(gg){
    gg.innerHTML='';
    GROOMING.forEach(g=> gg.appendChild(createCard(g,'grooming')));
  }
  if(bg){
    bg.innerHTML='';
    BOARDING.forEach(b=> bg.appendChild(createCard(b,'boarding')));
  }
  updateCartUI();
  populateBookingServices();
}

/// CART functions
function addToCart(id){
  const item = PRODUCTS.find(p=>p.id===id) || GROOMING.find(g=>g.id===id) || BOARDING.find(b=>b.id===id);
  if(!item){
    showToast('Item tidak ditemukan');
    return;
  }
  const idx = CART.findIndex(c=>c.id===id);
  if(idx>-1){
    CART[idx].qty += 1;
  } else {
    CART.push({ id:item.id, title:item.title, price:item.price, qty:1 });
  }
  localStorage.setItem('pp_cart', JSON.stringify(CART));
  showToast(item.title + ' ditambahkan ke keranjang');
  updateCartUI();
}

function updateCartUI(){
  const count = CART.reduce((s,i)=>s+i.qty,0);
  const cartCountEl = document.getElementById('cartCount');
  if(!cartCountEl) return;
  if(count>0){
    cartCountEl.style.display='flex';
    cartCountEl.innerText = count;
  } else {
    cartCountEl.style.display='none';
  }
}

function cartQtyChange(id, val){
  const v = Math.max(1, parseInt(val) || 1);
  const idx = CART.findIndex(c => c.id === id);
  if (idx > -1) {
    CART[idx].qty = v;
    localStorage.setItem('pp_cart', JSON.stringify(CART));
    updateCartUI();  // update count saja, atau renderAll() jika perlu
    openCart();      // refresh modal
  }
}

function removeCart(id){
  CART = CART.filter(c => c.id !== id);
  localStorage.setItem('pp_cart', JSON.stringify(CART));
  updateCartUI();
  openCart();  // refresh modal
}

function openCart(){
  const modal = document.getElementById('cartModal');
  if(!modal) return showToast('Cart modal tidak ditemukan');
  modal.style.display='flex';
  const list = document.getElementById('cartItems');
  list.innerHTML='';
  if(CART.length===0){
    list.innerHTML = '<p class="small">Keranjang kosong.</p>';
    document.getElementById('cartTotal').innerText='Rp0';
    return;
  }
  CART.forEach(ci=>{
    const row = document.createElement('div');
    row.style.display='flex';
    row.style.justifyContent='space-between';
    row.style.alignItems='center';
    row.style.padding='8px 0';
    row.innerHTML = `
      <div style="flex:1">
        <strong>${escapeHtml(ci.title)}</strong>
        <div class="small">
          Qty: <input type="number" min="1" value="${ci.qty}" style="width:60px" onchange="cartQtyChange('${ci.id}', this.value)">
        </div>
      </div>
      <div style="text-align:right">
        <div>${formatRupiah(ci.price*ci.qty)}</div>
        <div style="margin-top:6px">
          <button class="btn secondary" onclick="removeCart('${ci.id}')">Hapus</button>
        </div>
      </div>`;
    list.appendChild(row);
  });
  const total = CART.reduce((s,i)=>s + i.price * i.qty,0);
  document.getElementById('cartTotal').innerText = formatRupiah(total);
}

function closeCart(){
  const cm = document.getElementById('cartModal');
  if(cm) cm.style.display='none';
}

function clearCart(){
  if(!confirm('Kosongkan keranjang?')) return;
  CART = [];
  localStorage.removeItem('pp_cart');
  updateCartUI();
  openCart();
  showToast('Keranjang dikosongkan');
}

/* Checkout */
function openCheckout(){
  const cm = document.getElementById('checkoutModal');
  if(!cm) return showToast('Checkout tidak tersedia');
  cm.style.display='flex';
  closeCart();
  document.getElementById('checkoutName').value='';
  document.getElementById('checkoutPhone').value='';
  document.getElementById('checkoutAddress').value='';
}

// Membuka modal untuk penjadwalan pengiriman
function openDeliverySchedule() {
  const modal = document.getElementById('deliveryScheduleModal');
  if (!modal) return console.warn('Modal penjadwalan pengiriman tidak ditemukan');
  modal.style.display = 'flex';
}

// Menutup modal penjadwalan pengiriman
function closeDeliverySchedule() {
  const modal = document.getElementById('deliveryScheduleModal');
  if (!modal) return console.warn('Modal penjadwalan pengiriman tidak ditemukan');
  modal.style.display = 'none';
}

// Menyimpan jadwal pengiriman (admin)
function saveDeliverySchedule() {
  const date = document.getElementById('deliveryDate').value;
  const time = document.getElementById('deliveryTime').value;
  const address = document.getElementById('deliveryAddress').value;

  if (!date || !time || !address) {
    alert('Isi semua kolom untuk jadwal pengiriman.');
    return;
  }

  // Proses simpan jadwal pengiriman di sini (misal, simpan ke database)
  alert(`Jadwal pengiriman disimpan: ${date} ${time} - ${address}`);

  closeDeliverySchedule();  // Tutup modal setelah jadwal disimpan
}

function closeCheckout(){
  const cm = document.getElementById('checkoutModal');
  if(cm) cm.style.display='none';
}

function doCheckout(){
  const name = document.getElementById('checkoutName').value.trim();
  const phone = document.getElementById('checkoutPhone').value.trim();
  const addr = document.getElementById('checkoutAddress').value.trim();

  if(!name || !phone || !addr){
    alert('Lengkapi nama, no HP, dan alamat');
    return;
  }
  if(CART.length === 0){
    alert('Keranjang kosong');
    return;
  }

  const total = CART.reduce((s,i)=>s + i.price * i.qty, 0);

  // Simpan ke DATABASE PHP LOKAL + kirim WA
  const fd = new FormData();
  fd.append('name', name);
  fd.append('phone', phone);
  fd.append('address', addr);
  fd.append('items', JSON.stringify(CART));
  fd.append('total', total);

  fetch('api/save_order.php', {
    method: 'POST',
    body: fd
  })
  .then(r => r.json())
  .then(data => {
    if(data.status === "success") {
      let msg = `*PESANAN BARU - PET PAW* 🐾%0A%0A`;
      msg += `*Nama:* ${name}%0A`;
      msg += `*HP:* ${phone}%0A`;
      msg += `*Alamat:* ${addr}%0A%0A`;
      msg += `*Pesanan:*%0A`;
      CART.forEach(i => msg += `• ${i.title} ×${i.qty} = ${formatRupiah(i.price * i.qty)}%0A`);
      msg += `%0A*TOTAL: ${formatRupiah(total)}*%0A%0ATerima kasih!`;

      window.open('https://wa.me/628983972472?text=' + msg, '_blank');

      CART = [];
      localStorage.removeItem('pp_cart');
      updateCartUI();
      closeCheckout();
      showToast('✅ Pesanan DISIMPAN ke DATABASE & dikirim WA!');
    } else {
      showToast('❌ Gagal simpan: ' + (data.message || 'Error server'));
    }
  })
  .catch(() => showToast('⚠️ Error koneksi PHP - coba lagi'));
}

/* Booking Grooming & Boarding */
function populateBookingServices(type = 'grooming'){
  const sel = document.getElementById(type === 'grooming' ? 'bkService' : 'bbkService');
  if(!sel) return;
  sel.innerHTML = '';
  const services = type === 'grooming' ? GROOMING : BOARDING;
  services.forEach(g => {
    const op = document.createElement('option');
    op.value = g.id;
    op.innerText = g.title + ' - ' + formatRupiah(g.price);
    sel.appendChild(op);
  });
}

function populateBoardingServices(){
  populateBookingServices('boarding');
}

function openBooking(id){
  const bm = document.getElementById('bookingModal');
  if(bm) bm.style.display = 'flex';
  document.getElementById('bkName').value = '';
  document.getElementById('bkPhone').value = '';
  document.getElementById('bkPetName').value = '';
  document.getElementById('bkService').value = id || '';
  document.getElementById('bkDate').value = '';
}

function closeBooking(){
  const bm = document.getElementById('bookingModal');
  if(bm) bm.style.display = 'none';
}

function submitBooking(type = 'grooming') {
  const name        = document.getElementById('bkName').value.trim();
  const phone       = document.getElementById('bkPhone').value.trim();
  const pet         = document.getElementById('bkPetName').value.trim();
  const svcId       = document.getElementById('bkService').value;      // service_id
  const bookingDate = document.getElementById('bkDate').value;         // booking_date (YYYY-MM-DD)

  if (!name || !phone || !pet || !svcId || !bookingDate) {
    alert('Lengkapi semua data booking');
    return;
  }

  // Simpan ke DB (tabel bookings)
  const fd = new FormData();
  fd.append('owner_name',   name);
  fd.append('phone',        phone);
  fd.append('pet_name',     pet);
  fd.append('service_id',   svcId);
  fd.append('service_type', type);          // <- beda antara grooming / boarding
  fd.append('booking_date', bookingDate);

  fetch('api/save_booking.php', { method: 'POST', body: fd })
    .then(r => r.json())
    .then(d => {
      if (d.status !== 'success') {
        console.warn('Booking gagal simpan:', d.message);
        showToast('Booking gagal disimpan di database');
        return;
      }

      console.log('Booking tersimpan, ID:', d.booking_id);

      // Ambil teks layanan dari dropdown
      const svcSelect = document.getElementById('bkService');
      const svcText   = svcSelect.options[svcSelect.selectedIndex].text;

      // Judul jenis layanan untuk pesan WA
      const jenis = (type === 'boarding')
        ? 'penitipan hewan'
        : 'grooming';

      const msg =
        'Halo, saya ingin booking ' + jenis + '.\n' +
        'Nama: ' + name + '\n' +
        'No HP: ' + phone + '\n' +
        'Nama Hewan: ' + pet + '\n' +
        'Layanan: ' + svcText + '\n' +
        'Tanggal: ' + bookingDate;

      const waUrl = 'https://wa.me/628983972472?text=' + encodeURIComponent(msg);
      window.open(waUrl, '_blank');

      closeBooking();
      showToast('✅ Booking ' + jenis + ' tersimpan & dikirim ke WhatsApp');
    })
    .catch(err => {
      console.error('Booking DB error:', err);
      showToast('Terjadi error saat menyimpan booking');
    });
}

function openBoardingBooking(id) {
  const bm = document.getElementById('boardingBookingModal');
  if (!bm) return;

  bm.style.display = 'flex';

  document.getElementById('bbkName').value     = '';
  document.getElementById('bbkPhone').value    = '';
  document.getElementById('bbkPetName').value  = '';
  document.getElementById('bbkService').value  = id || '';
  document.getElementById('bbkCheckIn').value  = '';
}


function closeBoardingBooking(){
  const bm = document.getElementById('boardingBookingModal');
  if(bm) bm.style.display = 'none';
}

function submitBoardingBooking() {
  const name        = document.getElementById('bbkName').value.trim();
  const phone       = document.getElementById('bbkPhone').value.trim();
  const pet         = document.getElementById('bbkPetName').value.trim();
  const svcId       = document.getElementById('bbkService').value;
  const bookingDate = document.getElementById('bbkCheckIn').value;  // dipakai sebagai booking_date

  if (!name || !phone || !pet || !svcId || !bookingDate) {
    alert('Lengkapi semua data booking');
    return;
  }

  // kirim ke PHP (tabel bookings)
  const fd = new FormData();
  fd.append('owner_name',   name);
  fd.append('phone',        phone);
  fd.append('pet_name',     pet);
  fd.append('service_id',   svcId);
  fd.append('service_type', 'boarding');     // bedakan dengan grooming
  fd.append('booking_date', bookingDate);

  fetch('api/save_booking.php', { method: 'POST', body: fd })
    .then(r => r.json())
    .then(d => {
      if (d.status !== 'success') {
        console.warn('Boarding booking gagal simpan:', d.message);
        showToast('Booking penitipan gagal disimpan di database');
        return;
      }

      console.log('Boarding booking tersimpan, ID:', d.booking_id);

      // teks layanan yang tampil di dropdown
      const svcSelect = document.getElementById('bbkService');
      const svcText   = svcSelect.options[svcSelect.selectedIndex].text;

      const msg =
        'Halo, saya ingin booking penitipan hewan.\n' +
        'Nama: ' + name + '\n' +
        'No HP: ' + phone + '\n' +
        'Nama Hewan: ' + pet + '\n' +
        'Layanan: ' + svcText + '\n' +
        'Tanggal: ' + bookingDate;

      const waUrl = 'https://wa.me/628983972472?text=' + encodeURIComponent(msg);
      window.open(waUrl, '_blank');

      closeBoardingBooking();
      showToast('✅ Booking penitipan tersimpan & dikirim ke WhatsApp');
    })
    .catch(err => {
      console.error('Boarding DB error:', err);
      showToast('Terjadi error saat menyimpan booking penitipan');
    });
}

/* AUTH (simple register/login) */
const openLoginBtn = document.getElementById('openLoginBtn');
const authModal = document.getElementById('authModal');
const authCard = document.getElementById('authCard');

if(openLoginBtn) openLoginBtn.addEventListener('click', ()=> showAuth('login'));

function showAuth(mode='login'){
  if(!authModal || !authCard) return console.warn('Auth modal/card tidak tersedia di halaman ini');
  authModal.style.display='flex';
  authCard.innerHTML = authHtml(mode);
  const closeAuthEl = document.getElementById('closeAuth');
  if(closeAuthEl) closeAuthEl.addEventListener('click', () => authModal.style.display='none');
  if(mode==='login'){
    document.getElementById('loginBtn').addEventListener('click', doLogin);
    document.getElementById('switchReg').addEventListener('click', () => showAuth('register'));
  } else {
    const avatarInput = document.getElementById('avatarInput');
    const preview = document.getElementById('avatarPreview');
    avatarInput.addEventListener('change', function(){
      const f=this.files[0];
      if(!f){
        preview.style.display='none';
        localStorage.removeItem('tmp_avatar');
        return;
      }
      const fr=new FileReader();
      fr.onload=function(e){
        preview.src = e.target.result;
        preview.style.display='block';
        localStorage.setItem('tmp_avatar', e.target.result);
      };
      fr.readAsDataURL(f);
    });
    document.getElementById('registerBtn').addEventListener('click', doRegister);
    document.getElementById('switchLogin').addEventListener('click', () => showAuth('login'));
  }
}

function authHtml(mode){
  if(mode==='login'){
    return `
      <div style="display:flex;justify-content:space-between;align-items:center">
        <h2>Login Pet Paw</h2>
        <button id="closeAuth" style="background:transparent;border:none;font-weight:700;cursor:pointer">✕</button>
      </div>
      <div style="margin-top:8px">
        <input id="loginUser" class="auth-field" placeholder="Username">
        <input id="loginPass" type="password" class="auth-field" placeholder="Password">
        <button id="loginBtn" class="btn" style="width:100%;margin-top:8px">Masuk</button>
        <p class="small" style="margin-top:10px">
          Belum punya akun?
          <a id="switchReg" style="color:var(--primary);cursor:pointer">Daftar</a>
        </p>
      </div>`;
  } else {
    const existing = localStorage.getItem('tmp_avatar') || '';
    return `
      <div style="display:flex;justify-content:space-between;align-items:center">
        <h2>Buat Akun</h2>
        <button id="closeAuth" style="background:transparent;border:none;font-weight:700;cursor:pointer">✕</button>
      </div>
      <div style="margin-top:8px">
        <input id="regName" class="auth-field" placeholder="Nama lengkap">
        <input id="regUser" class="auth-field" placeholder="Username (unik)">
        <input id="regPass" type="password" class="auth-field" placeholder="Password">
        <label class="small">Foto Profil (opsional)</label>
        <input id="avatarInput" type="file" accept="image/*" style="width:100%"/>
        <img id="avatarPreview" class="avatar-preview" src="${existing}" style="${existing?'display:block':'display:none'}">
        <button id="registerBtn" class="btn" style="width:100%;margin-top:8px">Buat Akun</button>
        <p class="small" style="margin-top:10px">
          Sudah punya akun?
          <a id="switchLogin" style="color:var(--primary);cursor:pointer">Login</a>
        </p>
      </div>`;
  }
}

/* Register & Login handlers */ 
function doRegister(){
  const name = document.getElementById('regName').value.trim();
  const user = document.getElementById('regUser').value.trim();
  const pw = document.getElementById('regPass').value.trim();
  const avatar = localStorage.getItem('tmp_avatar') || '';

  if (!name || !user || !pw) {
    showToast('Isi semua field, bro');
    return;
  }

  const fd = new FormData();
  fd.append('username', user);
  fd.append('password', pw);

 fetch('api/register.php', { method: 'POST', body: fd })  .then(r => {
    if (!r.ok) {
      throw new Error(`HTTP error ${r.status}: ${r.statusText}`);
    }
    return r.json();
  })
  .then(data => {
    if (data.status === "success") {
      localStorage.setItem('petpaw_user', JSON.stringify({ name, username: user, password: pw, avatar }));
      localStorage.removeItem('tmp_avatar');
      showToast('Akun dibuat – login sekarang');
      showAuth('login');
    } else {
      showToast(data.message || 'Registrasi gagal');
    }
  })
  .catch(err => {
    console.error(err);
    showToast('Server error: ' + err.message + ' – cek XAMPP log');
  });
}

function doLogin(){
  const user = document.getElementById('loginUser').value.trim();
  const pw = document.getElementById('loginPass').value.trim();
  if(!user || !pw){
    alert('Isi username dan password');
    return;
  }
  const formData = new FormData();
  formData.append('username', user);
  formData.append('password', pw);
  fetch("api/login.php", {
    method: "POST",
    body: formData
})
  .then(res => res.json())
  .then(data => {
    if(data.status === "success"){
      localStorage.setItem("petpaw_session", JSON.stringify({
        username: user,
        name: user 
      }));
      if (authModal) authModal.style.display = "none";
      updateLoggedInUI();
      showToast("Login berhasil");
    } else {
      alert(data.message || "Username / password salah");
    }
  })
  .catch(err => {
    console.error(err);
    alert("Terjadi error pada server");
  });
}


function updateLoggedInUI(){
  const session = JSON.parse(localStorage.getItem('petpaw_session') || 'null');
  const btn = document.getElementById('openLoginBtn');
  if(session){
    const userData = JSON.parse(localStorage.getItem('petpaw_user') || 'null');
    if(btn){
      btn.innerHTML = `
        <span style="display:flex;align-items:center;gap:8px">
          <img src="images/logo.jpg" style="width:28px;height:28px;border-radius:50%;object-fit:cover">
          Hi, ${session.name.split(' ')[0]}
        </span>`;
      btn.onclick = ()=> {
        if(confirm('Logout?')){
          localStorage.removeItem('petpaw_session');
          updateLoggedInUI();
        }
      };
    }
  } else {
    if(btn){
      btn.innerText = 'Masuk';
      btn.onclick = ()=> showAuth('login');
    }
  }
}

/* Admin functions (login + redirect dashboard) */
const adminBtn = document.getElementById('openAdmin');
if (adminBtn) {
  adminBtn.addEventListener('click', () => {
    let admin = JSON.parse(localStorage.getItem('pp_admin') || 'null');
    if (!admin) {
      admin = { username: 'admin', password: 'admin123' };
      localStorage.setItem('pp_admin', JSON.stringify(admin));
    }
    const username = prompt('Username admin:');
    if (username === null) return;
    const password = prompt('Password admin:');
    if (password === null) return;
    if (username === admin.username && password === admin.password) {
      localStorage.setItem('admin_logged', '1');
      window.location.href = 'loginadmin_dashboard.html';
    } else {
      alert('Username atau password admin salah!');
    }
  });
}
function closeAdmin(){
  const am = document.getElementById('adminModal');
  if(am) am.style.display='none';
}
function adminAdd(){
  const typeEl = document.getElementById('adminType');
  const titleEl = document.getElementById('adminTitle');
  const priceEl = document.getElementById('adminPrice');
  const imgEl = document.getElementById('adminImg');
  const descEl = document.getElementById('adminDesc');
  if(!typeEl || !titleEl || !priceEl || !imgEl || !descEl){
    return;
  }
  const type = typeEl.value;
  const title = titleEl.value.trim();
  const price = parseInt(priceEl.value) || 0;
  const img = imgEl.value.trim() || 'https://images.unsplash.com/photo-1507149833265-60c372daea22?auto=format&fit=crop&w=1200&q=60';
  const desc = descEl.value.trim() || '-';
  if(!title){
    alert('Masukkan judul');
    return;
  }
  const id = (type[0] + Date.now()).toString();
  const obj = { id, title, price, img, desc };
  if(type==='product'){
    PRODUCTS.unshift(obj);
    localStorage.setItem('pp_products', JSON.stringify(PRODUCTS));
  } else if(type==='grooming'){
    GROOMING.unshift(obj);
    localStorage.setItem('pp_grooming', JSON.stringify(GROOMING));
  } else if(type==='boarding'){
    BOARDING.unshift(obj);
    localStorage.setItem('pp_boarding', JSON.stringify(BOARDING));
  }
  closeAdmin();
  renderAll();
  showToast('Item berhasil ditambahkan (admin)');
}
/* Toast (notifications) */
function showToast(msg, time=2500){
  const t = document.getElementById('toast');
  if(!t){
    console.log('TOAST:', msg);
    return;
  }
  t.innerText = msg;
  t.style.display='block';
  t.style.opacity=1;
  setTimeout(()=>{
    t.style.transition='opacity 300ms';
    t.style.opacity=0;
    setTimeout(()=> t.style.display='none',300);
  }, time);
}
/* Search */
function performSearch(){
  const input = document.getElementById('globalSearch');
  if(!input){
    showToast('Kolom pencarian tidak ditemukan');
    return;
  }
  const q = input.value.trim().toLowerCase();
  if(!q){
    showToast('Masukkan kata kunci');
    return;
  }
  const all = [...PRODUCTS, ...GROOMING, ...BOARDING];
  const results = all.filter(x =>
    x.title.toLowerCase().includes(q) ||
    x.desc.toLowerCase().includes(q)
  );
  if(results.length === 0){
    showToast('Tidak ada hasil untuk: ' + q);
    return;
  }
  const pg = document.getElementById('productsGrid');
  if(!pg){
    alert('Grid produk tidak ditemukan');
    return;
  }
  pg.innerHTML = '';
  results.forEach(item => {
    let mode = 'product';
    if (GROOMING.find(g => g.id === item.id)) mode = 'grooming';
    if (BOARDING.find(b => b.id === item.id)) mode = 'boarding';
    pg.appendChild(createCard(item, mode));
  });
  scrollToId('products');
  showToast('Menampilkan ' + results.length + ' hasil untuk: ' + q);
}
/* Dark mode toggle */
// dark mode
const darkToggle = document.getElementById('darkToggle');
if(darkToggle){
  darkToggle.addEventListener('click', ()=> {
    document.body.classList.toggle('dark');
    showToast(
      document.body.classList.contains('dark')
        ? 'Dark mode aktif'
        : 'Light mode aktif'
    );
  });
}
/* Small helpers & init */
function scrollToId(id){
  const el = document.getElementById(id);
  if(el) el.scrollIntoView({behavior:'smooth'});
}
const cartOpenEl = document.getElementById('cartOpen');
if(cartOpenEl) cartOpenEl.addEventListener('click', openCart);
function initNavScroll(){
  const navLinks = Array.from(
    document.querySelectorAll('header nav a[href^="#"]')
  );
  if (!navLinks.length) return;
  const sections = [];
  const linkById = {};
  navLinks.forEach(link => {
    const id = link.getAttribute('href').substring(1);
    const sec = document.getElementById(id);
    if (sec) {
      sections.push(sec);
      linkById[id] = link;
    }
  });
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const id = link.getAttribute('href').substring(1);
      scrollToId(id);
    });
  });
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          navLinks.forEach(a =>
            a.classList.toggle(
              'active',
              a === linkById[entry.target.id]
            )
          );
        }
      });
    },
    { threshold: 0.5 }
  );
  sections.forEach(sec => observer.observe(sec));
}
/* =========================
   INIT APP (WAJIB)
   ========================= */
document.addEventListener('DOMContentLoaded', function(){
  // render semua data
  renderAll();
  // isi dropdown booking
  populateBookingServices();
  populateBoardingServices();
  // restore login UI
  try {
    const sess = JSON.parse(localStorage.getItem('petpaw_session'));
    if (sess) updateLoggedInUI();
  } catch(e){}
  // cart button
  const cartOpenEl = document.getElementById('cartOpen');
  if(cartOpenEl) cartOpenEl.addEventListener('click', openCart);
  // dark mode
  const darkToggle = document.getElementById('darkToggle');
  if(darkToggle){
    darkToggle.addEventListener('click', ()=> {
      document.body.classList.toggle('dark');
      showToast(
        document.body.classList.contains('dark')
          ? 'Dark mode aktif'
          : 'Light mode aktif'
      );
    });
  }
  // inisialisasi navigasi scroll
  initNavScroll();
});
// === DARK MODE ===
const darkBtn = document.getElementById("darkModeToggle");
if (darkBtn) {
  darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    console.log("Dark mode diklik");
  }); }
