function setup(){
  createCanvas(600, 400);
  noLoop();
  drawCaricature();
}

function keyPressed(){
  if(key==='s' || key==='S') saveCanvas('caricature_600x400','png');
}

function drawCaricature(){
  // 팔레트
  const skin = color(250, 236, 230);
  const blush = color(255, 150, 170, 120);
  const hair = color(30, 28, 40);
  const hairShadow = color(18, 16, 26, 140);
  const lipTop = color(220, 70, 80);
  const lipBot = color(200, 60, 75);
  const eyeWhite = color(255);
  const iris = color(90, 60, 40);
  const pupil = color(20);
  const cloth = color(255, 182, 193);     // 핑크색 옷
  const clothDark = color(240, 160, 180); // 조금 진한 핑크

  background(255);

  const cx = width*0.5;
  const cy = height*0.48;

  // 뒷머리
  noStroke();
  fill(hair);
  ellipse(cx, cy-30, 260, 230);
  rect(cx-150, cy-20, 60, 210, 20);
  rect(cx+90,  cy-20, 60, 210, 20);

  // 목/어깨
  fill(skin);
  rect(cx-26, cy+70, 52, 46, 8);

  // 핑크색 옷 (단순 상의)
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
  noFill();
  stroke(hairShadow);
  strokeWeight(2);
  arc(cx, cy-78, 200, 130, PI, TWO_PI);

  // 볼터치
  noStroke();
  fill(blush);
  ellipse(cx-55, cy+25, 46, 28);
  ellipse(cx+55, cy+25, 46, 28);

  // 눈
  const eyeY = cy-18;
  const eyeW = 60;
  const eyeH = 28;
  fill(eyeWhite);
  ellipse(cx-54, eyeY, eyeW, eyeH);
  ellipse(cx+54, eyeY, eyeW, eyeH);
  fill(iris);
  ellipse(cx-54, eyeY, 26, 26);
  ellipse(cx+54, eyeY, 26, 26);
  fill(pupil);
  circle(cx-54, eyeY, 12);
  circle(cx+54, eyeY, 12);
  fill(255,255,255,220);
  circle(cx-48, eyeY-6, 5);
  circle(cx+60, eyeY-6, 5);

  // 아이라인
  noFill();
  stroke(30);
  strokeWeight(3);
  arc(cx-54, eyeY+2, eyeW, eyeH, PI, TWO_PI);
  arc(cx+54, eyeY+2, eyeW, eyeH, PI, TWO_PI);

  // 쌍커풀
  stroke(120, 90, 70, 180);
  strokeWeight(1.6);
  arc(cx-54, eyeY-4, eyeW*0.9, eyeH*0.65, PI, TWO_PI);
  arc(cx+54, eyeY-4, eyeW*0.9, eyeH*0.65, PI, TWO_PI);
  stroke(120, 90, 70, 160);
  arc(cx-62, eyeY-4, eyeW*0.66, eyeH*0.55, PI*0.95, TWO_PI*0.47);
  arc(cx+46, eyeY-4, eyeW*0.66, eyeH*0.55, PI*0.53, TWO_PI*0.05);

  // 속눈썹
  stroke(20);
  strokeWeight(2.2);
  const lash = (ex, dir)=>{
    for(let i=0;i<6;i++){
      const lx = ex + dir * (10 + i*3);
      const ly = eyeY - 2 - i*0.2;
      line(ex, eyeY-8, lx, ly);
    }
  };
  lash(cx-68, -1);
  lash(cx+68, 1);

  // 코
  noFill();
  stroke(140,110,100);
  strokeWeight(2);
  line(cx, cy-4, cx, cy+8);
  arc(cx-6, cy+12, 12, 8, 0, PI);
  arc(cx+6, cy+12, 12, 8, 0, PI);

  // 입술
  noStroke();
  fill(lipTop);
  arc(cx-12, cy+46, 24, 16, 0, PI);
  arc(cx+12, cy+46, 24, 16, 0, PI);
  fill(lipBot);
  arc(cx, cy+50, 50, 18, 0, PI);

  // 눈썹
  stroke(40);
  strokeWeight(3);
  line(cx-80, cy-44, cx-25, cy-44);
  line(cx+25, cy-44, cx+80, cy-44);

  // 귀걸이
  noStroke();
  fill(240);
  circle(cx-110, cy+28, 8);
  circle(cx+110, cy+28, 8);

  // 벚꽃 머리삔
  push();
  translate(cx-70, cy-80);
  noStroke();
  fill(255, 182, 193);
  for(let i=0;i<5;i++){
    ellipse(0, -12, 14, 24);
    rotate(TWO_PI/5);
  }
  fill(255, 220, 230);
  circle(0,0,12);
  pop();

  // 프레임
  noFill();
  stroke(0,0,0,40);
  strokeWeight(2);
  rect(12, 12, width-24, height-24);
  
  // ========= 소주병 펜던트 귀걸이 =========
function drawSojuEarring(ex, ey, s=1){
  // 귀 고정 스터드
  noStroke();
  fill(220);
  circle(ex, ey, 8*s);

  // 체인(연결)
  stroke(180);
  strokeWeight(2*s);
  line(ex, ey+4*s, ex, ey+12*s);

  // 병 파라미터
  const capH = 4*s;
  const neckW = 6*s, neckH = 8*s;
  const bodyW = 16*s, bodyH = 26*s;

  const topY = ey + 12*s;       // 체인 끝
  const capY = topY + 1*s;
  const neckY = capY + capH;
  const bodyY = neckY + neckH;

  // 병뚜껑(캡)
  noStroke();
  fill(24, 100, 60);            // 진초록
  rect(ex - neckW/2, capY, neckW, capH, 1*s);

  // 병목
  fill(70, 150, 110);
  rect(ex - neckW/2, neckY, neckW, neckH, 2*s);

  // 병몸통(반투명 초록 유리 느낌)
  fill(80, 170, 120, 230);
  rect(ex - bodyW/2, bodyY, bodyW, bodyH, 3*s);

  // 라벨(하양)
  fill(255);
  const labelH = bodyH * 0.35;
  rect(ex - bodyW/2 + 2*s, bodyY + bodyH*0.5 - labelH/2, bodyW - 4*s, labelH, 2*s);

  // 라벨 포인트(초록 잎)
  fill(60, 170, 110);
  // 작은 잎 두 개 (arc + triangle 조합)
  const lx = ex, ly = bodyY + bodyH*0.5;
  arc(lx-3*s, ly, 8*s, 6*s, PI*1.15, TWO_PI*0.15);
  arc(lx+3*s, ly, 8*s, 6*s, PI*0.85, TWO_PI*0.85);
  noStroke();
  triangle(lx, ly-2*s, lx+2*s, ly+1*s, lx-2*s, ly+1*s);
}

// 호출: 양쪽 귀에 소주병 펜던트 달기
drawSojuEarring(cx-110, cy+28, 1); // 왼쪽
drawSojuEarring(cx+110, cy+28, 1); // 오른쪽

}