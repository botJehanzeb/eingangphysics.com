// Eingang Physics Kit form loader — usage: <script src="/kit-form.js" data-uid="UID" data-topic="Topic"></script>
// Fix 2026-12-18: remove data-uid from loader before inserting Kit embed
// (Kit renders after every script carrying data-uid -> duplicate forms).
// Fix 2026-12-20: hide empty background column, blue submit button.
// Fix 2026-12-20b: Kit sets .formkit-form{min-width:600px;max-width:700px},
// wider than the article column beside the sidebar, so heading/button were
// clipped at the card's right border. Kill min-width, force form to
// container width, keep comfortable inset padding inside the column.
(function(){var s=document.currentScript;if(!s||!s.dataset.uid)return;
var uid=s.dataset.uid;s.removeAttribute("data-uid");
var embed=document.createElement("script");embed.async=true;embed.dataset.uid=uid;
embed.src="https://eingang-physics.kit.com/"+uid+"/index.js";
s.parentNode.insertBefore(embed,s.nextSibling);
var css=":host{display:block;width:100%;max-width:100%;box-sizing:border-box}"+
"*{box-sizing:border-box!important}"+
".formkit-form{min-width:0!important;width:100%!important;max-width:100%!important;overflow:visible!important}"+
".formkit-form [data-style='full']{display:block!important;width:100%!important;max-width:100%!important}"+
".formkit-column{flex:1 1 auto!important;min-width:0!important;width:100%!important;max-width:100%!important;padding:36px!important}"+
"@media(max-width:560px){.formkit-column{padding:24px!important}}"+
".formkit-fields,.formkit-field{width:100%!important;max-width:100%!important;min-width:0!important}"+
".formkit-input,.formkit-submit{width:100%!important;max-width:100%!important;min-width:0!important}"+
".formkit-header h1,.formkit-header h2,h1,h2{overflow-wrap:break-word!important;max-width:100%!important}"+
".formkit-background{display:none!important;min-height:0!important}"+
".formkit-submit{background-color:#0071e3!important;color:#ffffff!important}";
function fix(host){if(!host.shadowRoot||host.shadowRoot.querySelector("style[data-eingang-fix]"))return;
var st=document.createElement("style");st.dataset.eingangFix="1";st.textContent=css;
host.shadowRoot.appendChild(st);}
var tries=0,timer=setInterval(function(){
document.querySelectorAll(".kit-form-host").forEach(fix);
if(++tries>50)clearInterval(timer);},200);})();
