const h = require('http');
const fs = require('fs');

const server = h.createServer((req, res) => {
    fs.readFile('index.html', (error, data) => {
        if (error) {
            res.statusCode = 500;
            res.setHeader('content-type', 'text/plain');
            res.end('internal server error\n');
            return;
        }
        res.statusCode = 200;
        res.setHeader('content-type', 'text/html');
        res.end(data);

    });

});

server.listen(3000, 'localhost', () => {
    console.log('server is running on port 3000');
});