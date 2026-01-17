const fs = require('fs');
const path = require('path');
const Router = require('./framework/Router');

const router = new Router();
const dbPath = path.join(__dirname, '../items.json');

const readDb = () => JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
const writeDb = (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

router.get('/items', (req, res) => {
    const items = readDb();
    if (req.query.id) {
        const item = items.find(i => i.id === req.query.id);
        return res.send(item);
    }
    res.send(items);
});

router.get('/items/:id', (req, res) => {
    const items = readDb();
    const item = items.find(i => i.id === req.params.id);
    if (!item) {
        return res.status(404).json({ message: 'Item not found' });
    }
    res.send(item);
});

router.post('/items', (req, res) => {
    const items = readDb();
    const newItem = req.body;
    
    newItem.id = Date.now().toString();
    
    items.push(newItem);
    writeDb(items);
    res.send(newItem);
});

router.put('/items/:id', (req, res) => {
    const items = readDb();
    const index = items.findIndex(i => i.id === req.params.id);
    
    if (index === -1) {
        return res.status(404).json({ message: 'Item not found' });
    }

    items[index] = { ...items[index], ...req.body, id: req.params.id };
    writeDb(items);
    res.send(items[index]);
});

router.delete('/items/:id', (req, res) => {
    const items = readDb();
    const newItems = items.filter(i => i.id !== req.params.id);
    
    if (items.length === newItems.length) {
        return res.status(404).json({ message: 'Item not found' });
    }

    writeDb(newItems);
    res.json({ message: 'Item deleted' });
});

router.patch('/items/:id', (req, res) => {
    const items = readDb();
    const index = items.findIndex(i => i.id === req.params.id);
    
    if (index === -1) {
        return res.status(404).json({ message: 'Item not found' });
    }

    items[index] = { ...items[index], ...req.body };
    writeDb(items);
    res.send(items[index]);
});

module.exports = router;