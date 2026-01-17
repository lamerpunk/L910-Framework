module.exports = (req, res) => {
    res.send = (data) => {
        res.writeHead(200, {
            'Content-Type': 'application/json'
        });
        res.end(JSON.stringify(data));
    }
    
    res.status = (code) => {
        res.statusCode = code;
        return res;
    };

    res.json = (data) => {
        res.writeHead(res.statusCode || 200, {
            'Content-Type': 'application/json'
        });
        res.end(JSON.stringify(data));
    };
};