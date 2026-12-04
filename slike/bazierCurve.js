
function bezier(color) {
  const canvas = document.getElementById("canv");
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.beginPath();
  ctx.moveTo(71.9, 5.4);

  ctx.bezierCurveTo(35.1, 5.4, 5.3, 35.2, 5.3, 72);
  ctx.bezierCurveTo(5.3, 100.2, 22.8, 124.3, 47.6, 134);
  ctx.bezierCurveTo(47, 128.7, 46.5, 120.7, 47.8, 114.9);
  ctx.bezierCurveTo(49, 109.7, 55.6, 81.8, 55.6, 81.8);
  ctx.bezierCurveTo(55.6, 81.8, 53.6, 77.8, 53.6, 71.9);
  ctx.bezierCurveTo(53.6, 62.6, 59, 55.7, 65.6, 55.7);
  ctx.bezierCurveTo(71.3, 55.7, 74, 60, 74, 65.1);
  ctx.bezierCurveTo(74, 70.8, 70.4, 79.4, 68.5, 87.3);
  ctx.bezierCurveTo(66.9, 93.9, 71.8, 99.3, 78.4, 99.3);
  ctx.bezierCurveTo(90.2, 99.3, 99.3, 86.8, 99.3, 68.8);
  ctx.bezierCurveTo(99.3, 52.9, 87.8, 41.7, 71.5, 41.7);
  ctx.bezierCurveTo(52.6, 41.7, 41.4, 55.9, 41.4, 70.6);
  ctx.bezierCurveTo(41.4, 76.3, 43.6, 82.5, 46.4, 85.8);
  ctx.bezierCurveTo(46.9, 86.5, 47, 87, 46.9, 87.7);
  ctx.bezierCurveTo(46.4, 89.8, 45.3, 94.3, 45.1, 95.2);
  ctx.bezierCurveTo(44.8, 96.4, 44.1, 96.7, 42.9, 96.1);
  ctx.bezierCurveTo(34.6, 92.2, 29.4, 80.1, 29.4, 70.3);
  ctx.bezierCurveTo(29.4, 49.3, 44.7, 30, 73.4, 30);
  ctx.bezierCurveTo(96.5, 30, 114.4, 46.5, 114.4, 68.4);
  ctx.bezierCurveTo(114.4, 91.3, 99.9, 109.8, 79.9, 109.8);
  ctx.bezierCurveTo(73.2, 109.8, 66.8, 106.3, 64.6, 102.2);
  ctx.bezierCurveTo(64.6, 102.2, 61.3, 114.9, 60.5, 118);
  ctx.bezierCurveTo(59, 123.8, 54.9, 131, 52.2, 135.5);
  ctx.bezierCurveTo(58.4, 137.4, 65, 138.5, 71.9, 138.5);
  ctx.bezierCurveTo(108.7, 138.5, 138.5, 108.7, 138.5, 71.9);
  ctx.bezierCurveTo(138.5, 35.2, 108.7, 5.4, 71.9, 5.4);

  ctx.closePath();

  ctx.strokeStyle = color;
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.fill();
}
