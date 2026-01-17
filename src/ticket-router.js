const fs = require('fs');
const path = require('path');
const Router = require('./framework/Router');

const router = new Router();
const dbPath = path.join(__dirname, '../tickets.json');

const readDb = () => JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
const writeDb = (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

router.get('/tickets', (req, res) => {
    const tickets = readDb();
    if (req.query.id) {
        const ticket = tickets.find(t => t.id === req.query.id);
        return res.send(ticket);
    }
    res.send(tickets);
});

router.get('/tickets/:id', (req, res) => {
    const tickets = readDb();
    const ticket = tickets.find(t => t.id === req.params.id);
    if (!ticket) {
        return res.status(404).json({ message: 'Ticket not found' });
    }
    res.send(ticket);
});

router.post('/tickets', (req, res) => {
    const tickets = readDb();
    const newTicket = req.body;
    
    newTicket.id = Date.now().toString();
    
    tickets.push(newTicket);
    writeDb(tickets);
    res.send(newTicket);
});

router.put('/tickets/:id', (req, res) => {
    const tickets = readDb();
    const index = tickets.findIndex(t => t.id === req.params.id);
    
    if (index === -1) {
        return res.status(404).json({ message: 'Ticket not found' });
    }

    tickets[index] = { ...tickets[index], ...req.body, id: req.params.id };
    writeDb(tickets);
    res.send(tickets[index]);
});

router.patch('/tickets/:id', (req, res) => {
    const tickets = readDb();
    const index = tickets.findIndex(t => t.id === req.params.id);
    
    if (index === -1) {
        return res.status(404).json({ message: 'Ticket not found' });
    }

    tickets[index] = { ...tickets[index], ...req.body };
    writeDb(tickets);
    res.send(tickets[index]);
});

router.delete('/tickets/:id', (req, res) => {
    const tickets = readDb();
    const newTickets = tickets.filter(t => t.id !== req.params.id);
    
    if (tickets.length === newTickets.length) {
        return res.status(404).json({ message: 'Ticket not found' });
    }

    writeDb(newTickets);
    res.json({ message: 'Ticket deleted' });
});

module.exports = router;