//// web/firebase-messaging-sw.js
//importScripts('https://www.gstatic.com/firebasejs/8.10.0/firebase-app.js');
//importScripts('https://www.gstatic.com/firebasejs/8.10.0/firebase-messaging.js');
//
//const firebaseConfig = {
//  apiKey: "AIzaSyDbN7cvYX6FS3CN7h1zxpT_uVdoNMH2P7k",
//  authDomain: "tasky-11.firebaseapp.com",
//  projectId: "tasky-11",
//  storageBucket: "tasky-11.firebasestorage.app",
//  messagingSenderId: "301264486631",
//  appId: "1:301264486631:web:06e39f7e48d1d36c15e242",
//  measurementId: "G-N7TP91WFCF"
//};
//
//
//const messaging = firebase.messaging();
//
//// Optional: background message handler for debugging
//messaging.onBackgroundMessage(function(payload) {
//  console.log('[firebase-messaging-sw.js] Received background message ', payload);
//  // Customize notification here if payload includes notification:
//  const { title, body } = payload.notification || {};
//  if (title) {
//    self.registration.showNotification(title, { body });
//  }
//});

//// ----
importScripts('https://www.gstatic.com/firebasejs/9.22.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.22.2/firebase-messaging-compat.js');

// Initialize Firebase with your web config
const firebaseConfig = {
  apiKey: "AIzaSyDbN7cvYX6FS3CN7h1zxpT_uVdoNMH2P7k",
  authDomain: "tasky-11.firebaseapp.com",
  projectId: "tasky-11",
  storageBucket: "tasky-11.appspot.com",  // corrected .appspot.com
  messagingSenderId: "301264486631",
  appId: "1:301264486631:web:06e39f7e48d1d36c15e242",
  measurementId: "G-N7TP91WFCF"
};

// Initialize Firebase app in the service worker
firebase.initializeApp(firebaseConfig);

// Retrieve an instance of Firebase Messaging

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  console.log('[SW] Background message', payload);

  const title = payload.notification?.title || payload.data?.title || 'Taskyz';
  const body  = payload.notification?.body  || payload.data?.body  || '';
  const icon  = payload.notification?.icon  || payload.data?.icon  || '/favicon.png';
  // include link in data (use either payload.fcmOptions.link or data.click_action)
  const clickAction = (payload.fcmOptions && payload.fcmOptions.link) || (payload.data && payload.data.click_action) || '/';

  const options = {
    body,
    icon,
    data: { clickAction }
  };

  self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  const clickAction = event.notification.data?.clickAction || '/';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
      // focus an existing tab or open a new one
      for (let client of clientList) {
        if (client.url === clickAction && 'focus' in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow(clickAction);
    })
  );
});