const products = [
  {
    name: "Black Diamond Guava",
    price: "₹22/Kg - 20Kg",
    image: "https://m.media-amazon.com/images/I/31Bx+yaSbUL._AC_UF1000,1000_QL80_.jpg",
    location: "Nashik, Maharashtra",
    posted: "4 hours ago",
  },
  {
    name: "Kabuli Chana",
    price: "₹30/Kg",
    image: "https://www.organicgyaan.com/cdn/shop/files/Chickpea-Kabuli-Chana.jpg?v=1721398611&width=1000",
    location: "Jalgaon, Maharashtra",
    posted: "2 days ago",
  },
  {
    name: "Garlic",
    price: "₹24/Kg",
    image: "https://static.toiimg.com/photo/115047312.cms",
    location: "Kurnool, AP",
    posted: "1.5 days ago",
  },
  {
    name: "Red Onion Seeds",
    price: "₹250/Packet",
    image: "https://rukminim2.flixcart.com/image/750/900/xif0q/plant-seed/s/j/w/50-nashik-onion-infiniteseeds-original-imah6mkyqfnmvahh.jpeg?q=90&crop=false",
    location: "Aurangabad, Maharashtra",
    posted: "1 day ago",
  }
];

function renderProducts() {
  const productList = document.getElementById("product-list");
  productList.innerHTML = ""; // clear old

  products.forEach((product, index) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>${product.price}</p>
      <small>${product.location}</small><br/>
      <small><i>${product.posted}</i></small>
    `;
    
    // Add click-to-cart
    card.addEventListener("click", () => {
      localStorage.setItem("cartItem", JSON.stringify(product));
      window.location.href = "checkout.html";
    });

    productList.appendChild(card);
  });
}


function addProduct() {
  const name = document.getElementById("productName").value;
  const price = document.getElementById("productPrice").value;
  const image = document.getElementById("productImage").value;
  const category = document.getElementById("productCategory").value;
  const location = document.getElementById("productLocation").value;


  if (!name || !price || !image || !category || !location) {
    alert("Please fill all fields");
    return;
  }

  const card = document.createElement("div");
  card.className = "product-card";
  card.innerHTML = `
    <img src="${image}" alt="${name}" />
    <h3>${name}</h3>
    <p>₹${price}</p>
    <small>${category}</small><br/>
    <small><i>Just now</i></small>
  `;

  document.getElementById("product-list").appendChild(card);

  // Clear fields
  document.getElementById("productName").value = "";
  document.getElementById("productPrice").value = "";
  document.getElementById("productImage").value = "";
  document.getElementById("productCategory").value = "";
  document.getElementById("productLocation").value = "";
}

function toggleForm() {
  const form = document.getElementById("sell-section");
  const sellButton = document.querySelector('.btn.sell');
  
  if (form.style.display === "none" || form.style.display === "") {
    form.style.display = "flex";
    if (sellButton) {
      sellButton.innerHTML = 'CLOSE FORM';
      sellButton.style.backgroundColor = '#ff4757';
    }
  } else {
    form.style.display = "none";
    if (sellButton) {
      sellButton.innerHTML = '➕ SELL';
      sellButton.style.backgroundColor = 'orange';
    }
  }
}

window.onload = renderProducts;
