// Static topic index + client-side search (scales to ~100 topics, no backend)
const TOPICS=[
 {t:"Edexcel IAL course hub",u:"IAL",url:"edexcel-ial/",k:"edexcel ial course hub wph11 wph12 wph13 wph14 wph15 wph16"},
 {t:"Moments & Torque",u:"WPH11",url:"moments-and-torque/",k:"moment torque equilibrium pivot topple dinosaur jaw bridge plank shelf"},
 {t:"Current & Resistance",u:"WPH12",url:"current-and-resistance/",k:"current resistance circuit lamp series parallel ohm voltage"},
 {t:"Unit 3 Practical Skills",u:"WPH13",url:"unit3-practical-skills/",k:"practical skills uncertainty resolution density vernier micrometer resistivity graph planning"},
 {t:"Unit 3 Planning",u:"WPH13",url:"unit3-practical-skills/planning/",k:"planning map apparatus resolution control variables"},
 {t:"Unit 3 Uncertainties",u:"WPH13",url:"unit3-practical-skills/uncertainties/",k:"uncertainty percentage error resolution"},
 {t:"Unit 3 Graphs & Evaluation",u:"WPH13",url:"unit3-practical-skills/graphs-and-evaluation/",k:"graphs linearising gradient evaluation"},
 {t:"Unit 3 Core Practicals",u:"WPH13",url:"unit3-practical-skills/core-practicals/",k:"core practicals cp1 cp8"},
 {t:"Unit 3 Practice Bank",u:"WPH13",url:"unit3-practical-skills/practice-bank/",k:"practice bank questions answers"},
 {t:"Unit 4 Further Mechanics, Fields & Particles",u:"WPH14",url:"unit4-further-mechanics-fields-particles/",k:"unit 4 notes wph14 hub momentum circular electric capacitance magnetic induction particle"},
 {t:"Unit 4 Momentum and Collisions Notes",u:"WPH14",url:"unit4-further-mechanics-fields-particles/momentum-and-collisions/",k:"momentum collisions impulse elastic inelastic cp9 cp10"},
 {t:"Unit 4 Circular Motion Notes",u:"WPH14",url:"unit4-further-mechanics-fields-particles/circular-motion/",k:"circular motion centripetal radian angular velocity"},
 {t:"Unit 4 Electric Fields Notes",u:"WPH14",url:"unit4-further-mechanics-fields-particles/electric-fields/",k:"electric field coulomb potential equipotential"},
 {t:"Unit 4 Capacitors and Capacitance Notes",u:"WPH14",url:"unit4-further-mechanics-fields-particles/capacitance/",k:"capacitor capacitance discharge time constant cp11"},
 {t:"Unit 4 Magnetic Fields Notes",u:"WPH14",url:"unit4-further-mechanics-fields-particles/magnetic-fields/",k:"magnetic field flux density left hand rule r=p/BQ"},
 {t:"Unit 4 Electromagnetic Induction Notes",u:"WPH14",url:"unit4-further-mechanics-fields-particles/electromagnetic-induction/",k:"electromagnetic induction faraday lenz flux linkage"},
 {t:"Unit 4 Nuclear and Particle Physics Notes",u:"WPH14",url:"unit4-further-mechanics-fields-particles/nuclear-particle-physics/",k:"nuclear particle quark lepton linac cyclotron conservation"},
 {t:"Unit 5 Thermodynamics, Radiation, Oscillations and Cosmology",u:"WPH15",url:"unit5-thermodynamics-radiation-oscillations-and-cosmology/",k:"unit 5 notes wph15 hub thermal nuclear shm gravitational astrophysics cosmology"},
 {t:"Unit 5 Thermal Physics and Ideal Gases Notes",u:"WPH15",url:"unit5-thermodynamics-radiation-oscillations-and-cosmology/thermal-physics-ideal-gases/",k:"thermal physics ideal gases kinetic theory specific heat latent heat internal energy"},
 {t:"Unit 5 Radioactivity and Nuclear Decay Notes",u:"WPH15",url:"unit5-thermodynamics-radiation-oscillations-and-cosmology/radioactivity-nuclear-decay/",k:"radioactivity nuclear decay binding energy half life decay constant alpha beta gamma"},
 {t:"Unit 5 Simple Harmonic Motion Notes",u:"WPH15",url:"unit5-thermodynamics-radiation-oscillations-and-cosmology/simple-harmonic-motion/",k:"simple harmonic motion shm damping resonance oscillations"},
 {t:"Unit 5 Gravitational Fields Notes",u:"WPH15",url:"unit5-thermodynamics-radiation-oscillations-and-cosmology/gravitational-fields/",k:"gravitational fields potential geostationary orbit kepler escape velocity"},
 {t:"Unit 5 Astrophysics and Cosmology Notes",u:"WPH15",url:"unit5-thermodynamics-radiation-oscillations-and-cosmology/astrophysics-and-cosmology/",k:"astrophysics cosmology hubble redshift hr diagram parallax black body dark matter"},
 {t:"Unit 6 Practical Skills II",u:"WPH16",url:"unit6-practical-skills-ii/",k:"unit 6 notes wph16 hub planning implementation log graphs uncertainties core practicals cp9 cp16"},
 {t:"Unit 6 Planning Notes",u:"WPH16",url:"unit6-practical-skills-ii/planning/",k:"planning apparatus resolution calibration control variables safety"},
 {t:"Unit 6 Implementation and Measurements Notes",u:"WPH16",url:"unit6-practical-skills-ii/implementation-and-measurements/",k:"implementation measurements significant figures anomalous readings tables"},
 {t:"Unit 6 Log Graphs Notes",u:"WPH16",url:"unit6-practical-skills-ii/log-graphs/",k:"log graphs log-log ln exponential power law gradient intercept error bars"},
 {t:"Unit 6 Uncertainties and Evaluation Notes",u:"WPH16",url:"unit6-practical-skills-ii/uncertainties-and-evaluation/",k:"uncertainties evaluation sensitivity percentage difference combining uncertainties"},
 {t:"Unit 6 Core Practicals CP9-CP16 Notes",u:"WPH16",url:"unit6-practical-skills-ii/core-practicals-cp9-cp16/",k:"core practicals cp9 cp10 cp11 cp12 cp13 cp14 cp15 cp16"},
 {t:"Momentum & Impulse",u:"WPH14",url:"momentum-and-impulse/",k:"momentum impulse collision curling alpha proton"},
 {t:"Capacitors",u:"WPH14",url:"capacitors/",k:"capacitor charge discharge time constant energy"},
 {t:"Electric Fields",u:"WPH14",url:"electric-fields/",k:"electric field coulomb potential equipotential charge"},
 {t:"Circular Motion",u:"WPH14",url:"circular-motion/",k:"circular motion centripetal conical pendulum"},
 {t:"Magnetic Fields & EM Induction",u:"WPH14",url:"magnetic-fields-em-induction/",k:"magnetic field induction flux generator emf"},
 {t:"Nuclear & Particle Physics Part 1",u:"WPH14",url:"nuclear-particle-physics-part-1/",k:"nuclear particle isotope alpha scattering drift tube pair production"},
 {t:"Nuclear & Particle Physics Part 2",u:"WPH14",url:"nuclear-particle-physics-part-2/",k:"particle hadron lepton meson quark antiquark beta decay conservation"},
 {t:"Free practice packs",u:"Packs",url:"practice-packs/",k:"practice packs pdf free"},
 {t:"Past paper video walkthroughs",u:"Videos",url:"walkthroughs/",k:"video walkthroughs youtube lessons past paper"},
 {t:"Physics worksheets",u:"Worksheets",url:"worksheets/",k:"worksheets practice questions mark scheme"},
 {t:"Capacitors worksheet",u:"WPH14",url:"worksheets/capacitors/",k:"capacitors worksheet capacitance energy time constant"}
];
function siteRoot(){
  const parts=location.pathname.split("/").filter(Boolean);
  if(parts.length&&parts[parts.length-1].includes("."))parts.pop();
  return parts.length?"../".repeat(parts.length):"";
}
function topicHref(url){return siteRoot()+url;}
function matchTopics(q){
  q=(q||"").trim().toLowerCase();
  if(!q)return [];
  const words=q.split(/\s+/);
  return TOPICS.filter(item=>{
    const hay=(item.t+" "+item.u+" "+item.k).toLowerCase();
    return words.every(w=>hay.includes(w));
  });
}
function renderSearch(q){
  const box=document.getElementById("search-results");
  if(!box)return;
  const hits=matchTopics(q);
  if(!(q||"").trim()){
    box.classList.remove("open");box.hidden=true;box.innerHTML="";
    document.querySelectorAll(".topic-row").forEach(row=>{row.hidden=false;});
    return;
  }
  box.hidden=false;box.classList.add("open");
  if(!hits.length){box.innerHTML='<span class="empty">No matching topics</span>';return;}
  box.innerHTML=hits.map(item=>`<a href="${topicHref(item.url)}">${item.t}<span class="meta-label"> · ${item.u}</span></a>`).join("");
  document.querySelectorAll(".topic-row").forEach(row=>{
    const text=row.textContent.toLowerCase();
    const ok=q.trim().toLowerCase().split(/\s+/).every(w=>text.includes(w));
    row.hidden=!ok && q.trim()!=="";
    if(ok){
      for(let d=row.closest("details");d;d=d.parentElement&&d.parentElement.closest("details"))d.open=true;
    }
  });
}
function revealHash(scroll){
  let id="";
  try{id=decodeURIComponent(location.hash.slice(1));}catch(e){id=location.hash.slice(1);}
  if(!id)return;
  const el=document.getElementById(id);
  if(!el)return;
  if(el.tagName==="DETAILS")el.open=true;
  for(let d=el.closest("details");d;d=d.parentElement&&d.parentElement.closest("details"))d.open=true;
  if(scroll)requestAnimationFrame(()=>el.scrollIntoView({behavior:"smooth",block:"start"}));
}
document.addEventListener("DOMContentLoaded",()=>{
  const burger=document.querySelector(".burger"),mainNav=document.querySelector(".nav nav");
  if(burger&&mainNav){burger.setAttribute("aria-expanded","false");
    burger.addEventListener("click",()=>{const open=mainNav.classList.toggle("open");
      burger.setAttribute("aria-expanded",open);burger.textContent=open?"✕":"☰";});
    mainNav.addEventListener("click",e=>{if(e.target.closest("a")){mainNav.classList.remove("open");
      burger.setAttribute("aria-expanded","false");burger.textContent="☰";}});}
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
  const head=document.getElementById("head-search");
  if(head){
    head.addEventListener("input",e=>renderSearch(e.target.value));
    head.addEventListener("keydown",e=>{
      if(e.key==="Enter"){
        const first=document.querySelector("#search-results a");
        if(first){e.preventDefault();location.href=first.href;}
      }
      if(e.key==="Escape"){head.value="";renderSearch("");head.blur();}
    });
    document.addEventListener("click",e=>{
      if(!e.target.closest(".searchbox"))renderSearch("");
    });
  }
  document.addEventListener("click",e=>{
    const b=e.target.closest&&e.target.closest("[data-toggle-all]");
    if(!b||!document.querySelector("details.hub-toggle"))return;
    document.querySelectorAll("details.hub-toggle").forEach(d=>{d.open=b.dataset.toggleAll==="expand";});
  });
  document.addEventListener("click",e=>{
    const a=e.target.closest&&e.target.closest('a[href*="#"]');
    if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey)return;
    const u=new URL(a.href,location.href);
    if(u.origin===location.origin&&u.pathname===location.pathname&&u.hash.length>1){
      const id=decodeURIComponent(u.hash.slice(1));
      if(document.getElementById(id)){
        e.preventDefault();
        if(location.hash!==u.hash)history.pushState(null,"",u.hash);
        revealHash(true);
      }
    }
  });
  window.addEventListener("hashchange",()=>revealHash(true));
  if(location.hash.length>1)setTimeout(()=>revealHash(true),0);
  document.querySelectorAll(".video button[data-yt]").forEach(b=>b.addEventListener("click",()=>{
    const id=b.dataset.yt,start=b.dataset.start||0;
    b.parentElement.innerHTML=`<iframe width="100%" height="100%" style="border:0;position:absolute;inset:0" src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&start=${start}&rel=0" title="YouTube video player" allow="accelerometer;autoplay;encrypted-media;picture-in-picture" allowfullscreen></iframe>`;
  }));
  document.querySelectorAll("form[data-kit-mock]").forEach(f=>f.addEventListener("submit",e=>{
    e.preventDefault();
    f.innerHTML='<p style="margin:0;font-weight:600">Almost there — check your inbox and click <b>Download</b> to confirm your download.</p>';
  }));
});
(function(){var s=document.createElement('script');s.type='module';s.src='https://static.cloudflareinsights.com/beacon.min.js';s.setAttribute('data-cf-beacon','{"token":"51a9328a4f524d5e9044db2d5cf37342"}');document.body.appendChild(s);})();
