type Ink = CanvasRenderingContext2D;

export function browser(ctx: Ink) {
  ctx.fillStyle = "#f4f2eb";
  ctx.fillRect(-120, -96, 240, 192);
  ctx.fillStyle = ctx.strokeStyle = "#14151a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(-96, -67, 192, 134, 11);
  ctx.moveTo(-95, -41);
  ctx.lineTo(95, -41);
  ctx.stroke();
  for (const x of [-81, -67, -53]) {
    ctx.beginPath();
    ctx.arc(x, -54, 3.8, 0, 2 * Math.PI);
    ctx.fill();
  }
  ctx.font = "800 58px Manrope, sans-serif";
  ctx.textAlign = "center";
  ctx.letterSpacing = "-4px";
  ctx.fillText("junko", -6, 25, 155);

  ctx.translate(54, 22);
  ctx.rotate(-.21);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  for (const [x, y] of [[0, 40], [10, 31], [18, 47], [27, 42], [19, 27], [34, 27]]) {
    ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.strokeStyle = "#f4f2eb";
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.fill();
}

function star(ctx: Ink, x: number, y: number, radius: number) {
  ctx.beginPath();
  ctx.moveTo(x, y - radius);
  for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
    ctx.quadraticCurveTo(x, y, x + dx * radius, y + dy * radius);
  }
  ctx.fill();
}

export function heart(ctx: Ink) {
  const wash = ctx.createLinearGradient(0, -113, 0, 115);
  wash.addColorStop(0, "#ffafbf");
  wash.addColorStop(.5, "#f58196");
  wash.addColorStop(1, "#bd354f");
  ctx.fillStyle = wash;
  ctx.fillRect(-140, -125, 280, 250);
  ctx.fillStyle = "#370419";
  ctx.textAlign = "center";
  ctx.font = "italic bold 63px Georgia, 'Times New Roman', serif";
  ctx.letterSpacing = "-3px";
  ctx.fillText("mystia", 0, -3, 195);
  ctx.beginPath();
  ctx.moveTo(-62, 18);
  ctx.bezierCurveTo(-25, 10, 30, 7, 66, 14);
  ctx.bezierCurveTo(35, 13, -36, 21, -62, 18);
  ctx.fill();
  star(ctx, 76, -57, 15);
  star(ctx, 60, -67, 6);
  star(ctx, -39, 39, 9);
}

export function orbit(ctx: Ink) {
  const night = ctx.createLinearGradient(-65, -80, 75, 88);
  night.addColorStop(0, "#414f78");
  night.addColorStop(.42, "#1e2946");
  night.addColorStop(1, "#0a1025");
  ctx.fillStyle = night;
  ctx.fillRect(-120, -120, 240, 240);
  ctx.fillStyle = "#bacaf7";
  for (let i = 0; i < 150; i++) {
    const r = 99 * Math.sqrt(i / 150);
    const x = r * Math.cos(i * 2.4);
    const y = r * Math.sin(i * 2.4);
    if (Math.abs(y) < 19) continue;
    ctx.beginPath();
    ctx.arc(x, y, .38 + (i % 7) / 10, 0, 2 * Math.PI);
    ctx.fill();
  }
  ctx.strokeStyle = "#b5c9f1";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, 95, 0, 2 * Math.PI);
  ctx.stroke();
  ctx.rotate(-.26);
  ctx.beginPath();
  ctx.ellipse(0, 0, 85, 30, -.42, 0, 2 * Math.PI);
  ctx.stroke();
  ctx.fillStyle = "#eef3ff";
  star(ctx, 57, -52, 14);
  star(ctx, -62, 47, 9);
  ctx.font = "800 43px Manrope, sans-serif";
  ctx.textAlign = "center";
  ctx.letterSpacing = "-2.7px";
  ctx.transform(1, 0, -.18, 1, 0, 0);
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#172038";
  ctx.strokeText("zavents", 1, 12, 163);
  ctx.fillText("zavents", 1, 12, 163);
}
