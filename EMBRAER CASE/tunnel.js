const lt = require('localtunnel');
(async () => {
  const tunnel = await lt({ port: 3000 });
  console.log('LINK PUBLICO: ' + tunnel.url);
  console.log('Compartilhe este link com seus amigos!');
  console.log('Pressione Ctrl+C para parar o tunel.');
})();
