HadirEffects.register({
  id: 'cat-ears',
  name: 'Telinga Kucing',
  draw: function (ctx, o) {
    var face = o.face;
    if (!face) return;

    var b = face.box;
    var x = b.x, y = b.y, bw = b.w, bh = b.h;

    // Telinga kiri, telinga kanan adalah cerminannya
    var left = [
      [x + bw * 0.05, y + bh * 0.2],
      [x + bw * 0.22, y - bh * 0.32],
      [x + bw * 0.42, y + bh * 0.06]
    ];
    var right = left.map(function (p) { return [x + bw - (p[0] - x), p[1]]; });

    [left, right].forEach(function (pts) {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      ctx.lineTo(pts[1][0], pts[1][1]);
      ctx.lineTo(pts[2][0], pts[2][1]);
      ctx.closePath();
      ctx.fillStyle = '#F9A8D4';
      ctx.fill();
      ctx.strokeStyle = '#111827';
      ctx.lineWidth = 3;
      ctx.stroke();
    });
  }
});
