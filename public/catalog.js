const API_URL = "/api/items";
const container = document.getElementById("catalogContainer");
const searchInput = document.getElementById("searchInput");

// Modal
const modal = document.getElementById("itemModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

let allItems = [];

document.addEventListener("DOMContentLoaded", async () => {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Error al cargar ítems");
    allItems = await res.json();
    renderCatalog(allItems);
  } catch (error) {
    console.error(error);
    container.innerHTML = "<p>Error al cargar catálogo.</p>";
  }
});

function renderCatalog(items) {
  container.innerHTML = "";
  if (items.length === 0) {
    container.innerHTML = "<p>No se encontraron ítems.</p>";
    return;
  }

  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${item.imagen || 'https://via.placeholder.com/150'}" alt="${item.nombre}">
      <h3>${item.nombre}</h3>
      <p><strong>Precio:</strong> $${item.precio}</p>
      <p><strong>Categoría:</strong> ${item.categoria}</p>
      <p><strong>Stock:</strong> ${item.stock}</p>
      <button data-id="${item.id}" class="detailBtn">Ver detalle</button>
    `;

    container.appendChild(card);
  });

  document.querySelectorAll(".detailBtn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      viewDetail(id);
    });
  });
}

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const filtered = allItems.filter(item =>
    item.nombre.toLowerCase().includes(query) ||
    item.categoria.toLowerCase().includes(query)
  );
  renderCatalog(filtered);
});

async function viewDetail(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error("Error al cargar detalle");
    const item = await res.json();

    modalBody.innerHTML = `
      <h2>${item.nombre}</h2>
      <img src="${item.imagen || 'https://via.placeholder.com/250'}" 
           alt="${item.nombre}" 
           style="width:100%; max-width:300px; border-radius:10px;">
      <p><strong>Precio:</strong> $${item.precio}</p>
      <p><strong>Categoría:</strong> ${item.categoria}</p>
      <p><strong>Stock:</strong> ${item.stock}</p>
      <p><strong>Fecha:</strong> ${item.fecha}</p>
      <p><strong>Descripción:</strong> ${item.descripcion}</p>
    `;

    modal.style.display = "block";
  } catch (error) {
    console.error(error);
    modalBody.innerHTML = "<p>Error al cargar detalle.</p>";
    modal.style.display = "block";
  }
}

closeModal.onclick = () => {
  modal.style.display = "none";
};

window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
};
