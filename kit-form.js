setInterval(function(){document.querySelectorAll('form').forEach(function(f){if(!f.closest('.practice-pack')){var p=f.parentElement;f.remove();if(p&&p!==document.body&&!p.closest('.practice-pack'))p.remove();}});},300);
var s2=document.createElement('style');s2.textContent='.practice-pack .formkit-header h2{font-size:26px!important;line-height:1.25!important}';document.head.appendChild(s2);
setInterval(function(){document.querySelectorAll('.formkit-form').forEach(function(f){if(!f.closest('.practice-pack'))f.remove();});},500);
setInterval(function(){document.querySelectorAll('body>.formkit-form,body>form').forEach(function(f){f.remove();});},500);
(function () {
  var uid = document.currentScript && document.currentScript.getAttribute('data-uid');
  var topic = document.currentScript && document.currentScript.getAttribute('data-topic');
  if (!uid) return;
  var style = document.createElement('style');
  style.textContent = '.practice-pack{margin:34px 0}.practice-pack .formkit-form{font-family:Georgia,serif!important;background:#fff!important;border:1px solid #e4ddce!important;border-radius:14px!important;box-shadow:none!important}';
  document.head.appendChild(style);
  var section = document.createElement('section');
  section.className = 'practice-pack';
  section.innerHTML = '<h2>Free Student Practice Pack</h2><p>Worked ' + (topic || '') + ' questions with full solutions. Enter your email and we will send the PDF.</p>';
  var headings = document.querySelectorAll('h2');
  var anchor = null;
  for (var i = 0; i < headings.length; i++) {
    if (headings[i].textContent.trim() === 'Keep going') { anchor = headings[i]; break; }
  }
  if (anchor && anchor.parentNode) {
    anchor.parentNode.insertBefore(section, anchor);
  } else {
    (document.querySelector('main') || document.body).appendChild(section);
  }
  var script = document.createElement('script');
  script.async = true;
  script.setAttribute('data-uid', uid);
  script.src = 'https://eingang-physics.kit.com/' + uid + '/index.js';
  section.appendChild(script);
})();
