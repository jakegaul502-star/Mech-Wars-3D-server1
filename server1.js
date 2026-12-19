const { PeerServer } = require('peer');

const port = process.env.PORT || 9000;

// Path '/' matches what the game expects (host, port, path:'/').
const server = PeerServer({
  port: +port,
  path: '/',
  proxied: true,          // needed behind Render/Railway/Fly proxies
  allow_discovery: false,
  corsOptions: { origin: true }
});

server.on('connection', c => console.log('connected:', c.getId()));
server.on('disconnect', c => console.log('left:', c.getId()));
console.log('Mech Wars server listening on port ' + port);
