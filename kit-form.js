// Eingang Physics Kit form loader — usage: <script src="/kit-form.js?v=20261220c" data-uid="UID" data-topic="Topic"></script>
// Fix 2026-12-18: remove data-uid from loader (duplicate forms).
// Fix3 2026-12-20c: Kit form has min-width:600px at viewport>=800px and
// max-width:700px, but article column is ~545px, pack inner ~489px, so form
// extended ~55-110px beyond card and was clipped. Stylesheet injection alone
// proved unreliable (cache/timing), so now ALSO set inline !important styles
// directly on host + form + column, remove form's min-width attribute (which
// triggers Kit's grid/padding rules), and watch with MutationObserver.
(function(){var s=document.currentScript;if(!s||!s.dataset.uid)return;
var uid=s.dataset.uid;s.removeAttribute("data-uid");
var embed=document.createElement("script");embed.async=true;embed.dataset.uid=uid;
embed.src="https://eingang-physics.kit.com/"+uid+"/index.js";
s.parentNode.insertBefore(embed,s.nextSibling);
var css=":host{display:block!important;width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important;overflow:hidden!important}"+
"*{box-sizing:border-box!important;max-width:100%!important}"+
".formkit-form{min-width:0!important;width:100%!important;max-width:100%!important;overflow:hidden!important;margin:0!important}"+
".formkit-form [data-style='full']{display:block!important;width:100%!important;max-width:100%!important}"+
".formkit-column{flex:1 1 auto!important;min-width:0!important;width:100%!important;max-width:100%!important;padding:32px!important}"+
"@media(max-width:560px){.formkit-column{padding:24px!important}}"+
".formkit-fields,.formkit-field,.formkit-input,.formkit-submit{width:100%!important;max-width:100%!important;min-width:0!important}"+
".formkit-header h1,.formkit-header h2,h1,h2{overflow-wrap:break-word!important;max-width:100%!important}"+
".formkit-background{display:none!important;min-height:0!important}"+
".formkit-submit{background-color:#0071e3!important;color:#ffffff!important}";
function imp(el,prop,val){try{el.style.setProperty(prop,val,"important")}catch(e){}}
function fix(host){
 imp(host,"display","block");imp(host,"width","100%");imp(host,"max-width","100%");
 imp(host,"min-width","0");imp(host,"box-sizing","border-box");imp(host,"overflow","hidden");
 if(!host.shadowRoot)return;
 if(!host.shadowRoot.querySelector("style[data-eingang-fix3]")){
  var st=document.createElement("style");st.dataset.eingangFix3="1";st.textContent=css;
  host.shadowRoot.appendChild(st);}
 host.shadowRoot.querySelectorAll(".formkit-form").forEach(function(f){
  f.removeAttribute("min-width");
  imp(f,"min-width","0");imp(f,"width","100%");imp(f,"max-width","100%");
  imp(f,"overflow","hidden");imp(f,"margin","0");imp(f,"box-sizing","border-box");});
 host.shadowRoot.querySelectorAll("[data-style='full']").forEach(function(d){
  imp(d,"display","block");imp(d,"width","100%");imp(d,"max-width","100%");});
 host.shadowRoot.querySelectorAll(".formkit-column").forEach(function(c){
  imp(c,"width","100%");imp(c,"max-width","100%");imp(c,"min-width","0");
  imp(c,"box-sizing","border-box");});
 host.shadowRoot.querySelectorAll(".formkit-background").forEach(function(b){
  imp(b,"display","none");});
}
function scan(){document.querySelectorAll(".kit-form-host").forEach(fix);}
scan();
var obs=new MutationObserver(scan);
obs.observe(document.documentElement,{childList:true,subtree:true});
var tries=0,timer=setInterval(function(){scan();if(++tries>100){clearInterval(timer);obs.disconnect();}},200);
})();
