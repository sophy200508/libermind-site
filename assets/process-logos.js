/* Liber'Mind — dessins des étapes (repris de l'accueil d'origine) */
function drawGlowC(ctx, cx, cy, r, color) {
  const g = ctx.createRadialGradient(cx,cy,0,cx,cy,r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(8,6,15,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.fill();
}

// Logo 1: Appel découverte — bulles de conversation
(function(){
  const c = document.getElementById('logo1');
  if(!c) return;
  const ctx = c.getContext('2d');
  const S=110, cx=55, cy=55;
  ctx.fillStyle='#08060f'; ctx.fillRect(0,0,S,S);
  drawGlowC(ctx,cx,cy,50,'rgba(109,40,217,0.3)');
  // Bubble 1
  ctx.fillStyle='#1a0a3a'; ctx.strokeStyle='rgba(168,85,247,0.9)'; ctx.lineWidth=1.5;
  ctx.beginPath(); ctx.roundRect(10,22,46,30,5); ctx.fill(); ctx.stroke();
  ctx.fillStyle='#1a0a3a';
  ctx.beginPath(); ctx.moveTo(20,52); ctx.lineTo(14,62); ctx.lineTo(30,52); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='rgba(168,85,247,0.9)'; ctx.lineWidth=1.5;
  ctx.beginPath(); ctx.moveTo(20,52); ctx.lineTo(14,62); ctx.lineTo(30,52); ctx.stroke();
  [[16,32,20],[16,39,14]].forEach(([x,y,w])=>{
    ctx.fillStyle='rgba(168,85,247,0.4)'; ctx.beginPath(); ctx.roundRect(x,y,w,4,2); ctx.fill();
  });
  // Bubble 2
  ctx.fillStyle='#2a0a5a'; ctx.strokeStyle='rgba(192,132,252,0.9)'; ctx.lineWidth=1.5;
  ctx.beginPath(); ctx.roundRect(54,40,46,30,5); ctx.fill(); ctx.stroke();
  ctx.fillStyle='#2a0a5a';
  ctx.beginPath(); ctx.moveTo(90,40); ctx.lineTo(96,30); ctx.lineTo(80,40); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='rgba(192,132,252,0.9)'; ctx.lineWidth=1.5;
  ctx.beginPath(); ctx.moveTo(90,40); ctx.lineTo(96,30); ctx.lineTo(80,40); ctx.stroke();
  [[60,50,20],[60,57,14]].forEach(([x,y,w])=>{
    ctx.fillStyle='rgba(192,132,252,0.4)'; ctx.beginPath(); ctx.roundRect(x,y,w,4,2); ctx.fill();
  });
  // Rings
  ctx.strokeStyle='rgba(124,58,237,0.12)'; ctx.lineWidth=0.5;
  [38,46,54].forEach(r=>{ ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.stroke(); });
})();

// Logo 2: Automatisation — engrenages
(function(){
  const c = document.getElementById('logo2');
  if(!c) return;
  const ctx = c.getContext('2d');
  const S=110, cx=55, cy=55;
  ctx.fillStyle='#08060f'; ctx.fillRect(0,0,S,S);
  drawGlowC(ctx,cx,cy,52,'rgba(109,40,217,0.3)');
  function drawGear(gcx,gcy,outerR,innerR,teeth,fill,stroke){
    const step=(Math.PI*2)/teeth;
    ctx.fillStyle=fill; ctx.strokeStyle=stroke; ctx.lineWidth=1.2;
    ctx.beginPath();
    for(let i=0;i<teeth;i++){
      const a1=i*step-step*0.35, a2=i*step+step*0.35, a3=i*step+step*0.5, a4=(i+1)*step-step*0.5;
      ctx.lineTo(Math.cos(a1)*outerR+gcx, Math.sin(a1)*outerR+gcy);
      ctx.lineTo(Math.cos(a2)*outerR+gcx, Math.sin(a2)*outerR+gcy);
      ctx.lineTo(Math.cos(a3)*innerR+gcx, Math.sin(a3)*innerR+gcy);
      ctx.lineTo(Math.cos(a4)*innerR+gcx, Math.sin(a4)*innerR+gcy);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle='#08060f';
    ctx.beginPath(); ctx.arc(gcx,gcy,innerR*0.5,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle=stroke; ctx.lineWidth=0.8;
    ctx.beginPath(); ctx.arc(gcx,gcy,innerR*0.5,0,Math.PI*2); ctx.stroke();
    ctx.fillStyle=stroke; ctx.beginPath(); ctx.arc(gcx,gcy,2.5,0,Math.PI*2); ctx.fill();
  }
  drawGlowC(ctx,cx,cy,34,'rgba(124,58,237,0.3)');
  drawGear(cx,cy,22,16,14,'#1e0c3c','rgba(168,85,247,0.9)');
  drawGear(cx-28,cy-22,14,10,10,'#140830','rgba(124,58,237,0.8)');
  drawGear(cx+28,cy-18,11,8,8,'#140830','rgba(192,132,252,0.8)');
  drawGear(cx,cy+30,12,9,9,'#140830','rgba(124,58,237,0.7)');
  drawGear(cx-25,cy+22,10,7,7,'#140830','rgba(168,85,247,0.6)');
  ctx.strokeStyle='rgba(124,58,237,0.1)'; ctx.lineWidth=0.5;
  [44,50].forEach(r=>{ ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.stroke(); });
  ctx.fillStyle='#a855f7'; ctx.font='bold 11px Arial'; ctx.textAlign='center';
  ctx.fillText('⚡',cx,cy+4); ctx.textAlign='left';
})();

// Logo 3: Gain de temps — horloge
(function(){
  const c = document.getElementById('logo3');
  if(!c) return;
  const ctx = c.getContext('2d');
  const S=110, cx=55, cy=55, r=38;
  ctx.fillStyle='#08060f'; ctx.fillRect(0,0,S,S);
  drawGlowC(ctx,cx,cy,52,'rgba(109,40,217,0.28)');
  [44,48,52].forEach(r2=>{
    ctx.strokeStyle='rgba(124,58,237,0.12)'; ctx.lineWidth=0.5;
    ctx.beginPath(); ctx.arc(cx,cy,r2,0,Math.PI*2); ctx.stroke();
  });
  ctx.fillStyle='#0d0820'; ctx.strokeStyle='rgba(168,85,247,0.85)'; ctx.lineWidth=2;
  ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle='rgba(124,58,237,0.3)'; ctx.lineWidth=0.8;
  ctx.beginPath(); ctx.arc(cx,cy,r-5,0,Math.PI*2); ctx.stroke();
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6-Math.PI/2, isMain=i%3===0;
    const r1=isMain?r-7:r-6, r2=isMain?r-2:r-4;
    ctx.strokeStyle=isMain?'rgba(168,85,247,1)':'rgba(124,58,237,0.5)';
    ctx.lineWidth=isMain?1.5:0.8; ctx.lineCap='round';
    ctx.beginPath();
    ctx.moveTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);
    ctx.lineTo(cx+Math.cos(a)*r2,cy+Math.sin(a)*r2);
    ctx.stroke();
  }
  ctx.strokeStyle='rgba(168,85,247,0.6)'; ctx.lineWidth=3; ctx.lineCap='round';
  ctx.beginPath(); ctx.arc(cx,cy,r-9,-Math.PI/2,Math.PI,false); ctx.stroke();
  const ha=-Math.PI/2+Math.PI/3.5;
  ctx.strokeStyle='#a855f7'; ctx.lineWidth=2.5; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+Math.cos(ha)*20,cy+Math.sin(ha)*20); ctx.stroke();
  const ma=-Math.PI/2+Math.PI/6;
  ctx.strokeStyle='#c084fc'; ctx.lineWidth=1.8;
  ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+Math.cos(ma)*28,cy+Math.sin(ma)*28); ctx.stroke();
  const sa=-Math.PI/2+Math.PI*0.8;
  ctx.strokeStyle='rgba(255,180,80,0.9)'; ctx.lineWidth=1;
  ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+Math.cos(sa)*31,cy+Math.sin(sa)*31); ctx.stroke();
  ctx.fillStyle='#7c3aed'; ctx.beginPath(); ctx.arc(cx,cy,4,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#c084fc'; ctx.beginPath(); ctx.arc(cx,cy,2,0,Math.PI*2); ctx.fill();
})();
