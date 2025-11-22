function setup() {
  createCanvas(600, 400);
  noLoop();
}

function draw() {
  background(15, 18, 30); // 어두운 밤하늘

  // 별 배경
  stroke(255);
  strokeWeight(2);
  for (let i = 0; i < 120; i++) {
    point(random(width), random(height));
  }

  noStroke();

  // 궤도 (공전선)
  stroke(120, 120, 160);
  strokeWeight(1.2);
  noFill();
  ellipse(width/2, height/2, 180, 120);
  ellipse(width/2, height/2, 260, 170);
  ellipse(width/2, height/2, 340, 220);
  ellipse(width/2, height/2, 430, 270);

  // 중앙 행성(주황)
  noStroke();
  fill(255, 170, 60);
  circle(140, 300, 100);
  fill(255, 200, 100, 150);
  circle(150, 295, 40);

  // 왼쪽 위 행성(핑크)
  fill(230, 120, 190);
  ellipse(120, 100, 80, 60);
  fill(255, 180, 210, 130);
  ellipse(110, 95, 40, 30);

  // 오른쪽 행성(파랑)
  fill(100, 150, 255);
  rect(380, 220, 100, 80, 30);
  fill(160, 200, 255, 120);
  ellipse(430, 260, 60, 30);

  // 우주선 본체
  noStroke();
  fill(255);
  triangle(width/2, height/2 - 50,
           width/2 - 15, height/2 + 20,
           width/2 + 15, height/2 + 20);

  // 우주선 창문
  fill(50, 80, 180);
  circle(width/2, height/2 - 20, 15);

  // 엔진불꽃
  fill(255, 160, 60);
  triangle(width/2 - 7, height/2 + 20,
           width/2 + 7, height/2 + 20,
           width/2, height/2 + 45);

  // 우주선 날개
  fill(60, 100, 200);
  rect(width/2 - 40, height/2 - 10, 25, 35, 5);
  rect(width/2 + 15, height/2 - 10, 25, 35, 5);

  // 오른쪽 위 탐사선
  fill(255, 220, 130);
  ellipse(520, 70, 25, 25);
  rect(535, 65, 20, 6);
  line(555, 70, 580, 60);
  fill(230, 180, 60);
  rect(550, 55, 20, 4);
  rect(550, 75, 20, 4);

  // 오른쪽 위 작은 위성 궤도
  noFill();
  stroke(120, 120, 160);
  strokeWeight(1);
  ellipse(450, 80, 50, 30);
  ellipse(460, 85, 20, 20);

  // 우주선과 탐사선 연결선
  stroke(180);
  strokeWeight(1.3);
  line(width/2, height/2 - 50, 520, 70);

  // 프레임 테두리
  noFill();
  stroke(255, 255, 255, 80);
  rect(10, 10, width-20, height-20);
}
