const form = document.getElementById("form");
const list = document.getElementById("list");
const totalEl = document.getElementById("total");
let total = 0;

form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop the page from reloading

  const label = document.getElementById("label").value.trim();
  const amount = Number(document.getElementById("amount").value);
  if (!label) return; // ignore a name made of spaces only

  const li = document.createElement("li");
  li.textContent = `${label}: ${amount.toFixed(2)} DH`;
  list.appendChild(li);

  total += amount;
  totalEl.textContent = total.toFixed(2);
  form.reset();
});