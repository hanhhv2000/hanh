// importScripts('https://cdnjs.cloudflare.com/ajax/libs/socket.io/2.3.0/socket.io.js');
var socket = {};
// const wsURL= 'http://10.70.123.101:8770/camera_status'
var wsURL = [];
self.importScripts('socket.io.js')

self.addEventListener('message', ({ data }) => {
  // console.log("Worker received:", data);
  // postMessage('Get message from main thread to start socket')
  // postMessage('Get message from main thread to start socket with token ' + data.token)
  switch (data.action) {
    case 'socketURL':
      wsURL = data.url;
      postMessage({ action: "info", data: "Added socket URL: " + data.url });
      break;
    case 'startSocket':
      // startSocket();
      // wsURL.push(data.url);
      // if (wsURL != null) {
      //   startSocket(data.token, data.url);
      // }
      // else
      //   postMessage('No socket URL was set')
      
      if (!data.url) {
        postMessage({ action: "error", data: "No URL provided" });
        return;
      }

      wsURL.push(data.url);
      // startSocket(data.token, data.url);
      startSocket(data.token, data.url);
      break;
    default:
      postMessage({ action: "error", data: "Unknown action" });
      break;
  }
});

function startSocket(token, url) {
    // Tạo socket (Socket.IO v2.x)
    const socketWarning = io(url, {
        query: { token: token },          // gửi token
        transports: ["polling", "websocket"],
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionAttempts: Infinity
    });

    // ---------------------------
    // **1. Các event kết nối**
    // ---------------------------
    socketWarning.on("connect", () => {
        console.log("[socket] ✓ Connected:", socketWarning.id);
    });

    socketWarning.on("disconnect", (reason) => {
        console.log("[socket] ✗ Disconnected:", reason);
    });

    socketWarning.on("connect_error", (err) => {
        console.log("[socket] ❌ Connect Error:", err);
    });

    socketWarning.on("connect_timeout", () => {
        console.log("[socket] ⏳ Connect Timeout");
    });

    // ---------------------------
    // **2. Các event reconnect**
    // ---------------------------
    // socketWarning.on("reconnect_attempt", (attempt) => {
    //     console.log("[socket] ↻ Reconnect Attempt:", attempt);
    // });

    socketWarning.on("reconnect", (n) => {
        console.log("[socket] ✓ Reconnected:", n);
    });

    socketWarning.on("reconnect_error", (err) => {
        console.log("[socket] ❌ Reconnect Error:", err);
    });

    socketWarning.on("reconnect_failed", () => {
        console.log("[socket] 🚫 Reconnect Failed");
    });

    // ---------------------------
    // **3. Error chung**
    // ---------------------------
    socketWarning.on("error", (err) => {
        console.log("[socket] General Error:", err);
    });

    // ---------------------------
    // **4. Event từ server (application events)**
    // ---------------------------
    // socketWarning.on("sync-camera-status", (data) => {
    //     console.log("[socket] sync-camera-status:", data);
    // });

    // socketWarning.on("camera_status", (data) => {
    //     console.log("[socket] camera_status:", data);
    // });

    // socketWarning.on("system", (data) => {
    //     console.log("[socket] system:", data);
    // });

    socketWarning.on("response", (data) => {
        console.log("[socket] response:", data);
    });

    socketWarning.on("message", (msg) => {
        console.log("[socket] message:", msg);
    });

    // ---------------------------
    // **5. Trả socket ra ngoài**
    // ---------------------------
    return socketWarning;
}



// function startSocket(token, url) {
//   const finalURL = `${url}`;
//   if (socket[url] && socket[url].connected) {
//     postMessage({ action: "info", data: "Socket already connected: " + url });
//     return;
//   }
  // socket[`${url}`]
  //   = self.io(finalURL, {
  //     transportOptions: {
  //       polling: {
  //         extraHeaders: {
  //           'Authorization': `Bearer ${token}`,
  //         },
  //       },
  //     },
  // transports: ["websocket"],
  // extraHeaders: {
  //   Authorization: `Bearer ${token}`
  // }
  // });
  // socket[url] = self.io(finalURL, {
  //   query: {
  //     token: token
  //   }
  // });
//   socket[url] = self.io(url, {
//   query: {
//     token: token
//   },
//   // transports: ['websocket', 'polling']
// });
// socket[url] = io(url, {
//     transports: ["polling", "websocket"], // bắt buộc cho v2.3.0
//     query: { token: token },
//     reconnection: true,
//     reconnectionAttempts: Infinity,
//     reconnectionDelay: 1000
//   });
// socket[url].on("sync-camera-status", (data) => {
// console.log("::::::::::::::", data);
// })

  // socket[url] = self.io(finalURL, {
  //   transports: ["websocket"],
  //   forceNew: true,
  //   upgrade: false,
  //   rememberUpgrade: false,
  //   path: "/socket.io",
  //   // 🔥 Quan trọng
  //   allowEIO3: true,
  // });

  // socket[url].on("connect", () => {
  //   postMessage({
  //     action: "connect",
  //     data: socket[url].id
  //   });
  // });

  // // --- Server gửi event 'system' ---
  // socket[url].on("system", (data) => {
  //   postMessage({
  //     action: "response",
  //     // data: data
  //   });
  // });

  // // --- Server gửi event 'camera_status' ---
  // socket[url].on("camera_status", (data) => {
  //   postMessage({
  //     action: "response",
  //     // data: data
  //   });
  // });

  // // --- Server gửi event 'response' ---
  // socket[url].on("response", (data) => {
  //   postMessage({
  //     action: "response",
  //     // data: data
  //   });
  // });

  // // --- Bắt lỗi connect (CORS / server down / sai token / firewall) ---
  // socket[url].on("connect_error", (err) => {
  //   postMessage({
  //     action: "error",
  //     data: {
  //       message: err.message,
  //       description: err.description,
  //       type: err.type,
  //       // data: err.data
  //     }
  //   });
  // });

  // // --- Socket bị mất kết nối ---
  // socket[url].on("disconnect", (reason) => {
  //   postMessage({
  //     action: "close",
  //     data: reason
  //   });
  // });





  // socket[`${url}`]
  //   .on('system', data => {
  //     postMessage({
  //       action: 'response',
  //       data: data
  //     })
  //   });

  // socket[`${url}`]
  //   .on('camera_status', data => {
  //     postMessage({
  //       action: 'response',
  //       data: data
  //     })
  //   });

  // socket[`${url}`]
  //   .on("connect", () => {
  //     postMessage({
  //       action: 'connect',
  //       data: socket.id
  //     })
  //   });
  // socket[`${url}`]
  //   .on('response', function (data) {
  //     postMessage({
  //       action: 'response',
  //       data: data
  //     })
  //   });
  // socket[`${url}`]
  //   .io.on("close", (err) => {
  //     postMessage({
  //       action: 'close',
  //       data: err
  //     })
  //   });
  // socket[`${url}`]
  //   .io.on("error", () => {
  //     postMessage({
  //       action: 'error',
  //       data: data
  //     })
  //   });
  // socket[`${url}`].on('connect_error', (err) => {
  //   postMessage({
  //     action: 'error',
  //     data: err.message || err
  //   });
  // });
// }
function stopSocket(url) {
  if (socket[url]) {
    socket[url].close();
    delete socket[url];

    postMessage({
      action: "stopped",
      data: "Socket closed: " + url
    });
  }
}

