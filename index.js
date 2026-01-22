const fastify = require("fastify")({ logger: true });
const cors = require("@fastify/cors");
require("dotenv").config();

fastify.register(cors, { origin: "*" });

fastify.register(require("./jobs"));
fastify.register(require("./resume"));
fastify.register(require("./ai"));
fastify.register(require("./application"));

fastify.get("/", async () => {
  return { status: "Backend running" };
});

const PORT = process.env.PORT || 5000;

fastify.listen({ port: PORT, host: "0.0.0.0" }, () => {
  console.log(`Backend running on port ${PORT}`);
});

