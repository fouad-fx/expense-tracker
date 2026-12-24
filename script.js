const form = document.getElementById("form");
const list = document.getElementById("list");
const totalEl = document.getElementById("total");

let expenses = [];
try {
  expenses = JSON.parse(localStorage.getItem("expenses")) || [];
} catch (e) {
  expenses = [];
}

function render() {
  list.innerHTML = "";
  let total = 0;

  expenses.forEach((expense, index) => {
    const li = document.createElement("li");
    li.textContent = `${expense.label}: ${expense.amount.toFixed(2)} DH `;

    const btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.addEventListener("click", () => {
      expenses.splice(index, 1); // remove this one item
      save();
    });

    li.appendChild(btn);
    list.appendChild(li);
    total += expense.amount;
  });

  totalEl.textContent = total.toFixed(2);
}

function save() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
  render();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const label = document.getElementById("label").value.trim();
  const amount = Number(document.getElementById("amount").value);
  if (!label) return;

  expenses.push({ label, amount });
  save();
  form.reset();
});

render();