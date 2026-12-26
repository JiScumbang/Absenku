HadirEffects.register({
  id: 'neon-outline',
  name: 'Neon Outline',
  draw: function (ctx, o) {
    var face = o.face, t = o.t;
    if (!face) return;

    var b = face.box;
    var cx = b.x + b.w / 2;
    var cy = b.y + b.h / 2;
    var color = Math.floor(t / 1200) % 2 === 0 ? '#FF2BD6' : '#22D3EE';

    ctx.strokeStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 18;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(cx, cy, b.w * 0.55, b.h * 0.7, 0, 0, Math.PI * 2);
    ctx.stroke();

    if (face.keypoints && face.keypoints.length > 1) {
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      face.keypoints.forEach(function (p, i) {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.stroke();
    }
    ctx.shadowBlur = 0;
  }
});
