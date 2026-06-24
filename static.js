const http = require('http');
const fs = require('fs');
const path = require('path');   

const contentTypes = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg"
};

const server =http.createServer((req,res)=>{
    if(req.method ==='GET'){
    let aboutPath = req.url === "/"
    ? path.join(__dirname, "public", "index.html")
    : path.join(__dirname, "public", req.url);
        const ext =path.extname(aboutPath);
        fs.readFile(aboutPath,(err,data)=>{
            if(err){
                res.writeHead(404,{"Content-Type":contentTypes[ext]|| "text/plain"});
                res.end("<h1>Server Error</h1><p>Unable to load requested file.</p>");
            }else{
                res.writeHead(200,{"Content-Type":contentTypes[ext]|| "text/plain"});
                res.end(data);
            }       
    });
    
}});

 server.listen(3000,()=>{
    console.log("Server is running on port 3000");
 });