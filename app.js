// 載入順序很重要：game → deco → plus → mine → legacy。
// 前四個會依序包裝 THREE.WebGLRenderer（three r128 的 render 是實例方法），legacy 最後建立渲染器。
window.__WR = THREE.WebGLRenderer; // 保留原始建構函式（貼圖產生器需要，避免觸發各層 tick）

// 位置預設關閉：只有在開始畫面勾選「使用 GPS」後，才會真的啟動定位。
const geo = navigator.geolocation;
if (geo) {
  const watch = geo.watchPosition.bind(geo);
  geo.watchPosition = (ok, err, opt) => {
    try {
      return localStorage.gps === 'on' ? watch(ok, err, opt) : 0;
    } catch (e) {
      return 0;
    }
  };
}

['/game.js', '/deco.js', '/plus.js', '/mine.js', '/legacy.js'].reduce(
  (p, u) => p.then(() => import(u)).catch((e) => console.error(u, e)),
  Promise.resolve(),
);
