const fs = require('fs');
const path = require('path');
const Router = require('./framework/Router');

const router = new Router();
const dbPath = path.join(__dirname, '../labs.json');

const readDb = () => JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
const writeDb = (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

router.get('/labs', (req, res) => {
    const labs = readDb();
    if (req.query.id) {
        const lab = labs.find(l => l.id === req.query.id);
        return res.send(lab);
    }
    res.send(labs);
});

router.get('/labs/:id', (req, res) => {
    const labs = readDb();
    const lab = labs.find(l => l.id === req.params.id);
    if (!lab) {
        return res.status(404).json({ message: 'Lab not found' });
    }
    res.send(lab);
});

router.post('/labs', (req, res) => {
    const labs = readDb();
    const newLab = req.body;
    
    newLab.id = Date.now().toString();
    
    labs.push(newLab);
    writeDb(labs);
    res.send(newLab);
});

router.put('/labs/:id', (req, res) => {
    const labs = readDb();
    const index = labs.findIndex(l => l.id === req.params.id);
    
    if (index === -1) {
        return res.status(404).json({ message: 'Lab not found' });
    }

    labs[index] = { ...labs[index], ...req.body, id: req.params.id };
    writeDb(labs);
    res.send(labs[index]);
});

router.patch('/labs/:id', (req, res) => {
    const labs = readDb();
    const index = labs.findIndex(l => l.id === req.params.id);
    
    if (index === -1) {
        return res.status(404).json({ message: 'Lab not found' });
    }

    labs[index] = { ...labs[index], ...req.body };
    writeDb(labs);
    res.send(labs[index]);
});

router.delete('/labs/:id', (req, res) => {
    const labs = readDb();
    const newLabs = labs.filter(l => l.id !== req.params.id);
    
    if (labs.length === newLabs.length) {
        return res.status(404).json({ message: 'Lab not found' });
    }

    writeDb(newLabs);
    res.json({ message: 'Lab deleted' });
});

module.exports = router;
