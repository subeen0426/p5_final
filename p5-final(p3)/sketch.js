let autoBlink = true;
let neonOn = false;
let headTilt = 0;
let demo = false;
let demoStart = 0;

function setup(){
  createCanvas(600, 400);
  frameRate(60);
}

function draw(){
  background(255);
  const t = frameCount / 60.0;

  if (demo){
    const dt = (frameCount - demoStart) / 60.0;
    headTilt = sin(dt * 2.2) * PI/40;
    neonOn = (sin(dt*1.3) > 0.6);
    autoBlink = true;
    if (dt >= 10){
      demo = false;
      neonOn = false;
      headTilt = 0;
      autoBlink = true;
    }
  }

  drawSakuraAnim(t, 48); // 벚꽃 애니메이션

  push();
  translate(width/2, height/2);
  rotate(headTilt);
  translate(-width/2, -height/2);
  drawCaricature();
  pop();

  if (neonOn){
    push();
    noFill();
    stroke(255, 60, 180, 50); strokeWeight(10);
    ellipse(width*0.5, height*0.48, 230, 270);
    stroke(60, 240, 220, 40); strokeWeight(6);
    ellipse(width*0.5, height*0.48, 250, 290);
    pop();
  }

  push();
  noStroke(); fill(0, 80);
  textSize(12);
  textAlign(LEFT, BOTTOM);
  text("[마우스] 눈동자 추적 / 클릭: 볼터치+웃음\n[←/→] 머리 기울기  [B] 네온  [SPACE] 깜박임  [D] 데모  [G] 10초 GIF 저장", 12, height-12);
  pop();
}

function keyPressed(){
  if (keyCode === LEFT_ARROW)  headTilt -= PI/80;
  if (keyCode === RIGHT_ARROW) headTilt += PI/80;
  if (key === ' ') autoBlink = !autoBlink;
  if (key === 'B' || key === 'b') neonOn = !neonOn;
  if (key === 'D' || key === 'd'){ demo = true; demoStart = frameCount; }
  if (key === 'G' || key === 'g'){
    if (typeof saveGif === 'function'){ saveGif('spring_caricature_soju', 10); }
  }
}

// ================== 캐리커쳐 ==================
function drawCaricature(){
  const skin = color(250, 236, 230);
  const blushBase = color(255, 150, 170, 120);
  const blushActive = color(255, 120, 150, 170);
  const hair = color(30, 28, 40);
  const hairShadow = color(18, 16, 26, 140);
  const lipTop = color(220, 70, 80);
  const lipBot = color(200, 60, 75);
  const eyeWhite = color(255);
  const irisCol = color(90, 60, 40);
  const pupilCol = color(20);
  const cloth = color(255, 182, 193);
  const clothDark = color(240, 160, 180);

  const cx = width*0.5;
  const cy = height*0.48;

  const blinkPhase = (autoBlink ? (0.5 - 0.5*cos((frameCount%180)/180*PI*2)) : 0);
  const smileK = mouseIsPressed ? 1 : 0.55;
  const blushCol = mouseIsPressed ? blushActive : blushBase;

  function eyeOffset(ex, ey){
    const dx = mouseX - ex, dy = mouseY - ey;
    const len = sqrt(dx*dx + dy*dy) || 1;
    const m = min(6, len*0.15);
    return {ox: dx/len * m, oy: dy/len * m};
  }

  // 뒷머리
  noStroke();
  fill(hair);
  ellipse(cx, cy-30, 260, 230);
  rect(cx-150, cy-20, 60, 210, 20);
  rect(cx+90,  cy-20, 60, 210, 20);

  // 목/어깨
  fill(skin);
  rect(cx-26, cy+70, 52, 46, 8);

  // 옷
  fill(cloth);
  rect(cx-160, cy+110, 320, 80, 16);
  fill(clothDark);
  rect(cx-160, cy+150, 320, 60, 16);

  // 얼굴
  fill(skin);
  ellipse(cx, cy, 210, 250);
  ellipse(cx-110, cy+10, 26, 40);
  ellipse(cx+110, cy+10, 26, 40);

  // 헤어라인
  noFill(); stroke(hairShadow); strokeWeight(2);
  arc(cx, cy-78, 200, 130, PI, TWO_PI);

  // 볼터치
  noStroke(); fill(blushCol);
  ellipse(cx-55, cy+25, 46, 28);
  ellipse(cx+55, cy+25, 46, 28);

  // 눈
  const eyeY = cy-18, eyeW = 60, eyeH = 28 * (1 - 0.85*blinkPhase);
  fill(eyeWhite);
  ellipse(cx-54, eyeY, eyeW, eyeH);
  ellipse(cx+54, eyeY, eyeW, eyeH);
  const L = eyeOffset(cx-54, eyeY);
  const R = eyeOffset(cx+54, eyeY);
  fill(irisCol);
  ellipse(cx-54 + L.ox, eyeY + L.oy, 26, 26);
  ellipse(cx+54 + R.ox, eyeY + R.oy, 26, 26);
  fill(pupilCol);
  circle(cx-54 + L.ox, eyeY + L.oy, 12);
  circle(cx+54 + R.ox, eyeY + R.oy, 12);
  fill(255,255,255,220);
  circle(cx-48 + L.ox, eyeY-6 + L.oy, 5);
  circle(cx+60 + R.ox, eyeY-6 + R.oy, 5);
  noFill(); stroke(30); strokeWeight(3);
  arc(cx-54, eyeY+2, eyeW, max(eyeH,4), PI, TWO_PI);
  arc(cx+54, eyeY+2, eyeW, max(eyeH,4), PI, TWO_PI);
  stroke(120, 90, 70, 180); strokeWeight(1.6);
  arc(cx-54, eyeY-4, eyeW*0.9, max(eyeH*0.65,4), PI, TWO_PI);
  arc(cx+54, eyeY-4, eyeW*0.9, max(eyeH*0.65,4), PI, TWO_PI);

  // 속눈썹
  stroke(20); strokeWeight(2.2);
  const lash = (ex, dir)=>{
    for(let i=0;i<6;i++){
      const lx = ex + dir * (10 + i*3);
      const ly = eyeY - 2 - i*0.2;
      line(ex, eyeY-8, lx, ly);
    }
  };
  lash(cx-68, -1); lash(cx+68, 1);

  // 코
  noFill(); stroke(140,110,100); strokeWeight(2);
  line(cx, cy-4, cx, cy+8);
  arc(cx-6, cy+12, 12, 8, 0, PI);
  arc(cx+6, cy+12, 12, 8, 0, PI);

  // 입
  noStroke(); fill(lipTop);
  arc(cx-12, cy+46, 24, 16*smileK, 0, PI);
  arc(cx+12, cy+46, 24, 16*smileK, 0, PI);
  fill(lipBot);
  arc(cx, cy+50, 50, 18*smileK, 0, PI);

  // 눈썹
  stroke(40); strokeWeight(3);
  line(cx-80, cy-44, cx-25, cy-44);
  line(cx+25, cy-44, cx+80, cy-44);

  // 귀걸이 (참이슬 병 스윙)
  drawSojuEarringSwing(cx-110, cy+28, 'L', 1);
  drawSojuEarringSwing(cx+110, cy+28, 'R', 1);

  // 벚꽃 머리삔
  push();
  translate(cx-70, cy-80);
  noStroke(); fill(255, 182, 193);
  for(let i=0;i<5;i++){ ellipse(0, -12, 14, 24); rotate(TWO_PI/5); }
  fill(255, 220, 230); circle(0,0,12);
  pop();

  // 프레임
  noFill(); stroke(0,0,0,40); strokeWeight(2);
  rect(12, 12, width-24, height-24);
}

// ================== 참이슬 소주병 귀걸이 스윙 ==================
function drawSojuEarringSwing(ex, ey, side, s=1){
  const baseAmp = PI/40;
  const clickAmp = mouseIsPressed ? PI/80 : 0;
  const tiltAmp = abs(headTilt) * 0.6;
  const amp = baseAmp + clickAmp + tiltAmp;
  const phase = (side === 'L') ? 0 : PI;
  const ang = sin(frameCount * 0.15 + phase) * amp;

  noStroke(); fill(220);
  circle(ex, ey, 8*s); // 스터드

  push();
  translate(ex, ey);
  rotate(ang);

  stroke(180); strokeWeight(2*s);
  line(0, 4*s, 0, 12*s);

  const capH = 4*s;
  const neckW = 6*s, neckH = 8*s;
  const bodyW = 16*s, bodyH = 26*s;
  const topY = 12*s + 1*s;

  noStroke(); fill(24, 100, 60);
  rect(-neckW/2, topY, neckW, capH, 1*s);
  fill(70, 150, 110);
  rect(-neckW/2, topY + capH, neckW, neckH, 2*s);
  fill(80, 170, 120, 230);
  rect(-bodyW/2, topY + capH + neckH, bodyW, bodyH, 3*s);

  fill(255);
  const by = topY + capH + neckH;
  const labelH = bodyH * 0.38;
  rect(-bodyW/2 + 2*s, by + bodyH*0.5 - labelH/2, bodyW - 4*s, labelH, 2*s);

  fill(60, 170, 110);
  const lx = 0, ly = by + bodyH*0.5;
  arc(lx-3*s, ly, 8*s, 6*s, PI*1.15, TWO_PI*0.15);
  arc(lx+3*s, ly, 8*s, 6*s, PI*0.85, TWO_PI*0.85);
  noStroke();
  triangle(lx, ly-2*s, lx+2*s, ly+1*s, lx-2*s, ly+1*s);
  pop();
}

// ================== 벚꽃 애니메이션 ==================
function drawSakuraAnim(t, count){
  noStroke();
  for (let i=0; i<count; i++){
    const seed = i*37.7;
    const sx = (sin(seed*0.13) * 0.5 + 0.5) * width;
    const baseSpeed = 20 + 40 * (sin(seed*0.27)*0.5+0.5);
    const sway = 20 * sin(t*2 + seed);
    const y = (t * baseSpeed + (sin(seed)*50)) % (height + 40) - 40;
    const x = (sx + sway + 1000) % width;
    const r = 10 + 8 * (sin(seed*0.51)*0.5+0.5);
    const ang = t*1.2 + seed;
    push();
    translate(x, y);
    rotate(ang);
    fill(255,182,193,100);
    ellipse(0, -r*0.4, r*0.6, r*1.1);
    ellipse(0,  r*0.4, r*0.6, r*1.1);
    ellipse(-r*0.35, 0, r*0.6, r*1.1);
    ellipse( r*0.35, 0, r*0.6, r*1.1);
    fill(255,220,230,150);
    circle(0,0, r*0.55);
    pop();
  }
}