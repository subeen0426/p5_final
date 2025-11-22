let stars = [];

function setup() {
  createCanvas(600, 400);
  frameRate(30);

  for (let i = 0; i < 120; i++) {
    stars.push({ x: random(width), y: random(height) });
  }
}

function draw() {
  background(15, 18, 30);   
  let t = frameCount * 0.02;


  stroke(255);
  for (let i = 0; i < stars.length; i++) {
    let s = stars[i];

    let tw = (sin(t + i * 0.5) + 1) * 0.5;
    stroke(255, 255 * tw);
    strokeWeight(1 + tw);              
    point(s.x, s.y);
  }


  noFill();
  let orbitBase = color(120, 120, 160);
  let orbitBright = color(180, 180, 220);
  let orbitCol = lerpColor(orbitBase, orbitBright, (sin(t * 0.3) + 1) / 2);
  stroke(orbitCol);
  strokeWeight(1.2);
  ellipse(width / 2, height / 2, 180, 120);
  ellipse(width / 2, height / 2, 260, 170);
  ellipse(width / 2, height / 2, 340, 220);
  ellipse(width / 2, height / 2, 430, 270);


  let orangeBase = color(255, 170, 60);
  let orangeBright = color(255, 210, 80);
  let orangeCol = lerpColor(orangeBase, orangeBright, (sin(t * 0.7) + 1) / 2);

  let orangeSize = 100 + 8 * sin(t * 0.6); 
  noStroke();
  fill(orangeCol);
  circle(140, 300, orangeSize);

  fill(255, 200, 100, 150);
  circle(150, 295, 40 + 4 * sin(t * 0.6 + 1));


  let pinkA = color(230, 120, 190);
  let pinkB = color(255, 150, 220);
  let pinkCol = lerpColor(pinkA, pinkB, (sin(t * 0.8 + 1) + 1) / 2);

  let pinkY = 100 + 8 * sin(t * 0.9);  
  fill(pinkCol);
  ellipse(120, pinkY, 80, 60);

  fill(255, 180, 210, 130);
  ellipse(110, pinkY - 5, 40, 30);


  let blueA = color(100, 150, 255);
  let blueB = color(120, 190, 255);
  let blueCol = lerpColor(blueA, blueB, (sin(t * 0.5 + 2) + 1) / 2);


  let orbitR = 150;
  let px = width / 2 + cos(t * 0.4) * orbitR;
  let py = height / 2 + sin(t * 0.4) * 60;

  noStroke();
  fill(blueCol);
  rect(px - 50, py - 40, 100, 80, 30);

  fill(160, 200, 255, 120);
  ellipse(px, py + 10, 60 + 6 * sin(t), 30 + 4 * sin(t)); 


  let shipY = height / 2 + 5 * sin(t * 1.5); 


  noStroke();
  fill(255);
  triangle(width / 2, shipY - 50,
           width / 2 - 15, shipY + 20,
           width / 2 + 15, shipY + 20);


  let winA = color(50, 80, 180);
  let winB = color(120, 200, 255);
  let winCol = lerpColor(winA, winB, (sin(t * 1.2) + 1) / 2);
  fill(winCol);
  circle(width / 2, shipY - 20, 15);


  let flameH = 25 + 8 * abs(sin(t * 3.0));
  fill(255, 160, 60);
  triangle(width / 2 - 7, shipY + 20,
           width / 2 + 7, shipY + 20,
           width / 2, shipY + 20 + flameH);


  let wingA = color(60, 100, 200);
  let wingB = color(120, 160, 255);
  let wingCol = lerpColor(wingA, wingB, (sin(t * 0.9 + 1) + 1) / 2);
  fill(wingCol);
  rect(width / 2 - 40, shipY - 10, 25, 35, 5);
  rect(width / 2 + 15, shipY - 10, 25, 35, 5);


  let probeBaseX = 520;
  let probeMove = 15 * sin(t * 0.8); 
  let probeX = probeBaseX + probeMove;
  let probeY = 70;

  fill(255, 220, 130);
  ellipse(probeX, probeY, 25, 25);

  fill(230, 180, 60);
  rect(probeX + 15, probeY - 5, 20, 6);
  rect(probeX + 30, probeY - 15, 20, 4);
  rect(probeX + 30, probeY + 15 - 4, 20, 4);


  stroke(200);
  strokeWeight(2);
  line(probeX + 10, probeY, probeX + 35, probeY);


  stroke(180);
  strokeWeight(1.3);
  let lineEndX = probeX;
  let lineEndY = probeY;
  line(width / 2, shipY - 50, lineEndX, lineEndY);


  let satCenterX = 450;
  let satCenterY = 80;
  let spin = t * 0.5;

  noFill();
  stroke(orbitCol);
  strokeWeight(1);
  push();
  translate(satCenterX, satCenterY);
  rotate(spin);
  ellipse(0, 0, 50, 30);
  pop();

  push();
  translate(satCenterX + 10, satCenterY + 5);
  rotate(-spin * 1.2);
  ellipse(0, 0, 20, 20);
  pop();


  noFill();
  stroke(255, 255, 255, 80);
  rect(10, 10, width - 20, height - 20);
}


function keyPressed() {

  if (key === 's' || key === 'S') {
    if (typeof saveGif === 'function') {
      saveGif('space_assignment2', 10); 
    }
  }
}
이거야