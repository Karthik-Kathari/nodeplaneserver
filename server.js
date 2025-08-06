const http = require('http');
 const PORT = 4000;

const server = http.createServer((req, res) => {
  console.log('Received request for:', req.url);
  if (req.url === "/") {
    res.write('YOu in home page');
  } else if (req.url === "/about") {
    res.write('You are in the about page');
  } else {
    res.write('Page not found');
    res.statusCode = 404;
  }
  res.end();
});

server.listen(PORT, () => {
  console.log('Server is running on http://localhost:', PORT);
});
