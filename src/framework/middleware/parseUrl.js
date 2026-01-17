module.exports = (req, res) => {
    const baseUrl = req.url.split('?')[0];
    const queryParamsString = req.url.split('?')[1];
    
    req.url = baseUrl; 
    req.query = {};

    if (queryParamsString) {
        const pairs = queryParamsString.split('&');
        pairs.forEach(pair => {
            const [key, value] = pair.split('=');
            req.query[key] = value;
        });
    }
};