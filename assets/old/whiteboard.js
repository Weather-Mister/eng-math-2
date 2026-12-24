/* Whiteboard and sound, taken unchanged from the Eng Math 1 site (eng-math-lab), with the lesson state hooks swapped for this site. */
let selected=null;
function currentScratchKey(){ return window.EM_SCRATCH_KEY||"board"; }
const sessionScratch={};
function getScratch(){ const v=sessionScratch[currentScratchKey()]; return Array.isArray(v)?v:[]; }
function setScratch(strokes){ sessionScratch[currentScratchKey()]=strokes; updateScratchUndo(); }
function queueMathTypeset(root){ if(window.EM_typeset) window.EM_typeset(root||document.body); }
function toggleNotesExpanded(){}
/* ===== Satisfying, lightweight sound effects ===== */
let soundEnabled=true;
try{ soundEnabled=localStorage.getItem("engmathSoundEnabled")!=="0"; }catch(_){ }
let uiAudioCtx=null, uiAudioMaster=null, paperNoiseBuffer=null, activeScratchAudio=null;

function ensureUiAudio(){
 if(!soundEnabled) return null;
 const AudioCtx=window.AudioContext||window.webkitAudioContext;
 if(!AudioCtx) return null;
 if(!uiAudioCtx){
   uiAudioCtx=new AudioCtx();
   uiAudioMaster=uiAudioCtx.createGain();
   uiAudioMaster.gain.value=.9;
   uiAudioMaster.connect(uiAudioCtx.destination);
 }
 if(uiAudioCtx.state==="suspended") uiAudioCtx.resume().catch(()=>{});
 return uiAudioCtx;
}
function tone(freq,duration=.045,volume=.028,type="sine",delay=0,endFreq=null){
 const ctx=ensureUiAudio();
 if(!ctx || !uiAudioMaster) return;
 const now=ctx.currentTime+delay;
 const osc=ctx.createOscillator();
 const gain=ctx.createGain();
 osc.type=type;
 osc.frequency.setValueAtTime(freq,now);
 if(endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(1,endFreq),now+duration);
 gain.gain.setValueAtTime(.0001,now);
 gain.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),now+.006);
 gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
 osc.connect(gain).connect(uiAudioMaster);
 osc.start(now); osc.stop(now+duration+.01);
}
function playUiSound(kind="tap"){
 if(!soundEnabled) return;
 if(kind==="correct"){
   tone(610,.07,.024,"sine",0,720);
   tone(840,.10,.022,"sine",.055,980);
 }else if(kind==="wrong"){
   tone(210,.09,.018,"triangle",0,150);
 }else if(kind==="toggle"){
   tone(520,.045,.018,"sine",0,650);
 }else{
   tone(560,.036,.017,"sine",0,430);
   tone(880,.025,.010,"triangle",.006,700);
 }
}
function updateSoundButtons(){
 document.querySelectorAll("[data-sound-toggle]").forEach(btn=>{
   btn.setAttribute("aria-pressed",String(soundEnabled));
   btn.title=soundEnabled?"Turn sound effects off":"Turn sound effects on";
   const icon=btn.querySelector(".soundToggleIcon");
   const text=btn.querySelector(".soundToggleText");
   if(icon) icon.textContent="♪";
   if(text) text.textContent=soundEnabled?"Sound on":"Sound off";
 });
}
function toggleSoundEffects(){
 soundEnabled=!soundEnabled;
 try{ localStorage.setItem("engmathSoundEnabled",soundEnabled?"1":"0"); }catch(_){ }
 if(!soundEnabled) stopScratchSound();
 updateSoundButtons();
 if(soundEnabled) playUiSound("toggle");
}
function getPaperNoiseBuffer(ctx){
 if(paperNoiseBuffer && paperNoiseBuffer.sampleRate===ctx.sampleRate) return paperNoiseBuffer;
 const length=Math.max(1,Math.floor(ctx.sampleRate*.32));
 const buffer=ctx.createBuffer(1,length,ctx.sampleRate);
 const data=buffer.getChannelData(0);
 let last=0;
 for(let i=0;i<length;i++){
   const white=Math.random()*2-1;
   last=.58*last+.42*white;
   data[i]=last*.75;
 }
 paperNoiseBuffer=buffer;
 return buffer;
}
function startScratchSound(mode="pen"){
 if(!soundEnabled) return;
 stopScratchSound();
 const ctx=ensureUiAudio();
 if(!ctx || !uiAudioMaster) return;
 const source=ctx.createBufferSource();
 const filter=ctx.createBiquadFilter();
 const gain=ctx.createGain();
 source.buffer=getPaperNoiseBuffer(ctx);
 source.loop=true;
 filter.type="bandpass";
 filter.frequency.value=mode==="eraser"?900:2350;
 filter.Q.value=mode==="eraser"?.65:.9;
 const now=ctx.currentTime;
 gain.gain.setValueAtTime(.0001,now);
 gain.gain.exponentialRampToValueAtTime(mode==="eraser"?.0035:.002,now+.025);
 source.connect(filter).connect(gain).connect(uiAudioMaster);
 source.start(now);
 activeScratchAudio={source,gain,ctx};
}
function stopScratchSound(){
 const a=activeScratchAudio;
 activeScratchAudio=null;
 if(!a) return;
 const now=a.ctx.currentTime;
 try{
   a.gain.gain.cancelScheduledValues(now);
   a.gain.gain.setValueAtTime(Math.max(.0001,a.gain.gain.value),now);
   a.gain.gain.exponentialRampToValueAtTime(.0001,now+.035);
   a.source.stop(now+.045);
 }catch(_){ try{a.source.stop();}catch(__){} }
}

document.addEventListener("pointerdown",e=>{
 const btn=e.target.closest?.("button");
 if(!btn || btn.disabled) return;
 playUiSound(btn.hasAttribute("data-sound-toggle")?"toggle":"tap");
},{capture:true});
document.addEventListener("keydown",e=>{
 if((e.key==="Enter" || e.key===" ") && document.activeElement?.tagName==="BUTTON" && !document.activeElement.disabled){
   playUiSound(document.activeElement.hasAttribute("data-sound-toggle")?"toggle":"tap");
 }
});
window.addEventListener("blur",stopScratchSound);
document.addEventListener("visibilitychange",()=>{if(document.hidden) stopScratchSound();});

function loadWhiteboardPrefs(){
 try{
   const raw=JSON.parse(localStorage.getItem("engmathWhiteboardPrefs")||"{}");
   return {
     color:/^#[0-9a-f]{6}$/i.test(raw.color||"")?raw.color:"#172033",
     width:Math.max(1,Math.min(8,Number(raw.width)||3)),
     stylusOnly:!!raw.stylusOnly
   };
 }catch(e){ return {color:"#172033",width:3,stylusOnly:false}; }
}
function saveWhiteboardPrefs(){
 try{ localStorage.setItem("engmathWhiteboardPrefs",JSON.stringify({color:penColor,width:penWidth,stylusOnly})); }catch(e){}
}
const initialWhiteboardPrefs=loadWhiteboardPrefs();
let scratchCtx=null, scratchCanvas=null, activeStroke=null, drawing=false, toolMode="pen";
let penColor=initialWhiteboardPrefs.color, penWidth=initialWhiteboardPrefs.width, stylusOnly=initialWhiteboardPrefs.stylusOnly;
let activeCanvasRect=null, activeCanvasLogicalRect=null;
let activeDrawingPointerId=null, activeDrawingPointerType=null, activePenPointerId=null;
let panGesture=null, touchGesture=null, suppressTouchDrawingUntilClear=false;
let spacePanHeld=false;
const touchPointers=new Map();
let boardZoom=1;
const BOARD_W=2400, BOARD_H=1600, MIN_BOARD_ZOOM=.35, MAX_BOARD_ZOOM=3;
let scratchFullscreenHome=null;
let eraserPreview=null;
let temporaryEraserState=null, eraserHoldTimer=null, eraserHoldWasLong=false, suppressNextEraserClick=false;
let lastPresetTap={color:null,time:0};
const redoStacks={};
const clearUndoSnapshots={};
function clearSessionWhiteboards(){
 Object.keys(sessionScratch).forEach(k=>delete sessionScratch[k]);
 Object.keys(redoStacks).forEach(k=>delete redoStacks[k]);
 Object.keys(clearUndoSnapshots).forEach(k=>delete clearUndoSnapshots[k]);
}
function redoKey(){ return currentScratchKey(); }
function getRedoStack(){
 const k=redoKey();
 if(!redoStacks[k]) redoStacks[k]=[];
 return redoStacks[k];
}
function clearRedo(){ redoStacks[redoKey()]=[]; updateScratchUndo(); }

function setupScratchCanvas(){
 stopScratchSound();
 scratchCanvas=document.getElementById("scratchCanvas");
 if(!scratchCanvas) return;
 touchPointers.clear(); touchGesture=null; suppressTouchDrawingUntilClear=false;
 drawing=false; activeStroke=null; activeDrawingPointerId=null; activeDrawingPointerType=null; activePenPointerId=null; panGesture=null;
 scratchCtx=scratchCanvas.getContext("2d",{alpha:true});
 const stage=scratchCanvas.closest(".boardStage");
 if(stage){
   eraserPreview=stage.querySelector(".eraserPreview");
   if(!eraserPreview){
     eraserPreview=document.createElement("div");
     eraserPreview.className="eraserPreview";
     eraserPreview.setAttribute("aria-hidden","true");
     stage.appendChild(eraserPreview);
   }
 }
 boardZoom=1;
 applyBoardZoomVisual(1);
 resizeScratchCanvas();
 renderScratch();
 syncWhiteboardControls();
 scratchCanvas.addEventListener("pointerdown",pointerDown);
 // Prefer the browser's highest-frequency pointer stream when available. This
 // catches much smaller stylus/finger movements than ordinary pointermove.
 const scratchMoveEvent=("onpointerrawupdate" in window)?"pointerrawupdate":"pointermove";
 scratchCanvas.addEventListener(scratchMoveEvent,pointerMove);
 scratchCanvas.addEventListener("pointerup",pointerUp);
 scratchCanvas.addEventListener("pointercancel",pointerUp);
 scratchCanvas.addEventListener("pointerleave",e=>{
   hideEraserPreview();
   if(e.pointerType!=="touch" && drawing && e.buttons===0) pointerUp(e);
   if(e.pointerType!=="touch" && panGesture && e.buttons===0) endPan(e);
 });
 // iOS/Safari can still try to scroll the page during a stroke. Once a gesture
 // starts on the board, keep it on the board until the fingers/stylus lift.
 scratchCanvas.addEventListener("touchmove",e=>{
   if(drawing || touchGesture || e.touches.length>1) e.preventDefault();
 },{passive:false});
 // Desktop trackpads: two-finger scrolling pans the large board, while a
 // precision-trackpad pinch (reported as Ctrl+wheel by modern browsers) zooms
 // around the pointer instead of zooming the whole webpage.
 const viewport=boardViewport();
 viewport?.addEventListener("wheel",boardWheel,{passive:false});
 // Keep drawing coordinates locked to the board even while the viewport is
 // moving underneath the pointer. This makes trackpad pan genuinely non-modal:
 // you can keep the pen/eraser active and pan the board without ending the stroke.
 viewport?.addEventListener("scroll",refreshActiveDrawingGeometry,{passive:true});
 window.addEventListener("resize",()=>{
   resizeScratchCanvas();
   updateBoardZoomUI();
 },{passive:true});
 updateScratchUndo();
 updateFullscreenButton();
 updateQuestionToggleButton();
}
function canvasLogicalRect(){
 if(!scratchCanvas) return {width:BOARD_W,height:BOARD_H};
 return {width:scratchCanvas.clientWidth||BOARD_W,height:scratchCanvas.clientHeight||BOARD_H};
}
function resizeScratchCanvas(){
 if(!scratchCanvas) return;
 // Use the unscaled canvas dimensions. Pinch zoom is visual only, so zooming
 // never allocates a gigantic bitmap or makes drawing coordinates drift.
 const logical=canvasLogicalRect();
 if(logical.width<10 || logical.height<10) return;
 const dpr=Math.max(1,Math.min(window.devicePixelRatio||1,1.5));
 const w=Math.round(logical.width*dpr), h=Math.round(logical.height*dpr);
 if(scratchCanvas.width!==w || scratchCanvas.height!==h){
   scratchCanvas.width=w; scratchCanvas.height=h;
   scratchCtx=scratchCanvas.getContext("2d");
   scratchCtx.setTransform(dpr,0,0,dpr,0,0);
   renderScratch();
   if(drawing){
     activeCanvasRect=scratchCanvas.getBoundingClientRect();
     activeCanvasLogicalRect=canvasLogicalRect();
   }
 }
}
function boardViewport(){ return document.getElementById("canvasShell"); }
function refreshActiveDrawingGeometry(){
 if(!drawing || !scratchCanvas) return;
 activeCanvasRect=scratchCanvas.getBoundingClientRect();
 activeCanvasLogicalRect=canvasLogicalRect();
}
function boardStage(){ return scratchCanvas?.closest(".boardStage")||null; }
function boardScaleSurface(){ return scratchCanvas?.closest(".boardScaleSurface")||null; }
function clampBoardZoom(v){ return Math.max(MIN_BOARD_ZOOM,Math.min(MAX_BOARD_ZOOM,Number(v)||1)); }
function applyBoardZoomVisual(v){
 boardZoom=clampBoardZoom(v);
 const stage=boardStage(), surface=boardScaleSurface();
 if(stage) stage.style.transform=`scale(${boardZoom})`;
 if(surface){
   surface.style.width=`${BOARD_W*boardZoom}px`;
   surface.style.height=`${BOARD_H*boardZoom}px`;
 }
 updateBoardZoomUI();
}
function setBoardZoom(v,clientX,clientY){
 const viewport=boardViewport();
 const next=clampBoardZoom(v);
 if(!viewport || Math.abs(next-boardZoom)<.0001){ applyBoardZoomVisual(next); return; }
 const vr=viewport.getBoundingClientRect();
 const lx=Number.isFinite(clientX)?clientX-vr.left:vr.width/2;
 const ly=Number.isFinite(clientY)?clientY-vr.top:vr.height/2;
 const contentX=(viewport.scrollLeft+lx)/boardZoom;
 const contentY=(viewport.scrollTop+ly)/boardZoom;
 applyBoardZoomVisual(next);
 viewport.scrollLeft=Math.max(0,contentX*boardZoom-lx);
 viewport.scrollTop=Math.max(0,contentY*boardZoom-ly);
 refreshActiveDrawingGeometry();
}
function resetBoardView(){
 const viewport=boardViewport();
 applyBoardZoomVisual(1);
 if(viewport){ viewport.scrollLeft=0; viewport.scrollTop=0; }
}
function updateBoardZoomUI(){
 const btn=document.getElementById("resetViewBtn");
 if(btn){
   const pct=Math.round(boardZoom*100);
   btn.title=`Reset board view · ${pct}%`;
   btn.setAttribute("aria-label",`Reset board view, currently ${pct}% zoom`);
 }
}
function boardWheel(e){
 const viewport=boardViewport();
 if(!viewport) return;
 e.preventDefault();

 // Precision-trackpad pinch is exposed as a wheel event with Ctrl held in
 // Chromium/Firefox. Keep the point under the cursor fixed while scaling.
 if(e.ctrlKey){
   const limitedDelta=Math.max(-40,Math.min(40,e.deltaY));
   const factor=Math.exp(-limitedDelta*.012);
   setBoardZoom(boardZoom*factor,e.clientX,e.clientY);
   // Some precision trackpads also report lateral translation during a pinch.
   // Preserve that translation so zooming and panning can happen together.
   if(Math.abs(e.deltaX)>.01) viewport.scrollLeft+=e.deltaX;
   refreshActiveDrawingGeometry();
   return;
 }

 // Normal two-finger trackpad motion should feel like a native scrollable
 // canvas. Normalize line/page wheel modes for external mice as well.
 let scale=1;
 if(e.deltaMode===1) scale=16;
 else if(e.deltaMode===2) scale=Math.max(1,viewport.clientHeight);
 let dx=e.deltaX*scale;
 let dy=e.deltaY*scale;
 if(e.shiftKey && Math.abs(dx)<.01 && Math.abs(dy)>.01){ dx=dy; dy=0; }
 viewport.scrollLeft+=dx;
 viewport.scrollTop+=dy;
 refreshActiveDrawingGeometry();
}
function touchPair(){ return [...touchPointers.values()].slice(0,2); }
function cancelActiveStrokeForGesture(){
 if(!drawing || activeDrawingPointerType!=="touch") return;
 stopScratchSound();
 const strokes=getScratch();
 if(activeStroke && strokes[strokes.length-1]===activeStroke) strokes.pop();
 drawing=false; activeStroke=null; activeCanvasRect=null; activeCanvasLogicalRect=null;
 activeDrawingPointerId=null; activeDrawingPointerType=null;
 sessionScratch[currentScratchKey()]=strokes;
 updateScratchUndo();
 renderScratch();
}
function beginTouchGesture(){
 if(touchPointers.size<2) return;
 cancelActiveStrokeForGesture();
 if(panGesture) endPan();
 suppressTouchDrawingUntilClear=true;
 const viewport=boardViewport();
 const [a,b]=touchPair();
 if(!viewport || !a || !b) return;
 const mx=(a.x+b.x)/2, my=(a.y+b.y)/2;
 const dist=Math.max(1,Math.hypot(a.x-b.x,a.y-b.y));
 const vr=viewport.getBoundingClientRect();
 const lx=mx-vr.left, ly=my-vr.top;
 touchGesture={
   startZoom:boardZoom,startDist:dist,
   contentX:(viewport.scrollLeft+lx)/boardZoom,
   contentY:(viewport.scrollTop+ly)/boardZoom
 };
}
function updateTouchGesture(){
 if(!touchGesture || touchPointers.size<2) return;
 const viewport=boardViewport();
 const [a,b]=touchPair();
 if(!viewport || !a || !b) return;
 const mx=(a.x+b.x)/2, my=(a.y+b.y)/2;
 const dist=Math.max(1,Math.hypot(a.x-b.x,a.y-b.y));
 const next=clampBoardZoom(touchGesture.startZoom*(dist/touchGesture.startDist));
 applyBoardZoomVisual(next);
 const vr=viewport.getBoundingClientRect();
 const lx=mx-vr.left, ly=my-vr.top;
 viewport.scrollLeft=Math.max(0,touchGesture.contentX*boardZoom-lx);
 viewport.scrollTop=Math.max(0,touchGesture.contentY*boardZoom-ly);
}
function endTouchGesture(){ touchGesture=null; }
function hideEraserPreview(){
 if(eraserPreview) eraserPreview.classList.remove("visible");
}
function eraserDiameterForWidth(width){
 const base=Math.max(1,Math.min(8,Number(width)||3));
 return Math.max(18,base*6);
}
function updateEraserPreview(e){
 const wrap=document.getElementById("scratchWrap");
 if(!eraserPreview || !scratchCanvas || toolMode!=="eraser" || wrap?.classList.contains("panMode") || e?.pointerType==="touch"){
   hideEraserPreview();
   return;
 }
 const rect=(drawing && activeCanvasRect) ? activeCanvasRect : scratchCanvas.getBoundingClientRect();
 const logical=activeCanvasLogicalRect || canvasLogicalRect();
 if(!rect.width || !rect.height || !logical.width || !logical.height) return;
 const clientX=e.clientX-rect.left;
 const clientY=e.clientY-rect.top;
 if(clientX<0 || clientY<0 || clientX>rect.width || clientY>rect.height){
   hideEraserPreview();
   return;
 }
 // The preview lives inside the transformed boardStage, so its position must be
 // expressed in board-space coordinates rather than screen pixels. Otherwise
 // the circle drifts away from the real erase point whenever the board is zoomed.
 const x=(clientX/rect.width)*logical.width;
 const y=(clientY/rect.height)*logical.height;
 const size=eraserDiameterForWidth(penWidth);
 eraserPreview.style.width=`${size}px`;
 eraserPreview.style.height=`${size}px`;
 eraserPreview.style.left=`${x}px`;
 eraserPreview.style.top=`${y}px`;
 eraserPreview.classList.add("visible");
}

function setPanMode(force){
 const wrap=document.getElementById("scratchWrap");
 const btn=document.getElementById("panBtn");
 if(!wrap) return;
 const active=typeof force==="boolean" ? force : !wrap.classList.contains("panMode");
 wrap.classList.toggle("panMode",active);
 if(btn){
   btn.classList.toggle("active",active);
   btn.setAttribute("aria-pressed",String(active));
   btn.title=active ? "Drag mode on — click to return to drawing" : "Move board · trackpad two-finger pan · pinch zoom · Space+drag";
 }
 if(active){
   hideEraserPreview();
   document.querySelectorAll(".colorBtn,.customColorControl").forEach(x=>x.classList.remove("active"));
   document.getElementById("eraserBtn")?.classList.remove("active");
 }else{
   syncWhiteboardControls();
 }
}

function beginPan(e){
 const viewport=boardViewport();
 if(!viewport) return;
 e.preventDefault();
 panGesture={
   id:e.pointerId,
   x:e.clientX,
   y:e.clientY,
   left:viewport.scrollLeft,
   top:viewport.scrollTop
 };
 scratchCanvas.setPointerCapture?.(e.pointerId);
 scratchCanvas.classList.add("isPanning");
}

function movePan(e){
 const viewport=boardViewport();
 if(!viewport || !panGesture || panGesture.id!==e.pointerId) return;
 e.preventDefault();
 viewport.scrollLeft=panGesture.left-(e.clientX-panGesture.x);
 viewport.scrollTop=panGesture.top-(e.clientY-panGesture.y);
}

function endPan(e){
 if(!panGesture || (e && panGesture.id!==e.pointerId)) return;
 panGesture=null;
 scratchCanvas?.classList.remove("isPanning");
}

function pointerPoint(e,rect){
 const r=rect || activeCanvasRect || scratchCanvas.getBoundingClientRect();
 return {
   x:(e.clientX-r.left)/r.width,
   y:(e.clientY-r.top)/r.height,
   p:(e.pointerType==="pen" && e.pressure>0 ? e.pressure : .5)
 };
}
function prepareScratchContext(stroke){
 if(!scratchCtx) return;
 const erasing=stroke.mode==="eraser";
 scratchCtx.globalCompositeOperation=erasing?"destination-out":"source-over";
 scratchCtx.strokeStyle=erasing?"rgba(0,0,0,1)":(stroke.color||"#172033");
 scratchCtx.fillStyle=erasing?"rgba(0,0,0,1)":(stroke.color||"#172033");
 scratchCtx.lineCap="round";
 scratchCtx.lineJoin="round";
}
function drawScratchDot(stroke,point,rect){
 if(!scratchCtx || !point || !rect) return;
 prepareScratchContext(stroke);
 scratchCtx.beginPath();
 scratchCtx.arc(point.x*rect.width,point.y*rect.height,strokeWidth(stroke,point)/2,0,Math.PI*2);
 scratchCtx.fill();
}
function drawScratchSegment(stroke,from,to,rect){
 if(!scratchCtx || !from || !to || !rect) return;
 prepareScratchContext(stroke);
 scratchCtx.beginPath();
 scratchCtx.moveTo(from.x*rect.width,from.y*rect.height);
 scratchCtx.lineTo(to.x*rect.width,to.y*rect.height);
 scratchCtx.lineWidth=strokeWidth(stroke,to);
 scratchCtx.stroke();
}
function pointerDown(e){
 if(!scratchCanvas) return;
 updateEraserPreview(e);

 if(e.pointerType==="pen"){
   activePenPointerId=e.pointerId;
   // A palm may have touched the board a fraction of a second first. Prefer the
   // stylus and remove that unfinished touch stroke rather than leaving a mark.
   cancelActiveStrokeForGesture();
 }

 if(e.pointerType==="touch"){
   if(activePenPointerId!==null){ e.preventDefault(); return; }
   touchPointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
   scratchCanvas.setPointerCapture?.(e.pointerId);
   if(touchPointers.size>=2){
     e.preventDefault();
     beginTouchGesture();
     return;
   }
   if(stylusOnly || suppressTouchDrawingUntilClear){ e.preventDefault(); return; }
 }

 const wrap=document.getElementById("scratchWrap");
 const quickPan=(e.pointerType==="mouse" && e.button===1) || (e.pointerType!=="touch" && spacePanHeld);
 if(quickPan || wrap?.classList.contains("panMode")){
   beginPan(e);
   return;
 }
 e.preventDefault();
 scratchCanvas.setPointerCapture?.(e.pointerId);
 drawing=true;
 activeDrawingPointerId=e.pointerId;
 activeDrawingPointerType=e.pointerType;
 clearRedo();
 activeCanvasRect=scratchCanvas.getBoundingClientRect();
 activeCanvasLogicalRect=canvasLogicalRect();
 const firstPoint=pointerPoint(e,activeCanvasRect);
 activeStroke={mode:toolMode,color:penColor,width:penWidth,pts:[firstPoint]};
 startScratchSound(activeStroke.mode);
 const strokes=getScratch();
 strokes.push(activeStroke);
 sessionScratch[currentScratchKey()]=strokes;
 document.getElementById("scratchWrap")?.classList.add("hasInk");
 updateScratchUndo();
 drawScratchDot(activeStroke,firstPoint,activeCanvasLogicalRect);
}
function pointerMove(e){
 updateEraserPreview(e);
 if(e.pointerType==="touch" && touchPointers.has(e.pointerId)){
   touchPointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
   if(touchPointers.size>=2){
     if(!touchGesture) beginTouchGesture();
     e.preventDefault();
     updateTouchGesture();
     return;
   }
   if(touchGesture || suppressTouchDrawingUntilClear){ e.preventDefault(); return; }
 }
 if(panGesture){
   if(panGesture.id===e.pointerId) movePan(e);
   return;
 }
 if(!drawing || !activeStroke || activeDrawingPointerId!==e.pointerId) return;
 e.preventDefault();
 // Geometry is cached at stroke start and refreshed by scroll/zoom handlers.
 // Avoid forcing getBoundingClientRect() on every raw pointer event; that layout
 // read becomes expensive once a board contains a lot of handwriting.
 const rect=activeCanvasRect || scratchCanvas.getBoundingClientRect();
 activeCanvasRect=rect;
 const logical=activeCanvasLogicalRect || canvasLogicalRect();
 const coalesced=e.getCoalescedEvents ? e.getCoalescedEvents() : null;
 const events=coalesced && coalesced.length ? coalesced : [e];
 let prev=activeStroke.pts[activeStroke.pts.length-1];
 for(const ev of events){
   const next=pointerPoint(ev,rect);
   if(!prev){
     activeStroke.pts.push(next);
     prev=next;
     continue;
   }

   const dx=(next.x-prev.x)*logical.width;
   const dy=(next.y-prev.y)*logical.height;
   const dist=Math.hypot(dx,dy);
   // Keep tiny motion, but do not manufacture dozens of synthetic half-pixel
   // points. Coalesced pointer events already provide high-resolution input.
   if(dist<0.05) continue;
   activeStroke.pts.push(next);
   drawScratchSegment(activeStroke,prev,next,logical);
   prev=next;
 }
}
function compactStrokePoints(stroke,logical){
 if(!stroke?.pts || stroke.pts.length<3 || !logical) return;
 const pts=stroke.pts;
 const minGap=stroke.mode==="eraser"?0.8:0.35;
 const kept=[pts[0]];
 let last=pts[0];
 for(let i=1;i<pts.length-1;i++){
   const p=pts[i];
   const dx=(p.x-last.x)*logical.width;
   const dy=(p.y-last.y)*logical.height;
   if(Math.hypot(dx,dy)>=minGap){ kept.push(p); last=p; }
 }
 const end=pts[pts.length-1];
 if(end!==kept[kept.length-1]) kept.push(end);
 stroke.pts=kept;
}
function pointerUp(e){
 if(e.pointerType==="pen" && activePenPointerId===e.pointerId) activePenPointerId=null;
 if(e.pointerType==="touch"){
   touchPointers.delete(e.pointerId);
   if(touchPointers.size<2) endTouchGesture();
   if(touchPointers.size===0) suppressTouchDrawingUntilClear=false;
 }
 if(panGesture && panGesture.id===e.pointerId){
   endPan(e);
   return;
 }
 if(!drawing || activeDrawingPointerId!==e.pointerId) return;
 e.preventDefault();
 stopScratchSound();
 const finishedStroke=activeStroke;
 const finishedLogical=activeCanvasLogicalRect || canvasLogicalRect();
 drawing=false;
 activeStroke=null;
 activeCanvasRect=null;
 activeCanvasLogicalRect=null;
 activeDrawingPointerId=null;
 activeDrawingPointerType=null;
 // The stroke has already been painted incrementally. Replaying the entire board
 // after every pen lift made each new word slower as the board filled up.
 // Keep the pixels in place and only compact the stored vector points for future
 // undo/redo or resize redraws.
 compactStrokePoints(finishedStroke,finishedLogical);
 updateScratchUndo();
}
function strokeWidth(stroke,point){
 const base=Number(stroke.width)||3;
 if(stroke.mode==="eraser") return eraserDiameterForWidth(base);
 const pressure=point?.p ?? .5;
 return base*(.7 + pressure*.8);
}
function renderScratch(){
 if(!scratchCanvas || !scratchCtx) return;
 const rect=canvasLogicalRect();
 scratchCtx.clearRect(0,0,rect.width,rect.height);
 const strokes=getScratch();
 document.getElementById("scratchWrap")?.classList.toggle("hasInk",strokes.length>0);
 scratchCtx.lineCap="round"; scratchCtx.lineJoin="round";
 for(const s of strokes){
   if(!s.pts || !s.pts.length) continue;
   scratchCtx.save();
   if(s.mode==="eraser"){
     scratchCtx.globalCompositeOperation="destination-out";
     scratchCtx.strokeStyle="rgba(0,0,0,1)";
   }else{
     scratchCtx.globalCompositeOperation="source-over";
     scratchCtx.strokeStyle=s.color||"#172033";
   }
   const pts=s.pts;
   const first=pts[0];
   scratchCtx.beginPath();
   scratchCtx.arc(first.x*rect.width,first.y*rect.height,strokeWidth(s,first)/2,0,Math.PI*2);
   scratchCtx.fillStyle=s.mode==="eraser"?"rgba(0,0,0,1)":(s.color||"#172033");
   scratchCtx.fill();
   if(pts.length===1){ scratchCtx.restore(); continue; }

   // Quadratic midpoint interpolation gives completed handwriting a gentle
   // anti-jagged pass. The raw/coalesced points are preserved, so accuracy and
   // tiny movements are not thrown away.
   if(pts.length===2){
     const p=pts[1];
     scratchCtx.beginPath();
     scratchCtx.moveTo(first.x*rect.width,first.y*rect.height);
     scratchCtx.lineTo(p.x*rect.width,p.y*rect.height);
     scratchCtx.lineWidth=strokeWidth(s,p);
     scratchCtx.stroke();
   }else{
     let prevMid={x:(pts[0].x+pts[1].x)/2,y:(pts[0].y+pts[1].y)/2};
     scratchCtx.beginPath();
     scratchCtx.moveTo(pts[0].x*rect.width,pts[0].y*rect.height);
     scratchCtx.lineTo(prevMid.x*rect.width,prevMid.y*rect.height);
     scratchCtx.lineWidth=strokeWidth(s,pts[1]);
     scratchCtx.stroke();
     for(let i=1;i<pts.length-1;i++){
       const p=pts[i], next=pts[i+1];
       const mid={x:(p.x+next.x)/2,y:(p.y+next.y)/2};
       scratchCtx.beginPath();
       scratchCtx.moveTo(prevMid.x*rect.width,prevMid.y*rect.height);
       scratchCtx.quadraticCurveTo(p.x*rect.width,p.y*rect.height,mid.x*rect.width,mid.y*rect.height);
       scratchCtx.lineWidth=strokeWidth(s,p);
       scratchCtx.stroke();
       prevMid=mid;
     }
     const last=pts[pts.length-1];
     scratchCtx.beginPath();
     scratchCtx.moveTo(prevMid.x*rect.width,prevMid.y*rect.height);
     scratchCtx.lineTo(last.x*rect.width,last.y*rect.height);
     scratchCtx.lineWidth=strokeWidth(s,last);
     scratchCtx.stroke();
   }
   scratchCtx.restore();
 }
}
function syncWhiteboardControls(){
 const wrap=document.getElementById("scratchWrap");
 const panning=!!wrap?.classList.contains("panMode");
 const presets=["#172033","#2f62d0","#d44855","#21845e","#7651b8","#d77b28"];
 document.querySelectorAll(".colorBtn,.customColorControl").forEach(x=>x.classList.remove("active"));
 if(toolMode==="pen" && !panning){
   const preset=document.querySelector(`.colorBtn[data-color="${penColor.toLowerCase()}"]`);
   if(preset) preset.classList.add("active");
   else document.querySelector(".customColorControl")?.classList.add("active");
 }
 const picker=document.querySelector(".customColorPicker");
 if(picker && !presets.includes(penColor.toLowerCase())) picker.value=penColor;
 const range=document.querySelector(".widthRange");
 if(range) range.value=String(penWidth);
 const widthNum=document.getElementById("widthNum");
 if(widthNum) widthNum.textContent=String(penWidth);
 const stylusBtn=document.getElementById("stylusOnlyBtn");
 if(stylusBtn){
   stylusBtn.classList.toggle("active",stylusOnly);
   stylusBtn.setAttribute("aria-pressed",String(stylusOnly));
   stylusBtn.title=stylusOnly?"Stylus-only mode on — fingers only pan/zoom":"Stylus-only mode — ignore finger ink";
 }
 const eraserBtn=document.getElementById("eraserBtn");
 if(eraserBtn) eraserBtn.classList.toggle("active",toolMode==="eraser" && !temporaryEraserState);
}
function chooseColor(color,btn){
 penColor=String(color||"#172033").toLowerCase(); toolMode="pen"; setPanMode(false);
 document.getElementById("scratchWrap")?.classList.remove("eraserMode");
 hideEraserPreview();
 saveWhiteboardPrefs();
 syncWhiteboardControls();
 btn?.classList.add("active");
}
function presetColorTap(color,btn){
 const now=Date.now();
 if(lastPresetTap.color===color && now-lastPresetTap.time<360){
   lastPresetTap={color:null,time:0};
   openColorPickerFrom(color);
   return;
 }
 lastPresetTap={color,time:now};
 chooseColor(color,btn);
}
function openColorPickerFrom(color){
 const picker=document.querySelector(".customColorPicker");
 if(!picker) return;
 picker.value=color;
 try{
   if(typeof picker.showPicker==="function") picker.showPicker();
   else picker.click();
 }catch(e){ picker.click(); }
}
function toggleStylusOnly(){
 stylusOnly=!stylusOnly;
 saveWhiteboardPrefs();
 syncWhiteboardControls();
}
function setEraser(){
 toolMode="eraser"; setPanMode(false);
 document.getElementById("scratchWrap")?.classList.add("eraserMode");
 hideEraserPreview();
 syncWhiteboardControls();
 document.getElementById("eraserBtn")?.classList.add("active");
}
function beginTemporaryEraser(){
 if(temporaryEraserState || toolMode==="eraser") return;
 const wrap=document.getElementById("scratchWrap");
 temporaryEraserState={toolMode,wasPan:!!wrap?.classList.contains("panMode")};
 if(temporaryEraserState.wasPan) setPanMode(false);
 toolMode="eraser";
 wrap?.classList.add("eraserMode");
 hideEraserPreview();
 syncWhiteboardControls();
 document.getElementById("eraserBtn")?.classList.add("active");
}
function endTemporaryEraser(){
 if(!temporaryEraserState) return;
 const prior=temporaryEraserState;
 temporaryEraserState=null;
 toolMode=prior.toolMode||"pen";
 const wrap=document.getElementById("scratchWrap");
 wrap?.classList.toggle("eraserMode",toolMode==="eraser");
 if(prior.wasPan) setPanMode(true);
 else syncWhiteboardControls();
 hideEraserPreview();
}
function eraserPressStart(e){
 clearTimeout(eraserHoldTimer);
 eraserHoldWasLong=false;
 eraserHoldTimer=setTimeout(()=>{
   eraserHoldWasLong=true;
   suppressNextEraserClick=true;
   setTimeout(()=>{ suppressNextEraserClick=false; },700);
   beginTemporaryEraser();
   try{ navigator.vibrate?.(12); }catch(err){}
 },360);
}
function eraserPressEnd(e){
 clearTimeout(eraserHoldTimer);
 eraserHoldTimer=null;
 if(eraserHoldWasLong) endTemporaryEraser();
}
function eraserTap(e){
 if(suppressNextEraserClick){
   suppressNextEraserClick=false;
   e?.preventDefault?.();
   return;
 }
 setEraser();
}
function setPenWidth(v){
 penWidth=Math.max(1,Math.min(8,Number(v)||3));
 saveWhiteboardPrefs();
 syncWhiteboardControls();
 if(eraserPreview?.classList.contains("visible")){
   const size=eraserDiameterForWidth(penWidth);
   eraserPreview.style.width=`${size}px`;
   eraserPreview.style.height=`${size}px`;
 }
}
function undoScratch(){
 const k=redoKey();
 const strokes=getScratch();

 // If the most recent action was "Clear board", restore the full snapshot.
 if(!strokes.length && Array.isArray(clearUndoSnapshots[k]) && clearUndoSnapshots[k].length){
   sessionScratch[k]=clearUndoSnapshots[k];
   redoStacks[k]=[{__clearAction:true}];
   delete clearUndoSnapshots[k];
   updateScratchUndo();
   renderScratch();
   return;
 }

 if(!strokes.length) return;
 const removed=strokes.pop();
 getRedoStack().push(removed);
 setScratch(strokes);
 renderScratch();
}
function redoScratch(){
 const k=redoKey();
 const redo=getRedoStack();
 if(!redo.length) return;
 const action=redo.pop();

 // Redo a board clear after it was undone.
 if(action && action.__clearAction){
   clearUndoSnapshots[k]=getScratch().slice();
   setScratch([]);
   renderScratch();
   return;
 }

 const strokes=getScratch();
 strokes.push(action);
 setScratch(strokes);
 renderScratch();
}
function clearScratch(){
 const k=redoKey();
 const strokes=getScratch();
 if(!strokes.length) return;

 // Save the complete board as one undoable action, then clear immediately.
 clearUndoSnapshots[k]=strokes.slice();
 redoStacks[k]=[];
 setScratch([]);
 renderScratch();
}
function updateScratchUndo(){
 const u=document.getElementById("undoBtn");
 const r=document.getElementById("redoBtn");
 const k=redoKey();
 const canUndo=getScratch().length>0 || (Array.isArray(clearUndoSnapshots[k]) && clearUndoSnapshots[k].length>0);
 if(u) u.disabled=!canUndo;
 if(r) r.disabled=getRedoStack().length===0;
}
function whiteboardIcon(name){
 const icons={
   eraser:`<path d="M7.5 20.5 3.5 16.5a2.5 2.5 0 0 1 0-3.5l8.6-8.6a2.5 2.5 0 0 1 3.5 0l4 4a2.5 2.5 0 0 1 0 3.5l-8.6 8.6Z"/><path d="m9 9 6 6"/><path d="M11 20.5h9.5"/>`,
   undo:`<path d="m9 7-5 5 5 5"/><path d="M4 12h9a6 6 0 0 1 6 6"/>`,
   redo:`<path d="m15 7 5 5-5 5"/><path d="M20 12h-9a6 6 0 0 0-6 6"/>`,
   trash:`<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="m19 6-1 14H6L5 6"/><path d="M10 11v5M14 11v5"/>`,
   drag:`<path d="M12 2v20M2 12h20"/><path d="m8 6 4-4 4 4M8 18l4 4 4-4M6 8l-4 4 4 4M18 8l4 4-4 4"/>`,
   stylus:`<path d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10Z"/><path d="m13.8 7.7 2.5 2.5"/><path d="M4 20h5"/>`,
   reset:`<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>`,
   question:`<circle cx="12" cy="12" r="9"/><path d="M9.8 9a2.4 2.4 0 0 1 4.6 1c0 1.8-2.4 2-2.4 3.7"/><path d="M12 17h.01"/>`,
   fullscreen:`<path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/>`,
   fullscreenExit:`<path d="M3 8h5V3M21 8h-5V3M3 16h5v5M21 16h-5v5"/>`
 };
 return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]||""}</svg>`;
}
function updateFullscreenButton(){
 const wrap=document.getElementById("scratchWrap");
 const btn=document.getElementById("fullscreenBtn");
 if(!btn) return;
 const active=!!wrap?.classList.contains("fsMode");
 btn.innerHTML=whiteboardIcon(active?"fullscreenExit":"fullscreen");
 btn.setAttribute("aria-pressed",String(active));
 btn.setAttribute("aria-label",active?"Exit fullscreen":"Fullscreen");
 btn.title=active?"Exit fullscreen (F)":"Fullscreen (F)";
}
function updateQuestionToggleButton(){
 const wrap=document.getElementById("scratchWrap");
 const btn=document.getElementById("questionToggleBtn");
 if(!btn) return;
 const open=!!wrap?.classList.contains("showFsQuestion");
 btn.classList.toggle("active",open);
 btn.setAttribute("aria-pressed",String(open));
 btn.title=open?"Hide question/reference":"Show question/reference";
}
function toggleFullscreenQuestion(){
 const wrap=document.getElementById("scratchWrap");
 if(!wrap) return;
 wrap.classList.toggle("showFsQuestion");
 updateQuestionToggleButton();
}
function dockScratchFullscreen(wrap){
 if(!wrap || scratchFullscreenHome || wrap.parentNode===document.body) return;
 scratchFullscreenHome={parent:wrap.parentNode,next:wrap.nextSibling};
 document.body.appendChild(wrap);
}
function restoreScratchFullscreenHome(wrap){
 const home=scratchFullscreenHome;
 scratchFullscreenHome=null;
 if(!wrap || !home || !home.parent?.isConnected) return;
 if(home.next && home.next.parentNode===home.parent) home.parent.insertBefore(wrap,home.next);
 else home.parent.appendChild(wrap);
}
async function closeScratchFullscreen(){
 const wrap=document.getElementById("scratchWrap");
 if(!wrap) return;
 if(document.fullscreenElement){
   try{ await document.exitFullscreen?.(); }catch(e){}
 }
 wrap.classList.remove("fsMode","showFsQuestion");
 document.body.classList.remove("scratchFullscreen");
 restoreScratchFullscreenHome(wrap);
 updateFullscreenButton();
 updateQuestionToggleButton();
 setTimeout(()=>{resizeScratchCanvas();renderScratch();},80);
}
async function toggleScratchFullscreen(){
 const wrap=document.getElementById("scratchWrap");
 if(!wrap) return;
 const entering=!wrap.classList.contains("fsMode");
 if(!entering){
   await closeScratchFullscreen();
   return;
 }
 // Move the board directly under <body> before entering fullscreen. On iOS/Safari,
 // fixed elements can otherwise stay trapped inside a transformed lesson card.
 dockScratchFullscreen(wrap);
 wrap.classList.add("fsMode");
 wrap.classList.remove("showFsQuestion");
 document.body.classList.add("scratchFullscreen");
 updateFullscreenButton();
 updateQuestionToggleButton();
 try{ await wrap.requestFullscreen?.(); }catch(e){}
 queueMathTypeset(wrap);
 setTimeout(()=>{resizeScratchCanvas();renderScratch();},80);
}
document.addEventListener("fullscreenchange",()=>{
 const wrap=document.getElementById("scratchWrap");
 if(wrap && !document.fullscreenElement && wrap.classList.contains("fsMode")){
   wrap.classList.remove("fsMode","showFsQuestion");
   document.body.classList.remove("scratchFullscreen");
   restoreScratchFullscreenHome(wrap);
   updateFullscreenButton();
   updateQuestionToggleButton();
   setTimeout(()=>{resizeScratchCanvas();renderScratch();},50);
 }else{
   updateFullscreenButton();
   updateQuestionToggleButton();
 }
});

document.addEventListener("keydown",(e)=>{
  const canvas=document.getElementById("scratchCanvas");
  const wrap=document.getElementById("scratchWrap");

  if(e.key==="Escape" && document.getElementById("notesPanel")?.classList.contains("notesExpanded")){
    e.preventDefault();
    toggleNotesExpanded(false);
    return;
  }

  if(e.key==="Escape" && wrap && wrap.classList.contains("fsMode")){
    e.preventDefault();
    closeScratchFullscreen();
    return;
  }

  if(!canvas) return;

  const target=e.target;
  const typing=target && (target.tagName==="INPUT" || target.tagName==="TEXTAREA" || target.tagName==="SELECT" || target.isContentEditable);
  const key=e.key.toLowerCase();

  // Familiar desktop-canvas shortcut: while the pointer is over the board,
  // hold Space and drag to pan without switching away from the pen/eraser.
  if(!typing && e.code==="Space" && !e.ctrlKey && !e.metaKey && !e.altKey && wrap && (wrap.classList.contains("fsMode") || wrap.matches(":hover"))){
    e.preventDefault();
    spacePanHeld=true;
    wrap.classList.add("spacePanMode");
    hideEraserPreview();
    return;
  }

  // Hold E for a momentary eraser; releasing E restores the previous tool.
  if(!typing && !e.ctrlKey && !e.metaKey && !e.altKey && key==="e"){
    e.preventDefault();
    beginTemporaryEraser();
    return;
  }

  // F toggles the active whiteboard fullscreen without interfering with typing or browser shortcuts.
  if(!typing && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && key==="f" && wrap){
    e.preventDefault();
    void toggleScratchFullscreen();
    return;
  }

  const mod=e.ctrlKey || e.metaKey;
  if(!mod) return;

  // Ctrl/Cmd+Z = undo; Cmd/Ctrl+Shift+Z = redo.
  if(key==="z"){
    e.preventDefault();
    if(e.shiftKey) redoScratch();
    else undoScratch();
    return;
  }

  // Ctrl/Cmd+Y = redo.
  if(key==="y"){
    e.preventDefault();
    redoScratch();
  }
});
document.addEventListener("keyup",(e)=>{
 const target=e.target;
 const typing=target && (target.tagName==="INPUT" || target.tagName==="TEXTAREA" || target.tagName==="SELECT" || target.isContentEditable);
 if(e.code==="Space"){
   spacePanHeld=false;
   document.getElementById("scratchWrap")?.classList.remove("spacePanMode");
 }
 if(!typing && e.key.toLowerCase()==="e") endTemporaryEraser();
});
window.addEventListener("blur",()=>{
 spacePanHeld=false;
 document.getElementById("scratchWrap")?.classList.remove("spacePanMode");
 endPan();
});

