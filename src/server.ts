import http from "node:http";
import "dotenv/config";

const server = http.createServer(async (request, response) => {
  if (request.method === "GET" && request.url === "/") {
    return response.end("Hello World!");
  }

  return response.writeHead(404).end("Not found!");
});

const PORT = process.env.PORT || 3333;

server.listen(PORT, () => console.log("Server is running on port " + PORT));
