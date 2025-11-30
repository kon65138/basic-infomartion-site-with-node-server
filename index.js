const http = require('node:http');
const fs = require('fs');


const server = http.createServer((req, res) => {

    fs.readFile('./index.html', (err, data) => {
        if (err) {
            res.end("server error")
            return
        }
        res.writeHead(200, {'content-type': 'text/html'});
        res.end(data);
    })


    

})

server.listen(8080, () => {console.log("server running at http://localhost:8080/")});