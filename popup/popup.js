// 現在のタブのURLとタイトルを取得してコピーする

const pageInfo = document.getElementById('pageInfo');
const copyBtn = document.getElementById('copyBtn');
const feedback = document.getElementById('feedback');

function showError(message) {
  pageInfo.textContent = '';
  feedback.textContent = message;
  feedback.className = 'feedback error';
}

function showSuccess(message) {
  feedback.textContent = message;
  feedback.className = 'feedback success';
}

function formatCopyText(title, url) {
  return `${title}\n${url}`;
}

document.addEventListener('DOMContentLoaded', async () => {
  feedback.textContent = '';

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab) {
      showError('タブ情報を取得できませんでした。');
      return;
    }
    if (tab.url.startsWith('chrome://') || tab.url.startsWith('edge://') || tab.url.startsWith('about:')) {
      showError('このページではコピーできません。');
      copyBtn.disabled = true;
      return;
    }

    const title = tab.title || '(タイトルなし)';
    const url = tab.url;
    pageInfo.innerHTML = `<strong>${escapeHtml(title)}</strong><br><span class="url">${escapeHtml(url)}</span>`;

    copyBtn.addEventListener('click', async () => {
      const text = formatCopyText(title, url);
      try {
        await navigator.clipboard.writeText(text);
        showSuccess('コピーしました！');
      } catch (err) {
        showError('コピーに失敗しました。');
      }
    });
  } catch (err) {
    showError('情報の取得に失敗しました。');
  }
});

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
