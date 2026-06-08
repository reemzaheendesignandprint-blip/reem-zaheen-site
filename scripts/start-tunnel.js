(async () => {
  try {
    const mod = await import('localtunnel');
    const localtunnel = mod.default ?? mod;
    const tunnel = await localtunnel({ port: 4173 });
    console.log('Public URL:', tunnel.url);
    tunnel.on('close', () => {
      console.log('Tunnel closed');
      process.exit(0);
    });
    // keep the process running
  } catch (err) {
    console.error('Failed to start localtunnel:', err);
    process.exit(1);
  }
})();
