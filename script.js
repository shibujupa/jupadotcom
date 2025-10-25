// ========== ระบบสมัคร / ล็อกอิน ==========
let isRegister = false;

function toggleMode() {
  isRegister = !isRegister;
  document.getElementById("form-title").innerText = isRegister ? "สมัครสมาชิก" : "เข้าสู่ระบบ";
  document.getElementById("toggle").innerText = isRegister
    ? "มีบัญชีอยู่แล้ว? เข้าสู่ระบบ"
    : "ยังไม่มีบัญชี? สมัครสมาชิก";
}

function login() {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;
  let users = JSON.parse(localStorage.getItem("users") || "{}");

  if (isRegister) {
    if (users[email]) return alert("มีบัญชีนี้อยู่แล้ว!");
    users[email] = { password: pass, balance: 0, history: [] };
    localStorage.setItem("users", JSON.stringify(users));
    alert("สมัครสมาชิกสำเร็จ!");
    toggleMode();
  } else {
    if (!users[email] || users[email].password !== pass) return alert("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
    localStorage.setItem("currentUser", email);
    location.href = "dashboard.html";
  }
}

// ========== Dashboard ==========
if (location.pathname.includes("dashboard.html")) {
  const user = localStorage.getItem("currentUser");
  if (!user) location.href = "index.html";
  document.getElementById("user-name").innerText = user.split("@")[0];
}

function logout() {
  localStorage.removeItem("currentUser");
  location.href = "index.html";
}

function go(page) {
  location.href = page;
}

// ========== เติมเงิน ==========
if (location.pathname.includes("topup.html")) {
  const user = localStorage.getItem("currentUser");
  const users = JSON.parse(localStorage.getItem("users"));
  document.getElementById("balance").innerText = users[user].balance;

  window.topup = () => {
    const amount = parseInt(document.getElementById("amount").value);
    if (amount <= 0) return alert("จำนวนเงินไม่ถูกต้อง");
    users[user].balance += amount;
    localStorage.setItem("users", JSON.stringify(users));
    alert("เติมเงินสำเร็จ!");
    location.reload();
  };
}

// ========== ร้านค้า ==========
if (location.pathname.includes("shop.html")) {
  const user = localStorage.getItem("currentUser");
  const users = JSON.parse(localStorage.getItem("users"));
  document.getElementById("balance").innerText = users[user].balance;

  // ✅ สินค้า (ใส่ชื่อ ราคา และรูป)
  const items = [
    { name: "IMD RYZEN9 14900x6d", price: 200000, img: "images/cpu1.jpg" },
    { name: "AMD RYZEN9 9950X3D", price: 11900, img : "images/cpu2.jpg" },
    { name: "AMD EPYC 9965", price: 30000000 , img: "images/cpu3.jpg" },
    { name: "ROG ASTRAL GEFORCE RTX 5090 32GB GDDR7 OC EDITION", price: 300000 , img: "images/cpu4.jpg" },
    { name: "INTEL ULTRA9 285k ", price: 21500 , img: "images/cpu5.jpg" },
     { name: "INTEL CORE I9 14900KS", price: 25900 , img: "images/cpu6.jpg" },
     { name: "IPHONE 17 Pro Max", price: 48900 , img: "images/cpu7.jpg" },
      { name: "Xiaomi 17 Pro Max", price: 26900 , img: "images/cpu8.jpg" },
 { name: "Vivo X300 Pro", price: 38900 , img: "images/cpu9.jpg" },
 { name: "ASROCK AMD RADEON RX9070xt STEEL LEGEND", price: 25900 , img: "images/cpu10.jpg" },
 { name: "Apple IPAD PRO M5", price: 35900 , img: "images/cpu11.jpg" },
 { name: "Vivo IQOO 15 ", price: 22900 , img: "images/cpu12.jpg" },
 { name: "NVIDIA RTX PRO 6000 Blackwell", price: 399000 , img: "images/cpu13.jpg" },
 { name: "แก้วน้ำมาลี Limited Edition", price: 99999 , img: "images/cpu14.jpg" },
 { name: "AMD RADEON RX W7900", price: 239000 , img: "images/cpu15.jpg" },
















  ];

  const container = document.getElementById("items");
  items.forEach(i => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <img src="${i.img}" alt="${i.name}">
      <h3>${i.name}</h3>
      <p class="price">${i.price} บาท</p>
      <button onclick="buy('${i.name}', ${i.price})">ซื้อสินค้า</button>
    `;
    container.appendChild(div);
  });

  window.buy = (name, price) => {
    if (users[user].balance < price) return alert("ยอดเงินไม่พอ!");
    users[user].balance -= price;
    users[user].history.push(`${name} - ${price} บาท`);
    localStorage.setItem("users", JSON.stringify(users));
    alert("สั่งซื้อสำเร็จ!");
    location.reload();
  };
}


// ========== ประวัติ ==========
if (location.pathname.includes("history.html")) {
  const user = localStorage.getItem("currentUser");
  const users = JSON.parse(localStorage.getItem("users"));
  const list = document.getElementById("history");

  users[user].history.forEach(item => {
    const li = document.createElement("li");
    li.innerText = item;
    list.appendChild(li);
  });
}
// ตัวอย่างสินค้า
const items = [
 
  // เพิ่มสินค้าได้ตามต้องการ
];

const itemsDiv = document.getElementById("items");

items.forEach(i => {
  const div = document.createElement("div");
  div.className = "item";
  div.innerHTML = `
    <img src="${i.img}" alt="${i.name}" onclick="openImage('${i.img}')">
    <h3>${i.name}</h3>
    <p class="price">${i.price} บาท</p>
    <button onclick="buy('${i.name}', ${i.price})">ซื้อสินค้า</button>
  `;
  itemsDiv.appendChild(div);
});

// ฟังก์ชันเปิดรูปใหญ่
function openImage(src) {
  const modal = document.createElement("div");
  modal.className = "modal";
  modal.innerHTML = `
    <div class="modal-content">
      <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
      <img src="${src}" alt="image">
    </div>
  `;
  document.body.appendChild(modal);
}

// ฟังก์ชันซื้อสินค้า
function buy(name, price) {
  const balanceSpan = document.getElementById("balance");
  let balance = parseInt(balanceSpan.textContent);
  if (balance >= price) {
    balance -= price;
    alert("ซื้อ " + name + " สำเร็จ!");
  } else {
    alert("ยอดเงินไม่เพียงพอ!");
  }
  balanceSpan.textContent = balance;
}

// ฟังก์ชันเปลี่ยนหน้า
function go(url) {
  window.location.href = url;
}
const searchInput = document.getElementById('search');

searchInput.addEventListener('input', function() {
  const filter = this.value.toLowerCase();
  const items = document.querySelectorAll('.item');
  
  items.forEach(item => {
    const name = item.querySelector('h3').textContent.toLowerCase();
    if(name.includes(filter)) {
      item.style.display = '';
    } else {
      item.style.display = 'none';
    }
  });
});
