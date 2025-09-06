const API_URL = "/api/items";
const form = document.getElementById("itemForm");
const tableBody = document.getElementById("itemsTable");
const cancelEditBtn = document.getElementById("cancelEdit");

let editingId = null;

// 🚀 Cargar lista al inicio
document.addEventListener("DOMContentLoaded", loadItems);

// 🚀 Manejar envío de formulario
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const item = {
    nombre: document.getElementById("nombre").value,
    precio: Number(document.getElementById("precio").value),
    categoria: document.getElementById("categoria").value,
    stock: Number(document.getElementById("stock").value),
    fecha: document.getElementById("fecha").value,
    descripcion: document.getElementById("descripcion").value,
    imagen: document.getElementById("imagen").value
  };

  if (editingId) {
    await fetch(`${API_URL}/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item)
    });
    editingId = null;
    cancelEditBtn.style.display = "none";
  } else {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item)
    });
  }

  form.reset();
  loadItems();
});

// 🚀 Cancelar edición
cancelEditBtn.addEventListener("click", () => {
  form.reset();
  editingId = null;
  cancelEditBtn.style.display = "none";
});

// 🚀 Cargar ítems
async function loadItems() {
  const res = await fetch(API_URL);
  const items = await res.json();

  tableBody.innerHTML = "";
  items.forEach(item => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${item.id}</td>
      <td>${item.nombre}</td>
      <td>${item.precio}</td>
      <td>${item.categoria}</td>
      <td>${item.stock}</td>
      <td>${item.fecha}</td>
      <td>
        <button onclick="editItem(${item.id})">Editar</button>
        <button onclick="deleteItem(${item.id})">Eliminar</button>
      </td>
    `;

    tableBody.appendChild(tr);
  });
}

// 🚀 Editar ítem
async function editItem(id) {
  const res = await fetch(`${API_URL}/${id}`);
  const item = await res.json();

  document.getElementById("nombre").value = item.nombre;
  document.getElementById("precio").value = item.precio;
  document.getElementById("categoria").value = item.categoria;
  document.getElementById("stock").value = item.stock;
  document.getElementById("fecha").value = item.fecha;
  document.getElementById("descripcion").value = item.descripcion;
  document.getElementById("imagen").value = item.imagen;

  editingId = id;
  cancelEditBtn.style.display = "inline";
}

// 🚀 Eliminar ítem
async function deleteItem(id) {
  if (confirm("¿Seguro que deseas eliminar este ítem?")) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    loadItems();
  }
}
