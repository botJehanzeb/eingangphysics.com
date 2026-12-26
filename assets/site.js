// Static topic index + client-side search/filter (scales to ~100 topics, no backend)
const TOPICS=[
 {t:"Moments & Torque",u:"WPH11",url:"moments-and-torque/",k:"moment torque equilibrium pivot topple dinosaur jaw bridge plank shelf"},
 {t:"Current & Resistance",u:"WPH12",url:"#current-and-resistance",k:"current resistance circuit lamp series parallel ohm"},
 {t:"Momentum & Impulse",u:"WPH14",url:"#momentum-and-impulse",k:"momentum impulse collision curling alpha proton"},
 {t:"Capacitors",u:"WPH14",url:"#capacitors",k:"capacitor charge discharge time constant energy"},
 {t:"Electric Fields",u:"WPH14",url:"#electric-fields",k:"electric field coulomb potential equipotential charge"},
 {t:"Magnetic Fields & EM Induction",u:"WPH15",url:"#magnetic-fields",k:"magnetic field induction flux generator emf"},
 {t:"Circular Motion",u:"WPH14",url:"#circular-motion",k:"circular motion centripetal conical pendulum"},
];
function filterTopics(q,unit){
  q=(q||"").trim().toLowerCase();
  document.querySelectorAll("[data-topic]").forEach(card=>{
    const hay=(card.dataset.topic+" "+(card.dataset.keywords||"")).toLowerCase();
    const okQ=!q||q.split(/\s+/).every(w=>hay.includes(w));
    const okU=!unit||unit==="All"||card.dataset.unit===unit;
    card.style.display=(okQ&&okU)?"":"none";
  });
  document.querySelectorAll("[data-shelf]").forEach(s=>{
    const any=[...s.querySelectorAll("[data-topic]")].some(c=>c.style.display!=="none");
    s.style.display=any?"":"none";
  });
  const n=document.getElementById("result-count");
  if(n){const vis=[...document.querySelectorAll("[data-topic]")].filter(c=>c.style.display!=="none").length;
    n.textContent=(q||unit&&unit!=="All")?vis+" topic"+(vis===1?"":"s")+" found":"";}
}
document.addEventListener("DOMContentLoaded",()=>{
  // Phone menu toggle (burger had no behaviour before 2026-12-20)
  const burger=document.querySelector(".burger"),mainNav=document.querySelector(".nav nav");
  if(burger&&mainNav){burger.setAttribute("aria-expanded","false");
    burger.addEventListener("click",()=>{const open=mainNav.classList.toggle("open");
      burger.setAttribute("aria-expanded",open);burger.textContent=open?"✕":"☰";});
    mainNav.addEventListener("click",e=>{if(e.target.closest("a")){mainNav.classList.remove("open");
      burger.setAttribute("aria-expanded","false");burger.textContent="☰";}});}
  // Units mega-menu: CSS hover/focus plus click and Escape so the panel stays usable
  const mega=document.querySelector(".mega");
  if(mega){
    const trigger=mega.querySelector(":scope > a"),panel=mega.querySelector(".mega-panel");
    if(trigger&&panel){
      if(!panel.id)panel.id="units-menu";
      trigger.setAttribute("aria-controls",panel.id);
      trigger.setAttribute("aria-expanded","false");
      const desktop=()=>window.matchMedia("(min-width:821px)").matches;
      let suppressFocusOpen=false;
      const setOpen=open=>{
        mega.classList.toggle("open",open);
        mega.classList.toggle("dismissed",!open);
        trigger.setAttribute("aria-expanded",open?"true":"false");
      };
      const close=()=>{
        mega.classList.remove("open");
        mega.classList.add("dismissed");
        trigger.setAttribute("aria-expanded","false");
      };
      trigger.addEventListener("click",e=>{
        if(!desktop())return;
        e.preventDefault();
        const next=!mega.classList.contains("open");
        setOpen(next);
      });
      panel.addEventListener("click",e=>{if(e.target.closest("a")&&desktop())close();});
      document.addEventListener("click",e=>{if(!mega.contains(e.target))close();});
      document.addEventListener("keydown",e=>{
        if(e.key==="Escape"&&(mega.classList.contains("open")||mega.matches(":hover")||mega.contains(document.activeElement))){
          suppressFocusOpen=true;
          close();
          trigger.focus();
          suppressFocusOpen=false;
        }
      });
      mega.addEventListener("mouseenter",()=>{
        if(!desktop())return;
        mega.classList.remove("dismissed");
        trigger.setAttribute("aria-expanded","true");
      });
      mega.addEventListener("mouseleave",()=>{
        if(!mega.contains(document.activeElement))mega.classList.remove("dismissed");
        if(!mega.classList.contains("open")&&!mega.contains(document.activeElement))
          trigger.setAttribute("aria-expanded","false");
      });
      mega.addEventListener("focusin",()=>{
        if(!desktop()||suppressFocusOpen)return;
        mega.classList.remove("dismissed");
        trigger.setAttribute("aria-expanded","true");
      });
      mega.addEventListener("focusout",()=>{setTimeout(()=>{
        if(!mega.contains(document.activeElement)){
          mega.classList.remove("dismissed");
          if(!mega.classList.contains("open")&&!mega.matches(":hover"))
            trigger.setAttribute("aria-expanded","false");
        }
      },0);});
    }
  }
  let unit="All";
  const hero=document.getElementById("hero-search"),head=document.getElementById("head-search");
  [hero,head].forEach(i=>i&&i.addEventListener("input",e=>{filterTopics(e.target.value,unit);
    if(e.target.value)document.getElementById("library")?.scrollIntoView({behavior:"smooth",block:"start"});}));
  document.querySelectorAll(".chip[data-unit]").forEach(c=>c.addEventListener("click",()=>{
    unit=c.dataset.unit;
    document.querySelectorAll(".chip[data-unit]").forEach(x=>x.setAttribute("aria-pressed",x===c));
    filterTopics(hero?hero.value:"",unit);
  }));
  // Click-to-load YouTube facade (saves ~500KB until play)
  document.querySelectorAll(".video button[data-yt]").forEach(b=>b.addEventListener("click",()=>{
    const id=b.dataset.yt,start=b.dataset.start||0;
    b.parentElement.innerHTML=`<iframe width="100%" height="100%" style="border:0;position:absolute;inset:0" src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&start=${start}&rel=0" title="YouTube video player" allow="accelerometer;autoplay;encrypted-media;picture-in-picture" allowfullscreen></iframe>`;
  }));
  // Kit form mock in prototype: prevent submit, show confirmation wording
  document.querySelectorAll("form[data-kit-mock]").forEach(f=>f.addEventListener("submit",e=>{
    e.preventDefault();
    f.innerHTML='<p style="margin:0;font-weight:600">Almost there — check your inbox and click <b>Download</b> to confirm your download.</p>';
  }));
});
// Cloudflare Web Analytics
(function(){var s=document.createElement('script');s.type='module';s.src='https://static.cloudflareinsights.com/beacon.min.js';s.setAttribute('data-cf-beacon','{"token":"51a9328a4f524d5e9044db2d5cf37342"}');document.body.appendChild(s);})();
