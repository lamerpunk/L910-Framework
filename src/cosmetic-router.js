const fs = require('fs');
const path = require('path');
const Router = require('./framework/Router');

const router = new Router();
const dbPath = path.join(__dirname, '../cosmetics.json');

const readDb = () => JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
const writeDb = (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

router.get('/cosmetics', (req, res) => {
    const items = readDb();
    if (req.query.id) {
        const item = items.find(i => i.id === req.query.id);
        return res.send(item);
    }
    res.send(items);
});

router.get('/cosmetics/:id', (req, res) => {
    const items = readDb();
    const item = items.find(i => i.id === req.params.id);
    if (!item) return res.status(404).json({ message: 'Product not found' });
    res.send(item);
});

router.post('/cosmetics', (req, res) => {
    const items = readDb();
    const newItem = req.body;
    newItem.id = Date.now().toString();
    newItem.addedAt = new Date().toISOString();
    items.push(newItem);
    writeDb(items);
    res.send(newItem);
});

router.put('/cosmetics/:id', (req, res) => {
    const items = readDb();
    const index = items.findIndex(i => i.id === req.params.id);
    if (index === -1) return res.status(404).json({ message: 'Product not found' });
    items[index] = { ...items[index], ...req.body, id: req.params.id };
    writeDb(items);
    res.send(items[index]);
});

router.patch('/cosmetics/:id', (req, res) => {
    const items = readDb();
    const index = items.findIndex(i => i.id === req.params.id);
    if (index === -1) return res.status(404).json({ message: 'Product not found' });
    
    items[index].price = Math.round(items[index].price * 1.05);
    writeDb(items);
    res.send(items[index]);
});

module.exports = router;