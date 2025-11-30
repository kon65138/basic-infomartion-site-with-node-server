const http = require('node:http');
const fs = require('fs');
const EventEmitter = require('node:events');


const server = http.createServer((req, res) => {
    let filePath = '';

    switch (req.url) {
        case '/':
            filePath = 'index.html';
            break;
        case '/contact-me':
            filePath = 'contact-me.html';
            break;
        case '/about':
            filePath = 'about.html';
            break;
        default:
            filePath = '404.html'
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.end("server error")
            return
        }
        res.writeHead(200, {'content-type': 'text/html'});
        res.end(data);
    })


    

})

server.listen(8080, () => {console.log("server running at http://localhost:8080/")});