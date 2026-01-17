const http = require('http');
const EventEmitter = require('events');

module.exports = class Application {
    constructor() {
        this.emitter = new EventEmitter();
        this.server = this._createServer();
        this.middlewares = [];
    }

    use(middleware) {
        this.middlewares.push(middleware);
    }

    listen(port, callback) {
        this.server.listen(port, callback);
    }

    addRouter(router) {
        Object.keys(router.endpoints).forEach(path => {
            const endpoint = router.endpoints[path];
            Object.keys(endpoint).forEach(method => {
                this.emitter.on(this._getRouteMask(path, method), (req, res) => {
                    const handler = endpoint[method];
                    handler(req, res);
                });
            });
        });
    }

    _createServer() {
        return http.createServer((req, res) => {
            let body = "";
            req.on('data', (chunk) => {
                body += chunk;
            });

            req.on('end', () => {
                if (body) {
                    req.body = JSON.parse(body);
                }
                this.middlewares.forEach(middleware => middleware(req, res));
                
                req.params = {};
                const emitted = this.emitter.eventNames().some(routeMask => {
                    const [routePath, routeMethod] = routeMask.split(':');
                    
                    if (routeMethod !== req.method) return false;

                    const routeParts = routePath.split('/');
                    const reqParts = req.url.split('/');

                    if (routeParts.length !== reqParts.length) return false;

                    let match = true;
                    const params = {};

                    for (let i = 0; i < routeParts.length; i++) {
                        if (routeParts[i].startsWith(':')) {
                            params[routeParts[i].slice(1)] = reqParts[i];
                        } else if (routeParts[i] !== reqParts[i]) {
                            match = false;
                            break;
                        }
                    }

                    if (match) {
                        req.params = params;
                        this.emitter.emit(routeMask, req, res);
                        return true;
                    }
                    return false;
                });

                if (!emitted) {
                    res.writeHead(404);
                    res.end(`Cannot ${req.method} ${req.url}`);
                }
            });
        });
    }

    _getRouteMask(path, method) {
        return `${path}:${method}`;
    }
}