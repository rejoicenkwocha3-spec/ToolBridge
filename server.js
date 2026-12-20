// Hostinger (Node.js Web App) entry point. Hostinger sets PORT; `npm run build` must run first.
const { createServer } = require("http");
const next = require("next");
const port = parseInt(process.env.PORT || "3000", 10);
const app = next({ dev: false, hostname: "0.0.0.0", port });
const handle = app.getRequestHandler();
app.prepare().then(() => {
  createServer((req, res) => handle(req, res)).listen(port, () => {
    console.log(`ToolBridge listening on :${port}`);
  });
});
