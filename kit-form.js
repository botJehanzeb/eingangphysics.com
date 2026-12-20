// Eingang Physics Kit form loader — usage: <script src="/kit-form.js" data-uid="UID" data-topic="Topic"></script>
// Fix 2026-12-18: remove data-uid from this loader script before inserting the
// Kit embed. Kit renders a form after every script carrying that data-uid, so
// leaving it on both scripts produced two stacked forms on every topic page.
// Fix 2026-12-20: Kit's template has an empty 200px background column above
// the heading and a white-on-pale-pink (#f6a6ab) submit button. The form
// renders in an open shadow root, so inject overrides into it once it appears.
(function(){var s=document.currentScript;if(!s||!s.dataset.uid)return;
var uid=s.dataset.uid;s.removeAttribute("data-uid");
var embed=document.createElement("script");embed.async=true;embed.dataset.uid=uid;
embed.src="https://eingang-physics.kit.com/"+uid+"/index.js";
s.parentNode.insertBefore(embed,s.nextSibling);
var css=":host{display:block;width:100%;max-width:100%;box-sizing:border-box;overflow:hidden}"+
"*{box-sizing:border-box!important;max-width:100%!important}"+
".formkit-form,.formkit-fields{width:100%!important;max-width:100%!important}"+
".formkit-column{flex:1 1 auto!important;min-width:0!important;width:100%!important}"+
".formkit-input,.formkit-submit{width:100%!important}"+
"h1,h2{overflow-wrap:break-word}"+
".formkit-background{display:none!important;min-height:0!important}"+
".formkit-submit{background-color:#0071e3!important;color:#ffffff!important}";
function fix(host){if(!host.shadowRoot||host.shadowRoot.querySelector("style[data-eingang-fix]"))return;
var st=document.createElement("style");st.dataset.eingangFix="1";st.textContent=css;
host.shadowRoot.appendChild(st);}
var tries=0,timer=setInterval(function(){
document.querySelectorAll(".kit-form-host").forEach(fix);
if(++tries>50)clearInterval(timer);},200);})();
