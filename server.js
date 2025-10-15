const http = require('http');
console.log("Server running on port 3000 - CI/CD test");

const server = http.createServer((req, res) => {
  res.end('Hello World from Node.js App!');
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
