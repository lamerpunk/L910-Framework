const Application = require('./src/framework/Application');
const filmRouter = require('./src/film-router');
const ticketRouter = require('./src/ticket-router');
const cosmeticRouter = require('./src/cosmetic-router');
const orderRouter = require('./src/order-router');
const labRouter = require('./src/lab-router');
const jsonParser = require('./src/middleware/parseJson');
const urlParser = require('./src/middleware/parseUrl');

const PORT = 5000;
const app = new Application();

app.use(jsonParser);
app.use(urlParser);

app.addRouter(filmRouter);
app.addRouter(ticketRouter);
app.addRouter(cosmeticRouter);
app.addRouter(orderRouter);
app.addRouter(labRouter);

app.listen(PORT, () => {
    console.log(`Server started on PORT ${PORT}`);
});