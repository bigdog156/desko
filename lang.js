// Chọn ngôn ngữ cho site: nhớ lựa chọn, mặc định theo trình duyệt.
(function(){
  var root = document.documentElement;
  var saved = null; try { saved = localStorage.getItem('desko.lang'); } catch(e) {}
  var lang = saved || ((navigator.language || '').toLowerCase().indexOf('vi') === 0 ? 'vi' : 'en');
  function set(l){
    lang = l; root.setAttribute('data-lang', l); root.lang = l;
    try { localStorage.setItem('desko.lang', l); } catch(e) {}
    document.querySelectorAll('.langs button').forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.l === l ? 'true' : 'false'); });
    var t = document.querySelector('meta[name="title-' + l + '"]'); if(t) document.title = t.content;
  }
  root.setAttribute('data-lang', lang);
  document.addEventListener('DOMContentLoaded', function(){
    document.querySelectorAll('.langs button').forEach(function(b){ b.onclick = function(){ set(b.dataset.l); }; });
    set(lang);
  });
})();
