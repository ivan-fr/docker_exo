const http = require('http');

const port = process.env.PORT || 3000;
const appEnv = process.env.APP_ENV || 'development';

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end(`Hello from Docker Node.js Web App! Mode: ${appEnv}\n`);
});

server.listen(port, () => {
    console.log(`Server running at port ${port} in ${appEnv} mode`);
});
