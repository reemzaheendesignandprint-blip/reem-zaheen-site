import { connect } from '@ngrok/ngrok';

(async () => {
  try {
    const url = await connect({ proto: 'http', addr: 4173 });
    console.log('Public URL:', url);
    console.log('Press Ctrl+C to close the tunnel.');
  } catch (err) {
    console.error('Failed to start ngrok tunnel:', err);
    process.exit(1);
  }
})();
