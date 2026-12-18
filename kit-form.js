// Eingang Physics Kit form loader — usage: <script src="/kit-form.js" data-uid="UID" data-topic="Topic"></script>
// Fix 2026-12-18: remove data-uid from this loader script before inserting the
// Kit embed. Kit renders a form after every script carrying that data-uid, so
// leaving it on both scripts produced two stacked forms on every topic page.
(function(){var s=document.currentScript;if(!s||!s.dataset.uid)return;
var uid=s.dataset.uid;s.removeAttribute("data-uid");
var embed=document.createElement("script");embed.async=true;embed.dataset.uid=uid;
embed.src="https://eingang-physics.kit.com/"+uid+"/index.js";
s.parentNode.insertBefore(embed,s.nextSibling);})();
