var socket = {}
// const wsURL= 'http://10.70.123.101:8770/camera_status'
var wsURL = []
self.importScripts('socket.io.js')

self.addEventListener('message', ({ data }) => {
  // postMessage('Get message from main thread to start socket')
  postMessage('Get message from main thread to start socket with token ' + data.token)
  switch (data.action) {
    case 'socketURL':
      wsURL = data.url
    case 'startSocket':
      // startSocket();
      wsURL.push(data.url);
      if (wsURL != null) {
        startSocket(data.token, data.url);
      }
      else
        postMessage('No socket URL was set')
      break;
    default:
      break;
  }
});


function startSocket(token, url) {
  socket[`${url}`]
    = self.io(url, {
      transportOptions: {
        polling: {
          extraHeaders: {
            'Authorization': `Bearer ${token}`,
          },
        },
      },
    });
  socket[`${url}`]
    .on('system', data => {
      postMessage({
        action: 'response',
        data: data
      })
    });

  socket[`${url}`]
    .on('camera_status', data => {
      postMessage({
        action: 'response',
        data: data
      })
    });

  socket[`${url}`]
    .on("connect", () => {
      postMessage({
        action: 'connect',
        data: socket.id
      })
    });
  socket[`${url}`]
    .on('response', function (data) {
      postMessage({
        action: 'response',
        data: data
      })
    });
  socket[`${url}`]
    .io.on("close", (err) => {
      postMessage({
        action: 'close',
        data: err
      })
    });
  socket[`${url}`]
    .io.on("error", () => {
      postMessage({
        action: 'error',
        data: data
      })
    });
}

