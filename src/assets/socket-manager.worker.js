var socket
const wsURL= 'http://10.70.123.101:8770/camera_status'
self.importScripts('socket.io.js')
self.addEventListener('message', ({ data }) => {
  postMessage('Get message from main thread to start socket')
  switch (data.action) {
    case 'startSocket':
      startSocket();
      break;
    default:
      break;
  }
});


function startSocket() {
  socket = self.io(wsURL);
  socket.on("connect", () => {
    postMessage({
      action:'connect',
      data:socket.id
    })
  });
  socket.on('response', function (data) {
    postMessage({
      action:'response',
      data:data
    })
  });
  socket.io.on("close", () => {
    postMessage({
      action:'close',
      data:data
    })
  });
  socket.io.on("error", () => {
    postMessage({
      action:'error',
      data:data
    })
  });
}

