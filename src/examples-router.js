const fs = require('fs');
const path = require('path');
const Router = require('./framework/Router');

const router = new Router();
const dbPath = path.join(__dirname, '../examples.json');

const readDb = () => JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
const writeDb = (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

router.get('/examples', (req, res) => {
  try {
    const examples = readDb();
    res.json(examples);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/examples/:id', (req, res) => {
  try {
    const examples = readDb();
    const example = examples.find(e => e.id == req.params.id);
    
    if (!example) {
      return res.status(404).json({ message: 'Example not found' });
    }
    res.json(example);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/examples', (req, res) => {
  try {
    if (!req.body || !req.body.patternId || !req.body.code) {
      return res.status(400).json({ message: 'patternId and code are required' });
    }
    
    const examples = readDb();
    const newExample = {
      id: Date.now().toString(),
      ...req.body,
      createdAt: new Date().toISOString()
    };
    
    examples.push(newExample);
    writeDb(examples);
    res.status(201).json(newExample);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/examples/:id', (req, res) => {
  try {
    const examples = readDb();
    const index = examples.findIndex(e => e.id == req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ message: 'Example not found' });
    }

    examples[index] = { ...examples[index], ...req.body, id: req.params.id };
    writeDb(examples);
    res.json(examples[index]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.patch('/examples/:id', (req, res) => {
  try {
    const examples = readDb();
    const index = examples.findIndex(e => e.id == req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ message: 'Example not found' });
    }

    examples[index] = { ...examples[index], ...req.body };
    writeDb(examples);
    res.json(examples[index]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/examples/:id', (req, res) => {
  try {
    const examples = readDb();
    const newExamples = examples.filter(e => e.id != req.params.id);
    
    if (examples.length === newExamples.length) {
      return res.status(404).json({ message: 'Example not found' });
    }

    writeDb(newExamples);
    res.json({ message: 'Example deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

