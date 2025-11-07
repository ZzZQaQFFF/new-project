// 年份
document.getElementById('year').textContent = new Date().getFullYear();

// 检测是否在 iframe 中（飞书内嵌）
function isInIframe() {
  try {
    return window.self !== window.top;
  } catch (e) {
    return true;
  }
}

// 为所有文章链接添加 target="_parent"，确保在飞书中能正常跳转
document.addEventListener('DOMContentLoaded', function() {
  if (isInIframe()) {
    // 在 iframe 中，让链接在父窗口（飞书页面）中打开
    document.querySelectorAll('a[href*="article.html"]').forEach(function(link) {
      link.setAttribute('target', '_parent');
    });
  }
});

// 让卡片与列表整块可键盘激活
function enableBlockActivation(selector){
  document.querySelectorAll(selector).forEach(function(el){
    el.addEventListener('keydown', function(e){
      if(e.key === 'Enter' || e.key === ' '){
        var link = el.querySelector('a');
        if(link){
          e.preventDefault();
          link.click();
        }
      }
    });
  });
}

enableBlockActivation('.card');
enableBlockActivation('.list-item');



