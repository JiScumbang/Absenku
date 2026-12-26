HadirEffects.register({
  id: 'retro-hud',
  name: 'Retro Arcade HUD',
  draw: function (ctx, o) {
    var w = o.w, h = o.h, t = o.t, face = o.face;

    // Scanline khas layar CRT
    ctx.globalAlpha = 0.12;
    ctx.fillStyle = '#000000';
    for (var y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 2);
    ctx.globalAlpha = 1;

    if (!face) return;

    var b = face.box;
    var color = '#7CFF6B';
    var c = b.w * 0.2;
    var corners = [
      [b.x, b.y, 1, 1], [b.x + b.w, b.y, -1, 1],
      [b.x, b.y + b.h, 1, -1], [b.x + b.w, b.y + b.h, -1, -1]
    ];

    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    corners.forEach(function (p) {
      ctx.moveTo(p[0], p[1] + p[3] * c);
      ctx.lineTo(p[0], p[1]);
      ctx.lineTo(p[0] + p[2] * c, p[1]);
    });
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Label dan bar animasi
    ctx.fillStyle = color;
    ctx.font = 'bold 12px monospace';
    ctx.fillText('TARGET LOCK', b.x, b.y - 8);

    var pulse = 0.75 + 0.25 * Math.sin(t / 220);
    ctx.globalAlpha = 0.9;
    ctx.fillRect(b.x, b.y + b.h + 8, b.w * pulse, 4);
    ctx.globalAlpha = 1;
  }
});
