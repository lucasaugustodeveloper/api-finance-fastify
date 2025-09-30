import Fastify from "fastify";

const app = Fastify({ logger: true });

app.get("/", async () => {
  return { version: '0.1.0', message: 'Enjoy the silence...' };
});

const start = async () => {
  const PORT = Number(process.env.PORT);
  const HOST = process.env.HOST;

  try {
    await app.listen({ port: PORT ?? 3000, host: HOST ?? '0.0.0.0' });
    console.log(`🚀 Server ready at http://${HOST}:${PORT}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
