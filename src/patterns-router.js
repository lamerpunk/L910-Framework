const fs = require('fs');
const path = require('path');
const Router = require('./framework/Router');

const router = new Router();
const dbPath = path.join(__dirname, '../patterns.json');

const readDb = () => JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
const writeDb = (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

router.get('/patterns', (req, res) => {
  try {
    const patterns = readDb();
    res.json(patterns);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/patterns/:id', (req, res) => {
  try {
    const patterns = readDb();
    const pattern = patterns.find(p => p.id == req.params.id);
    
    if (!pattern) {
      return res.status(404).json({ message: 'Pattern not found' });
    }
    res.json(pattern);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/patterns', (req, res) => {
  try {
    if (!req.body || !req.body.name) {
      return res.status(400).json({ message: 'Name is required' });
    }
    
    const patterns = readDb();
    const newPattern = {
      id: Date.now().toString(),
      ...req.body,
      createdDate: new Date().toISOString()
    };
    
    patterns.push(newPattern);
    writeDb(patterns);
    res.status(201).json(newPattern);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/patterns/:id', (req, res) => {
  try {
    const patterns = readDb();
    const index = patterns.findIndex(p => p.id == req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ message: 'Pattern not found' });
    }

    patterns[index] = { ...patterns[index], ...req.body, id: req.params.id };
    writeDb(patterns);
    res.json(patterns[index]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.patch('/patterns/:id', (req, res) => {
  try {
    const patterns = readDb();
    const index = patterns.findIndex(p => p.id == req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ message: 'Pattern not found' });
    }

    patterns[index] = { ...patterns[index], ...req.body };
    writeDb(patterns);
    res.json(patterns[index]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/patterns/:id', (req, res) => {
  try {
    const patterns = readDb();
    const newPatterns = patterns.filter(p => p.id != req.params.id);
    
    if (patterns.length === newPatterns.length) {
      return res.status(404).json({ message: 'Pattern not found' });
    }

    writeDb(newPatterns);
    res.json({ message: 'Pattern deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

