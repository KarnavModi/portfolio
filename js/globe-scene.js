import { SKILLS } from './data.js';

export function initGlobeScene() {
  if (!window.THREE) return;

  const THREE = window.THREE;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.getElementById('globe-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.z = 7;

  const getViewSize = () => ({
    w: canvas.clientWidth || document.documentElement.clientWidth,
    h: canvas.clientHeight || document.documentElement.clientHeight
  });

  const getPalette = () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    return {
      teal: isLight ? 0x0f766e : 0x2dd4bf,
      mint: isLight ? 0x059669 : 0x34d399,
      amber: isLight ? 0xc2590a : 0xf59e0b,
      copper: isLight ? 0xb45309 : 0xfb923c,
      core: isLight ? 0xd9e5df : 0x0e1916,
      lightInk: isLight ? 0x2a3b34 : 0xe6f0ec
    };
  };

  let pal = getPalette();

  // --- Central Interactive Earth Globe ---
  const globeGroup = new THREE.Group();
  scene.add(globeGroup);

  const count = 2400;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = i * 2.39996;
    positions.set([Math.cos(theta) * r * 2, y * 2, Math.sin(theta) * r * 2], i * 3);
  }
  const ptsGeo = new THREE.BufferGeometry();
  ptsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const ptsMat = new THREE.PointsMaterial({
    color: pal.teal,
    size: 0.036,
    transparent: true,
    opacity: 0.8,
    depthWrite: false
  });
  globeGroup.add(new THREE.Points(ptsGeo, ptsMat));

  // depthWrite: false ensures the translucent sphere never occludes z = 0 logo tiles
  const coreMat = new THREE.MeshBasicMaterial({
    color: pal.core,
    transparent: true,
    opacity: 0.5,
    depthWrite: false
  });
  globeGroup.add(new THREE.Mesh(new THREE.SphereGeometry(1.96, 44, 30), coreMat));

  const sats = [];
  [
    [2.65, 0.45, 0, pal.amber],
    [3.05, -0.85, 1.1, pal.mint],
    [3.45, 1.15, 2.2, pal.teal]
  ].forEach(([rad, tilt, phase, color]) => {
    const orbit = new THREE.Group();
    orbit.rotation.set(tilt, phase, 0);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(rad, 0.006, 8, 150),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.42, depthWrite: false })
    );
    ring.rotation.x = Math.PI / 2;
    orbit.add(ring);

    const sat = new THREE.Mesh(new THREE.OctahedronGeometry(0.1), new THREE.MeshBasicMaterial({ color }));
    orbit.add(sat);
    sats.push({ sat, rad, phase: phase * 2 });
    globeGroup.add(orbit);
  });

  // Ahmedabad marker (23.0°N, 72.6°E)
  const lat = (23 * Math.PI) / 180;
  const lon = (72.6 * Math.PI) / 180;
  const marker = new THREE.Mesh(new THREE.SphereGeometry(0.065, 16, 16), new THREE.MeshBasicMaterial({ color: pal.amber }));
  marker.position.set(
    2 * Math.cos(lat) * Math.sin(lon),
    2 * Math.sin(lat),
    2 * Math.cos(lat) * Math.cos(lon)
  );
  globeGroup.add(marker);

  const haloMat = new THREE.MeshBasicMaterial({ color: pal.amber, transparent: true, side: THREE.DoubleSide, depthWrite: false });
  const halo = new THREE.Mesh(new THREE.RingGeometry(0.09, 0.12, 32), haloMat);
  halo.position.copy(marker.position);
  halo.lookAt(marker.position.clone().multiplyScalar(2));
  globeGroup.add(halo);

  // --- Lighting ---
  scene.add(new THREE.AmbientLight(0xffffff, 1.15));
  const ptLight = new THREE.PointLight(0xffffff, 1.4);
  ptLight.position.set(3, 5, 8);
  scene.add(ptLight);

  const makeMat = (color, opacity = 1) =>
    new THREE.MeshStandardMaterial({
      color,
      metalness: 0.4,
      roughness: 0.32,
      emissive: color,
      emissiveIntensity: 0.25,
      transparent: opacity < 1,
      opacity
    });

  const makeMesh = (geo, mat, pos = [0, 0, 0]) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(...pos);
    return m;
  };

  // --- 3D Section Decorations ---
  const decos = [];
  const projVec = new THREE.Vector3();

  function addDeco(group, sel, side, fy, sc, animateFn) {
    const wrapper = new THREE.Group();
    wrapper.add(group);
    scene.add(wrapper);
    decos.push({ w: wrapper, sel, side, fy, sc, fn: animateFn, k: 0, tt: 0, s: 1, sx: 9, sy: 9 });
  }

  // Satellite (#work)
  const satModel = new THREE.Group();
  const panels = [-1, 1].map(dir => {
    const p = makeMesh(new THREE.BoxGeometry(1.65, 0.05, 0.78), makeMat(pal.teal), [dir * 1.32, 0, 0]);
    satModel.add(p);
    return p;
  });
  satModel.add(makeMesh(new THREE.BoxGeometry(0.85, 0.85, 1.15), makeMat(pal.amber)));
  const dish = makeMesh(new THREE.ConeGeometry(0.34, 0.28, 24, 1, true), makeMat(pal.lightInk), [0, 0, 0.78]);
  dish.rotation.x = Math.PI / 2;
  satModel.add(dish);
  addDeco(satModel, '#work', -1, 0.2, 0.5, (_, t) => {
    const a = t * 0.7;
    satModel.position.set(Math.cos(a) * 0.9, Math.sin(a * 1.3) * 0.5, Math.sin(a) * 0.5);
    satModel.rotation.set(0.3, -a, Math.cos(a) * 0.35);
    panels.forEach((p, i) => (p.rotation.x = Math.sin(t * 2 + i) * 0.2));
  });

  // Database Disks (#work)
  const dbModel = new THREE.Group();
  const dbDisks = [0, 1, 2].map(i => {
    const disk = new THREE.Group();
    disk.add(makeMesh(new THREE.CylinderGeometry(0.75, 0.75, 0.36, 36), makeMat(pal.teal)));
    const rim = makeMesh(new THREE.TorusGeometry(0.75, 0.025, 8, 44), makeMat(pal.lightInk), [0, 0.18, 0]);
    rim.rotation.x = Math.PI / 2;
    disk.add(rim);
    disk.position.y = (i - 1) * 0.52;
    dbModel.add(disk);
    return disk;
  });
  addDeco(dbModel, '#work', 1, 0.78, 0.72, (_, t) => {
    dbDisks.forEach((c, i) => (c.position.x = Math.sin(t * 1.5 + i * 2.1) * 0.36));
    dbModel.rotation.set(0.35, 0.6, Math.sin(t) * 0.08);
  });

  // API Core (#projects)
  const apiModel = new THREE.Group();
  const ico = makeMesh(
    new THREE.IcosahedronGeometry(0.95, 1),
    new THREE.MeshBasicMaterial({ color: pal.teal, wireframe: true })
  );
  const coreOct = makeMesh(new THREE.OctahedronGeometry(0.38), makeMat(pal.amber));
  const cubes = [0, 1, 2, 3].map(() => {
    const c = makeMesh(new THREE.BoxGeometry(0.18, 0.18, 0.18), makeMat(pal.mint));
    apiModel.add(c);
    return c;
  });
  apiModel.add(ico, coreOct);
  addDeco(apiModel, '#projects', 1, 0.18, 0.68, (_, t) => {
    ico.rotation.set(t * 0.4, 0, t * 0.25);
    ico.scale.setScalar(1 + 0.1 * Math.sin(t * 2.2));
    coreOct.rotation.y = -t * 1.6;
    cubes.forEach((c, i) => {
      const a = t * (1 + i * 0.28) + i * 1.57;
      const r = 1.15 + i * 0.1;
      c.position.set(Math.cos(a) * r, Math.sin(a * 0.7) * 0.55, Math.sin(a) * r);
      c.rotation.set(a, a, 0);
    });
  });

  // Deep Learning TorusKnot (#projects)
  const knotGeo = new THREE.TorusKnotGeometry(0.65, 0.19, 120, 14);
  const knotMesh = makeMesh(knotGeo, makeMat(pal.amber));
  const knotTotal = knotGeo.index.count;
  addDeco(knotMesh, '#projects', -1, 0.76, 0.76, (_, t) => {
    knotGeo.setDrawRange(0, Math.floor(((Math.sin(t * 0.6) * 0.45 + 0.55) * knotTotal) / 3) * 3);
    knotMesh.rotation.set(Math.sin(t * 0.5) * 0.7, 0.5, Math.cos(t * 0.4) * 0.3);
  });

  // --- 12 Bright Interactive 3D Technology Logo Tiles ---
  function buildLogoTexture(logo, loadedImg = null) {
    const size = 256;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');

    // Minimal 4px outer pad so the 3D tile fills its square dock cleanly
    const pad = 4;
    const r = 44;
    ctx.clearRect(0, 0, size, size);
    ctx.beginPath();
    ctx.moveTo(pad + r, pad);
    ctx.arcTo(size - pad, pad, size - pad, size - pad, r);
    ctx.arcTo(size - pad, size - pad, pad, size - pad, r);
    ctx.arcTo(pad, size - pad, pad, pad, r);
    ctx.arcTo(pad, pad, size - pad, pad, r);
    ctx.closePath();

    // Pure bright luminous face gradient
    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(1, '#f3f7f5');
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.lineWidth = 10;
    ctx.strokeStyle = logo.accent || '#2dd4bf';
    ctx.stroke();

    if (loadedImg) {
      const maxDim = 152;
      const ratio = Math.min(maxDim / (loadedImg.width || maxDim), maxDim / (loadedImg.height || maxDim));
      const dw = (loadedImg.width || maxDim) * ratio;
      const dh = (loadedImg.height || maxDim) * ratio;
      ctx.drawImage(loadedImg, (size - dw) / 2, (size - dh) / 2 - 14, dw, dh);
    } else {
      ctx.fillStyle = logo.accent || '#0e7466';
      ctx.font = '800 88px Sora, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(logo.abbr, size / 2, size / 2 - 14);
    }

    ctx.fillStyle = '#0b1410';
    ctx.font = '700 28px Figtree, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(logo.name, size / 2, size - 18);

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy?.() || 4;
    tex.needsUpdate = true;
    return tex;
  }

  const allLogos = SKILLS.flatMap(s => s.logos || []);
  const tileGeo = new THREE.BoxGeometry(1, 1, 0.14);
  const techItems = [];

  const randomScatterSlot = index => {
    const side = index % 2 === 0 ? -1 : 1;
    return {
      nx: side * (0.42 + Math.random() * 0.44),
      ny: (Math.random() * 1.55) - 0.78,
      nz: -0.4 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      speed: 0.45 + Math.random() * 0.45,
      spinX: (Math.random() - 0.5) * 0.9,
      spinY: (Math.random() - 0.5) * 1.1
    };
  };

  allLogos.forEach((logo, idx) => {
    const fallbackTex = buildLogoTexture(logo, null);
    const faceMat = new THREE.MeshBasicMaterial({
      map: fallbackTex,
      transparent: true,
      toneMapped: false
    });
    const rimMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(logo.accent || '#2dd4bf'),
      metalness: 0.35,
      roughness: 0.3,
      emissive: new THREE.Color(logo.accent || '#2dd4bf'),
      emissiveIntensity: 0.45
    });

    const mesh = new THREE.Mesh(tileGeo, [rimMat, rimMat, rimMat, rimMat, faceMat, faceMat]);
    mesh.renderOrder = 2;
    scene.add(mesh);

    const img = new Image();
    img.onload = () => {
      const upgradedTex = buildLogoTexture(logo, img);
      faceMat.map.dispose();
      faceMat.map = upgradedTex;
      faceMat.needsUpdate = true;
    };
    img.src = logo.src;

    techItems.push({
      id: logo.id,
      mesh,
      scatter: randomScatterSlot(idx),
      idx,
      dockBlend: 0,
      hoverBoost: 0,
      clickSpin: 0,
      sx: 9,
      sy: 9
    });
  });

  const reseedScatter = () => {
    techItems.forEach((item, idx) => {
      item.scatter = randomScatterSlot(idx);
    });
  };

  window.addEventListener('km:themechange', () => {
    pal = getPalette();
    ptsMat.color.setHex(pal.teal);
    coreMat.color.setHex(pal.core);
    marker.material.color.setHex(pal.amber);
    haloMat.color.setHex(pal.amber);
  });

  let px = 0;
  let py = 0;
  let pulse = 0;
  window.addEventListener(
    'pointermove',
    e => {
      const { w, h } = getViewSize();
      px = (e.clientX / w) * 2 - 1;
      py = (e.clientY / h) * 2 - 1;
    },
    { passive: true }
  );

  window.addEventListener('pointerdown', e => {
    pulse = 1;
    const { w, h } = getViewSize();
    const x = (e.clientX / w) * 2 - 1;
    const y = 1 - (e.clientY / h) * 2;
    decos.forEach(d => {
      if (Math.hypot(x - d.sx, y - d.sy) < 0.16) d.k = 1;
    });
    techItems.forEach(item => {
      if (Math.hypot(x - item.sx, y - item.sy) < 0.15) item.clickSpin = Math.PI * 2;
    });
  });

  const resize = () => {
    const { w, h } = getViewSize();
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize);

  function updateDecos(t, dt) {
    const { w, h } = getViewSize();
    const showDecos = w >= 960;
    const wide = w >= 1220;

    decos.forEach(d => {
      if (!showDecos) {
        d.w.visible = false;
        return;
      }
      const targetEl = document.querySelector(d.sel);
      if (!targetEl) return;
      const r = targetEl.getBoundingClientRect();
      const X = d.side * (wide ? 0.88 : 0.94);
      const Y = 1 - (2 * (r.top + r.height * d.fy)) / h;

      d.sx = X;
      d.sy = Y;
      d.w.visible = Math.abs(Y) < 1.35;
      if (!d.w.visible) return;

      projVec.set(X, Y, 0.5).unproject(camera).sub(camera.position).normalize();
      d.w.position.copy(camera.position).addScaledVector(projVec, -camera.position.z / projVec.z);

      const near = Math.hypot(px - X, -py - Y) < 0.16;
      d.k *= 0.94;
      d.tt += dt * (1 + d.k * 4);
      d.s += ((near ? 1.24 : 1) + d.k * 0.28 - d.s) * 0.1;
      d.w.scale.setScalar(d.sc * (wide ? 0.92 : 0.58) * d.s);
      d.fn(d, d.tt);
    });
  }

  let wasAtSkills = false;
  let currentlyAtSkills = false;

  function updateTechLogos(t, dt) {
    const { w, h } = getViewSize();
    const isDesktop = w >= 960;

    if (!isDesktop) {
      techItems.forEach(item => (item.mesh.visible = false));
      currentlyAtSkills = false;
      return;
    }

    const skillsSection = document.getElementById('skills');
    let isAtSkills = false;
    if (skillsSection) {
      const sr = skillsSection.getBoundingClientRect();
      isAtSkills = sr.top < h * 0.78 && sr.bottom > h * 0.18;
    }

    if (wasAtSkills && !isAtSkills) {
      reseedScatter();
    }
    wasAtSkills = isAtSkills;
    currentlyAtSkills = isAtSkills;

    const worldH = 2 * Math.tan((45 * Math.PI) / 360) * camera.position.z;
    const worldW = worldH * (w / h);
    const dockedScale = 52 * (worldH / h);
    const scatteredScale = 64 * (worldH / h);

    techItems.forEach(item => {
      item.mesh.visible = true;

      let targetX = 0;
      let targetY = 0;
      let targetZ = 0;
      let targetRotX = 0;
      let targetRotY = 0;
      let targetRotZ = 0;
      let targetScale = dockedScale;

      if (isAtSkills) {
        item.dockBlend = Math.min(1, item.dockBlend + dt * 2.8);
        const anchor = document.querySelector(`.logo-anchor[data-logo-id="${item.id}"]`);
        if (anchor) {
          const ar = anchor.getBoundingClientRect();
          const cx = ar.left + ar.width / 2;
          const cy = ar.top + ar.height / 2;
          const nx = (cx / w) * 2 - 1;
          const ny = 1 - (cy / h) * 2;

          targetX = nx * (worldW / 2);
          targetY = ny * (worldH / 2);
          targetZ = 0;
          targetRotX = py * 0.08 + Math.sin(t * 1.3 + item.idx) * 0.04;
          targetRotY = px * 0.12 + Math.cos(t * 1.1 + item.idx) * 0.07;
          targetRotZ = 0;
          targetScale = dockedScale;
        }
      } else {
        item.dockBlend = Math.max(0, item.dockBlend - dt * 2.5);
        const s = item.scatter;
        const driftX = s.nx + Math.sin(t * s.speed + s.phase) * 0.07;
        const driftY = s.ny + Math.cos(t * (s.speed * 0.85) + s.phase) * 0.08;
        targetX = driftX * (worldW / 2);
        targetY = driftY * (worldH / 2);
        targetZ = s.nz;
        targetRotX = Math.sin(t * 0.8 + s.phase) * 0.4 + s.spinX * 0.4;
        targetRotY = t * (0.45 + s.spinY * 0.25) + s.phase;
        targetRotZ = Math.cos(t * 0.6 + s.phase) * 0.22;
        targetScale = scatteredScale;
      }

      const ndcX = targetX / (worldW / 2);
      const ndcY = targetY / (worldH / 2);
      item.sx = ndcX;
      item.sy = ndcY;

      const near = Math.hypot(px - ndcX, -py - ndcY) < 0.12;
      item.hoverBoost += ((near ? 1.18 : 1) - item.hoverBoost) * 0.14;
      item.clickSpin *= 0.88;

      // Once settled into its dock, track tightly so vertical scrolling never lags behind the square box
      const posLerp = isAtSkills ? 0.14 + item.dockBlend * 0.65 : 0.055;
      const rotLerp = isAtSkills ? 0.14 : 0.06;

      item.mesh.position.x += (targetX - item.mesh.position.x) * posLerp;
      item.mesh.position.y += (targetY - item.mesh.position.y) * posLerp;
      item.mesh.position.z += (targetZ - item.mesh.position.z) * posLerp;

      item.mesh.rotation.x += (targetRotX - item.mesh.rotation.x) * rotLerp;
      item.mesh.rotation.y += (targetRotY + item.clickSpin - item.mesh.rotation.y) * rotLerp;
      item.mesh.rotation.z += (targetRotZ - item.mesh.rotation.z) * rotLerp;

      const finalScale = targetScale * item.hoverBoost;
      item.mesh.scale.setScalar(item.mesh.scale.x + (finalScale - item.mesh.scale.x) * 0.18);
    });
  }

  let rotY = -1.2;
  const clock = new THREE.Clock();

  (function animate() {
    requestAnimationFrame(animate);
    const dt = clock.getDelta();
    const t = clock.elapsedTime;
    const { w, h } = getViewSize();
    const wide = w > 960;
    const scrollProgress = Math.min(window.scrollY / (h * 0.9), 1);
    const heroFactor = 1 - Math.min(scrollProgress * 1.4, 1);

    const targetX = wide ? 2.15 * heroFactor : 0;
    const targetY = wide ? 0 : 1.2 * heroFactor;
    const targetZ = -2.4 * scrollProgress;
    const targetScale = (wide ? 0.96 : 0.65) * (1 - scrollProgress * 0.4);

    globeGroup.position.x += (targetX - globeGroup.position.x) * 0.06;
    globeGroup.position.y += (targetY - globeGroup.position.y) * 0.06;
    globeGroup.position.z += (targetZ - globeGroup.position.z) * 0.06;
    globeGroup.scale.setScalar(globeGroup.scale.x + (targetScale - globeGroup.scale.x) * 0.06);

    rotY += dt * (reducedMotion ? 0 : 0.12 + scrollProgress * 0.35);
    globeGroup.rotation.y = rotY + px * 0.45;
    globeGroup.rotation.x += (py * 0.28 - globeGroup.rotation.x) * 0.06;

    updateDecos(t, reducedMotion ? 0 : dt);
    updateTechLogos(t, reducedMotion ? 0 : dt);

    const targetPtsOpacity = currentlyAtSkills ? 0.16 : 0.8 - scrollProgress * 0.42;
    ptsMat.opacity += (targetPtsOpacity - ptsMat.opacity) * 0.08;
    coreMat.opacity += ((currentlyAtSkills ? 0.15 : 0.5) - coreMat.opacity) * 0.08;

    pulse *= 0.94;
    ptsMat.size = 0.036 + pulse * 0.04;

    sats.forEach(({ sat, rad, phase }, idx) => {
      const a = t * (0.45 - idx * 0.1) + phase;
      sat.position.set(Math.cos(a) * rad, 0, Math.sin(a) * rad);
      sat.rotation.y = t * 1.8;
    });

    const ringPhase = t % 1.6;
    halo.scale.setScalar(1 + ringPhase * 1.35);
    haloMat.opacity = 1 - ringPhase / 1.6;

    renderer.render(scene, camera);
  })();
}