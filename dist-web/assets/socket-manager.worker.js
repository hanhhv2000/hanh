var socket
// const wsURL= 'http://10.70.123.101:8770/camera_status'
var wsURL = null
self.importScripts('socket.io.js')

self.addEventListener('message', ({ data }) => {
  // postMessage('Get message from main thread to start socket')
  postMessage('Get message from main thread to start socket with token ' + data.token)
  switch (data.action) {
    case 'socketURL':
      wsURL = data.url
    case 'startSocket':
      startSocket();
      if (wsURL != null)
        startSocket(data.token);
      else
        postMessage('No socket URL was set')
      break;
    default:
      break;
  }
});


function startSocket(token) {
  socket = self.io(wsURL, {
    transportOptions: {
      polling: {
        extraHeaders: {
          'Authorization': `Bearer ${token}`,
        },
      },
    },
  });
  socket.on('system', data => {
    postMessage({
      action: 'response',
      data: data
    })
  });

  socket.on('camera_status', data => {
    postMessage({
      action: 'response',
      data: data
    })
  });

  socket.on("connect", () => {
    postMessage({
      action: 'connect',
      data: socket.id
    })
  });
  socket.on('response', function (data) {
    postMessage({
      action: 'response',
      data: data
    })
  });
  socket.io.on("close", (err) => {
    postMessage({
      action: 'close',
      data: err
    })
  });
  socket.io.on("error", () => {
    postMessage({
      action: 'error',
      data: data
    })
  });
}

