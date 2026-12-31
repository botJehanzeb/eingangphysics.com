// Daily meme page. Worker URL is a placeholder until the Worker is deployed.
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
function setFeedback(text){
  const el=document.getElementById("meme-feedback");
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
async function stampCard(memeImg){
  const qr=await loadImage(document.getElementById("meme-qr").src);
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

document.addEventListener("DOMContentLoaded",async()=>{
  const date=berlinDate();
  const line=document.getElementById("meme-line");
  const dateEl=document.getElementById("meme-date");
  const img=document.getElementById("meme-image");
  const status=document.getElementById("meme-status");
  const shareBtn=document.getElementById("meme-share");
  const downloadBtn=document.getElementById("meme-download");
  const copyBtn=document.getElementById("meme-copy");
  if(line)line.textContent=pickLine(date);
  if(dateEl)dateEl.textContent="Europe/Berlin · "+date;
  const base=workerBase();
  const shareUrl=base+"/share/"+date;
  let memeImg=null;

  try{
    const res=await fetch(base+"/today",{mode:"cors"});
    if(!res.ok)throw new Error("unavailable");
    const blob=await res.blob();
    const url=URL.createObjectURL(blob);
    memeImg=await loadImage(url);
    img.src=url;
    img.hidden=false;
    status.hidden=true;
    shareBtn.disabled=false;
    downloadBtn.disabled=false;
    copyBtn.disabled=false;
  }catch(e){
    status.hidden=false;
    status.textContent="Today’s meme is taking a short break. Try again in a moment.";
    img.removeAttribute("src");
    img.hidden=true;
    shareBtn.disabled=true;
    downloadBtn.disabled=true;
    copyBtn.disabled=true;
  }

  copyBtn&&copyBtn.addEventListener("click",async()=>{
    try{await copyText(shareUrl);setFeedback("Link copied.");}
    catch(e){setFeedback("Copy this link: "+shareUrl);}
  });

  downloadBtn&&downloadBtn.addEventListener("click",async()=>{
    if(!memeImg)return;
    try{
      const canvas=await stampCard(memeImg);
      const blob=await canvasBlob(canvas);
      const a=document.createElement("a");
      a.href=URL.createObjectURL(blob);
      a.download="eingang-meme-"+date+".png";
      a.click();
      setFeedback("Stamped card downloaded.");
    }catch(e){
      setFeedback("The stamped card could not be made just now.");
    }
  });

  shareBtn&&shareBtn.addEventListener("click",async()=>{
    if(!memeImg)return;
    try{
      const canvas=await stampCard(memeImg);
      const blob=await canvasBlob(canvas);
      const file=new File([blob],"eingang-meme-"+date+".png",{type:"image/png"});
      if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){
        await navigator.share({files:[file],title:"Meme of the day",text:"Meme of the day · eingangphysics.com",url:shareUrl});
        setFeedback("Shared.");
        return;
      }
    }catch(e){
      if(e&&e.name==="AbortError")return;
    }
    try{await copyText(shareUrl);setFeedback("Share link copied.");}
    catch(err){setFeedback("Copy this link: "+shareUrl);}
  });
});
