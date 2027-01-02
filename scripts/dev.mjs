const server = Bun.serve({
  development: false,
  hostname: '127.0.0.1',
  port: Number(Bun.env['BUN_PORT'] ?? 5173),
  routes: { '/*': { dir: 'dist' } },
});

process.stdout.write(`${server.url.href}\n`);
