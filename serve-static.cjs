const http = require("http");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "dist");
const publicRoot = path.join(__dirname, "public");
const port = 5173;

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4"
};

function resolveFile(urlPath) {
  const cleanPath = decodeURIComponent(urlPath.split("?")[0]);

  if (cleanPath.startsWith("/assets/projects/") || cleanPath.startsWith("/assets/qr-") || cleanPath === "/assets/hero-video.mp4") {
    return path.join(publicRoot, cleanPath);
  }

  return path.join(root, cleanPath === "/" ? "index.html" : cleanPath);
}

const server = http.createServer((request, response) => {
  let filePath = resolveFile(request.url || "/");
  const cleanPath = decodeURIComponent((request.url || "/").split("?")[0]);

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    if (cleanPath.startsWith("/assets/")) {
      response.writeHead(404, {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store"
      });
      response.end("Not found");
      return;
    }

    filePath = path.join(root, "index.html");
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      response.end(error.message);
      return;
    }

    response.writeHead(200, {
      "Content-Type": types[path.extname(filePath)] || "application/octet-stream",
      "Cache-Control": "no-store"
    });
    response.end(data);
  });
});

server.on("error", (error) => {
  console.error(error);
  process.exit(1);
});

server.listen(port, "0.0.0.0", () => {
  console.log(`ZS site preview running at http://localhost:${port}/`);
});
