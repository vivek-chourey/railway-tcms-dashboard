// Version: v3.0 | Updated: 2026-12-06 22:21 IST
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDVrxF103gSZ9tod7cwWQ6FkxAPfhQ0aKI",
  authDomain: "railway-tcms.firebaseapp.com",
  projectId: "railway-tcms",
  storageBucket: "railway-tcms.firebasestorage.app",
  messagingSenderId: "227791403970",
  appId: "1:227791403970:web:7da8983c8f55894f15745b"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || 'Indian Railways TCMS Alert';
  const body = payload.notification?.body || 'Check Train #12951 phase status.';
  self.registration.showNotification(title, {
    body,
    icon: 'https://img.icons8.com/color/192/train.png',
    badge: 'https://img.icons8.com/color/192/train.png',
    vibrate: [300, 100, 300, 100, 400],
    tag: payload.data?.tag || 'tcms-fcm',
    renotify: true
  });
});
