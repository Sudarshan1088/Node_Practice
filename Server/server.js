const http = require('http');

const server = http.createServer((req,res) => {
    console.log("Started...");
    res.setHeader('Content-Type', 'text/html');
    res.setHeader('hello', 'some response');    
    // res.end("<h1>My First Server</h1>");
    if( req.url === '/'){
        res.end('<h2> This is a Home-Page. /h2>');
    }
    if( req.url === '/about'){
        res.end('<h2> This is an About-Page. </h2>');
    }
        if( req.url === '/contact'){
        res.end('<h2> This is a Contact-Page. </h2>');
    }
    
})

server.listen(6969, () => {
    console.log("Server is running on port 6969");
})