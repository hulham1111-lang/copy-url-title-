// Background Service Worker (Manifest V3)
// 拡張機能のバックグラウンド処理をここに記述

chrome.runtime.onInstalled.addListener(() => {
  console.log('Extension installed.');
});
