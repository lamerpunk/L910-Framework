const Application = require('./src/framework/Application');
const filmRouter = require('./src/film-router');
const ticketRouter = require('./src/ticket-router');
const jsonParser = require('./src/middleware/parseJson');
const urlParser = require('./src/middleware/parseUrl');

const PORT = 5000;
const app = new Application();

app.use(jsonParser);
app.use(urlParser);

app.addRouter(filmRouter);
app.addRouter(ticketRouter);

app.listen(PORT, () => {
    console.log(`Server started on PORT ${PORT}`);
});