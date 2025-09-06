const fs = require("fs");
const path = require("path");

const DATA_PATH = path.join(__dirname, "..", "data", "items.json");

// Leer JSON
function readItems() {
  const raw = fs.readFileSync(DATA_PATH, "utf-8");
  return JSON.parse(raw);
}

// Escribir JSON
function writeItems(items) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(items, null, 2), "utf-8");
}

// CRUD
exports.getAll = (req, res) => {
  res.json(readItems());
};

exports.getOne = (req, res) => {
  const items = readItems();
  const id = Number(req.params.id);
  const found = items.find(i => i.id === id);
  if (!found) return res.status(404).json({ message: "Item no encontrado" });
  res.json(found);
};

exports.create = (req, res) => {
  const items = readItems();
  const newId = items.length ? Math.max(...items.map(i => i.id)) + 1 : 1;
  const newItem = { id: newId, ...req.body };
  items.push(newItem);
  writeItems(items);
  res.status(201).json(newItem);
};

exports.update = (req, res) => {
  const items = readItems();
  const id = Number(req.params.id);
  const idx = items.findIndex(i => i.id === id);
  if (idx === -1) return res.status(404).json({ message: "Item no encontrado" });

  items[idx] = { ...items[idx], ...req.body };
  writeItems(items);
  res.json(items[idx]);
};

exports.remove = (req, res) => {
  const items = readItems();
  const id = Number(req.params.id);
  const filtered = items.filter(i => i.id !== id);
  if (filtered.length === items.length) return res.status(404).json({ message: "Item no encontrado" });
  writeItems(filtered);
  res.status(204).end();
};
