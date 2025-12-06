const express = require('express');
const app = express();

app.get('/', (req, res) =>
  res.sendFile(
    '/home/bamboo-shoot/repos/basic-infomartion-site-with-node-server/index.html',
    (error) => {
      if (error) {
        throw error;
      }
    },
  ),
);

app.get('/contact-me', (req, res) =>
  res.sendFile(
    '/home/bamboo-shoot/repos/basic-infomartion-site-with-node-server/contact-me.html',
    (error) => {
      if (error) {
        throw error;
      }
    },
  ),
);

app.get('/about', (req, res) =>
  res.sendFile(
    '/home/bamboo-shoot/repos/basic-infomartion-site-with-node-server/about.html',
    (error) => {
      if (error) {
        throw error;
      }
    },
  ),
);

app.use((req, res) => {
  res
    .status(404)
    .sendFile(
      '/home/bamboo-shoot/repos/basic-infomartion-site-with-node-server/404.html',
      (error) => {
        if (error) {
          throw error;
        }
      },
    );
});

const PORT = 8080;
app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log('server running at http://localhost:8080/');
});
