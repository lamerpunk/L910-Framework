const fs = require('fs');
const path = require('path');
const Router = require('./framework/Router');

const router = new Router();
const dbPath = path.join(__dirname, '../films.json');

const readDb = () => JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
const writeDb = (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

router.get('/films', (req, res) => {
    const films = readDb();
    if (req.query.id) {
        const film = films.find(f => f.id === req.query.id);
        return res.send(film);
    }
    res.send(films);
});

router.get('/films/:id', (req, res) => {
    const films = readDb();
    const film = films.find(f => f.id === req.params.id);
    if (!film) {
        return res.status(404).json({ message: 'Film not found' });
    }
    res.send(film);
});

router.post('/films', (req, res) => {
    const films = readDb();
    const newFilm = req.body;
    
    newFilm.id = Date.now().toString();
    
    films.push(newFilm);
    writeDb(films);
    res.send(newFilm);
});

router.put('/films/:id', (req, res) => {
    const films = readDb();
    const index = films.findIndex(f => f.id === req.params.id);
    
    if (index === -1) {
        return res.status(404).json({ message: 'Film not found' });
    }

    films[index] = { ...films[index], ...req.body, id: req.params.id };
    writeDb(films);
    res.send(films[index]);
});

router.patch('/films/:id', (req, res) => {
    const films = readDb();
    const index = films.findIndex(f => f.id === req.params.id);
    
    if (index === -1) {
        return res.status(404).json({ message: 'Film not found' });
    }

    films[index] = { ...films[index], ...req.body };
    writeDb(films);
    res.send(films[index]);
});

router.delete('/films/:id', (req, res) => {
    const films = readDb();
    const newFilms = films.filter(f => f.id !== req.params.id);
    
    if (films.length === newFilms.length) {
        return res.status(404).json({ message: 'Film not found' });
    }

    writeDb(newFilms);
    res.json({ message: 'Film deleted' });
});

module.exports = router;