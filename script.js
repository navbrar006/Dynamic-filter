let products = [
  { name: "Product A", price: 300 },
  { name: "Product B", price: 150 },
  { name: "Product C", price: 500 }
];

function displayProducts(list) {
  const container = document.getElementById("products");
  container.innerHTML = "";
  list.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <h4>${p.name}</h4>
        <p>₹${p.price}</p>
      </div>`;
  });
}

function filterProducts() {
  const value = document.getElementById("filter").value;
  let sorted = [...products];

  if (value === "low") sorted.sort((a, b) => a.price - b.price);
  if (value === "high") sorted.sort((a, b) => b.price - a.price);

  displayProducts(sorted);
}

displayProducts(products);
