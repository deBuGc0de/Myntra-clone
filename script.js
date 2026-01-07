let cart = JSON.parse(localStorage.getItem("cart")) || [];


const products = document.querySelector('.products');

const data = [
  
    { img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500&q=80", brand: "Anouk", desc: "Printed Kurta Set", price: "₹999", oldPrice: "₹1999", off: "50% OFF" },
    { img: "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?w=500&q=80", brand: "Inddus", desc: "Ethnic Wear", price: "₹1199", oldPrice: "₹2999", off: "60% OFF" },
    { img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&q=80", brand: "HRX", desc: "Activewear T-shirt", price: "₹749", oldPrice: "₹1499", off: "50% OFF" },
    { img: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=500&q=80", brand: "Arrow", desc: "Formal Shoes", price: "₹1799", oldPrice: "₹5999", off: "70% OFF" },
    { img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&q=80", brand: "Roadster", desc: "Casual Denim Shirt", price: "₹899", oldPrice: "₹1799", off: "50% OFF" },
    { img: "https://www.bing.com/th/id/OIP.n2L4BYHcgAObdfDDhCRPvgHaJ4?w=160&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2", brand: "W", desc: "Women Floral Kurta", price: "₹1299", oldPrice: "₹2599", off: "50% OFF" },
    { img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80", brand: "Skechers", desc: "Walking Shoes", price: "₹2499", oldPrice: "₹4999", off: "50% OFF" },
    { img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80", brand: "Levis", desc: "511 Slim Fit Jeans", price: "₹2199", oldPrice: "₹3999", off: "45% OFF" },
    { img: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500&q=80", brand: "U.S. Polo Assn.", desc: "Solid Polo T-shirt", price: "₹1099", oldPrice: "₹1999", off: "45% OFF" },
    { img: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=500&q=80", brand: "Jack & Jones", desc: "Graphic Print Shirt", price: "₹1499", oldPrice: "₹2999", off: "50% OFF" },
    { img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&q=80", brand: "Vero Moda", desc: "A-Line Dress", price: "₹1899", oldPrice: "₹3799", off: "50% OFF" },
    { img: "https://www.bing.com/th/id/OIP.lvMwEQsU1n_dOBP3n95XTAHaJ4?w=160&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2", brand: "Biba", desc: "Embroidered Salwar Suit", price: "₹2599", oldPrice: "₹5199", off: "50% OFF" },
    { img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500&q=80", brand: "Puma", desc: "Unisex Sneakers", price: "₹3299", oldPrice: "₹5999", off: "45% OFF" },
    { img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80", brand: "Dressberry", desc: "Handheld Bag", price: "₹949", oldPrice: "₹2499", off: "62% OFF" },
    { img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80", brand: "Fossil", desc: "Chronograph Watch", price: "₹6499", oldPrice: "₹12999", off: "50% OFF" },
    { img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&q=80", brand: "Casio", desc: "Digital Sport Watch", price: "₹2195", oldPrice: "₹3995", off: "45% OFF" },
    { img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80", brand: "H&M", desc: "Cotton Hoodie", price: "₹1499", oldPrice: "₹2299", off: "35% OFF" },
    { img: "https://tse1.mm.bing.net/th/id/OIP.RcsesY6djl-tOEnLPjDcMQHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3", brand: "Levis", desc: "Kids Denim Jacket", price: "₹1599", oldPrice: "₹3199", off: "50% OFF" },
    { img: "https://assets.myntassets.com/h_200,w_200,c_fill,g_auto/h_1440,q_75,w_1080/v1/assets/images/2025/AUGUST/20/l7iAyRA1_9e44b1d495aa46c6abbf1261f4899b55.jpg", brand: "USPA Kids", desc: "Stripe Cotton Shirt", price: "₹799", oldPrice: "₹1599", off: "50% OFF" },
    { img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80", brand: "Nike", desc: "Training Shoes", price: "₹4599", oldPrice: "₹8999", off: "49% OFF" }
];


data.push(
  // MEN T-SHIRTS
  {
    img: "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=500&q=80",
    brand: "Roadster",
    desc: "Men Solid Cotton T-Shirt",
    price: "₹699",
    oldPrice: "₹1399",
    off: "50% OFF"
  },
  {
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80",
    brand: "H&M",
    desc: "Men Slim Fit Casual Shirt",
    price: "₹1599",
    oldPrice: "₹2799",
    off: "43% OFF"
  },
  {
    img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=500&q=80",
    brand: "U.S. Polo Assn.",
    desc: "Men Checked Shirt",
    price: "₹1899",
    oldPrice: "₹3299",
    off: "42% OFF"
  },

  // WOMEN WEAR
  {
    img: "https://images.unsplash.com/photo-1583001809873-a128495da465?w=500&q=80",
    brand: "Biba",
    desc: "Women Printed Kurta",
    price: "₹1499",
    oldPrice: "₹2999",
    off: "50% OFF"
  },
  {
    img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80",
    brand: "ZARA",
    desc: "Women Fit & Flare Dress",
    price: "₹2499",
    oldPrice: "₹4999",
    off: "50% OFF"
  },
 

  // SHOES
  {
    img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80",
    brand: "Nike",
    desc: "Men Running Shoes",
    price: "₹3999",
    oldPrice: "₹7999",
    off: "50% OFF"
  },
  
  {
    img: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?w=500&q=80",
    brand: "Adidas",
    desc: "Training Sneakers",
    price: "₹3499",
    oldPrice: "₹6999",
    off: "50% OFF"
  },

  // WATCHES
  {
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
    brand: "Fossil",
    desc: "Men Chronograph Watch",
    price: "₹6999",
    oldPrice: "₹13999",
    off: "50% OFF"
  },
  {
    img: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=500&q=80",
    brand: "Titan",
    desc: "Leather Strap Watch",
    price: "₹4999",
    oldPrice: "₹9999",
    off: "50% OFF"
  },

  // BAGS
  {
    img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80",
    brand: "Wildcraft",
    desc: "Unisex Travel Backpack",
    price: "₹1799",
    oldPrice: "₹3599",
    off: "50% OFF"
  },
  {
    img: "https://images.unsplash.com/photo-1591561954555-607968c989ab?w=500&q=80",
    brand: "Lavie",
    desc: "Women Handheld Bag",
    price: "₹1499",
    oldPrice: "₹2999",
    off: "50% OFF"
  },

  // KIDS
  {
    img: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500&q=80",
    brand: "Hopscotch",
    desc: "Kids Printed T-Shirt",
    price: "₹599",
    oldPrice: "₹1199",
    off: "50% OFF"
  },
  
);
data.push(
  // 🔥 Adidas (Apparel / Shoes)
  {
    img: "https://tse2.mm.bing.net/th/id/OIP.46I7I4qRV12jhDemXwEtXgHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3",
    brand: "Adidas",
    desc: "Adidas Originals Hoodie",
    price: "₹3499",
    oldPrice: "₹6999",
    off: "50% OFF"
  },
 

 

 
)




document.querySelectorAll('.productCard img').forEach(img => {
    img.addEventListener('mouseenter', () => {
        img.style.transform = 'scale(1.1)';
        img.style.transition = '0.3s';
    });

    img.addEventListener('mouseleave', () => {
        img.style.transform = 'scale(1)';
    });
});
const btn = document.createElement('button');
btn.innerText = '↑';
btn.style.cssText = `
 position:fixed;
 bottom:20px;
 right:20px;
 padding:10px;
 display:none;
`;
document.body.appendChild(btn);

window.addEventListener('scroll', () => {
    btn.style.display = window.scrollY > 300 ? 'block' : 'none';
});

btn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

const sortSelect = document.getElementById('sortPrice');

sortSelect.addEventListener('change', () => {
    let sortedData = [...data];

    if (sortSelect.value === 'low') {
        sortedData.sort((a, b) =>
            parseInt(a.price.replace('₹', '')) -
            parseInt(b.price.replace('₹', ''))
        );
    }

    if (sortSelect.value === 'high') {
        sortedData.sort((a, b) =>
            parseInt(b.price.replace('₹', '')) -
            parseInt(a.price.replace('₹', ''))
        );
    }

    renderSortedProducts(sortedData);
});



document.querySelectorAll('.brandFilter').forEach(cb => {
    cb.addEventListener('change', () => {
        const checked = [...document.querySelectorAll('.brandFilter:checked')]
                        .map(c => c.value);

        if (checked.length === 0) {
            renderProducts();
            return;
        }

        const filtered = data.filter(p => checked.includes(p.brand));
        renderSortedProducts(filtered);
    });
});
// =======================
// DARK MODE TOGGLE
// =======================

const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Load saved theme
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark');
    themeToggle.innerHTML = `<i class="fa-solid fa-sun"></i><span>Light</span>`;
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');

    if (body.classList.contains('dark')) {
        localStorage.setItem('theme', 'dark');
        themeToggle.innerHTML = `<i class="fa-solid fa-sun"></i><span>Light</span>`;
    } else {
        localStorage.setItem('theme', 'light');
        themeToggle.innerHTML = `<i class="fa-solid fa-moon"></i><span>Dark</span>`;
    }
});

products.addEventListener('click', e => {
  const card = e.target.closest('.productCard');
  if (!card) return;

  const img = card.querySelector('img').src;
  const brand = card.querySelector('.brand').innerText;
  const desc = card.querySelector('.desc').innerText;
  const price = card.querySelector('.price').innerText;

  document.body.insertAdjacentHTML('beforeend', `
    <div class="quickView">
      <div class="quickBox">
        <img src="${img}">
        <h3>${brand}</h3>
        <p>${desc}</p>
        <h2>${price}</h2>
        <button onclick="this.closest('.quickView').remove()">Close</button>
      </div>
    </div>
  `);
});

document.querySelectorAll('.productCard').forEach(card => {
  const rating = Math.floor(Math.random() * 2) + 4;
  card.querySelector('.productInfo')
    .insertAdjacentHTML('beforeend',
      `<div class="rating">⭐ ${rating}.0</div>`);
});

products.style.display = 'none';

setTimeout(() => {
  document.getElementById('loader').style.display = 'none';
  products.style.display = 'grid';
}, 1200);
function updateBagCount() {
  const bagText = document.querySelector(".fa-bag-shopping").nextElementSibling;
  bagText.innerText = `Bag (${cart.length})`;
}
updateBagCount();

function addToCart(product) {
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateBagCount();
}

products.addEventListener("click", e => {
  const card = e.target.closest(".productCard");
  if (!card) return;

  document.querySelector(".quickView")?.remove();

  const img = card.querySelector("img").src;
  const brand = card.querySelector(".brand").innerText;
  const desc = card.querySelector(".desc").innerText;
  const price = card.querySelector(".price").innerText;

  document.body.insertAdjacentHTML("beforeend", `
    <div class="quickView">
      <div class="quickBox">
        <img src="${img}">
        <h3>${brand}</h3>
        <p>${desc}</p>
        <h2>${price}</h2>

        <div class="btnRow">
          <button id="buyNowBtn">Buy Now</button>
          <button id="addCartBtn">Add to Cart</button>
        </div>

        <button id="closeBtn">Close</button>
      </div>
    </div>
  `);

  document.getElementById("addCartBtn").onclick = () => {
    addToCart({ img, brand, desc, price });
    alert("Added to Bag 🛒");
    document.querySelector(".quickView").remove();
  };

  document.getElementById("buyNowBtn").onclick = () => {
    addToCart({ img, brand, desc, price });
    window.location.href = "cart.html";
  };

  document.getElementById("closeBtn").onclick = () => {
    document.querySelector(".quickView").remove();
  };
});

function renderProducts(list = data) {
  products.innerHTML = "";

  list.forEach(p => {
    products.innerHTML += `
      <div class="productCard">
        <img src="${p.img}" style="width:100%; height:250px; object-fit:cover;">
        <div class="productInfo">
          <div class="brand">${p.brand}</div>
          <div class="desc">${p.desc}</div>
          <div class="priceContainer">
            <span class="price">${p.price}</span>
            <span class="oldPrice">${p.oldPrice}</span>
            <span class="discount">(${p.off})</span>
          </div>
        </div>
      </div>
    `;
  });
}

renderProducts();

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {

    // active class switch
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    const category = tab.dataset.category;

    if (category === "all") {
      renderProducts(data);
    } else {
      const filtered = data.filter(p => p.category === category);
      renderProducts(filtered);
    }
  });
});


const loginBtn = document.getElementById("loginBtn");
const authModal = document.getElementById("authModal");
const closeAuth = document.querySelector(".closeAuth");

loginBtn.addEventListener("click", () => {
  authModal.style.display = "flex";
});

closeAuth.addEventListener("click", () => {
  authModal.style.display = "none";
});

authModal.addEventListener("click", e => {
  if (e.target === authModal) {
    authModal.style.display = "none";
  }
});
