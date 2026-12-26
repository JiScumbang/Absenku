/*
 * Hadir — sistem efek wajah (plugin)
 * Efek hanya digambar di preview kamera, TIDAK ikut tersimpan di foto absensi.
 *
 * Cara membuat efek baru: buat file di folder effects/, lalu panggil register():
 *
 *   HadirEffects.register({
 *     id: 'nama-unik',
 *     name: 'Nama yang tampil',
 *     draw(ctx, { w, h, t, face }) {
 *       // w, h : ukuran canvas preview
 *       // t    : waktu (ms), untuk animasi
 *       // face : { box:{x,y,w,h}, keypoints:[{x,y}] } atau null jika wajah belum terdeteksi
 *     }
 *   });
 *
 * Lalu tambahkan <script src="effects/nama-file.js"></script> di index.html.
 */
(function () {
  'use strict';

  var STORE_KEY = 'hadir_effect';
  var registry = {};
  var order = [];
  var active = 'none';

  try { active = localStorage.getItem(STORE_KEY) || 'none'; } catch (e) {}

  function persist() {
    try { localStorage.setItem(STORE_KEY, active); } catch (e) {}
  }

  var api = {
    register: function (def) {
      if (!def || !def.id || !def.name || typeof def.draw !== 'function') {
        console.warn('[Hadir] Efek tidak valid, dilewati:', def);
        return;
      }
      if (!registry[def.id]) order.push(def.id);
      registry[def.id] = def;
    },

    list: function () {
      return order.map(function (id) { return { id: id, name: registry[id].name }; });
    },

    get active() { return active; },

    set: function (id) {
      if (id !== 'none' && !registry[id]) return false;
      active = id;
      persist();
      return true;
    },

    next: function () {
      var ids = ['none'].concat(order);
      var i = ids.indexOf(active);
      active = ids[(i + 1) % ids.length];
      persist();
      return active;
    },

    // Dipanggil setiap frame oleh index.html. Mengembalikan true jika efek aktif digambar.
    render: function (ctx, w, h, face) {
      if (active === 'none' || !registry[active]) return false;
      ctx.save();
      try {
        registry[active].draw(ctx, { w: w, h: h, t: performance.now(), face: face || null });
      } catch (e) {
        console.warn('[Hadir] Efek gagal dijalankan:', e);
      }
      ctx.restore();
      return true;
    }
  };

  window.HadirEffects = api;
})();
