const { createProxyMiddleware } = require("http-proxy-middleware");

const backendTarget =
  process.env.REACT_APP_BACKEND_URL || "http://localhost:5000";

module.exports = function (app) {
  app.use(
    ["/api", "/auth"],
    createProxyMiddleware({
      target: backendTarget,
      changeOrigin: true,
    }),
  );
};
