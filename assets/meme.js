// Daily meme page and homepage card. Worker URL is a placeholder until the Worker is deployed.
const MEME_WORKER_URL = "https://meme.eingangphysics.workers.dev";
const LINES = [
  "Not on the mark scheme. Open anyway.",
  "Significant figures can wait. This cannot.",
  "If it isn’t funny, assume a unit conversion error.",
  "Revise later. Laugh now. Both are valid methods.",
  "This meme has negligible uncertainty.",
  "Show your working. Then show this to a friend.",
  "No calculator needed. Mild courage is enough.",
  "Treat it as a required practical: observe, then smile.",
  "The command word is “enjoy”.",
  "Worth one mark for the attempt. Worth more for sending it on."
];

function workerBase(){
  if(location.hostname==="localhost"||location.hostname==="127.0.0.1"){
    return "http://127.0.0.1:8787";
  }
  return MEME_WORKER_URL.replace(/\/$/,"");
}
function berlinDate(now){
  return new Intl.DateTimeFormat("en-CA",{
    timeZone:"Europe/Berlin",year:"numeric",month:"2-digit",day:"2-digit"
  }).format(now||new Date());
}
function pickLine(date){
  const n=date.split("-").reduce((sum,part)=>sum+Number(part),0);
  return LINES[n%LINES.length];
}
function setFeedback(id,text){
  const el=document.getElementById(id);
  if(!el)return;
  el.hidden=!text;
  el.textContent=text||"";
}
function loadImage(src){
  return new Promise((resolve,reject)=>{
    const img=new Image();
    img.crossOrigin="anonymous";
    img.onload=()=>resolve(img);
    img.onerror=()=>reject(new Error("image"));
    img.src=src;
  });
}
async function fetchTodayMeme(){
  const res=await fetch(workerBase()+"/today",{mode:"cors"});
  if(!res.ok)throw new Error("unavailable");
  const blob=await res.blob();
  const url=URL.createObjectURL(blob);
  const img=await loadImage(url);
  return {url,img};
}
async function fetchTodayMeta(){
  const res=await fetch(workerBase()+"/today.json",{mode:"cors"});
  if(!res.ok)throw new Error("unavailable");
  return res.json();
}
function revealMemeGates(){
  document.querySelectorAll(".meme-gated").forEach(el=>{
    el.hidden=false;
    el.classList.remove("meme-gated");
  });
}
let memeReadyPromise=null;
function ensureMemeReady(){
  if(!memeReadyPromise){
    memeReadyPromise=(async()=>{
      try{
        const meta=await fetchTodayMeta();
        if(!meta||!meta.date)return null;
        revealMemeGates();
        return meta;
      }catch(e){
        return null;
      }
    })();
  }
  return memeReadyPromise;
}
function applyMemeAspect(frame,width,height){
  if(!frame||!width||!height)return;
  frame.style.aspectRatio=width+" / "+height;
}
async function stampCard(memeImg){
  const qrEl=document.getElementById("meme-qr");
  const qr=await loadImage(qrEl.src);
  const width=1080,height=1350,bar=168,margin=48;
  const canvas=document.createElement("canvas");
  canvas.width=width;canvas.height=height;
  const ctx=canvas.getContext("2d");
  ctx.fillStyle="#f5f5f7";
  ctx.fillRect(0,0,width,height);
  const boxW=width-margin*2,boxH=height-bar-margin*2;
  const scale=Math.min(boxW/memeImg.naturalWidth,boxH/memeImg.naturalHeight);
  const dw=Math.round(memeImg.naturalWidth*scale);
  const dh=Math.round(memeImg.naturalHeight*scale);
  ctx.drawImage(memeImg,Math.round((width-dw)/2),margin+Math.round((boxH-dh)/2),dw,dh);
  ctx.fillStyle="#ffffff";
  ctx.fillRect(0,height-bar,width,bar);
  ctx.fillStyle="#e0e0e0";
  ctx.fillRect(0,height-bar,width,2);
  ctx.fillStyle="#0071e3";
  ctx.fillRect(0,height-bar,12,bar);
  ctx.fillStyle="#1d1d1f";
  ctx.font="700 32px Inter, system-ui, sans-serif";
  ctx.fillText("Meme of the day · eingangphysics.com",margin+16,height-bar+78);
  const qrSize=112;
  ctx.drawImage(qr,width-margin-qrSize,height-bar+Math.round((bar-qrSize)/2),qrSize,qrSize);
  return canvas;
}
function canvasBlob(canvas){
  return new Promise((resolve,reject)=>{
    canvas.toBlob(blob=>blob?resolve(blob):reject(new Error("blob")),"image/png");
  });
}
async function copyText(text){
  if(navigator.clipboard&&navigator.clipboard.writeText){
    await navigator.clipboard.writeText(text);
    return;
  }
  const area=document.createElement("textarea");
  area.value=text;document.body.appendChild(area);area.select();
  document.execCommand("copy");area.remove();
}
function bindMemeActions(opts){
  const {shareBtn,downloadBtn,copyBtn,feedbackId,getMeme,date,shareUrl}=opts;
  copyBtn&&copyBtn.addEventListener("click",async()=>{
    try{await copyText(shareUrl);setFeedback(feedbackId,"Link copied.");}
    catch(e){setFeedback(feedbackId,"Copy this link: "+shareUrl);}
  });
  downloadBtn&&downloadBtn.addEventListener("click",async()=>{
    const memeImg=getMeme();
    if(!memeImg)return;
    try{
      const canvas=await stampCard(memeImg);
      const blob=await canvasBlob(canvas);
      const a=document.createElement("a");
      a.href=URL.createObjectURL(blob);
      a.download="eingang-meme-"+date+".png";
      a.click();
      setFeedback(feedbackId,"Stamped card downloaded.");
    }catch(e){
      setFeedback(feedbackId,"The stamped card could not be made just now.");
    }
  });
  shareBtn&&shareBtn.addEventListener("click",async()=>{
    const memeImg=getMeme();
    if(!memeImg)return;
    try{
      const canvas=await stampCard(memeImg);
      const blob=await canvasBlob(canvas);
      const file=new File([blob],"eingang-meme-"+date+".png",{type:"image/png"});
      if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){
        await navigator.share({files:[file],title:"Meme of the day",text:"Meme of the day · eingangphysics.com",url:shareUrl});
        setFeedback(feedbackId,"Shared.");
        return;
      }
    }catch(e){
      if(e&&e.name==="AbortError")return;
    }
    try{await copyText(shareUrl);setFeedback(feedbackId,"Share link copied.");}
    catch(err){setFeedback(feedbackId,"Copy this link: "+shareUrl);}
  });
}
function placeHomeMeme(){
  const card=document.getElementById("home-meme");
  const rail=document.querySelector(".hub-rail");
  const about=document.querySelector(".hub-about");
  const callout=document.querySelector(".hub-main .hub-callout");
  if(!card||!rail||!about||!callout)return;
  if(window.matchMedia("(min-width:1024px)").matches){
    rail.insertBefore(card,about);
  }else if(callout.nextElementSibling!==card){
    callout.after(card);
  }
}
async function initMemePage(){
  const img=document.getElementById("meme-image");
  if(!img)return;
  const date=berlinDate();
  const line=document.getElementById("meme-line");
  const dateEl=document.getElementById("meme-date");
  const status=document.getElementById("meme-status");
  const shareBtn=document.getElementById("meme-share");
  const downloadBtn=document.getElementById("meme-download");
  const copyBtn=document.getElementById("meme-copy");
  if(line)line.textContent=pickLine(date);
  if(dateEl)dateEl.textContent="Europe/Berlin · "+date;
  const shareUrl=workerBase()+"/share/"+date;
  const card=document.getElementById("meme-card");
  const actions=document.getElementById("meme-actions");
  const unavailable=document.getElementById("meme-unavailable");
  let memeImg=null;
  try{
    const meta=await ensureMemeReady();
    if(!meta)throw new Error("unavailable");
    const loaded=await fetchTodayMeme();
    memeImg=loaded.img;
    img.src=loaded.url;
    img.hidden=false;
    if(status)status.hidden=true;
    if(card)card.hidden=false;
    if(actions)actions.hidden=false;
    shareBtn.disabled=false;
    downloadBtn.disabled=false;
    copyBtn.disabled=false;
  }catch(e){
    if(card)card.hidden=true;
    if(actions)actions.hidden=true;
    if(unavailable)unavailable.hidden=false;
    img.removeAttribute("src");
    img.hidden=true;
    shareBtn.disabled=true;
    downloadBtn.disabled=true;
    copyBtn.disabled=true;
  }
  bindMemeActions({
    shareBtn,downloadBtn,copyBtn,feedbackId:"meme-feedback",
    getMeme:()=>memeImg,date,shareUrl
  });
}
async function initHomeMeme(){
  const card=document.getElementById("home-meme");
  if(!card)return;
  const date=berlinDate();
  const line=document.getElementById("home-meme-line");
  const img=document.getElementById("home-meme-image");
  const shareBtn=document.getElementById("home-meme-share");
  const downloadBtn=document.getElementById("home-meme-download");
  const copyBtn=document.getElementById("home-meme-copy");
  if(line)line.textContent=pickLine(date);
  placeHomeMeme();
  window.addEventListener("resize",placeHomeMeme);
  const shareUrl=workerBase()+"/share/"+date;
  const frame=card.querySelector(".home-meme-frame");
  let memeImg=null;
  try{
    const meta=await ensureMemeReady();
    if(!meta)throw new Error("unavailable");
    applyMemeAspect(frame,meta.width,meta.height);
    const loaded=await fetchTodayMeme();
    memeImg=loaded.img;
    applyMemeAspect(frame,loaded.img.naturalWidth,loaded.img.naturalHeight);
    img.src=loaded.url;
    card.hidden=false;
    shareBtn.disabled=false;
    downloadBtn.disabled=false;
    copyBtn.disabled=false;
    placeHomeMeme();
  }catch(e){
    card.hidden=true;
    img.removeAttribute("src");
  }
  bindMemeActions({
    shareBtn,downloadBtn,copyBtn,feedbackId:"home-meme-feedback",
    getMeme:()=>memeImg,date,shareUrl
  });
  bindHomeMemeDialog({
    getMeme:()=>memeImg,
    getSrc:()=>img.src,
    date,shareUrl
  });
}
function bindHomeMemeDialog(opts){
  const dialog=document.getElementById("home-meme-dialog");
  const openBtn=document.getElementById("home-meme-open");
  const closeBtn=document.getElementById("home-meme-close");
  const dialogImg=document.getElementById("home-meme-dialog-image");
  if(!dialog||!openBtn||!closeBtn||!dialogImg)return;
  let trigger=null;
  const unlock=()=>{
    document.body.classList.remove("meme-dialog-open");
    if(trigger&&typeof trigger.focus==="function")trigger.focus();
  };
  const close=()=>{
    if(dialog.open)dialog.close();
  };
  openBtn.addEventListener("click",()=>{
    if(!opts.getMeme()||!opts.getSrc())return;
    trigger=openBtn;
    dialogImg.src=opts.getSrc();
    document.body.classList.add("meme-dialog-open");
    if(typeof dialog.showModal==="function")dialog.showModal();
    else dialog.setAttribute("open","");
    closeBtn.focus();
  });
  closeBtn.addEventListener("click",close);
  dialog.addEventListener("click",e=>{
    if(e.target===dialog)close();
  });
  dialog.addEventListener("close",unlock);
  dialog.addEventListener("cancel",e=>{
    e.preventDefault();
    close();
  });
  bindMemeActions({
    shareBtn:document.getElementById("home-meme-dialog-share"),
    downloadBtn:document.getElementById("home-meme-dialog-download"),
    copyBtn:document.getElementById("home-meme-dialog-copy"),
    feedbackId:"home-meme-dialog-feedback",
    getMeme:opts.getMeme,date:opts.date,shareUrl:opts.shareUrl
  });
}

document.addEventListener("DOMContentLoaded",()=>{
  ensureMemeReady();
  initMemePage();
  initHomeMeme();
});
