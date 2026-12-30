chrome.action.onClicked.addListener(async tab => {
  try { await chrome.tabs.sendMessage(tab.id, {type: 'preview-again'}) }
  catch { /* 장바구니 이외의 탭은 그대로 둡니다. */ }
})