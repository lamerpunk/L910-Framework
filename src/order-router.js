const fs = require('fs');
const path = require('path');
const Router = require('./framework/Router');

const router = new Router();
const dbPath = path.join(__dirname, '../orders.json');

const readDb = () => JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
const writeDb = (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

router.get('/orders', (req, res) => {
    res.send(readDb());
});

router.get('/orders/:id', (req, res) => {
    const orders = readDb();
    const order = orders.find(o => o.id === req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.send(order);
});

router.post('/orders', (req, res) => {
    const orders = readDb();
    const newOrder = req.body;
    newOrder.id = Date.now().toString();
    newOrder.orderDate = new Date().toISOString();
    orders.push(newOrder);
    writeDb(orders);
    res.send(newOrder);
});

router.delete('/orders/:id', (req, res) => {
    const orders = readDb();
    const filtered = orders.filter(o => o.id !== req.params.id);
    if (orders.length === filtered.length) return res.status(404).json({ message: 'Order not found' });
    writeDb(filtered);
    res.json({ message: 'Order deleted' });
});

module.exports = router;