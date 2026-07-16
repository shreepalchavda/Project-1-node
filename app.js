import http from 'http';

const server = http.createServer((request, response)=>{
    response.end("You are in Node Server");
});
server. listen(4120, ()=>{
    console.log("server is running on: http://localhost:4120/")
;})