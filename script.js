// 年份
document.getElementById('year').textContent = new Date().getFullYear();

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



