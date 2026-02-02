const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Servidor Node.js funcionando correctamente');
  }
});

server.listen(3000, () => {
  console.log('Servidor activo en http://localhost:3000');
});
