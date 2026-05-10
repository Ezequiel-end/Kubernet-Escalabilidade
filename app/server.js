const express = require("express");

const app = express();
const port = Number(process.env.PORT || 3000);
const maxConcurrentRequests = Number(process.env.MAX_CONCURRENT_REQUESTS || 100);

let inFlightRequests = 0;

app.use((req, res, next) => {
  if (inFlightRequests >= maxConcurrentRequests) {
    return res.status(429).json({
      error: "Limite de requisicoes simultaneas atingido",
      maxConcurrentRequests
    });
  }

  inFlightRequests += 1;
  res.on("finish", () => {
    inFlightRequests -= 1;
  });

  return next();
});

app.get("/", (req, res) => {
  res.json({
    message: "Aplicacao Kubernetes com escalabilidade horizontal",
    inFlightRequests,
    maxConcurrentRequests
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("/work", (req, res) => {
  const durationMs = Math.min(Number(req.query.durationMs || 250), 5000);
  const startedAt = Date.now();

  while (Date.now() - startedAt < durationMs) {
    Math.sqrt(Math.random());
  }

  res.json({
    message: "Trabalho CPU-bound concluido",
    durationMs,
    inFlightRequests
  });
});

app.listen(port, () => {
  console.log(`Servidor iniciado na porta ${port}`);
  console.log(`Limite de requisicoes simultaneas: ${maxConcurrentRequests}`);
});
