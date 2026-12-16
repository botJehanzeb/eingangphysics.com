// Eingang Physics Kit form loader — usage: <script src="/kit-form.js" data-uid="UID" data-topic="Topic"></script>
(function(){var s=document.currentScript;if(!s||!s.dataset.uid)return;
var embed=document.createElement("script");embed.async=true;embed.dataset.uid=s.dataset.uid;
embed.src="https://eingang-physics.kit.com/"+s.dataset.uid+"/index.js";
s.parentNode.insertBefore(embed,s.nextSibling);})();
