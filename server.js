const { createApp } = require('./lib/framework');
const fs = require('fs');
const path = require('path');

const app = createApp();

const toursPath = path.join(__dirname, 'data/travel/tours.json');

app.get('/tours', (req, res) => {
  const data = JSON.parse(fs.readFileSync(toursPath, 'utf-8'));
  res.json(data);
});

app.get('/tours/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync(toursPath, 'utf-8'));
  const tour = data.find(t => t.id == req.params.id);
  if (!tour) return res.status(404).json({ error: 'Tour not found' });
  res.json(tour);
});

app.post('/tours', (req, res) => {
  const data = JSON.parse(fs.readFileSync(toursPath, 'utf-8'));
  const newTour = req.body;
  if (!newTour.destination || !newTour.duration) {
    return res.status(400).json({ error: 'Invalid tour payload' });
  }
  newTour.id = data.length ? data[data.length - 1].id + 1 : 1;
  data.push(newTour);
  fs.writeFileSync(toursPath, JSON.stringify(data, null, 2));
  res.status(201).json(newTour);
});

app.put('/tours/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync(toursPath, 'utf-8'));
  const idx = data.findIndex(t => t.id == req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Tour not found' });
  const updated = { ...req.body, id: data[idx].id };
  data[idx] = updated;
  fs.writeFileSync(toursPath, JSON.stringify(data, null, 2));
  res.json(updated);
});

app.patch('/tours/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync(toursPath, 'utf-8'));
  const tour = data.find(t => t.id == req.params.id);
  if (!tour) return res.status(404).json({ error: 'Tour not found' });
  Object.assign(tour, req.body);
  fs.writeFileSync(toursPath, JSON.stringify(data, null, 2));
  res.json(tour);
});

app.delete('/tours/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync(toursPath, 'utf-8'));
  const idx = data.findIndex(t => t.id == req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Tour not found' });
  const deleted = data.splice(idx, 1);
  fs.writeFileSync(toursPath, JSON.stringify(data, null, 2));
  res.json(deleted[0]);
});

const agentsPath = path.join(__dirname, 'data/travel/agents.json');

app.get('/agents', (req, res) => {
  const data = JSON.parse(fs.readFileSync(agentsPath, 'utf-8'));
  res.json(data);
});

app.get('/agents/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync(agentsPath, 'utf-8'));
  const agent = data.find(a => a.id == req.params.id);
  if (!agent) return res.status(404).json({ error: 'Agent not found' });
  res.json(agent);
});

app.post('/agents', (req, res) => {
  const data = JSON.parse(fs.readFileSync(agentsPath, 'utf-8'));
  const newAgent = req.body;
  if (!newAgent.name || !newAgent.specialization) {
    return res.status(400).json({ error: 'Invalid agent payload' });
  }
  newAgent.id = data.length ? data[data.length - 1].id + 1 : 1;
  data.push(newAgent);
  fs.writeFileSync(agentsPath, JSON.stringify(data, null, 2));
  res.status(201).json(newAgent);
});

app.put('/agents/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync(agentsPath, 'utf-8'));
  const idx = data.findIndex(a => a.id == req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Agent not found' });
  const updated = { ...req.body, id: data[idx].id };
  data[idx] = updated;
  fs.writeFileSync(agentsPath, JSON.stringify(data, null, 2));
  res.json(updated);
});

app.patch('/agents/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync(agentsPath, 'utf-8'));
  const agent = data.find(a => a.id == req.params.id);
  if (!agent) return res.status(404).json({ error: 'Agent not found' });
  Object.assign(agent, req.body);
  fs.writeFileSync(agentsPath, JSON.stringify(data, null, 2));
  res.json(agent);
});

app.delete('/agents/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync(agentsPath, 'utf-8'));
  const idx = data.findIndex(a => a.id == req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Agent not found' });
  const deleted = data.splice(idx, 1);
  fs.writeFileSync(agentsPath, JSON.stringify(data, null, 2));
  res.json(deleted[0]);
});

const engineersPath = path.join(__dirname, 'data/electrotech/engineers.json');

app.get('/engineers', (req, res) => {
  const data = JSON.parse(fs.readFileSync(engineersPath, 'utf8'));
  res.json(data);
});

app.get('/engineers/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync(engineersPath, 'utf8'));
  const engineer = data.find(e => e.id == req.params.id);
  if (!engineer) return res.status(404).json({ error: 'Engineer not found' });
  res.json(engineer);
});

app.post('/engineers', (req, res) => {
  const data = JSON.parse(fs.readFileSync(engineersPath, 'utf8'));
  const newEngineer = req.body;
  if (!newEngineer.name || !newEngineer.specialization) {
    return res.status(400).json({ error: 'Invalid engineer payload' });
  }
  newEngineer.id = data.length ? data[data.length - 1].id + 1 : 1;
  data.push(newEngineer);
  fs.writeFileSync(engineersPath, JSON.stringify(data, null, 2));
  res.status(201).json(newEngineer);
});

app.put('/engineers/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync(engineersPath, 'utf8'));
  const idx = data.findIndex(e => e.id == req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Engineer not found' });
  const updated = { ...req.body, id: data[idx].id };
  data[idx] = updated;
  fs.writeFileSync(engineersPath, JSON.stringify(data, null, 2));
  res.json(updated);
});

app.patch('/engineers/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync(engineersPath, 'utf8'));
  const engineer = data.find(e => e.id == req.params.id);
  if (!engineer) return res.status(404).json({ error: 'Engineer not found' });
  Object.assign(engineer, req.body);
  fs.writeFileSync(engineersPath, JSON.stringify(data, null, 2));
  res.json(engineer);
});

app.delete('/engineers/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync(engineersPath, 'utf8'));
  const idx = data.findIndex(e => e.id == req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Engineer not found' });
  const deleted = data.splice(idx, 1);
  fs.writeFileSync(engineersPath, JSON.stringify(data, null, 2));
  res.json(deleted[0]);
});

const equipmentPath = path.join(__dirname, 'data/electrotech/equipment.json');

app.get('/equipment', (req, res) => {
  const data = JSON.parse(fs.readFileSync(equipmentPath, 'utf8'));
  res.json(data);
});

app.get('/equipment/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync(equipmentPath, 'utf8'));
  const item = data.find(eq => eq.id == req.params.id);
  if (!item) return res.status(404).json({ error: 'Equipment not found' });
  res.json(item);
});

app.post('/equipment', (req, res) => {
  const data = JSON.parse(fs.readFileSync(equipmentPath, 'utf8'));
  const newItem = req.body;
  if (!newItem.name || !newItem.type) {
    return res.status(400).json({ error: 'Invalid equipment payload' });
  }
  newItem.id = data.length ? data[data.length - 1].id + 1 : 1;
  data.push(newItem);
  fs.writeFileSync(equipmentPath, JSON.stringify(data, null, 2));
  res.status(201).json(newItem);
});

app.put('/equipment/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync(equipmentPath, 'utf8'));
  const idx = data.findIndex(eq => eq.id == req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Equipment not found' });
  const updated = { ...req.body, id: data[idx].id };
  data[idx] = updated;
  fs.writeFileSync(equipmentPath, JSON.stringify(data, null, 2));
  res.json(updated);
});

app.patch('/equipment/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync(equipmentPath, 'utf8'));
  const item = data.find(eq => eq.id == req.params.id);
  if (!item) return res.status(404).json({ error: 'Equipment not found' });
  Object.assign(item, req.body);
  fs.writeFileSync(equipmentPath, JSON.stringify(data, null, 2));
  res.json(item);
});

app.delete('/equipment/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync(equipmentPath, 'utf8'));
  const idx = data.findIndex(eq => eq.id == req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Equipment not found' });
  const deleted = data.splice(idx, 1);
  fs.writeFileSync(equipmentPath, JSON.stringify(data, null, 2));
  res.json(deleted[0]);
});

const librariansFile = path.join(__dirname, 'data/library/librarians.json');

app.get("/librarians", (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(librariansFile, "utf8"));
    res.json(data);
  } catch {
    res.json([]);
  }
});

app.get("/librarians/:id", (req, res) => {
  const id = Number(req.params.id);
  const data = JSON.parse(fs.readFileSync(librariansFile, "utf8"));
  const librarian = data.find(l => l.id === id);
  if (!librarian) return res.status(404).json({ error: "Librarian not found" });
  res.json(librarian);
});

app.post("/librarians", (req, res) => {
  const data = JSON.parse(fs.readFileSync(librariansFile, "utf8"));
  const payload = req.body || {};
  if (!payload.name || payload.department == null) {
    return res.status(400).json({ error: "Invalid librarian payload" });
  }
  payload.id = data.length ? data[data.length - 1].id + 1 : 1;
  data.push(payload);
  fs.writeFileSync(librariansFile, JSON.stringify(data, null, 2), "utf8");
  res.status(201).json(payload);
});

app.put("/librarians/:id", (req, res) => {
  const id = Number(req.params.id);
  let data = JSON.parse(fs.readFileSync(librariansFile, "utf8"));
  const index = data.findIndex(l => l.id === id);
  if (index === -1) return res.status(404).json({ error: "Librarian not found" });
  const updated = { ...req.body, id };
  if (!updated.name || updated.department == null) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  data[index] = updated;
  fs.writeFileSync(librariansFile, JSON.stringify(data, null, 2), "utf8");
  res.json(updated);
});

app.patch("/librarians/:id", (req, res) => {
  const id = Number(req.params.id);
  let data = JSON.parse(fs.readFileSync(librariansFile, "utf8"));
  const index = data.findIndex(l => l.id === id);
  if (index === -1) return res.status(404).json({ error: "Librarian not found" });
  data[index] = { ...data[index], ...req.body, id };
  fs.writeFileSync(librariansFile, JSON.stringify(data, null, 2), "utf8");
  res.json(data[index]);
});

app.delete("/librarians/:id", (req, res) => {
  const id = Number(req.params.id);
  let data = JSON.parse(fs.readFileSync(librariansFile, "utf8"));
  const index = data.findIndex(l => l.id === id);
  if (index === -1) return res.status(404).json({ error: "Librarian not found" });
  const [deleted] = data.splice(index, 1);
  fs.writeFileSync(librariansFile, JSON.stringify(data, null, 2), "utf8");
  res.json(deleted);
});

const booksFile = path.join(__dirname, 'data/library/books.json');

app.get("/books", (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(booksFile, "utf8"));
    res.json(data);
  } catch {
    res.json([]);
  }
});

app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const data = JSON.parse(fs.readFileSync(booksFile, "utf8"));
  const book = data.find(b => b.id === id);
  if (!book) return res.status(404).json({ error: "Book not found" });
  res.json(book);
});

app.post("/books", (req, res) => {
  const data = JSON.parse(fs.readFileSync(booksFile, "utf8"));
  const payload = req.body || {};
  if (!payload.title || !payload.author) {
    return res.status(400).json({ error: "Invalid book payload" });
  }
  payload.id = data.length ? data[data.length - 1].id + 1 : 1;
  payload.available = payload.available !== undefined ? payload.available : true;
  data.push(payload);
  fs.writeFileSync(booksFile, JSON.stringify(data, null, 2), "utf8");
  res.status(201).json(payload);
});

app.put("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  let data = JSON.parse(fs.readFileSync(booksFile, "utf8"));
  const index = data.findIndex(b => b.id === id);
  if (index === -1) return res.status(404).json({ error: "Book not found" });
  const updated = { ...req.body, id };
  if (!updated.title || !updated.author || updated.year == null) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  data[index] = updated;
  fs.writeFileSync(booksFile, JSON.stringify(data, null, 2), "utf8");
  res.json(updated);
});

app.patch("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  let data = JSON.parse(fs.readFileSync(booksFile, "utf8"));
  const index = data.findIndex(b => b.id === id);
  if (index === -1) return res.status(404).json({ error: "Book not found" });
  data[index] = { ...data[index], ...req.body, id };
  fs.writeFileSync(booksFile, JSON.stringify(data, null, 2), "utf8");
  res.json(data[index]);
});

app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  let data = JSON.parse(fs.readFileSync(booksFile, "utf8"));
  const index = data.findIndex(b => b.id === id);
  if (index === -1) return res.status(404).json({ error: "Book not found" });
  const [deleted] = data.splice(index, 1);
  fs.writeFileSync(booksFile, JSON.stringify(data, null, 2), "utf8");
  res.json(deleted);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});