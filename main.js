const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("todoList");
const total = document.getElementById("total");

addBtn.addEventListener("click", addTodo);

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTodo();
  }
});

function addTodo() {
  if (input.value.trim() === "") return;

  const li = document.createElement("li");

  li.innerHTML = `
    <input type="checkbox" class="check">
    <span class="text">${input.value}</span>
    <button class="delete">✖</button>
  `;

  list.appendChild(li);
  input.value = "";
  updateTotal();
}
list.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete")) {
    e.target.parentElement.remove();
    updateTotal();
  }
});

function updateTotal() {
  total.textContent = list.children.length;
}
