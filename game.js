const canvas=document.getElementById('gameCanvas');
const ctx=canvas.getContext('2d');
const scoreEl=document.getElementById('score');
const bestEl=document.getElementById('best');
const livesEl=document.getElementById('lives');
const startBtn=document.getElementById('startBtn');
const pauseBtn=document.getElementById('pauseBtn');
const resetBtn=document.getElementById('resetBtn');
document.getElementById('year').textContent=new Date().getFullYear();

let state={running:false,paused:false,score:0,lives:3,best:localStorage.getItem('sky_best')||0};
bestEl.textContent=state.best;
let player={x:canvas.width/2,y:canvas.height-20,w:60,h:10};
let items=[];let t=0;

function drawPlayer(){ctx.fillStyle='#4f7cff';ctx.fillRect(player.x-player.w/2,player.y,player.w,player.h);}
function drawItem(it){ctx.fillStyle=it.kind==='star'?'#ffd166':'#ff2c6c';ctx.beginPath();ctx.arc(it.x,it.y,it.size,0,Math.PI*2);ctx.fill();}
function update(){
 if(!state.running||state.paused) return;
 t++;
 ctx.clearRect(0,0,canvas.width,canvas.height);
 // move player
 if(keys.left) player.x-=5;
 if(keys.right) player.x+=5;
 player.x=Math.max(player.w/2,Math.min(canvas.width-player.w/2,player.x));
 // spawn
 if(t%40===0){items.push({x:Math.random()*canvas.width,y:0,vy:2+Math.random()*2,size:10,kind:Math.random()<0.8?'star':'bomb'});}
 // update items
 for(let i=items.length-1;i>=0;i--){
  let it=items[i];it.y+=it.vy;
  if(it.y>canvas.height){items.splice(i,1);continue;}
  if(it.y+it.size>player.y && Math.abs(it.x-player.x)<player.w/2){
    if(it.kind==='star'){state.score+=10;}else{state.lives--;if(state.lives<=0) gameOver();}
    items.splice(i,1);
  }
 }
 // draw
 drawPlayer();items.forEach(drawItem);
 scoreEl.textContent=state.score;livesEl.textContent=state.lives;
 requestAnimationFrame(update);
}
function start(){state.running=true;state.paused=false;state.score=0;state.lives=3;items=[];update();}
function togglePause(){if(state.running) state.paused=!state.paused;if(!state.paused) update();}
function reset(){state.running=false;items=[];ctx.clearRect(0,0,canvas.width,canvas.height);scoreEl.textContent=0;livesEl.textContent=3;}
function gameOver(){state.running=false;state.best=Math.max(state.best,state.score);localStorage.setItem('sky_best',state.best);bestEl.textContent=state.best;}
const keys={left:false,right:false};
window.addEventListener('keydown',e=>{if(e.code==='ArrowLeft'||e.code==='KeyA')keys.left=true;if(e.code==='ArrowRight'||e.code==='KeyD')keys.right=true;if(e.code==='Space')togglePause();});
window.addEventListener('keyup',e=>{if(e.code==='ArrowLeft'||e.code==='KeyA')keys.left=false;if(e.code==='ArrowRight'||e.code==='KeyD')keys.right=false;});
startBtn.onclick=start;pauseBtn.onclick=togglePause;resetBtn.onclick=reset;
