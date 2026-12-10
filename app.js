/**
 * 2026/12 沖繩 5天4夜自駕行程 - 主應用邏輯
 * 具備自由客製組合行程、車程時間自動計算、雙世代需求（40~60歲熟齡 vs 25~35歲年輕）深度適配
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     Safe Storage Helpers (Guards against SecurityError in Private Browsing/iFrames)
     ========================================================================== */
  const memoryStore = {};

  function safeStorageGet(key, fallback = null) {
    try {
      const item = localStorage.getItem(key);
      return item !== null ? item : fallback;
    } catch (e) {
      return memoryStore[key] !== undefined ? memoryStore[key] : fallback;
    }
  }

  function safeStorageSet(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch (e) {
      memoryStore[key] = String(val);
    }
  }

  function safeStorageRemove(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      delete memoryStore[key];
    }
  }

  function safeSessionGet(key, fallback = null) {
    try {
      if (typeof sessionStorage !== 'undefined') {
        const item = sessionStorage.getItem(key);
        return item !== null ? item : fallback;
      }
    } catch (e) {
      // Fallback below
    }
    return memoryStore['__ss_' + key] !== undefined ? memoryStore['__ss_' + key] : fallback;
  }

  function safeSessionSet(key, val) {
    try {
      if (typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem(key, val);
        return;
      }
    } catch (e) {
      // Fallback below
    }
    memoryStore['__ss_' + key] = String(val);
  }

  function safeSessionRemove(key) {
    try {
      if (typeof sessionStorage !== 'undefined') {
        sessionStorage.removeItem(key);
      }
    } catch (e) {
      // Fallback below
    }
    delete memoryStore['__ss_' + key];
  }

  /* ==========================================================================
     Pure-JS SHA-256 & Privacy Vault Decryptor (Zero external/WebCrypto deps)
     ========================================================================== */
  const SHA256_K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ]);

  function utf8ToBytes(str) {
    const encoded = encodeURIComponent(String(str));
    const bytes = [];
    for (let i = 0; i < encoded.length; i++) {
      if (encoded[i] === '%') {
        bytes.push(parseInt(encoded.slice(i + 1, i + 3), 16));
        i += 2;
      } else {
        bytes.push(encoded.charCodeAt(i));
      }
    }
    return new Uint8Array(bytes);
  }

  function bytesToUtf8(bytes) {
    let hexStr = '';
    for (let i = 0; i < bytes.length; i++) {
      hexStr += '%' + (bytes[i] < 16 ? '0' : '') + bytes[i].toString(16);
    }
    return decodeURIComponent(hexStr);
  }

  function hexToBytes(hex) {
    if (typeof hex !== 'string' || hex.length % 2 !== 0) return new Uint8Array(0);
    const out = new Uint8Array(hex.length / 2);
    for (let i = 0; i < out.length; i++) {
      out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
    }
    return out;
  }

  function bytesToHex(bytes) {
    let hex = '';
    for (let i = 0; i < bytes.length; i++) {
      hex += (bytes[i] < 16 ? '0' : '') + bytes[i].toString(16);
    }
    return hex;
  }

  function bytesEqual(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) {
      diff |= a[i] ^ b[i];
    }
    return diff === 0;
  }

  function concatBytes(a, b) {
    const out = new Uint8Array(a.length + b.length);
    out.set(a, 0);
    out.set(b, a.length);
    return out;
  }

  function sha256Bytes(inputBytes) {
    const bytes = inputBytes instanceof Uint8Array ? inputBytes : new Uint8Array(inputBytes);
    const bitLen = bytes.length * 8;
    const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
    const padded = new Uint8Array(paddedLen);
    padded.set(bytes, 0);
    padded[bytes.length] = 0x80;
    const hi = Math.floor(bitLen / 0x100000000);
    const lo = bitLen >>> 0;
    padded[paddedLen - 8] = (hi >>> 24) & 0xff;
    padded[paddedLen - 7] = (hi >>> 16) & 0xff;
    padded[paddedLen - 6] = (hi >>> 8) & 0xff;
    padded[paddedLen - 5] = hi & 0xff;
    padded[paddedLen - 4] = (lo >>> 24) & 0xff;
    padded[paddedLen - 3] = (lo >>> 16) & 0xff;
    padded[paddedLen - 2] = (lo >>> 8) & 0xff;
    padded[paddedLen - 1] = lo & 0xff;

    let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    const w = new Uint32Array(64);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));

    for (let offset = 0; offset < paddedLen; offset += 64) {
      for (let i = 0; i < 16; i++) {
        const j = offset + i * 4;
        w[i] = ((padded[j] << 24) | (padded[j + 1] << 16) | (padded[j + 2] << 8) | padded[j + 3]) >>> 0;
      }
      for (let i = 16; i < 64; i++) {
        const s0 = (rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3)) >>> 0;
        const s1 = (rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10)) >>> 0;
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }

      let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (let i = 0; i < 64; i++) {
        const S1 = (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) >>> 0;
        const ch = ((e & f) ^ ((~e) & g)) >>> 0;
        const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
        const S0 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) >>> 0;
        const maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
        const temp2 = (S0 + maj) >>> 0;

        h = g; g = f; f = e;
        e = (d + temp1) >>> 0;
        d = c; c = b; b = a;
        a = (temp1 + temp2) >>> 0;
      }

      h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
    }

    const digest = new Uint8Array(32);
    const words = [h0, h1, h2, h3, h4, h5, h6, h7];
    for (let i = 0; i < 8; i++) {
      digest[i * 4] = (words[i] >>> 24) & 0xff;
      digest[i * 4 + 1] = (words[i] >>> 16) & 0xff;
      digest[i * 4 + 2] = (words[i] >>> 8) & 0xff;
      digest[i * 4 + 3] = words[i] & 0xff;
    }
    return digest;
  }

  function deriveVaultKeys(password, salt, iterations) {
    let k = sha256Bytes(utf8ToBytes(`${salt}:${password}`));
    for (let i = 1; i < iterations; i++) {
      k = sha256Bytes(k);
    }
    const encKey = sha256Bytes(concatBytes(utf8ToBytes('enc:'), k));
    const macKey = sha256Bytes(concatBytes(utf8ToBytes('mac:'), k));
    return { encKey, macKey };
  }

  function decryptVaultWithKeys(vault, encKey, macKey) {
    if (!vault || !vault.ciphertext || !vault.tag) return null;
    const cipherBytes = hexToBytes(vault.ciphertext);
    const expectedTag = hexToBytes(vault.tag);
    const actualTag = sha256Bytes(concatBytes(macKey, cipherBytes));
    if (!bytesEqual(actualTag, expectedTag)) return null;

    const plainBytes = new Uint8Array(cipherBytes.length);
    let ks = null;
    const blockBuf = new Uint8Array(encKey.length + 4);
    blockBuf.set(encKey, 0);
    for (let pos = 0; pos < cipherBytes.length; pos++) {
      if (pos % 32 === 0) {
        const blockIdx = Math.floor(pos / 32);
        blockBuf[encKey.length] = (blockIdx >>> 24) & 0xff;
        blockBuf[encKey.length + 1] = (blockIdx >>> 16) & 0xff;
        blockBuf[encKey.length + 2] = (blockIdx >>> 8) & 0xff;
        blockBuf[encKey.length + 3] = blockIdx & 0xff;
        ks = sha256Bytes(blockBuf);
      }
      plainBytes[pos] = cipherBytes[pos] ^ ks[pos % 32];
    }

    try {
      return JSON.parse(bytesToUtf8(plainBytes));
    } catch (e) {
      return null;
    }
  }

  /* ==========================================================================
     HTML Sanitizer (Prevents XSS in custom items & expenses)
     ========================================================================== */
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  /* ==========================================================================
     Universal Clipboard Copy with Automatic Textarea Fallback
     ========================================================================== */
  function copyTextToClipboard(text, successMsg = '📋 已複製！', fallbackHintMsg = '') {
    if (navigator.clipboard && window.isSecureContext && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(successMsg);
      }).catch(() => {
        fallbackCopy(text, successMsg, fallbackHintMsg);
      });
    } else {
      fallbackCopy(text, successMsg, fallbackHintMsg);
    }
  }

  function fallbackCopy(text, successMsg, fallbackHintMsg = '') {
    try {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-9999px';
      textArea.style.top = '0';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const successful = document.execCommand('copy');
      document.body.removeChild(textArea);
      if (successful) {
        showToast(successMsg);
      } else if (fallbackHintMsg) {
        showToast(fallbackHintMsg);
      } else {
        showToast(`📋 請長按複製：${text}`);
      }
    } catch (err) {
      if (fallbackHintMsg) {
        showToast(fallbackHintMsg);
      } else {
        showToast(`📋 請長按複製：${text}`);
      }
    }
  }

  /* ==========================================================================
     Accurate Geodesic Haversine Distance & Transit Engine for Okinawa
     ========================================================================== */
  function calcDistanceKm(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  /**
   * Calculates realistic Okinawa transit distance and driving duration
   * Accounts for island winding coastal roads (1.28x factor), downtown Naha vs outer island speeds,
   * walking mode for short distances (<0.8km), and terminal parking buffer.
   */
  function calculateTransit(fromItem, toItem) {
    if (!fromItem || !toItem || typeof fromItem.lat !== 'number' || typeof toItem.lat !== 'number') {
      return { distanceKm: 0, durationMins: 0, isWalk: false, text: '無交通數據' };
    }

    const straightDist = calcDistanceKm(fromItem.lat, fromItem.lng, toItem.lat, toItem.lng);

    // Identical location or same venue within 80m
    if (straightDist < 0.08 || (fromItem.nameZh && fromItem.nameZh === toItem.nameZh) || (fromItem.id && fromItem.id === toItem.id)) {
      return {
        distanceKm: 0,
        durationMins: 0,
        isWalk: true,
        text: '🚶 同地點 / 步行即達 (約 0~2 分鐘)'
      };
    }

    // Island terrain winding factor (coastal highways & city grids): 1.28x
    const roadDist = straightDist * 1.28;

    // Short distance (< 800m) is walking
    if (roadDist < 0.8) {
      const meters = Math.max(50, Math.round(roadDist * 1000));
      const mins = Math.max(1, Math.round(meters / 75)); // 4.5 km/h = 75 m/min
      return {
        distanceKm: Number(roadDist.toFixed(2)),
        durationMins: mins,
        isWalk: true,
        text: `🚶 步行約 ${meters} 公尺 (約 ${mins} 分鐘)`
      };
    }

    // Driving speed profile:
    // Downtown Naha (26.18~26.25 Lat, 127.65~127.72 Lng) has heavy traffic: ~26 km/h
    // Central/Northern coastal highways: ~38 km/h
    const inNaha = (fromItem.lat >= 26.18 && fromItem.lat <= 26.25 && fromItem.lng >= 127.65 && fromItem.lng <= 127.72) ||
                   (toItem.lat >= 26.18 && toItem.lat <= 26.25 && toItem.lng >= 127.65 && toItem.lng <= 127.72);
    const avgSpeed = inNaha ? 26 : 38;
    // 3 minutes parking/intersection buffer
    const estMins = Math.max(4, Math.round(3 + (roadDist / avgSpeed) * 60));

    return {
      distanceKm: Number(roadDist.toFixed(1)),
      durationMins: estMins,
      isWalk: false,
      text: `🚗 車程約 ${roadDist.toFixed(1)} 公里 (預估 ${estMins} 分鐘)`
    };
  }

  function formatTransitInfo(fromItem, toItem) {
    return calculateTransit(fromItem, toItem).text;
  }

  function formatMinutesToTime(totalMins) {
    let daysOffset = Math.floor(totalMins / (24 * 60));
    let mins = totalMins % (24 * 60);
    if (mins < 0) {
      mins += 24 * 60;
      daysOffset -= 1;
    }
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    const timeStr = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    return daysOffset > 0 ? `${timeStr} (+${daysOffset}天)` : timeStr;
  }

  /**
   * Chains and ripples the full day schedule from start time
   * Stop 1: arrival = startTime, departure = arrival + duration
   * Transit to Stop 2: driveMins
   * Stop 2: arrival = departure1 + driveMins, departure = arrival + duration
   * ...
   */
  function calculateDayTimeline(dayObj) {
    if (!dayObj) dayObj = {};
    const startTimeStr = dayObj.startTime || '09:00';
    const parts = startTimeStr.split(':').map(Number);
    const startH = isNaN(parts[0]) ? 9 : parts[0];
    const startM = isNaN(parts[1]) ? 0 : parts[1];
    let currentMins = startH * 60 + startM;

    const rawStops = Array.isArray(dayObj.stops) ? dayObj.stops : [];
    let totalDriveMins = 0;
    let totalDriveKm = 0;
    let totalActivityMins = 0;

    const computedStops = [];
    let prevValidStop = null;

    for (let i = 0; i < rawStops.length; i++) {
      let stop = rawStops[i];
      if (!stop) continue;
      if (typeof stop === 'string') {
        stop = createPlannerStop(stop);
      }
      const duration = Math.max(5, Number(stop.durationMinutes || stop.defaultDurationMinutes) || 60);
      totalActivityMins += duration;

      let transitFromPrev = null;
      if (prevValidStop) {
        transitFromPrev = calculateTransit(prevValidStop, stop);
        totalDriveMins += transitFromPrev.durationMins;
        totalDriveKm += transitFromPrev.distanceKm;
        currentMins += transitFromPrev.durationMins;
      }

      const arrivalMins = currentMins;
      const departureMins = arrivalMins + duration;
      currentMins = departureMins;

      computedStops.push({
        ...stop,
        durationMinutes: duration,
        arrivalMins,
        departureMins,
        arrivalTime: formatMinutesToTime(arrivalMins),
        departureTime: formatMinutesToTime(departureMins),
        transitFromPrev
      });

      prevValidStop = stop;
    }

    // Calculate Dual-Generation Metrics
    let seniorLoadScore = 0;
    let youngPhotoCount = 0;
    let harmonySum = 0;

    for (const stop of computedStops) {
      const gen = stop.generation || {};
      const senior = gen.senior || {};
      const young = gen.young || {};
      const hScore = (gen.harmony && typeof gen.harmony.score === 'number') 
        ? gen.harmony.score 
        : (typeof gen.harmonyScore === 'number' ? gen.harmonyScore : 9.5);
      harmonySum += hScore;

      if (senior.walkingScore === 'red') seniorLoadScore += 3;
      else if (senior.walkingScore === 'amber') seniorLoadScore += 2;
      else seniorLoadScore += 1;

      if (young.photoSpot || young.trendyFood) youngPhotoCount += 1;
    }

    const avgHarmonyScore = computedStops.length > 0 ? Number((harmonySum / computedStops.length).toFixed(1)) : 9.5;
    let seniorLoadLabel = '🟢 平緩舒活';
    if (seniorLoadScore >= 12 || computedStops.length >= 7) {
      seniorLoadLabel = '🔴 步數偏多 (多歇息)';
    } else if (seniorLoadScore >= 8 || computedStops.length >= 5) {
      seniorLoadLabel = '🟡 步調適中';
    }

    return {
      computedStops,
      totalDriveMins,
      totalDriveKm: Number(totalDriveKm.toFixed(1)),
      totalActivityMins,
      finishTime: rawStops.length > 0 ? formatMinutesToTime(currentMins) : '--:--',
      stopsCount: rawStops.length,
      seniorLoadLabel,
      youngPhotoCount,
      avgHarmonyScore
    };
  }

  /* ==========================================================================
     Stop Factory & Catalog Lookups
     ========================================================================== */
  function findCatalogSpot(id) {
    if (!id) return null;

    if (typeof SPOTS_CATALOG !== 'undefined') {
      const found = SPOTS_CATALOG.find(s => s.id === id);
      if (found) return found;
    }

    if (typeof SCHEDULE_ITEMS !== 'undefined') {
      const foundItem = SCHEDULE_ITEMS.find(s => s.id === id || s.spotId === id);
      if (foundItem) {
        return {
          id: foundItem.id,
          spotId: foundItem.spotId || foundItem.id,
          image: foundItem.image || '',
          imageFallback: foundItem.imageFallback || '',
          imageCaption: foundItem.imageCaption || foundItem.nameZh || foundItem.name || '',
          name: foundItem.name,
          nameZh: foundItem.nameZh,
          nameJa: foundItem.nameJa,
          category: foundItem.category,
          categoryLabel: foundItem.categoryLabel,
          icon: foundItem.icon,
          lat: foundItem.lat,
          lng: foundItem.lng,
          address: foundItem.address,
          mapCode: foundItem.mapCode,
          defaultDurationMinutes: foundItem.durationMinutes || 60,
          tags: foundItem.tags || [],
          desc: foundItem.desc || '',
          tips: foundItem.tips || '',
          generation: foundItem.generation || {}
        };
      }
    }

    // Also search active planner custom stops
    if (typeof state !== 'undefined' && state.plannerData && Array.isArray(state.plannerData.days)) {
      for (const d of state.plannerData.days) {
        if (Array.isArray(d.stops)) {
          const foundInPlanner = d.stops.find(s => s.id === id || s.instanceId === id);
          if (foundInPlanner) return foundInPlanner;
        }
      }
    }

    return null;
  }

  function resolveSpotImage(itemOrSpot) {
    function withAliases(image, imageFallback, imageCaption) {
      return {
        image,
        imageFallback,
        imageCaption,
        src: image,
        fallback: imageFallback,
        caption: imageCaption
      };
    }
    if (!itemOrSpot) {
      return withAliases(
        'images/spots/spot-ocean-tree.jpg',
        'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg/960px-Southern_Beach_Hotel_%5E_Resort_-_panoramio.jpg',
        '沖繩海濱實景'
      );
    }
    if (itemOrSpot.image) {
      return withAliases(
        itemOrSpot.image,
        itemOrSpot.imageFallback || itemOrSpot.image,
        itemOrSpot.imageCaption || itemOrSpot.nameZh || itemOrSpot.name || '沖繩景點實景'
      );
    }
    const refId = itemOrSpot.spotId || itemOrSpot.id;
    const catMatch = refId ? findCatalogSpot(refId) : null;
    if (catMatch && catMatch.image) {
      return withAliases(
        catMatch.image,
        catMatch.imageFallback || catMatch.image,
        catMatch.imageCaption || catMatch.nameZh || itemOrSpot.nameZh || '沖繩景點實景'
      );
    }
    if (typeof SPOTS_CATALOG !== 'undefined' && itemOrSpot.nameZh) {
      const byName = SPOTS_CATALOG.find(s => s.nameZh === itemOrSpot.nameZh || s.name === itemOrSpot.name);
      if (byName && byName.image) {
        return withAliases(
          byName.image,
          byName.imageFallback || byName.image,
          byName.imageCaption || byName.nameZh || '沖繩景點實景'
        );
      }
    }
    const catFallbacks = {
      food: 'images/spots/spot-eibun-soba.jpg',
      shopping: 'images/spots/spot-parco-city.jpg',
      attraction: 'images/spots/spot-naminoue-shrine.jpg',
      hotel: 'images/spots/spot-ocean-tree.jpg',
      transport: 'images/spots/spot-toyota.jpg'
    };
    const defaultImg = catFallbacks[itemOrSpot.category] || 'images/spots/spot-chura-sun-beach.jpg';
    return withAliases(
      defaultImg,
      defaultImg,
      itemOrSpot.nameZh || itemOrSpot.name || '沖繩自駕景點實景'
    );
  }

  window.appHandleImgError = function(imgEl) {
    if (!imgEl) return;
    const fb = (typeof imgEl.getAttribute === 'function' ? imgEl.getAttribute('data-fallback') : null) || (imgEl.dataset && imgEl.dataset.fallback) || '';
    const tried = imgEl.dataset && (imgEl.dataset.triedFallback || imgEl.dataset.fallbackTried);
    if (fb && imgEl.src !== fb && !tried) {
      if (imgEl.dataset) {
        imgEl.dataset.triedFallback = '1';
        imgEl.dataset.fallbackTried = '1';
      }
      imgEl.src = fb;
      return;
    }
    const wrapper = typeof imgEl.closest === 'function' ? imgEl.closest('.spot-photo-banner, .picker-spot-photo-wrap, .planner-spot-photo-banner, .modal-spot-hero-photo, .photo-strip-card-img-wrap') : null;
    if (wrapper) {
      wrapper.classList.add('img-load-fallback');
    }
  };

  function createPlannerStop(spotIdOrObj) {
    let base = null;
    if (typeof spotIdOrObj === 'string') {
      base = findCatalogSpot(spotIdOrObj);
    } else if (typeof spotIdOrObj === 'object' && spotIdOrObj !== null) {
      base = spotIdOrObj;
    }

    const instanceId = 'stop-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7);

    if (base) {
      const imgMeta = resolveSpotImage(base);
      return {
        instanceId,
        id: base.id || instanceId,
        spotId: base.spotId || base.id || instanceId,
        image: imgMeta.image,
        imageFallback: imgMeta.imageFallback,
        imageCaption: imgMeta.imageCaption,
        name: base.name || '自訂停靠點',
        nameZh: base.nameZh || base.name || '自訂停靠點',
        nameJa: base.nameJa || '',
        category: base.category || 'attraction',
        categoryLabel: base.categoryLabel || '景點文化',
        icon: base.icon || '📍',
        lat: typeof base.lat === 'number' ? base.lat : 26.2124,
        lng: typeof base.lng === 'number' ? base.lng : 127.6809,
        address: base.address || '沖繩縣',
        mapCode: base.mapCode || '無',
        durationMinutes: base.durationMinutes || base.defaultDurationMinutes || 60,
        tags: Array.isArray(base.tags) ? [...base.tags] : ['自由行程'],
        desc: base.desc || '',
        tips: base.tips || '',
        generation: base.generation ? JSON.parse(JSON.stringify(base.generation)) : {
          senior: { walkingLoad: '平緩輕鬆', walkingScore: 'green', seatingRest: '備有座位可休憩', keyTip: '留意步調與洗手間位置' },
          young: { photoSpot: '特色地標拍照打卡', trendyFood: '周邊特色店家', keyTip: '注意營業時間' },
          harmony: { score: 9.5, advice: '互相協調停留時間，長輩休息與年輕人探索兼顧。' }
        }
      };
    }

    const defaultImgMeta = resolveSpotImage(null);
    return {
      instanceId,
      id: instanceId,
      spotId: instanceId,
      image: defaultImgMeta.image,
      imageFallback: defaultImgMeta.imageFallback,
      imageCaption: defaultImgMeta.imageCaption,
      name: '自訂私房節點',
      nameZh: '自訂私房節點',
      nameJa: '',
      category: 'attraction',
      categoryLabel: '景點文化',
      icon: '📍',
      lat: 26.2124,
      lng: 127.6809,
      address: '沖繩縣',
      mapCode: '自訂',
      durationMinutes: 60,
      tags: ['自訂'],
      desc: '',
      tips: '',
      generation: {
        senior: { walkingLoad: '平緩舒適', walkingScore: 'green', seatingRest: '請先確認現場座椅', keyTip: '下車先找洗手間' },
        young: { photoSpot: '自訂拍攝視角', trendyFood: '私房美食探索', keyTip: '彈性探索' },
        harmony: { score: 9.2, advice: '自由規劃，隨時依體力調整。' }
      }
    };
  }

  function getInitialPlannerData() {
    const saved = safeStorageGet('okinawa_custom_planner_data', null);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.days) && parsed.days.length >= 5) {
          return parsed;
        }
      } catch (e) {
        if (typeof console !== 'undefined' && console.warn) {
          console.warn('Failed to parse saved planner data, loading default', e);
        }
      }
    }

    // Default initialization from PRESET_ITINERARIES.official_5d
    if (typeof PRESET_ITINERARIES !== 'undefined' && PRESET_ITINERARIES.official_5d) {
      const preset = PRESET_ITINERARIES.official_5d;
      return {
        activeDayIndex: 0,
        days: preset.days.map((d, idx) => ({
          day: idx + 1,
          title: d.title || `第 ${idx + 1} 天行程`,
          startTime: d.startTime || '09:00',
          stops: d.spotIds.map(id => createPlannerStop(id)).filter(Boolean)
        }))
      };
    }

    // Fallback if preset is missing
    return {
      activeDayIndex: 0,
      days: [
        { day: 1, title: '首日啟程・經典行程', startTime: '09:00', stops: [] }
      ]
    };
  }

  /* ==========================================================================
     Application State Management
     ========================================================================== */
  const savedActiveDayRaw = parseInt(safeStorageGet('okinawa_active_day', '1'), 10);
  const initialActiveDay = (!isNaN(savedActiveDayRaw) && savedActiveDayRaw >= 0 && savedActiveDayRaw <= 5) ? savedActiveDayRaw : 1;

  const state = {
    itineraryMode: 'official', // 'official' | 'planner'
    generationPerspective: 'both', // 'both' | 'senior' | 'young'
    activeDay: initialActiveDay, // 0 = all days, 1..5 for official (defaults to Day 1)
    activeCategory: 'all',
    searchQuery: '',
    checklistFilter: 'all', // 'all' | 'pending' | 'essential'
    mobileFiltersOpen: false,
    favorites: JSON.parse(safeStorageGet('okinawa_favorites', '[]')),
    checklist: JSON.parse(safeStorageGet('okinawa_checklist', 'null')),
    expenses: JSON.parse(safeStorageGet('okinawa_expenses', '[]')),
    exchangeRate: parseFloat(safeStorageGet('okinawa_rate', '0.215')),
    theme: safeStorageGet('okinawa_theme', (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')),
    mobileView: 'timeline', // 'timeline' | 'map'
    map: null,
    markers: [],
    markerMap: new Map(),
    polyline: null,
    plannerMarkers: [],
    plannerPolyline: null,
    plannerData: getInitialPlannerData(),
    selectedFlightId: safeStorageGet('okinawa_selected_flight', (typeof DEFAULT_OKINAWA_FLIGHT_ID !== 'undefined' ? DEFAULT_OKINAWA_FLIGHT_ID : 'ci-oka-morning-roundtrip')),
    customFlightData: JSON.parse(safeStorageGet('okinawa_custom_flight_data', 'null')),
    flightFilter: 'all',
    gmapMode: safeStorageGet('okinawa_gmap_mode', 'embed'),
    gmapApiKey: safeStorageGet('google_maps_api_key', ''),
    googleMap: null,
    googleMarkers: [],
    googleMarkerMap: new Map(),
    googlePolyline: null,
    googleTrafficLayer: null,
    googleTrafficEnabled: false,
    privacyUnlocked: false,
    unlockedSecrets: null,
    currentModalSpotId: null,
    mobileCompactCards: true,
    lazyCompactMode: safeStorageGet('okinawa_lazy_mode', '1') !== '0',
    overviewBoardCollapsed: false,
    boughtShoppingIds: JSON.parse(safeStorageGet('okinawa_bought_shopping_v1', '[]') || '[]'),
    shoppingView: 'by-stop',
    shoppingStopFilter: 'all',
    shoppingCatFilter: 'all',
    currentLightboxShopId: null,
    activeToolkitTab: 'panel-crossgen',
    activeSectionHash: '',
    activeShopHubSpotId: '',
    isRestoringFromUrl: false,
    weatherData: null,
    weatherSource: 'snapshot',
    weatherLastChecked: '',
    jmaReportTime: '',
    weatherLoading: false,
    weatherSwapPair: JSON.parse(safeStorageGet('okinawa_weather_swap_pair_v2', 'null') || 'null'),
    openRainBackupDays: {}
  };

  let mapGestureLocked = (typeof window !== 'undefined' && window.innerWidth <= 768);
  const pickerState = {
    category: 'all',
    gen: 'all',
    query: ''
  };

  const PUBLIC_OCEAN_TREE_MASK = {
    address: '沖縄県糸満市（詳細地址已加密，點擊輸入密碼解鎖）',
    baseAddress: '沖縄県糸満市（敏感資訊已鎖定，請輸入密碼解鎖）',
    mapCode: '🔒 密碼保護',
    googleQuery: '沖縄県糸満市',
    lat: 26.1360,
    lng: 127.6780
  };

  function isSensitiveSpot(itemOrSpot) {
    if (!itemOrSpot || typeof itemOrSpot !== 'object') return false;
    return itemOrSpot.spotId === 'spot-ocean-tree' || itemOrSpot.id === 'spot-ocean-tree';
  }

  function sanitizePlannerDataForStorage(plannerData) {
    if (!plannerData || !Array.isArray(plannerData.days)) return plannerData;
    const cloned = JSON.parse(JSON.stringify(plannerData));
    cloned.days.forEach(day => {
      if (Array.isArray(day.stops)) {
        day.stops.forEach(stop => {
          if (isSensitiveSpot(stop)) {
            stop.address = PUBLIC_OCEAN_TREE_MASK.address;
            stop.mapCode = PUBLIC_OCEAN_TREE_MASK.mapCode;
            stop.googleQuery = PUBLIC_OCEAN_TREE_MASK.googleQuery;
            stop.lat = PUBLIC_OCEAN_TREE_MASK.lat;
            stop.lng = PUBLIC_OCEAN_TREE_MASK.lng;
          }
        });
      }
    });
    return cloned;
  }

  function savePlannerData() {
    safeStorageSet('okinawa_custom_planner_data', JSON.stringify(sanitizePlannerDataForStorage(state.plannerData)));
  }

  function applyPrivacyStateToData() {
    const unlocked = Boolean(state.privacyUnlocked && state.unlockedSecrets);
    const acc = unlocked ? state.unlockedSecrets.accommodation : null;
    const chicUrl = unlocked ? (state.unlockedSecrets.chictripUrl || '') : '';

    if (typeof TRIP_METADATA !== 'undefined') {
      TRIP_METADATA.chictripUrl = chicUrl;
      if (TRIP_METADATA.baseLocation) {
        TRIP_METADATA.baseLocation.address = unlocked ? acc.address : PUBLIC_OCEAN_TREE_MASK.baseAddress;
        TRIP_METADATA.baseLocation.lat = unlocked ? acc.lat : PUBLIC_OCEAN_TREE_MASK.lat;
        TRIP_METADATA.baseLocation.lng = unlocked ? acc.lng : PUBLIC_OCEAN_TREE_MASK.lng;
      }
    }

    if (typeof SPOTS_CATALOG !== 'undefined' && Array.isArray(SPOTS_CATALOG)) {
      SPOTS_CATALOG.forEach(spot => {
        if (isSensitiveSpot(spot)) {
          spot.address = unlocked ? acc.address : PUBLIC_OCEAN_TREE_MASK.address;
          spot.mapCode = unlocked ? acc.mapCode : PUBLIC_OCEAN_TREE_MASK.mapCode;
          spot.lat = unlocked ? acc.lat : PUBLIC_OCEAN_TREE_MASK.lat;
          spot.lng = unlocked ? acc.lng : PUBLIC_OCEAN_TREE_MASK.lng;
        }
      });
    }

    if (typeof SCHEDULE_ITEMS !== 'undefined' && Array.isArray(SCHEDULE_ITEMS)) {
      SCHEDULE_ITEMS.forEach(item => {
        if (isSensitiveSpot(item)) {
          item.address = unlocked ? acc.address : PUBLIC_OCEAN_TREE_MASK.address;
          item.mapCode = unlocked ? acc.mapCode : PUBLIC_OCEAN_TREE_MASK.mapCode;
          item.googleQuery = unlocked ? acc.googleQuery : PUBLIC_OCEAN_TREE_MASK.googleQuery;
          item.lat = unlocked ? acc.lat : PUBLIC_OCEAN_TREE_MASK.lat;
          item.lng = unlocked ? acc.lng : PUBLIC_OCEAN_TREE_MASK.lng;
        }
      });
    }

    if (state.plannerData && Array.isArray(state.plannerData.days)) {
      state.plannerData.days.forEach(day => {
        if (Array.isArray(day.stops)) {
          day.stops.forEach(stop => {
            if (isSensitiveSpot(stop)) {
              stop.address = unlocked ? acc.address : PUBLIC_OCEAN_TREE_MASK.address;
              stop.mapCode = unlocked ? acc.mapCode : PUBLIC_OCEAN_TREE_MASK.mapCode;
              stop.googleQuery = unlocked ? acc.googleQuery : PUBLIC_OCEAN_TREE_MASK.googleQuery;
              stop.lat = unlocked ? acc.lat : PUBLIC_OCEAN_TREE_MASK.lat;
              stop.lng = unlocked ? acc.lng : PUBLIC_OCEAN_TREE_MASK.lng;
            }
          });
        }
      });
    }
  }

  function unlockSensitiveVault(pin, rememberDevice = false) {
    if (typeof SENSITIVE_VAULT === 'undefined') {
      return { ok: false, error: '加密資料庫尚未載入' };
    }
    const cleanPin = String(pin || '').trim();
    if (!cleanPin) {
      return { ok: false, error: '請輸入 4 位數密碼' };
    }
    const keys = deriveVaultKeys(cleanPin, SENSITIVE_VAULT.salt, SENSITIVE_VAULT.iterations || 2000);
    const decrypted = decryptVaultWithKeys(SENSITIVE_VAULT, keys.encKey, keys.macKey);
    if (!decrypted || !decrypted.accommodation) {
      return { ok: false, error: '密碼錯誤，請重新輸入 4 位數密碼' };
    }

    state.privacyUnlocked = true;
    state.unlockedSecrets = decrypted;
    const keyBundle = JSON.stringify({
      e: bytesToHex(keys.encKey),
      m: bytesToHex(keys.macKey)
    });
    safeSessionSet('okinawa_vault_session_keys', keyBundle);
    if (rememberDevice) {
      safeStorageSet('okinawa_vault_saved_keys', keyBundle);
    }

    applyPrivacyStateToData();
    refreshAllPrivacyUI();
    return { ok: true, data: decrypted };
  }

  function lockSensitiveVault() {
    state.privacyUnlocked = false;
    state.unlockedSecrets = null;
    safeSessionRemove('okinawa_vault_session_keys');
    safeStorageRemove('okinawa_vault_saved_keys');
    applyPrivacyStateToData();
    refreshAllPrivacyUI();
  }

  function tryRestorePrivacySession() {
    if (typeof SENSITIVE_VAULT === 'undefined') return false;
    const raw = safeSessionGet('okinawa_vault_session_keys') || safeStorageGet('okinawa_vault_saved_keys');
    if (!raw) {
      applyPrivacyStateToData();
      return false;
    }
    try {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.e && parsed.m) {
        const decrypted = decryptVaultWithKeys(SENSITIVE_VAULT, hexToBytes(parsed.e), hexToBytes(parsed.m));
        if (decrypted && decrypted.accommodation) {
          state.privacyUnlocked = true;
          state.unlockedSecrets = decrypted;
          applyPrivacyStateToData();
          return true;
        }
      }
    } catch (err) {
      // Ignore corrupt stored session
    }
    safeSessionRemove('okinawa_vault_session_keys');
    safeStorageRemove('okinawa_vault_saved_keys');
    applyPrivacyStateToData();
    return false;
  }

  // Cache pristine baseline schedule items snapshot on load
  const BASELINE_SCHEDULE_SNAPSHOT = (typeof SCHEDULE_ITEMS !== 'undefined' && Array.isArray(SCHEDULE_ITEMS))
    ? JSON.parse(JSON.stringify(SCHEDULE_ITEMS))
    : [];

  function restoreOfficialBaseline() {
    state.selectedFlightId = (typeof DEFAULT_OKINAWA_FLIGHT_ID !== 'undefined' ? DEFAULT_OKINAWA_FLIGHT_ID : 'ci-oka-morning-roundtrip');
    safeStorageRemove('okinawa_selected_flight');
    if (typeof SCHEDULE_ITEMS !== 'undefined' && Array.isArray(SCHEDULE_ITEMS)) {
      SCHEDULE_ITEMS.forEach(it => {
        const snap = BASELINE_SCHEDULE_SNAPSHOT.find(b => b.id === it.id);
        if (snap) {
          it.time = snap.time;
          it.desc = snap.desc;
          it.nameZh = snap.nameZh;
        }
      });
    }
    applyPrivacyStateToData();
    updateFlightUI(getSelectedFlight());
    renderTimeline();
    if (typeof renderTripOverviewBoard === 'function') renderTripOverviewBoard();
    showToast('✈️ 已恢復為官方推薦基準行程 (Day 1 11:00 取車 · Day 5 08:00~16:50)');
  }

  // Initialize Theme
  document.documentElement.setAttribute('data-theme', state.theme);
  updateThemeIcon();
  updateThemeMeta();

  // Initialize Packing Checklist if not in storage
  if (!state.checklist && typeof PACKING_CHECKLIST_DATA !== 'undefined') {
    state.checklist = PACKING_CHECKLIST_DATA.map(item => ({
      ...item,
      checked: false
    }));
    saveChecklist();
  }

  // Restore saved/session privacy unlock state BEFORE rendering timeline & map
  tryRestorePrivacySession();

  // Initialize UI Components
  initThemeToggle();
  initCountdown();
  initModeSwitcher();
  initPerspectiveSwitcher();
  initDayTabs();
  initCategoryPills();
  initSearch();
  initMobileViewSwitcher();
  initMap();
  renderTimeline();
  initPlannerStudio();
  initSpotPickerModal();
  initToolkitTabs();
  initShoppingGuide();
  initChecklist();
  initBudgetTracker();
  initChicTripSharing();
  initModal();
  initPrivacyVaultModal();
  initFlightSelector();
  const savedFlightId = safeStorageGet('okinawa_selected_flight');
  if (savedFlightId) {
    syncFlightToItinerary(getSelectedFlight(), false);
  } else {
    updateFlightUI(getSelectedFlight());
  }
  initScrollspyAndBackToTop();

  /* ==========================================================================
     Theme Switcher
     ========================================================================== */
  function initThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle-btn');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', state.theme);
      safeStorageSet('okinawa_theme', state.theme);
      updateThemeIcon();
      updateThemeMeta();
      showToast(state.theme === 'dark' ? '🌙 已切換為深色模式' : '☀️ 已切換為淺色模式');
    });
  }

  function updateThemeIcon() {
    const toggleBtn = document.getElementById('theme-toggle-btn');
    if (toggleBtn) {
      toggleBtn.textContent = state.theme === 'dark' ? '☀️' : '🌙';
    }
  }

  function updateThemeMeta() {
    const metaThemeColor = document.getElementById('meta-theme-color');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', state.theme === 'dark' ? '#11161A' : '#F3F5F4');
    }
  }

  /* ==========================================================================
     Countdown Timer
     ========================================================================== */
  function initCountdown() {
    const targetDate = new Date((typeof TRIP_METADATA !== 'undefined' && TRIP_METADATA.departureDate) || '2026-12-12T11:00:00+09:00').getTime();
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-mins');
    const secsEl = document.getElementById('cd-secs');
    const wrapEl = document.getElementById('countdown-wrap');
    if (!daysEl) return;

    function update() {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        if (wrapEl) {
          wrapEl.innerHTML = '<div style="font-weight:700;font-size:1.1rem;color:var(--emerald);">🎉 沖繩自駕之旅熱烈出發中！享受冬日海風！</div>';
        }
        return;
      }

      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);

      daysEl.textContent = String(d).padStart(2, '0');
      hoursEl.textContent = String(h).padStart(2, '0');
      minsEl.textContent = String(m).padStart(2, '0');
      secsEl.textContent = String(s).padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
  }

  /* ==========================================================================
     Mode Switcher (Official 5-Day vs Custom Planner Studio)
     ========================================================================== */
  function initModeSwitcher() {
    const btnOfficial = document.getElementById('btn-mode-official');
    const btnPlanner = document.getElementById('btn-mode-planner');
    const navPlannerLink = document.getElementById('nav-planner-link');
    const heroBtnPlanner = document.getElementById('hero-btn-planner');
    const navScheduleLink = document.getElementById('nav-schedule-link');

    if (btnOfficial) {
      btnOfficial.addEventListener('click', () => switchItineraryMode('official'));
    }
    if (btnPlanner) {
      btnPlanner.addEventListener('click', () => switchItineraryMode('planner'));
    }
    if (navPlannerLink) {
      navPlannerLink.addEventListener('click', (e) => {
        e.preventDefault();
        switchItineraryMode('planner');
        scrollToSchedule();
      });
    }
    if (heroBtnPlanner) {
      heroBtnPlanner.addEventListener('click', () => {
        switchItineraryMode('planner');
        scrollToSchedule();
      });
    }
    if (navScheduleLink) {
      navScheduleLink.addEventListener('click', (e) => {
        e.preventDefault();
        switchItineraryMode('official');
        scrollToSchedule();
      });
    }
  }

  function scrollToSchedule() {
    const target = document.getElementById('schedule-section');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function switchItineraryMode(mode) {
    state.itineraryMode = mode;
    const btnOfficial = document.getElementById('btn-mode-official');
    const btnPlanner = document.getElementById('btn-mode-planner');
    const officialContainer = document.getElementById('official-schedule-container');
    const officialFilterControls = document.getElementById('official-filter-controls');
    const plannerContainer = document.getElementById('custom-planner-container');
    const scrollerWrap = document.getElementById('map-spots-scroller-wrap');
    const dayTabsEl = document.getElementById('day-tabs-container');
    const toggleFiltersBtn = document.getElementById('btn-toggle-filters');
    const overviewSection = document.getElementById('trip-overview-section');

    if (mode === 'official') {
      if (btnOfficial) btnOfficial.classList.add('active');
      if (btnPlanner) btnPlanner.classList.remove('active');
      if (overviewSection) overviewSection.style.display = '';
      if (officialContainer) officialContainer.style.display = 'block';
      if (officialFilterControls) officialFilterControls.style.display = '';
      if (dayTabsEl) dayTabsEl.style.display = '';
      if (toggleFiltersBtn) toggleFiltersBtn.style.display = '';
      if (plannerContainer) plannerContainer.style.display = 'none';
      if (scrollerWrap) scrollerWrap.style.display = 'block';
      renderTimeline();
      updateMapMarkers();
      showToast('🗓️ 已切換為「官方推薦行程」模式');
    } else {
      if (btnOfficial) btnOfficial.classList.remove('active');
      if (btnPlanner) btnPlanner.classList.add('active');
      if (overviewSection) overviewSection.style.display = 'none';
      if (officialContainer) officialContainer.style.display = 'none';
      if (officialFilterControls) officialFilterControls.style.display = 'none';
      if (dayTabsEl) dayTabsEl.style.display = 'none';
      if (toggleFiltersBtn) toggleFiltersBtn.style.display = 'none';
      if (plannerContainer) plannerContainer.style.display = 'flex';
      if (scrollerWrap) scrollerWrap.style.display = 'none';
      renderPlannerStudio();
      showToast('🛠️ 已切換為「自由客製規劃」模式');
    }

    if (state.map) {
      setTimeout(() => {
        state.map.invalidateSize();
        fitMapToCurrentMarkers();
      }, 150);
    }
    state.activeSectionHash = '';
    syncUrlToCurrentState({ spot: '', modal: false, shopItem: '', hash: '' });
  }

  /* ==========================================================================
     Generation Perspective Switcher (Both / Senior 40~60 / Young 25~35)
     ========================================================================== */
  function initPerspectiveSwitcher() {
    const bar = document.getElementById('generation-perspective-bar');
    if (!bar) return;

    const btns = bar.querySelectorAll('.gen-btn');
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        const gen = btn.dataset.gen;
        if (!gen) return;
        state.generationPerspective = gen;
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        if (state.itineraryMode === 'official') {
          renderTimeline();
          updateMapMarkers();
          syncFilterSummaryUI();
        } else {
          renderPlannerStudio();
        }

        if (gen === 'both') {
          showToast('👥 雙世代全覽：長輩舒活 × 年輕探索雙軌並行');
        } else if (gen === 'senior') {
          showToast('🧓 熟齡舒活視角：聚焦低步數、無障礙動線、座椅空調與清淡海味');
        } else if (gen === 'young') {
          showToast('📸 年輕探索視角：聚焦IG美拍照、排隊話題美食、潮流服飾與夜生活');
        }
        syncUrlToCurrentState();
      });
    });
  }

  /* ==========================================================================
     Dual-Generation Card Markup Generator
     ========================================================================== */
  function renderGenerationCardHtml(genData) {
    if (!genData) return '';
    const senior = genData.senior || {};
    const young = genData.young || {};
    const harmonyScore = (genData.harmony && typeof genData.harmony.score === 'number') 
      ? genData.harmony.score 
      : (typeof genData.harmonyScore === 'number' ? genData.harmonyScore : 9.5);
    const harmonyAdvice = (genData.harmony && genData.harmony.advice) 
      ? genData.harmony.advice 
      : (genData.harmonyAdvice || '');

    const walkMeterColor = senior.walkingScore === 'green' ? '#10b981' : (senior.walkingScore === 'amber' ? '#f59e0b' : (senior.walkingScore === 'red' ? '#ef4444' : '#10b981'));

    if (state.generationPerspective === 'senior') {
      return `
        <div class="card-dual-gen-wrap">
          <div class="gen-pill-box senior" style="border-left-width: 5px;">
            <div style="width: 100%;">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; margin-bottom: 0.35rem; flex-wrap: wrap;">
                <span class="gen-pill-label senior-text" style="font-size: 0.9rem;">🧓 40~60歲 熟齡舒活指南</span>
                <span class="walking-meter-pill" style="border: 1px solid ${walkMeterColor}; color: ${walkMeterColor}; font-size: 0.775rem; font-weight: 700; padding: 0.15rem 0.5rem; border-radius: var(--radius-full);">
                  🚶 步數強度：${escapeHtml(senior.walkingLoad || '平緩舒適')}
                </span>
              </div>
              <div style="font-size: 0.85rem; color: var(--text-main); line-height: 1.5; margin-bottom: 0.3rem;">
                <strong>🪑 休憩環境：</strong>${escapeHtml(senior.seatingRest || '備有座椅空調可供休息')}
              </div>
              <div style="font-size: 0.85rem; color: var(--text-main); line-height: 1.5; margin-bottom: 0.3rem;">
                <strong>🍵 食事養生：</strong>${escapeHtml(senior.foodHighlights || '提供清雅在地風味或熱飲')}
              </div>
              <div style="font-size: 0.85rem; color: var(--text-main); line-height: 1.5; margin-bottom: 0.3rem;">
                <strong>⛩️ 文化伴手：</strong>${escapeHtml(senior.cultureShopping || '在地精緻特產與身心祈福')}
              </div>
              <div class="gen-tip-highlight senior">
                💡 舒活叮嚀：${escapeHtml(senior.keyTip || '出入口多設有平緩坡道與無障礙洗手間，可放慢腳步。')}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (state.generationPerspective === 'young') {
      return `
        <div class="card-dual-gen-wrap">
          <div class="gen-pill-box young" style="border-left-width: 5px;">
            <div style="width: 100%;">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; margin-bottom: 0.35rem; flex-wrap: wrap;">
                <span class="gen-pill-label young-text" style="font-size: 0.9rem;">📸 25~35歲 年輕探索指南</span>
                <span class="tag-badge gen-young-badge" style="font-size: 0.775rem;">✨ 潮流打卡必拍</span>
              </div>
              <div style="font-size: 0.85rem; color: var(--text-main); line-height: 1.5; margin-bottom: 0.3rem;">
                <strong>📷 IG絕景機位：</strong>${escapeHtml(young.photoSpot || '必拍出片取景角度')}
              </div>
              <div style="font-size: 0.85rem; color: var(--text-main); line-height: 1.5; margin-bottom: 0.3rem;">
                <strong>🍜 話題美食：</strong>${escapeHtml(young.trendyFood || '網路爆紅排隊必吃')}
              </div>
              <div style="font-size: 0.85rem; color: var(--text-main); line-height: 1.5; margin-bottom: 0.3rem;">
                <strong>🛍️ 潮流亮點：</strong>${escapeHtml(young.shoppingNightlife || '特色潮流、露營選品或微醺夜生活')}
              </div>
              <div class="gen-tip-highlight young">
                ⚡ 探索攻略：${escapeHtml(young.keyTip || '建議提早拍照排隊，兼顧同伴作息。')}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // Default: 'both'
    return `
      <div class="card-dual-gen-wrap">
        <div class="gen-pill-box senior">
          <div>
            <div style="display: flex; align-items: center; gap: 0.4rem; margin-bottom: 0.25rem;">
              <span class="gen-pill-label senior-text">🧓 熟齡舒活</span>
              <span style="font-size:0.75rem; color: ${walkMeterColor}; font-weight:700;">${escapeHtml(senior.walkingLoad || '輕鬆')}</span>
            </div>
            <div style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.5;">
              ${escapeHtml(senior.keyTip || senior.seatingRest || '低負擔平坦動線')}
            </div>
          </div>
        </div>

        <div class="gen-pill-box young">
          <div>
            <div style="display: flex; align-items: center; gap: 0.4rem; margin-bottom: 0.25rem;">
              <span class="gen-pill-label young-text">📸 年輕探索</span>
              <span class="gen-young-tag" style="font-size:0.75rem; font-weight:700;">#打卡話題</span>
            </div>
            <div style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.5;">
              ${escapeHtml(young.photoSpot || young.trendyFood || '必訪特色亮點')}
            </div>
          </div>
        </div>

        <div class="gen-pill-box harmony">
          <div>
            <span class="gen-pill-label harmony-text">🤝 契合度 ${harmonyScore}/10</span>
            <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.2rem; line-height: 1.5;">
              ${escapeHtml(harmonyAdvice || '兼顧不同步調，各取所需全家開心。')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     Official Schedule Day Tabs & Filter State Management
     ========================================================================== */
  function selectOfficialDay(dayNum, shouldScroll = false) {
    state.activeDay = dayNum;
    safeStorageSet('okinawa_active_day', String(dayNum));

    const container = document.getElementById('day-tabs-container');
    if (container) {
      container.querySelectorAll('.day-tab-btn').forEach(b => {
        const isActive = parseInt(b.dataset.day, 10) === dayNum;
        if (b.classList && typeof b.classList.toggle === 'function') {
          b.classList.toggle('active', isActive);
        } else if (b.classList) {
          if (isActive) b.classList.add('active');
          else b.classList.remove('active');
        }
        if (isActive && typeof container.scrollLeft === 'number') {
          container.scrollLeft = b.offsetLeft - (container.clientWidth / 2) + (b.clientWidth / 2);
        }
      });
    }

    renderTripOverviewBoard();
    renderTimeline();
    updateMapMarkers();
    updateCategoryPillCounts();
    syncFilterSummaryUI();

    if (shouldScroll) {
      const target = document.getElementById('official-schedule-container') || document.getElementById('schedule-section');
      if (target && typeof target.scrollIntoView === 'function') {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    if (!state.isRestoringFromUrl) {
      state.activeSectionHash = '';
      syncUrlToCurrentState({ spot: '', modal: false, shopItem: '', hash: '' });
    }
  }

  function resetAllOfficialFilters() {
    state.activeCategory = 'all';
    state.searchQuery = '';
    state.generationPerspective = 'both';

    const searchInput = document.getElementById('schedule-search-input');
    const clearBtn = document.getElementById('schedule-search-clear');
    if (searchInput) searchInput.value = '';
    if (clearBtn) clearBtn.style.display = 'none';

    document.querySelectorAll('.cat-pill').forEach(p => {
      if (p.classList) {
        if (p.dataset.category === 'all') p.classList.add('active');
        else p.classList.remove('active');
      }
    });

    const genBar = document.getElementById('generation-perspective-bar');
    if (genBar) {
      genBar.querySelectorAll('.gen-btn').forEach(b => {
        if (b.classList) {
          if (b.dataset.gen === 'both') b.classList.add('active');
          else b.classList.remove('active');
        }
      });
    }

    renderTimeline();
    updateMapMarkers();
    syncFilterSummaryUI();
    syncUrlToCurrentState({ spot: '', modal: false, hash: '' });
    showToast('↺ 已重設所有篩選條件');
  }

  function syncFilterSummaryUI() {
    const activeParts = [];
    const catNames = {
      food: '美食',
      shopping: '購物',
      attraction: '景點',
      'transport-hotel': '交通/住宿',
      senior: '熟齡友善',
      young: '人氣打卡',
      harmony: '全家共融',
      favorites: '收藏'
    };
    if (state.activeCategory && state.activeCategory !== 'all') {
      activeParts.push(`分類：${catNames[state.activeCategory] || state.activeCategory}`);
    }
    if (state.generationPerspective && state.generationPerspective !== 'both') {
      activeParts.push(state.generationPerspective === 'senior' ? '視角：熟齡 40–60' : '視角：年輕 25–35');
    }
    if (state.searchQuery) {
      activeParts.push(`搜尋：「${state.searchQuery}」`);
    }

    const countBadge = document.getElementById('active-filter-count-badge');
    if (countBadge) {
      if (activeParts.length > 0) {
        countBadge.textContent = String(activeParts.length);
        countBadge.style.display = 'inline-flex';
      } else {
        countBadge.style.display = 'none';
      }
    }

    const summaryEl = document.getElementById('active-filters-summary');
    const summaryTextEl = document.getElementById('active-filters-text');
    if (summaryEl && summaryTextEl) {
      if (activeParts.length > 0) {
        summaryTextEl.textContent = `已套用條件：${activeParts.join(' · ')}`;
        summaryEl.style.display = 'flex';
      } else {
        summaryEl.style.display = 'none';
        summaryTextEl.textContent = '';
      }
    }

    const filterControls = document.getElementById('official-filter-controls');
    if (filterControls && filterControls.classList && typeof filterControls.classList.toggle === 'function') {
      filterControls.classList.toggle('filters-open', Boolean(state.mobileFiltersOpen || activeParts.length > 0));
    }
  }

  function getShortSpotLabel(item) {
    if (!item) return '';
    if (item.spotId === 'spot-ocean-tree') return 'Ocean Tree';
    if (item.spotId === 'spot-toyota') return item.id === 'd5-5' ? 'Toyota 還車' : 'Toyota 取車';
    const shortMap = {
      'spot-depo-island-parking': 'Depo D 停車',
      'spot-american-village': '北谷美國村',
      'spot-costco-nanjo': 'COSTCO 好市多',
      'spot-itoman-fish': '糸滿魚市場',
      'spot-kokusai-dori': '國際通商店街',
      'spot-shabu-nakama': '島涮涮鍋 NAKAMA',
      'spot-makishi-market': '第一牧志市場',
      'spot-itoman-gyomin': '糸滿漁民食堂',
      'spot-naminoue-shrine': '波上宮',
      'spot-dfs-okinawa': 'DFS 免稅店',
      'spot-eibun-soba': '沖繩麵 EIBUN',
      'spot-sports-depo': 'Sports Depo',
      'spot-senagajima': '瀨長島夕陽',
      'spot-maxvalu': '美思佰樂超市',
      'spot-daruma-temple': '西來院 達磨寺',
      'spot-seven-eleven-shuri': '7-11 鮮奶茶',
      'spot-jojoen': '敘敘苑燒肉',
      'spot-parco-city': 'PARCO CITY',
      'spot-workman-plus': 'Workman Plus',
      'spot-katsunoya': 'かつ乃屋豬排',
      'spot-tonkatsu-koyaji': '小やじ豬排',
      'spot-toyosaki-roadside': '道之驛 豐崎',
      'spot-aeon-naha': '永旺 那霸店',
      'spot-tondo-ramen': '通堂拉麵',
      'spot-naha-airport': '那霸機場'
    };
    if (item.spotId && Object.prototype.hasOwnProperty.call(shortMap, item.spotId)) {
      return shortMap[item.spotId];
    }
    return item.nameZh || item.name || '';
  }

  function renderTripOverviewBoard() {
    const board = document.getElementById('trip-overview-board');
    if (!board || typeof DAY_SUMMARIES === 'undefined' || typeof SCHEDULE_ITEMS === 'undefined') return;

    const shortThemeMap = {
      1: '北谷美國村 × 好市多',
      2: 'DFS × MainPlace × 漁民食堂',
      3: '敘敘苑 × PARCO 5H',
      4: '魚市場 × NAKAMA × 瀨長島',
      5: '永旺 × 通堂 × 返台'
    };

    board.innerHTML = DAY_SUMMARIES.map(d => {
      const dayStops = SCHEDULE_ITEMS.filter(it => it.day === d.day);
      const isSelected = state.activeDay === d.day;
      const isAllMode = state.activeDay === 0;
      const dateParts = String(d.date || '').split('/');
      const mmdd = dateParts.length === 3 ? `${dateParts[1]}/${dateParts[2]}` : d.date;
      const shortDay = String(d.dayOfWeek || '').replace('星期', '');
      const cardCls = `overview-day-card${isSelected ? ' is-active' : ''}${isAllMode ? ' is-all-mode' : ''}`;

      const rowsHtml = dayStops.map(stop => {
        const label = getShortSpotLabel(stop);
        return `
          <button type="button" class="overview-stop-row" data-overview-day="${d.day}" data-overview-stop="${escapeHtml(stop.id)}" title="${escapeHtml(stop.time)} ${escapeHtml(stop.nameZh || stop.name)}（點擊看詳情）">
            <span class="ov-time">${escapeHtml(stop.time)}</span>
            <span class="ov-name">${escapeHtml(label)}</span>
          </button>
        `;
      }).join('');

      return `
        <div class="${cardCls}">
          <button type="button" class="overview-day-head" data-overview-day="${d.day}" title="點擊查看 Day ${d.day} 完整行程與地圖">
            <div class="overview-day-top">
              <span class="overview-day-badge">Day ${d.day}</span>
              <span class="overview-day-date">${escapeHtml(mmdd)} (${escapeHtml(shortDay)})</span>
              <span class="overview-day-count">${dayStops.length}站</span>
            </div>
            <div class="overview-day-theme">${escapeHtml(shortThemeMap[d.day] || d.title)}</div>
          </button>
          <div class="overview-stop-list">
            ${rowsHtml}
          </div>
        </div>
      `;
    }).join('');

    if (typeof board.querySelectorAll === 'function') {
      board.querySelectorAll('.overview-day-head').forEach(btn => {
        btn.addEventListener('click', () => {
          const dayNum = parseInt(btn.dataset.overviewDay, 10);
          if (isNaN(dayNum)) return;
          if (state.itineraryMode !== 'official') {
            switchItineraryMode('official');
          }
          selectOfficialDay(dayNum, true);
        });
      });

      board.querySelectorAll('.overview-stop-row').forEach(btn => {
        btn.addEventListener('click', () => {
          const dayNum = parseInt(btn.dataset.overviewDay, 10);
          const stopId = btn.dataset.overviewStop;
          if (!isNaN(dayNum)) {
            if (state.itineraryMode !== 'official') {
              switchItineraryMode('official');
            }
            if (state.activeDay !== dayNum) {
              selectOfficialDay(dayNum, false);
            }
          }
          if (stopId && typeof window.appOpenModal === 'function') {
            window.appOpenModal(stopId);
          }
        });
      });
    }
  }

  function initDayTabs() {
    const container = document.getElementById('day-tabs-container');
    if (!container || typeof DAY_SUMMARIES === 'undefined') return;

    let html = '';

    DAY_SUMMARIES.forEach(d => {
      const activeClass = state.activeDay === d.day ? 'active' : '';
      const shortDay = String(d.dayOfWeek || '').replace('星期', '');
      html += `
        <button class="day-tab-btn ${activeClass}" data-day="${d.day}">
          Day ${d.day} · ${escapeHtml(d.date.split('/')[1])}/${escapeHtml(d.date.split('/')[2])} (${escapeHtml(shortDay)})
        </button>
      `;
    });

    html += `
      <button class="day-tab-btn ${state.activeDay === 0 ? 'active' : ''}" data-day="0">
        5天全覽
      </button>
    `;

    container.innerHTML = html;

    const activeTab = container.querySelector('.day-tab-btn.active');
    if (activeTab && container && typeof container.scrollLeft === 'number') {
      container.scrollLeft = activeTab.offsetLeft - (container.clientWidth / 2) + (activeTab.clientWidth / 2);
    }

    container.querySelectorAll('.day-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const dayNum = parseInt(btn.dataset.day, 10);
        const shouldScroll = typeof window !== 'undefined' && window.innerWidth <= 900 && window.scrollY > 420;
        selectOfficialDay(dayNum, shouldScroll);
      });
    });

    // Wire 5-Day Overview collapse/expand toggle once
    const overviewToggleBtn = document.getElementById('btn-toggle-overview-board');
    const overviewBoard = document.getElementById('trip-overview-board');
    if (overviewToggleBtn && overviewBoard) {
      overviewToggleBtn.addEventListener('click', () => {
        state.overviewBoardCollapsed = !state.overviewBoardCollapsed;
        if (overviewBoard.classList && typeof overviewBoard.classList.toggle === 'function') {
          overviewBoard.classList.toggle('is-collapsed', state.overviewBoardCollapsed);
        }
        if (typeof overviewToggleBtn.setAttribute === 'function') {
          overviewToggleBtn.setAttribute('aria-expanded', String(!state.overviewBoardCollapsed));
        }
        overviewToggleBtn.textContent = state.overviewBoardCollapsed ? '展開 5 天總覽 ▾' : '收合總覽 ▴';
      });
    }
    renderTripOverviewBoard();

    // Wire filter drawer button and 1-click reset button
    const toggleFiltersBtn = document.getElementById('btn-toggle-filters');
    const filterControls = document.getElementById('official-filter-controls');
    if (toggleFiltersBtn && filterControls) {
      toggleFiltersBtn.addEventListener('click', () => {
        state.mobileFiltersOpen = !state.mobileFiltersOpen;
        if (filterControls.classList && typeof filterControls.classList.toggle === 'function') {
          filterControls.classList.toggle('filters-open', state.mobileFiltersOpen);
        }
        if (typeof toggleFiltersBtn.setAttribute === 'function') {
          toggleFiltersBtn.setAttribute('aria-expanded', String(state.mobileFiltersOpen));
        }
        if (toggleFiltersBtn.classList && typeof toggleFiltersBtn.classList.toggle === 'function') {
          toggleFiltersBtn.classList.toggle('active', state.mobileFiltersOpen);
        }
      });
    }

    const resetAllBtn = document.getElementById('btn-reset-all-filters');
    if (resetAllBtn) {
      resetAllBtn.addEventListener('click', resetAllOfficialFilters);
    }
    syncFilterSummaryUI();
  }

  /* ==========================================================================
     Official Schedule Category & Generation Filter Pills
     ========================================================================== */
  function initCategoryPills() {
    const pills = document.querySelectorAll('.cat-pill');
    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        pills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        state.activeCategory = pill.dataset.category;
        renderTimeline();
        updateMapMarkers();
        syncFilterSummaryUI();
        syncUrlToCurrentState({ spot: '', modal: false });
      });
    });
    updateCategoryPillCounts();
  }

  function updateCategoryPillCounts() {
    if (typeof SCHEDULE_ITEMS === 'undefined') return;

    const dayFiltered = state.activeDay === 0 
      ? SCHEDULE_ITEMS 
      : SCHEDULE_ITEMS.filter(i => i.day === state.activeDay);

    const counts = {
      all: dayFiltered.length,
      food: dayFiltered.filter(i => i.category === 'food').length,
      shopping: dayFiltered.filter(i => i.category === 'shopping').length,
      attraction: dayFiltered.filter(i => i.category === 'attraction').length,
      'transport-hotel': dayFiltered.filter(i => i.category === 'transport' || i.category === 'hotel').length,
      senior: dayFiltered.filter(i => i.generation && i.generation.senior && i.generation.senior.walkingScore !== 'red').length,
      young: dayFiltered.filter(i => i.generation && i.generation.young && (i.generation.young.photoSpot || i.generation.young.trendyFood)).length,
      harmony: dayFiltered.filter(i => ((i.generation && i.generation.harmony && i.generation.harmony.score) || (i.generation && i.generation.harmonyScore) || 0) >= 9.0).length,
      favorites: dayFiltered.filter(i => state.favorites.includes(i.id)).length
    };

    const pillLabels = {
      all: '全部',
      food: '美食',
      shopping: '購物',
      attraction: '景點',
      'transport-hotel': '交通 / 住宿',
      senior: '熟齡友善',
      young: '人氣打卡',
      harmony: '全家共融',
      favorites: '收藏'
    };

    document.querySelectorAll('.cat-pill').forEach(pill => {
      const cat = pill.dataset.category;
      if (pillLabels[cat] !== undefined) {
        pill.innerHTML = `${pillLabels[cat]} <span class="badge-count" style="margin-left:0.35rem;font-size:0.75rem;opacity:0.85;">${counts[cat] !== undefined ? counts[cat] : 0}</span>`;
      }
    });
  }

  /* ==========================================================================
     Search Box Logic
     ========================================================================== */
  function initSearch() {
    const input = document.getElementById('schedule-search-input');
    const clearBtn = document.getElementById('schedule-search-clear');
    if (!input || !clearBtn) return;

    input.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.trim().toLowerCase();
      clearBtn.style.display = state.searchQuery ? 'inline-flex' : 'none';
      renderTimeline();
      updateMapMarkers();
      syncFilterSummaryUI();
    });

    clearBtn.addEventListener('click', () => {
      input.value = '';
      state.searchQuery = '';
      clearBtn.style.display = 'none';
      renderTimeline();
      updateMapMarkers();
      syncFilterSummaryUI();
      input.focus();
    });
  }

  /* ==========================================================================
     Mobile View Switcher (Timeline vs Map)
     ========================================================================== */
  function initMobileViewSwitcher() {
    const btnTimeline = document.getElementById('btn-view-timeline');
    const btnMap = document.getElementById('btn-view-map');
    const btnBackCard = document.getElementById('btn-back-to-timeline-card');
    if (btnBackCard) {
      btnBackCard.addEventListener('click', () => {
        if (state.lastFocusedCardId) {
          window.appScrollToCard(state.lastFocusedCardId);
        } else {
          switchMobileView('timeline');
        }
      });
    }
    if (!btnTimeline || !btnMap) return;

    btnTimeline.addEventListener('click', () => switchMobileView('timeline'));
    btnMap.addEventListener('click', () => switchMobileView('map'));
  }

  function switchMobileView(mode) {
    state.mobileView = mode;
    const btnTimeline = document.getElementById('btn-view-timeline');
    const btnMap = document.getElementById('btn-view-map');
    const layoutGrid = document.getElementById('main-layout-grid');
    if (!btnTimeline || !btnMap || !layoutGrid) return;

    if (mode === 'timeline') {
      btnTimeline.classList.add('active');
      btnMap.classList.remove('active');
      layoutGrid.classList.remove('view-mode-map');
      layoutGrid.classList.add('view-mode-timeline');
      document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
        if (btn.dataset.target) {
          btn.classList.toggle('active', btn.dataset.target === 'schedule-section');
        }
      });
    } else {
      btnMap.classList.add('active');
      btnTimeline.classList.remove('active');
      layoutGrid.classList.remove('view-mode-timeline');
      layoutGrid.classList.add('view-mode-map');
      document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
        if (btn.dataset.target) {
          btn.classList.toggle('active', btn.dataset.target === 'map-section');
        }
      });

      // Unlock map pan/zoom automatically when entering Mobile Map tab
      if (typeof window !== 'undefined' && window.innerWidth <= 900) {
        mapGestureLocked = false;
        syncMapGestureState();
      }

      // Refresh map layout when switching views
      setTimeout(() => {
        if (state.map) {
          state.map.invalidateSize();
          fitMapToCurrentMarkers();
          syncMapGestureState();
        }
      }, 200);
    }
  }

  function fitMapToCurrentMarkers() {
    if (state.googleMap && typeof google !== 'undefined' && google.maps && state.googleMarkers.length > 0) {
      const bounds = new google.maps.LatLngBounds();
      state.googleMarkers.forEach(m => {
        if (typeof m.getPosition === 'function') bounds.extend(m.getPosition());
      });
      state.googleMap.fitBounds(bounds);
      return;
    }
    if (!state.map) return;
    if (state.itineraryMode === 'planner') {
      if (state.plannerPolyline) {
        state.map.fitBounds(state.plannerPolyline.getBounds().pad(0.12));
      } else if (state.plannerMarkers.length > 0) {
        state.map.setView(state.plannerMarkers[0].getLatLng(), 14);
      }
      return;
    }

    if (state.markers.length > 0 && typeof L !== 'undefined') {
      const group = (typeof L.featureGroup === 'function') ? L.featureGroup(state.markers) : (L.FeatureGroup ? new L.FeatureGroup(state.markers) : null);
      if (group && typeof group.getBounds === 'function') {
        const bounds = group.getBounds();
        if (bounds && typeof bounds.pad === 'function') {
          state.map.fitBounds(bounds.pad(0.1));
        } else {
          state.map.fitBounds(bounds);
        }
      }
    }
  }

  function syncScrollerActiveChip(itemId) {
    const scroller = document.getElementById('map-spots-scroller');
    if (!scroller) return;
    scroller.querySelectorAll('.map-spot-chip').forEach(chip => {
      if (chip.dataset.id === itemId) {
        chip.classList.add('active');
        if (scroller) {
          scroller.scrollLeft = chip.offsetLeft - (scroller.clientWidth / 2) + (chip.clientWidth / 2);
        }
      } else {
        chip.classList.remove('active');
      }
    });
  }

  function renderMapSpotsScroller() {
    const scroller = document.getElementById('map-spots-scroller');
    if (!scroller) return;

    const filtered = getFilteredItems();
    if (filtered.length === 0) {
      scroller.innerHTML = '<span style="font-size:0.75rem;color:var(--text-muted);padding:0.25rem 0.5rem;">無符合條件景點</span>';
      return;
    }

    scroller.innerHTML = filtered.map(item => `
      <button class="map-spot-chip" data-id="${escapeHtml(item.id)}" title="${escapeHtml(item.nameZh)}">
        <span>${item.icon}</span>
        <span>${escapeHtml(item.nameZh)}</span>
        <span class="chip-time">${item.time}</span>
      </button>
    `).join('');

    scroller.querySelectorAll('.map-spot-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const id = chip.dataset.id;
        window.appFocusOnMap(id);
      });
    });
  }

  /* ==========================================================================
     Official Schedule Filtering
     ========================================================================== */
  function matchSearchQuery(item, q) {
    if (!q) return true;
    if (item.name && item.name.toLowerCase().includes(q)) return true;
    if (item.nameZh && item.nameZh.toLowerCase().includes(q)) return true;
    if (item.nameJa && item.nameJa.toLowerCase().includes(q)) return true;
    if (item.address && item.address.toLowerCase().includes(q)) return true;
    if (item.mapCode && item.mapCode.toLowerCase().includes(q)) return true;
    if (item.desc && item.desc.toLowerCase().includes(q)) return true;
    if (item.tips && item.tips.toLowerCase().includes(q)) return true;
    if (item.tags && item.tags.some(t => t.toLowerCase().includes(q))) return true;
    if (item.generation) {
      if (item.generation.senior && JSON.stringify(item.generation.senior).toLowerCase().includes(q)) return true;
      if (item.generation.young && JSON.stringify(item.generation.young).toLowerCase().includes(q)) return true;
    }
    return false;
  }

  function getEffectiveSourceDay(displayDay) {
    const pair = state.weatherSwapPair;
    if (Array.isArray(pair) && pair.length === 2) {
      if (displayDay === pair[0]) return pair[1];
      if (displayDay === pair[1]) return pair[0];
    }
    return displayDay;
  }

  function getFilteredItems() {
    if (typeof SCHEDULE_ITEMS === 'undefined') return [];

    const mapped = SCHEDULE_ITEMS.map(item => {
      const displayDay = getEffectiveSourceDay(item.day);
      return displayDay === item.day ? item : Object.assign({}, item, { day: displayDay, originalDay: item.day });
    });

    const filtered = mapped.filter(item => {
      // Day Filter
      if (state.activeDay !== 0 && item.day !== state.activeDay) {
        return false;
      }

      // Category Filter
      if (state.activeCategory === 'favorites') {
        if (!state.favorites.includes(item.id)) return false;
      } else if (state.activeCategory === 'transport-hotel') {
        if (item.category !== 'transport' && item.category !== 'hotel') return false;
      } else if (state.activeCategory === 'senior') {
        if (!item.generation || !item.generation.senior || item.generation.senior.walkingScore === 'red') return false;
      } else if (state.activeCategory === 'young') {
        if (!item.generation || !item.generation.young || (!item.generation.young.photoSpot && !item.generation.young.trendyFood)) return false;
      } else if (state.activeCategory === 'harmony') {
        const score = (item.generation && item.generation.harmony && item.generation.harmony.score) || (item.generation && item.generation.harmonyScore) || 0;
        if (score < 9.0) return false;
      } else if (state.activeCategory !== 'all') {
        if (item.category !== state.activeCategory) return false;
      }

      // Search Query
      if (state.searchQuery && !matchSearchQuery(item, state.searchQuery)) {
        return false;
      }

      return true;
    });

    if (state.activeDay === 0 && Array.isArray(state.weatherSwapPair) && state.weatherSwapPair.length === 2) {
      return filtered.sort((a, b) => a.day - b.day);
    }
    return filtered;
  }

  /* ==========================================================================
     Alternative Meal Group Rendering (2-Choose-1 & Backup Option)
     ========================================================================== */
  function renderAlternativeMealGroupHtml(itemA, itemB, afterGroupItem, index) {
    const isLunch = itemA.alternativeGroupId === 'd3-lunch-choice';
    const groupTitle = isLunch 
      ? '那霸第一公設市場 vs 壺屋文青 雙風格沖繩麵抉擇'
      : '新都心商場沙發續加 vs 牧志職人阿古豬慢炸 雙豬排之夜';
    const groupBadgeText = isLunch
      ? '🍽️ 午餐二選一 · 備選推薦方案'
      : '🍽️ 晚餐二選一 · 備選推薦方案';
    const timeText = isLunch ? '⏰ 14:10 · ⏱️ 約 60~120 分鐘' : '⏰ 18:52 · ⏱️ 約 60 分鐘';
    const groupDesc = isLunch
      ? '長輩熱愛入口即化的400円軟骨老味，年輕人嚮往法式跨界話題天王！兩店相距僅步行4分鐘，同一時段擇一品嚐，亦可分組各取所需後於路口集合。'
      : '長輩享受商場直達地下停車場、沙發寬敞、白飯味噌湯免費續加；年輕老饕渴望朝聖沖繩頂級阿古豬低溫慢炸熟成、微醺居酒屋氛圍！同一時段擇一前往。';
    const harmonyTip = isLunch
      ? '若當日長輩飢餓且不想排隊，首推「方案 A 田舍」；若全家想品嚐新潮得獎名作且願意先抽號逛壺屋陶瓷老街，首選「方案 B EIBUN」。（兩店步行僅相距 310 公尺，約 4 分鐘）。'
      : '若追求室內大型停車、吃飽逛超市買伴手禮，首選「方案 A かつ乃屋」；若全家皆為老饕想小酌品味沖繩頂級阿古豬，首選「方案 B 豚かつ 小やじ」。（兩店車程約 7 分鐘）。';

    const shortNameA = itemA.nameZh.includes('田舍') ? '田舍 沖繩麵' : (itemA.nameZh.includes('かつ乃屋') ? 'かつ乃屋' : itemA.nameZh.split(' ')[0]);
    const shortNameB = itemB.nameZh.includes('EIBUN') ? '沖繩麵 EIBUN' : (itemB.nameZh.includes('小やじ') ? '豚かつ 小やじ' : itemB.nameZh.split(' ')[0]);

    const imgMetaA = resolveSpotImage(itemA);
    const imgMetaB = resolveSpotImage(itemB);
    const gmapA = getSpotGmapLinks(itemA);
    const gmapB = getSpotGmapLinks(itemB);
    const isFavA = state.favorites.includes(itemA.id);
    const isFavB = state.favorites.includes(itemB.id);

    // Outbound transit to subsequent stop (e.g. Sports Depo or Ocean Tree)
    let outboundTransitHtml = '';
    if (afterGroupItem && itemB.day === afterGroupItem.day) {
      const transit = calculateTransit(itemB, afterGroupItem);
      const destinationLabel = escapeHtml(afterGroupItem.nameZh);
      outboundTransitHtml = `
        <div class="transit-connector">
          <span>${transit.isWalk ? '🚶' : '🚗'}</span>
          <span>用餐後前往下一站：<strong>${destinationLabel}</strong> (${transit.text})</span>
        </div>
      `;
    }

    return `
      <div class="timeline-item timeline-item-alt-group" id="alt-group-${escapeHtml(itemA.alternativeGroupId)}">
        <div class="timeline-node">🍽️</div>
        <div class="card-alt-group" data-alt-group="${isLunch ? 'd3-lunch' : 'd4-dinner'}" data-active-option="both">
          <!-- Header -->
          <div class="alt-group-header">
            <div class="alt-group-header-top">
              <span class="alt-group-badge">${groupBadgeText}</span>
              <span class="alt-time-pill">${timeText}</span>
            </div>
            <h3 class="alt-group-title">${groupTitle}</h3>
            <p class="alt-group-desc">${groupDesc}</p>
            
            <!-- Segmented Switcher Pills -->
            <div class="alt-toggle-pills" role="tablist" aria-label="備選用餐方案切換">
              <button type="button" class="alt-toggle-pill" data-alt-target="a" role="tab" aria-selected="false">
                <span class="pill-dot"></span>
                <span class="pill-tag">方案 A</span>
                <span class="pill-name">${escapeHtml(shortNameA)}</span>
              </button>
              <button type="button" class="alt-toggle-pill" data-alt-target="b" role="tab" aria-selected="false">
                <span class="pill-dot"></span>
                <span class="pill-tag">方案 B</span>
                <span class="pill-name">${escapeHtml(shortNameB)}</span>
              </button>
              <button type="button" class="alt-toggle-pill active" data-alt-target="both" role="tab" aria-selected="true">
                <span class="pill-tag">⚖️ 兩案並排</span>
              </button>
            </div>
          </div>

          <!-- Options Container -->
          <div class="alt-options-container">
            <!-- Option A Card -->
            <div class="alt-option-card option-a" id="item-${escapeHtml(itemA.id)}" data-option="a">
              <div class="alt-option-card-header">
                <div class="alt-option-badge-wrap">
                  <span class="alt-option-badge badge-a">${escapeHtml(itemA.alternativeBadge || '方案 A')}</span>
                  <span class="alt-target-audience-pill senior">🧓 長輩力推</span>
                </div>
                <div style="display:flex; align-items:center; gap:0.4rem;">
                  <span class="alt-option-price-hint">${isLunch ? '🪙 400~500円' : '💳 約 1,200~1,800円'}</span>
                  <button type="button" class="btn-star-fav ${isFavA ? 'favorited' : ''}" data-id="${escapeHtml(itemA.id)}" title="${isFavA ? '取消收藏' : '加入收藏'}">
                    ${isFavA ? '★' : '☆'}
                  </button>
                </div>
              </div>

              <div class="alt-option-media" data-action="modal" data-id="${escapeHtml(itemA.id)}" title="點擊檢視「${escapeHtml(itemA.nameZh)}」實景與雙世代攻略">
                <img class="alt-option-img" src="${escapeHtml(imgMetaA.image)}" data-fallback="${escapeHtml(imgMetaA.imageFallback)}" alt="${escapeHtml(itemA.nameZh)}" onerror="window.appHandleImgError(this)" loading="lazy">
                <div class="alt-media-overlay">
                  <span class="alt-media-caption">📸 ${escapeHtml(imgMetaA.imageCaption)}</span>
                </div>
              </div>

              <div class="alt-option-body">
                <div class="alt-card-title-row">
                  <h4 class="alt-card-title">${escapeHtml(itemA.nameZh)}</h4>
                  <div class="alt-card-subtitle">${escapeHtml(itemA.name)} · ${escapeHtml(itemA.nameJa)}</div>
                </div>
                <p class="alt-card-brief">${escapeHtml(itemA.desc)}</p>

                <div class="alt-gen-quick-tags">
                  <div class="alt-gen-tag senior">
                    <span class="alt-gen-icon">🧓</span>
                    <span class="alt-gen-text"><strong>長輩優勢：</strong>${escapeHtml((itemA.generation && itemA.generation.senior && itemA.generation.senior.keyTip) || '平緩舒適免久候')}</span>
                  </div>
                  <div class="alt-gen-tag young">
                    <span class="alt-gen-icon">📸</span>
                    <span class="alt-gen-text"><strong>年輕族群：</strong>${escapeHtml((itemA.generation && itemA.generation.young && itemA.generation.young.keyTip) || '老饕在地私房點')}</span>
                  </div>
                </div>

                <div class="alt-meta-chips">
                  <span class="alt-meta-chip">📍 ${escapeHtml(itemA.address.split('(')[0].trim())}</span>
                  <span class="alt-meta-chip">⏱️ ${escapeHtml(itemA.duration)}</span>
                  ${itemA.tags.slice(0, 3).map(t => `<span class="alt-meta-chip">#${escapeHtml(t)}</span>`).join('')}
                </div>
                ${renderSpotBabyCareHtml(itemA, false)}
              </div>

              <div class="alt-card-actions spot-gmap-actions-bar">
                <a href="${gmapA.navUrl}" target="_blank" rel="noopener" class="btn-gmap-action btn-gmap-nav" title="Google Maps 導航">
                  <span>📍 導航</span>
                </a>
                <button type="button" class="btn-card-action locate" data-action="locate" data-id="${escapeHtml(itemA.id)}" title="在地圖定位">
                  <span>🗺️ 定位</span>
                </button>
                <button type="button" class="btn-card-action" data-action="modal" data-id="${escapeHtml(itemA.id)}" title="檢視詳細攻略">
                  <span>📖 詳情</span>
                </button>
                <button type="button" class="btn-card-action" data-action="copy-mc" data-mapcode="${escapeHtml(itemA.mapCode)}" title="複製 MapCode">
                  <span>📋 MC</span>
                </button>
                <button type="button" class="btn-card-action" data-action="add-to-custom" data-id="${escapeHtml(itemA.id)}" title="加入自訂行程">
                  <span>＋ 規劃</span>
                </button>
              </div>
            </div>

            <!-- VS / OR Divider -->
            <div class="alt-vs-divider">
              <span class="alt-vs-line"></span>
              <span class="alt-vs-badge">OR</span>
              <span class="alt-vs-line"></span>
            </div>

            <!-- Option B Card -->
            <div class="alt-option-card option-b" id="item-${escapeHtml(itemB.id)}" data-option="b">
              <div class="alt-option-card-header">
                <div class="alt-option-badge-wrap">
                  <span class="alt-option-badge badge-b">${escapeHtml(itemB.alternativeBadge || '方案 B')}</span>
                  <span class="alt-target-audience-pill young">📸 年輕人話題首選</span>
                </div>
                <div style="display:flex; align-items:center; gap:0.4rem;">
                  <span class="alt-option-price-hint">${isLunch ? '💳 約 1,000~1,500円' : '💳 約 2,000~3,500円'}</span>
                  <button type="button" class="btn-star-fav ${isFavB ? 'favorited' : ''}" data-id="${escapeHtml(itemB.id)}" title="${isFavB ? '取消收藏' : '加入收藏'}">
                    ${isFavB ? '★' : '☆'}
                  </button>
                </div>
              </div>

              <div class="alt-option-media" data-action="modal" data-id="${escapeHtml(itemB.id)}" title="點擊檢視「${escapeHtml(itemB.nameZh)}」實景與雙世代攻略">
                <img class="alt-option-img" src="${escapeHtml(imgMetaB.image)}" data-fallback="${escapeHtml(imgMetaB.imageFallback)}" alt="${escapeHtml(itemB.nameZh)}" onerror="window.appHandleImgError(this)" loading="lazy">
                <div class="alt-media-overlay">
                  <span class="alt-media-caption">📸 ${escapeHtml(imgMetaB.imageCaption)}</span>
                </div>
              </div>

              <div class="alt-option-body">
                <div class="alt-card-title-row">
                  <h4 class="alt-card-title">${escapeHtml(itemB.nameZh)}</h4>
                  <div class="alt-card-subtitle">${escapeHtml(itemB.name)} · ${escapeHtml(itemB.nameJa)}</div>
                </div>
                <p class="alt-card-brief">${escapeHtml(itemB.desc)}</p>

                <div class="alt-gen-quick-tags">
                  <div class="alt-gen-tag senior">
                    <span class="alt-gen-icon">🧓</span>
                    <span class="alt-gen-text"><strong>長輩優勢：</strong>${escapeHtml((itemB.generation && itemB.generation.senior && itemB.generation.senior.keyTip) || '清爽低負擔舒適坐席')}</span>
                  </div>
                  <div class="alt-gen-tag young">
                    <span class="alt-gen-icon">📸</span>
                    <span class="alt-gen-text"><strong>年輕族群：</strong>${escapeHtml((itemB.generation && itemB.generation.young && itemB.generation.young.keyTip) || '美拍天花板打卡炫耀')}</span>
                  </div>
                </div>

                <div class="alt-meta-chips">
                  <span class="alt-meta-chip">📍 ${escapeHtml(itemB.address.split('(')[0].trim())}</span>
                  <span class="alt-meta-chip">⏱️ ${escapeHtml(itemB.duration)}</span>
                  ${itemB.tags.slice(0, 3).map(t => `<span class="alt-meta-chip">#${escapeHtml(t)}</span>`).join('')}
                </div>
                ${renderSpotBabyCareHtml(itemB, false)}
              </div>

              <div class="alt-card-actions spot-gmap-actions-bar">
                <a href="${gmapB.navUrl}" target="_blank" rel="noopener" class="btn-gmap-action btn-gmap-nav" title="Google Maps 導航">
                  <span>📍 導航</span>
                </a>
                <button type="button" class="btn-card-action locate" data-action="locate" data-id="${escapeHtml(itemB.id)}" title="在地圖定位">
                  <span>🗺️ 定位</span>
                </button>
                <button type="button" class="btn-card-action" data-action="modal" data-id="${escapeHtml(itemB.id)}" title="檢視詳細攻略">
                  <span>📖 詳情</span>
                </button>
                <button type="button" class="btn-card-action" data-action="copy-mc" data-mapcode="${escapeHtml(itemB.mapCode)}" title="複製 MapCode">
                  <span>📋 MC</span>
                </button>
                <button type="button" class="btn-card-action" data-action="add-to-custom" data-id="${escapeHtml(itemB.id)}" title="加入自訂行程">
                  <span>＋ 規劃</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div class="alt-group-footer">
            <div class="alt-harmony-tip">
              <span class="alt-harmony-icon">💡</span>
              <span class="alt-harmony-text"><strong>跨世代決策指引：</strong>${harmonyTip}</span>
            </div>
          </div>
        </div>
        ${outboundTransitHtml}
      </div>
    `;
  }

  /* ==========================================================================
     Official Schedule Timeline Rendering
     ========================================================================== */
  function renderKokusaiParkingHtml(isModal = false) {
    if (typeof KOKUSAI_PARKING_GUIDE === 'undefined' || !KOKUSAI_PARKING_GUIDE || !Array.isArray(KOKUSAI_PARKING_GUIDE.options)) {
      return '';
    }
    const cardsHtml = KOKUSAI_PARKING_GUIDE.options.map((opt, idx) => {
      const tierCls = idx === 0 ? ' is-primary-pick' : '';
      return `
        <div class="parking-opt-card${tierCls}">
          <div class="parking-opt-top">
            <span class="parking-opt-rank">${escapeHtml(opt.rankBadge)}</span>
            <span class="parking-opt-no">#${escapeHtml(opt.no)}</span>
          </div>
          <div class="parking-opt-name">${escapeHtml(opt.nameZh)}</div>
          <div class="parking-opt-ja">${escapeHtml(opt.nameJa)} · ${escapeHtml(opt.area)}</div>
          <div class="parking-opt-meta">
            <span class="parking-meta-pill">🚘 車位 ${escapeHtml(String(opt.spaces))} 格</span>
            <span class="parking-meta-pill is-cost">💴 ${escapeHtml(opt.sunday4hCost)}</span>
            <span class="parking-meta-pill">⏱ ${escapeHtml(opt.fee)}</span>
          </div>
          <div class="parking-opt-walk">🚶 ${escapeHtml(opt.walkHint)}</div>
          <p class="parking-opt-why">${escapeHtml(opt.whyBest)}</p>
          <div class="parking-opt-actions">
            <button type="button" class="btn-parking-mc" data-action="copy-mc" data-mapcode="${escapeHtml(opt.mapCode)}" title="複製日本車機導航 MapCode">
              <span>📋 MC: ${escapeHtml(opt.mapCode)}</span>
            </button>
            <a href="${escapeHtml(opt.gmapUrl)}" target="_blank" rel="noopener" class="btn-parking-nav" title="開啟 Google Maps 導航至此停車場">
              📍 Google 導航
            </a>
          </div>
        </div>
      `;
    }).join('');

    const alertData = KOKUSAI_PARKING_GUIDE.eventTrafficAlert;
    const eventAlertHtml = alertData ? `
      <div class="parking-event-alert">
        <div class="parking-event-headline">${escapeHtml(alertData.headline)}</div>
        <ul class="parking-event-list">
          ${(alertData.events || []).map(ev => `<li>${escapeHtml(ev)}</li>`).join('')}
        </ul>
        <div class="parking-route-box">
          <div class="parking-route-row"><strong>🚫 建議避開：</strong>${escapeHtml(alertData.avoidRoad)}</div>
          <div class="parking-route-row"><strong>🛣️ ${escapeHtml(alertData.inboundRoute)}</strong></div>
          <div class="parking-route-row">${escapeHtml(alertData.outboundRoute)}</div>
          ${alertData.detourGmapUrl ? `<a href="${escapeHtml(alertData.detourGmapUrl)}" target="_blank" rel="noopener" class="btn-parking-detour">🛣️ 開啟內陸避塞最佳路線（Google Maps）</a>` : ''}
        </div>
      </div>
    ` : '';

    return `
      <div class="kokusai-parking-box${isModal ? ' is-modal' : ''}">
        <div class="parking-box-header">
          <div class="parking-box-title-wrap">
            <div class="parking-box-title">${escapeHtml(KOKUSAI_PARKING_GUIDE.title)}</div>
            <div class="parking-box-subtitle">${escapeHtml(KOKUSAI_PARKING_GUIDE.subtitle)}</div>
          </div>
          <a href="${escapeHtml(KOKUSAI_PARKING_GUIDE.sourceUrl)}" target="_blank" rel="noopener" class="parking-source-link" title="查看 kokoni-okinawa.com 46 個國際通停車場完整攻略">
            參考：Kokoni 46場全覽 ↗
          </a>
        </div>
        ${eventAlertHtml}
        <div class="parking-opt-grid">
          ${cardsHtml}
        </div>
      </div>
    `;
  }

  function renderDayEventAdvisoryHtml(dayNum, isMasterView = false) {
    if (typeof LOCAL_EVENTS_ADVISORY === 'undefined' || !Array.isArray(LOCAL_EVENTS_ADVISORY)) {
      return '';
    }
    const adv = LOCAL_EVENTS_ADVISORY.find(x => x.day === dayNum);
    if (!adv) return '';
    const riskCls = adv.riskLevel === 'high' ? 'is-high' : (adv.riskLevel === 'low' ? 'is-low' : 'is-medium');
    const itemsHtml = (adv.events || []).map(ev => `
      <div class="day-event-item">
        <div class="day-event-item-head">
          <span class="day-event-name">${escapeHtml(ev.title)}</span>
          <span class="day-event-time">${escapeHtml(ev.timeVenue)}</span>
        </div>
        <div class="day-event-impact"><strong>🚦 交通影響：</strong>${escapeHtml(ev.impact)}</div>
        <div class="day-event-action"><strong>✅ 行程對策：</strong>${escapeHtml(ev.action)}</div>
      </div>
    `).join('');

    const footerBtn = isMasterView
      ? `<button type="button" class="btn-event-toolkit-link" data-jump-event-day="${adv.day}">🔎 切回 Day ${adv.day} 時間軸 →</button>`
      : `<button type="button" class="btn-event-toolkit-link" data-action="open-events-toolkit">📋 查看 5 天完整活動＆交通總覽 →</button>`;

    return `
      <section class="day-events-advisory-card ${riskCls}${isMasterView ? ' is-master-card' : ''}" id="${isMasterView ? `master-events-day-${adv.day}` : `day-events-advisory-${adv.day}`}">
        <div class="day-events-header">
          <div>
            <div class="day-events-kicker">Day ${adv.day} · ${escapeHtml(adv.dateLabel)}</div>
            <h3 class="day-events-title">🎪 當地大型活動、交通壅塞與出發評估</h3>
          </div>
          <span class="event-risk-badge ${riskCls}">${escapeHtml(adv.riskLabel)}</span>
        </div>
        <div class="event-depart-banner">
          <strong>⏰ 提早出門／動線結論：</strong>${escapeHtml(adv.departAdvice)}
        </div>
        ${adv.extraNotes ? `<div class="event-extra-notes">💡 ${escapeHtml(adv.extraNotes)}</div>` : ''}
        <div class="day-events-list">${itemsHtml}</div>
        <div class="day-events-footer">
          <span class="day-events-region">行經：${escapeHtml(adv.region)}</span>
          ${footerBtn}
        </div>
      </section>
    `;
  }

  /* ==========================================================================
     Live Weather Monitoring (JMA 471000 + JMA GSM), Dynamic Swap & Rain Backups
     ========================================================================== */
  function describeWmoWeather(wmo) {
    const code = Number(wmo) || 0;
    if (code >= 95) return { icon: '⛈️', label: '雷陣雨', severity: 'storm' };
    if (code >= 80) return { icon: '🌦️', label: '陣雨', severity: 'rain' };
    if (code >= 61) return { icon: '🌧️', label: '有雨', severity: 'rain' };
    if (code >= 51) return { icon: '🌦️', label: '短暫細雨', severity: 'rain' };
    if (code === 3) return { icon: '☁️', label: '陰天多雲', severity: 'cloudy' };
    if (code === 2) return { icon: '⛅', label: '晴時多雲', severity: 'partly' };
    return { icon: '☀️', label: '晴朗無雨', severity: 'sunny' };
  }

  function describeJmaWeatherCode(jmaCode) {
    const c = String(jmaCode || '').trim();
    if (!c) return null;
    if (c === '100' || c === '123' || c === '124' || c === '130' || c === '131') return { icon: '☀️', label: '晴朗' };
    if (c === '101' || c === '110' || c === '111' || c === '132') return { icon: '⛅', label: '晴時多雲' };
    if (c.startsWith('1') && (c.includes('2') || c.includes('4'))) return { icon: '🌦️', label: '晴有時短暫雨' };
    if (c === '200' || c === '209' || c === '231') return { icon: '☁️', label: '陰天' };
    if (c === '201' || c === '210' || c === '211' || c === '223') return { icon: '⛅', label: '陰時多雲晴' };
    if (c === '202' || c === '203' || c === '212' || c === '213' || c === '214') return { icon: '🌧️', label: '陰有時短暫雨' };
    if (c.startsWith('2')) return { icon: '🌦️', label: '陰偶有雨' };
    if (c === '300' || c === '301' || c === '302' || c === '303') return { icon: '🌧️', label: '有雨' };
    if (c.startsWith('3')) return { icon: '⛈️', label: '降雨／陣雨' };
    return { icon: '🌦️', label: `氣象廳代碼 ${c}` };
  }

  function getActiveForecastDataset() {
    if (state.weatherData && state.weatherData.naha && state.weatherData.chatan) {
      return state.weatherData;
    }
    if (typeof WEATHER_DYNAMIC_GUIDE !== 'undefined' && WEATHER_DYNAMIC_GUIDE.fallbackForecast) {
      return WEATHER_DYNAMIC_GUIDE.fallbackForecast;
    }
    return null;
  }

  function parseJmaOfficialForecast(jmaJson) {
    if (!Array.isArray(jmaJson) || jmaJson.length < 2) return null;
    const days = {};
    const sec0 = jmaJson[0] || {};
    const sec1 = jmaJson[1] || {};
    const reportDatetime = sec1.reportDatetime || sec0.reportDatetime || '';

    // Section 1: 7-day official weekly forecast (沖縄本島地方 471000 / 那覇 91197)
    const wkTs0 = (sec1.timeSeries && sec1.timeSeries[0]) || {};
    const wkTs1 = (sec1.timeSeries && sec1.timeSeries[1]) || {};
    const wkDates = Array.isArray(wkTs0.timeDefines) ? wkTs0.timeDefines.map(t => String(t).slice(0, 10)) : [];
    const wkAreaWeather = (Array.isArray(wkTs0.areas) && (wkTs0.areas.find(a => a.area && a.area.code === '471000') || wkTs0.areas[0])) || {};
    const wkAreaTemp = (Array.isArray(wkTs1.areas) && (wkTs1.areas.find(a => a.area && a.area.code === '91197') || wkTs1.areas[0])) || {};

    wkDates.forEach((dateStr, i) => {
      const popStr = wkAreaWeather.pops && wkAreaWeather.pops[i];
      const tMinStr = wkAreaTemp.tempsMin && wkAreaTemp.tempsMin[i];
      const tMaxStr = wkAreaTemp.tempsMax && wkAreaTemp.tempsMax[i];
      days[dateStr] = {
        sourceTag: 'jma-official',
        jmaCode: (wkAreaWeather.weatherCodes && wkAreaWeather.weatherCodes[i]) || '',
        reliability: (wkAreaWeather.reliabilities && wkAreaWeather.reliabilities[i]) || '',
        pop: popStr !== '' && popStr != null ? Number(popStr) : null,
        tMin: tMinStr !== '' && tMinStr != null ? Number(tMinStr) : null,
        tMax: tMaxStr !== '' && tMaxStr != null ? Number(tMaxStr) : null,
        windText: ''
      };
    });

    // Section 0: 3-day high-resolution official forecast (本島中南部 471010) overlays when trip dates enter horizon
    const s0Ts0 = (sec0.timeSeries && sec0.timeSeries[0]) || {};
    const s0Ts1 = (sec0.timeSeries && sec0.timeSeries[1]) || {};
    const s0Dates = Array.isArray(s0Ts0.timeDefines) ? s0Ts0.timeDefines.map(t => String(t).slice(0, 10)) : [];
    const s0AreaW = (Array.isArray(s0Ts0.areas) && (s0Ts0.areas.find(a => a.area && a.area.code === '471010') || s0Ts0.areas[0])) || {};
    const s0PopTimes = Array.isArray(s0Ts1.timeDefines) ? s0Ts1.timeDefines : [];
    const s0AreaP = (Array.isArray(s0Ts1.areas) && (s0Ts1.areas.find(a => a.area && a.area.code === '471010') || s0Ts1.areas[0])) || {};

    const popByDate = {};
    s0PopTimes.forEach((tsStr, i) => {
      const ds = String(tsStr).slice(0, 10);
      const pv = s0AreaP.pops && s0AreaP.pops[i];
      if (pv !== '' && pv != null && !isNaN(Number(pv))) {
        popByDate[ds] = Math.max(popByDate[ds] || 0, Number(pv));
      }
    });

    s0Dates.forEach((dateStr, i) => {
      const prev = days[dateStr] || { sourceTag: 'jma-official', reliability: 'A', tMin: null, tMax: null };
      const code = (s0AreaW.weatherCodes && s0AreaW.weatherCodes[i]) || prev.jmaCode || '';
      days[dateStr] = {
        sourceTag: 'jma-official',
        jmaCode: code,
        reliability: prev.reliability || 'A',
        pop: popByDate[dateStr] != null ? popByDate[dateStr] : prev.pop,
        tMin: prev.tMin,
        tMax: prev.tMax,
        windText: (s0AreaW.winds && s0AreaW.winds[i]) || ''
      };
    });

    if (!Object.keys(days).length) return null;
    return { reportDatetime, days };
  }

  function parseJmaModelForecast(rawArr) {
    if (!Array.isArray(rawArr) || rawArr.length < 2) return null;
    const keys = ['naha', 'chatan'];
    const result = { naha: {}, chatan: {} };

    keys.forEach((locKey, idx) => {
      const loc = rawArr[idx];
      if (!loc || !loc.daily || !Array.isArray(loc.daily.time)) return;
      const d = loc.daily;
      const h = loc.hourly || {};
      d.time.forEach((dateStr, i) => {
        const slots = {};
        let daytimeRainSum = 0;
        if (Array.isArray(h.time)) {
          ['09', '12', '15', '18'].forEach(hr => {
            const hi = h.time.indexOf(`${dateStr}T${hr}:00`);
            if (hi >= 0) {
              const r = Number(h.precipitation && h.precipitation[hi]) || 0;
              daytimeRainSum += r;
              slots[hr] = {
                wmo: Number(h.weather_code && h.weather_code[hi]) || 0,
                rain: Math.round(r * 10) / 10,
                wind: Math.round((Number(h.wind_speed_10m && h.wind_speed_10m[hi]) || 0) * 10) / 10
              };
            }
          });
        }
        const wmo = Number(d.weather_code && d.weather_code[i]) || 0;
        const rainSum = Math.round((Number(d.precipitation_sum && d.precipitation_sum[i]) || 0) * 10) / 10;
        let estPop = 10;
        if (daytimeRainSum >= 2.0 || rainSum >= 10) estPop = 65;
        else if (daytimeRainSum >= 0.3 || rainSum >= 3) estPop = 45;
        else if (wmo >= 50 && daytimeRainSum > 0) estPop = 30;

        result[locKey][dateStr] = {
          sourceTag: 'jma-gsm',
          jmaCode: '',
          reliability: '',
          wmo,
          tMin: Number(d.temperature_2m_min && d.temperature_2m_min[i]) || 18,
          tMax: Number(d.temperature_2m_max && d.temperature_2m_max[i]) || 22,
          pop: estPop,
          rainSum,
          windMax: Number(d.wind_speed_10m_max && d.wind_speed_10m_max[i]) || 15,
          slots
        };
      });
    });

    if (!Object.keys(result.naha).length) return null;
    return result;
  }

  function mergeJmaForecasts(officialData, modelData) {
    const base = modelData || (typeof WEATHER_DYNAMIC_GUIDE !== 'undefined' ? WEATHER_DYNAMIC_GUIDE.fallbackForecast : null);
    if (!base && !officialData) return null;
    const out = { naha: {}, chatan: {} };
    const dateList = (typeof WEATHER_DYNAMIC_GUIDE !== 'undefined' && Array.isArray(WEATHER_DYNAMIC_GUIDE.dayProfiles))
      ? WEATHER_DYNAMIC_GUIDE.dayProfiles.map(p => p.date)
      : Object.keys((base && base.naha) || {});

    ['naha', 'chatan'].forEach(locKey => {
      dateList.forEach(ds => {
        const m = (base && base[locKey] && base[locKey][ds]) || (base && base.naha && base.naha[ds]) || {};
        const off = officialData && officialData.days && officialData.days[ds];
        if (off) {
          out[locKey][ds] = Object.assign({}, m, {
            sourceTag: 'jma-official',
            jmaCode: off.jmaCode || m.jmaCode || '',
            reliability: off.reliability || m.reliability || '',
            pop: off.pop != null ? off.pop : (m.pop != null ? m.pop : 20),
            tMin: off.tMin != null ? off.tMin : m.tMin,
            tMax: off.tMax != null ? off.tMax : m.tMax,
            windText: off.windText || ''
          });
        } else if (Object.keys(m).length) {
          out[locKey][ds] = Object.assign({}, m);
        }
      });
    });
    return out;
  }

  function computeDayForecastMetrics(profile, dataset) {
    const locKey = profile.regionKey === 'chatan' ? 'chatan' : 'naha';
    const raw = (dataset && dataset[locKey] && dataset[locKey][profile.date])
      || (dataset && dataset.naha && dataset.naha[profile.date])
      || null;
    if (!raw) return null;

    const slotVals = ['09', '12', '15', '18']
      .map(hr => raw.slots && raw.slots[hr])
      .filter(Boolean);
    const daytimeRain = slotVals.length
      ? Math.round(slotVals.reduce((acc, s) => acc + (Number(s.rain) || 0), 0) * 10) / 10
      : (Number(raw.rainSum) || 0);
    const pop = raw.pop != null ? Number(raw.pop) : 20;
    const rainSum = Number(raw.rainSum) || 0;
    const windMax = Number(raw.windMax) || 15;
    const isOfficial = raw.sourceTag === 'jma-official';
    const jmaDesc = describeJmaWeatherCode(raw.jmaCode);
    const jmaIsRain = String(raw.jmaCode || '').endsWith('2') || String(raw.jmaCode || '').startsWith('3') || String(raw.jmaCode || '') === '212' || String(raw.jmaCode || '') === '214';

    let level = 'sunny';
    let badgeText = '☀️ 晴朗適宜戶外';
    if (rainSum >= 15 || windMax >= 38 || pop >= 70 || daytimeRain >= 5) {
      level = 'storm';
      badgeText = '🌧️ 顯著降雨／強風・強烈建議室內';
    } else if (pop >= 45 || rainSum >= 3 || daytimeRain >= 0.8 || (isOfficial && jmaIsRain)) {
      level = 'rain';
      badgeText = '🌦️ 有雨風險・備雨傘/雨備';
    } else if (pop >= 25 || (raw.wmo === 3 && daytimeRain <= 0.1)) {
      level = 'cloudy';
      badgeText = '⛅ 多雲為主・戶外大致可行';
    } else {
      level = 'sunny';
      badgeText = '☀️ 白天乾爽放晴・戶外黃金日';
    }

    const fallbackWmoMeta = describeWmoWeather(daytimeRain <= 0.1 && pop <= 20 ? 1 : (raw.wmo || 3));
    const icon = jmaDesc ? jmaDesc.icon : fallbackWmoMeta.icon;
    const weatherLabel = jmaDesc ? jmaDesc.label : (daytimeRain <= 0.1 && pop <= 20 ? '晴時多雲（JMA GSM）' : fallbackWmoMeta.label);

    return {
      raw,
      pop,
      daytimeRain,
      level,
      badgeText,
      icon,
      weatherLabel,
      isOfficial
    };
  }

  function analyzeDynamicWeatherPlan(dataset) {
    if (typeof WEATHER_DYNAMIC_GUIDE === 'undefined' || !Array.isArray(WEATHER_DYNAMIC_GUIDE.dayProfiles)) {
      return null;
    }
    const profiles = WEATHER_DYNAMIC_GUIDE.dayProfiles;
    const byDay = {};
    profiles.forEach(p => {
      byDay[p.day] = { profile: p, fc: computeDayForecastMetrics(p, dataset) };
    });

    const d2 = byDay[2];
    const d3 = byDay[3];
    const d4 = byDay[4];
    const d5 = byDay[5];

    let recommendedSwapPair = null;
    let headline = '✅ 行程已完成晴雨最佳化（方案 B）：雨天全室內、晴天跑海景與魚市場！';
    let summary = '日本氣象廳（471000）預報週日 12/13（DFS 等室內）與週一 12/14（PARCO 室內）降雨機率皆為 80%，而週二 12/15 全天 0.0mm 無雨転晴正好安排糸滿魚市場、波上宮、國際通 NAKAMA 13:00 與瀨長島夕陽，無須再對調！';
    let crowdVerdict = '週日（12/13）避開國道 331 航空祭塞車與國際通封街改逛新都心全室內；週一（12/14）PARCO CITY 平日人最少；週二（12/15）國際通無封街好停車＋魚市場全開，動線與人潮皆為最優解！';
    let planBNote = '預定狀態提醒：①「敘敘苑 PARCO CITY 店」原 12/15 訂位請確認改為 12/14（週一）11:15；② 12/15（週二）13:00「島しゃぶしゃぶ NAKAMA」已確定預約（8位：大人7、小孩1・已備註寶寶座敷席 · 午間 L.O. 14:00），糸滿漁民食堂留於週日傍晚避開週二公休。';

    if (d3 && d3.fc && d4 && d4.fc) {
      const r3 = d3.fc.raw.rainSum;
      const p3 = d3.fc.pop;
      const dr4 = d4.fc.daytimeRain;
      const p4 = d4.fc.pop;
      const d2Pop = d2 && d2.fc ? d2.fc.pop : 80;
      const d2Rain = d2 && d2.fc ? d2.fc.raw.rainSum : 15.6;
      const d5Rain = d5 && d5.fc ? d5.fc.daytimeRain : 0;
      if ((p3 >= 50 || r3 >= 4) && dr4 <= 0.3 && (p4 <= 35 || (p3 - p4 >= 30))) {
        recommendedSwapPair = null;
        headline = `✅ 行程已完全吻合最新日本氣象廳預報（全 5 日信賴度 A）！`;
        summary = `12/13(週日) 那霸降雨率 ${d2Pop}% (累計 ${d2Rain}mm) 已安排 DFS/MainPlace 全室內，12/14(週一) ${p3}% (${r3}mm) 已安排 PARCO CITY 5H 全室內；12/15(週二) 為乾爽日（${d4.fc.weatherLabel} ${p4}%・日間 ${dr4}mm 完全無雨），完美承接魚市場、波上宮、國際通 NAKAMA 與瀨長島夕陽！`;
        crowdVerdict = `人潮＆餐廳最佳化：週日新都心室內群避開國道 331 航空祭塞車＋保留週日夜間開門的糸滿漁民食堂（避開週二公休）；週一商場人最少最適合逛 PARCO 5 小時；週二國際通免封街停縣廳前走 1 分鐘即達已預約 13:00 NAKAMA（8位：大人7、小孩1）！`;
        planBNote = `若 12/15(週二) 傍晚突然偶遇海邊局部雲雨，可隨時縮短瀨長島並就近進駐 8 分鐘車程外的全室內「DMM 水族館＋iias 豐崎」；12/16(週三) 上午同樣是 ${d5Rain}mm 晴時多雲好天氣（JMA 201 30% A）可供彈性補拍海景。`;
      } else if ((p4 >= 55 || dr4 >= 2) && d3.fc.daytimeRain <= 0.3 && p3 <= 35) {
        recommendedSwapPair = [3, 4];
        headline = `🚨 日本氣象廳預報反轉：建議將 Day 3 (週一較乾) ↔ Day 4 (週二降雨升高) 對調！`;
        summary = `最新預報顯示 12/14(週一) 轉乾爽（${p3}%・${d3.fc.daytimeRain}mm），而 12/15(週二) 降雨風險升高（${p4}%・${dr4}mm）；點擊下方按鈕即可預覽將「魚市場＋波上宮＋國際通＋瀨長島」切回週一、「PARCO 5H」放週二。`;
      }
    }

    return { byDay, recommendedSwapPair, headline, summary, crowdVerdict, planBNote };
  }

  function applyWeatherSwapPair(pair) {
    state.weatherSwapPair = Array.isArray(pair) && pair.length === 2 ? pair : null;
    if (state.weatherSwapPair) {
      safeStorageSet('okinawa_weather_swap_pair_v2', JSON.stringify(state.weatherSwapPair));
      showToast(`✅ 已套用晴雨動態對調（Day ${state.weatherSwapPair[0]} ↔ Day ${state.weatherSwapPair[1]}）！時間軸與地圖導航已同步切換`);
    } else {
      safeStorageRemove('okinawa_weather_swap_pair_v2');
      showToast('↺ 已還原為最新方案 B Day 1–5 行程順序');
    }
    renderWeatherMonitorBoard();
    renderTimeline();
    updateMapMarkers();
  }

  function fetchLiveOkinawaWeather(isManual = false) {
    if (typeof fetch !== 'function' || typeof WEATHER_DYNAMIC_GUIDE === 'undefined') {
      return;
    }
    if (state.weatherLoading) return;
    state.weatherLoading = true;
    renderWeatherMonitorBoard();

    const jmaOffReq = WEATHER_DYNAMIC_GUIDE.jmaOfficialEndpoint
      ? fetch(WEATHER_DYNAMIC_GUIDE.jmaOfficialEndpoint).then(r => (r.ok ? r.json() : null)).catch(() => null)
      : Promise.resolve(null);
    const jmaGsmReq = WEATHER_DYNAMIC_GUIDE.jmaModelEndpoint
      ? fetch(WEATHER_DYNAMIC_GUIDE.jmaModelEndpoint).then(r => (r.ok ? r.json() : null)).catch(() => null)
      : Promise.resolve(null);

    Promise.all([jmaOffReq, jmaGsmReq])
      .then(([offJson, gsmJson]) => {
        const officialParsed = offJson ? parseJmaOfficialForecast(offJson) : null;
        const modelParsed = gsmJson ? parseJmaModelForecast(gsmJson) : null;
        if (!officialParsed && !modelParsed) {
          throw new Error('Both JMA endpoints unavailable');
        }
        const merged = mergeJmaForecasts(officialParsed, modelParsed);
        if (merged) {
          state.weatherData = merged;
          state.weatherSource = 'live';
          if (officialParsed && officialParsed.reportDatetime) {
            state.jmaReportTime = String(officialParsed.reportDatetime).replace('T', ' ').slice(0, 16) + ' JST';
          }
          const now = new Date();
          const hh = String(now.getHours()).padStart(2, '0');
          const mm = String(now.getMinutes()).padStart(2, '0');
          state.weatherLastChecked = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')} ${hh}:${mm}`;
          if (isManual) showToast('🇯🇵 已同步日本氣象廳官方預報 (471000) 與 JMA 數值模型！');
        }
      })
      .catch(() => {
        state.weatherSource = 'snapshot';
        if (isManual) showToast('ℹ️ 暫時無法連線日本氣象廳，目前顯示最新 2026/12/07 JMA 快照');
      })
      .finally(() => {
        state.weatherLoading = false;
        renderWeatherMonitorBoard();
        renderTimeline();
      });
  }

  function renderRainBackupCardsHtml(profile) {
    return (profile.rainBackups || []).map(rb => `
      <div class="rain-backup-card">
        <div class="rain-backup-head">
          <span class="rain-backup-badge">${escapeHtml(rb.indoorBadge)}</span>
          ${rb.mapCode ? `<span class="rain-backup-mc">MapCode ${escapeHtml(rb.mapCode)}</span>` : ''}
        </div>
        <h5 class="rain-backup-title">${escapeHtml(rb.name)}</h5>
        <div class="rain-backup-meta">🔁 ${escapeHtml(rb.replaceNote)} ｜ 🚗 ${escapeHtml(rb.driveTime)}</div>
        <div class="rain-backup-elder">👴 <strong>長輩／家庭友善：</strong>${escapeHtml(rb.elderFriendly)}</div>
        <p class="rain-backup-detail">${escapeHtml(rb.detail)}</p>
        ${rb.gmapUrl ? `<a href="${escapeHtml(rb.gmapUrl)}" target="_blank" rel="noopener" class="btn-rain-gmap">📍 Google Maps 導航此雨備 ↗</a>` : ''}
      </div>
    `).join('');
  }

  function renderDayWeatherBannerHtml(displayDay) {
    if (typeof WEATHER_DYNAMIC_GUIDE === 'undefined') return '';
    const dataset = getActiveForecastDataset();
    const analysis = analyzeDynamicWeatherPlan(dataset);
    if (!analysis || !analysis.byDay[displayDay]) return '';

    const { profile, fc } = analysis.byDay[displayDay];
    if (!fc) return '';

    const isSwapped = Array.isArray(state.weatherSwapPair) && state.weatherSwapPair.includes(displayDay);
    const partnerDay = isSwapped
      ? (state.weatherSwapPair[0] === displayDay ? state.weatherSwapPair[1] : state.weatherSwapPair[0])
      : null;
    const isRecDay = Array.isArray(analysis.recommendedSwapPair) && analysis.recommendedSwapPair.includes(displayDay);
    const isOpenBackup = Boolean(state.openRainBackupDays[displayDay]);

    const slotsHtml = ['09', '12', '15', '18'].map(hr => {
      const s = fc.raw.slots && fc.raw.slots[hr];
      if (!s) return '';
      const sm = describeWmoWeather(s.rain <= 0 && s.wmo >= 50 ? 2 : s.wmo);
      const rainLabel = s.rain > 0 ? `${s.rain}mm` : '0mm';
      return `<span class="twb-slot">${hr}:00 ${sm.icon} ${rainLabel}</span>`;
    }).join('');

    let swapActionBtnHtml = '';
    if (isSwapped) {
      swapActionBtnHtml = `<button type="button" class="btn-twb-swap is-active" data-action="toggle-weather-swap" data-pair="">↩️ 已與 Day ${partnerDay} 晴雨對調・點此還原</button>`;
    } else if (isRecDay) {
      const recPairStr = JSON.stringify(analysis.recommendedSwapPair);
      swapActionBtnHtml = `<button type="button" class="btn-twb-swap" data-action="toggle-weather-swap" data-pair="${escapeHtml(recPairStr)}">🔄 套用晴雨對調（Day ${analysis.recommendedSwapPair[0]} ↔ Day ${analysis.recommendedSwapPair[1]}）</button>`;
    }

    const srcBadge = fc.isOfficial
      ? `🇯🇵 日本氣象廳官方 (信賴度 ${fc.raw.reliability || 'A'})`
      : '📊 JMA GSM 數值延伸（接近出發日自動轉為氣象廳官方）';

    return `
      <section class="timeline-weather-banner is-${escapeHtml(fc.level)}">
        <div class="twb-top">
          <div class="twb-title-wrap">
            <span class="twb-kicker">${escapeHtml(srcBadge)} · ${escapeHtml(profile.date)} (${escapeHtml(profile.weekday)})</span>
            <div class="twb-headline">
              <span class="twb-temp">${fc.icon} ${escapeHtml(fc.weatherLabel)} · ${Math.round(fc.raw.tMin)}–${Math.round(fc.raw.tMax)}°C</span>
              <span class="twb-pop-pill">降雨率 ${fc.pop}% · 估雨量 ${fc.raw.rainSum}mm · 陣風 ${fc.raw.windMax}km/h</span>
              <span class="twb-crowd-pill is-${escapeHtml(profile.crowdLevel)}">${escapeHtml(profile.crowdLabel)}</span>
            </div>
          </div>
          <span class="twb-status-tag is-${escapeHtml(fc.level)}">${escapeHtml(fc.badgeText)}</span>
        </div>

        <div class="twb-slots">${slotsHtml}</div>

        <div class="twb-advice">
          <strong>🌤️ 日本氣象廳評估 ＆ 節假日人潮：</strong>${escapeHtml(profile.fixedWarning)}
        </div>

        <div class="twb-actions">
          ${swapActionBtnHtml}
          <button type="button" class="btn-twb-rain" data-action="toggle-day-rain-backup" data-day="${displayDay}" aria-expanded="${isOpenBackup}">
            ${isOpenBackup ? '▲ 收合本日雨備方案' : `☔ 展開本日雨備／好天氣調度方案（${(profile.rainBackups || []).length} 個方案）`}
          </button>
          <button type="button" class="btn-twb-panel" data-action="jump-weather-panel">🇯🇵 5 天氣象廳預報＆一鍵排程調整 ➔</button>
        </div>

        ${isOpenBackup ? `
          <div class="timeline-rain-drawer">
            <div class="rain-backup-grid">${renderRainBackupCardsHtml(profile)}</div>
          </div>
        ` : ''}
      </section>
    `;
  }

  function renderWeatherMonitorBoard() {
    const board = document.getElementById('weather-monitor-board');
    if (!board || typeof WEATHER_DYNAMIC_GUIDE === 'undefined') return;

    const dataset = getActiveForecastDataset();
    const analysis = analyzeDynamicWeatherPlan(dataset);
    if (!analysis) return;

    const isSwapped = Array.isArray(state.weatherSwapPair) && state.weatherSwapPair.length === 2;
    const recPair = analysis.recommendedSwapPair;
    const jmaTimeNote = state.jmaReportTime ? `｜JMA 發布：${state.jmaReportTime}` : '';
    const checkedLabel = state.weatherSource === 'live' && state.weatherLastChecked
      ? `🇯🇵 日本氣象廳官方 (471000) ＋ JMA GSM 已同步（${state.weatherLastChecked}${jmaTimeNote}）`
      : `📦 已載入 ${WEATHER_DYNAMIC_GUIDE.snapshotUpdatedAt} 氣象快照`;

    const dayCardsHtml = WEATHER_DYNAMIC_GUIDE.dayProfiles.map(profile => {
      const entry = analysis.byDay[profile.day];
      const fc = entry && entry.fc;
      if (!fc) return '';
      const slotMiniHtml = ['09', '12', '15', '18'].map(hr => {
        const s = fc.raw.slots && fc.raw.slots[hr];
        if (!s) return '';
        const sm = describeWmoWeather(s.rain <= 0 && s.wmo >= 50 ? 2 : s.wmo);
        return `<span class="w5-slot">${hr}時 ${sm.icon}${s.rain > 0 ? s.rain + 'mm' : '0mm'}</span>`;
      }).join('');

      const swappedFrom = isSwapped && state.weatherSwapPair.includes(profile.day)
        ? (state.weatherSwapPair[0] === profile.day ? state.weatherSwapPair[1] : state.weatherSwapPair[0])
        : null;

      const srcPillHtml = fc.isOfficial
        ? `<span class="w5-source-pill is-official">🇯🇵 JMA官方</span>${fc.raw.reliability ? `<span class="w5-jma-rel">信賴度 ${escapeHtml(fc.raw.reliability)}</span>` : ''}`
        : `<span class="w5-source-pill is-gsm">📊 JMA GSM數值模型</span>`;

      return `
        <article class="weather-day-card is-${escapeHtml(fc.level)}${swappedFrom ? ' is-swapped' : ''}">
          <div class="w5-head">
            <div>
              <div class="w5-day-label">Day ${profile.day} · ${escapeHtml(profile.date.slice(5))} (${escapeHtml(profile.weekday)})</div>
              <div class="w5-weather-main">${fc.icon} ${escapeHtml(fc.weatherLabel)}</div>
            </div>
            <div class="w5-temp-box">${Math.round(fc.raw.tMin)}–${Math.round(fc.raw.tMax)}°C</div>
          </div>
          <div class="w5-badges">${srcPillHtml}</div>
          <div class="w5-metrics">
            <span>💧 降雨率 ${fc.pop}% (估 ${fc.raw.rainSum}mm)</span>
            <span>💨 陣風 ${fc.raw.windMax}km/h</span>
            <span>🏠 原定室內度 ${profile.indoorRatioPct}%</span>
          </div>
          <div class="w5-slots-row">${slotMiniHtml}</div>
          <div class="w5-badges">
            <span class="weather-crowd-pill is-${escapeHtml(profile.crowdLevel)}">${escapeHtml(profile.crowdLabel)}</span>
            ${swappedFrom ? `<span class="weather-swap-tag">🔄 已對調（目前執行原 Day ${swappedFrom}）</span>` : ''}
          </div>
          <p class="w5-note">${escapeHtml(profile.crowdNote)}</p>
          <button type="button" class="btn-w5-jump" data-jump-weather-day="${profile.day}">查看 Day ${profile.day} 時間軸＆雨備 →</button>
        </article>
      `;
    }).join('');

    const backupDirectoryHtml = WEATHER_DYNAMIC_GUIDE.dayProfiles.map(profile => `
      <div class="rain-day-group">
        <div class="rain-day-group-head">
          <h4>Day ${profile.day}（${escapeHtml(profile.date)} ${escapeHtml(profile.weekday)}）室內雨備 ＆ 晴雨調度</h4>
          <span class="weather-crowd-pill is-${escapeHtml(profile.crowdLevel)}">${escapeHtml(profile.crowdLabel)}</span>
        </div>
        <div class="rain-backup-grid">${renderRainBackupCardsHtml(profile)}</div>
      </div>
    `).join('');

    let swapBtnHtml = '';
    if (isSwapped) {
      swapBtnHtml = `<button type="button" class="btn-weather-swap is-applied" data-action="apply-swap-btn" data-pair="">✅ 已套用晴雨對調預覽（Day ${state.weatherSwapPair[0]} ↔ Day ${state.weatherSwapPair[1]}）· 點此還原原行程</button>`;
    } else if (recPair) {
      swapBtnHtml = `<button type="button" class="btn-weather-swap" data-action="apply-swap-btn" data-pair="${escapeHtml(JSON.stringify(recPair))}">🔄 預報反轉緊急調整（Day ${recPair[0]} 週一 ↔ Day ${recPair[1]} 週二對調預覽）</button>`;
    }

    const jmaUrl = WEATHER_DYNAMIC_GUIDE.jmaWebUrl || 'https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=471000';

    board.innerHTML = `
      <div class="weather-monitor-shell">
        <div class="weather-live-topbar">
          <span class="weather-source-status">${escapeHtml(checkedLabel)}</span>
          <div class="weather-topbar-actions">
            <a href="${escapeHtml(jmaUrl)}" target="_blank" rel="noopener" class="btn-jma-official-link">🇯🇵 氣象廳原文預報 ↗</a>
            <button type="button" class="btn-refresh-weather" data-action="refresh-weather" ${state.weatherLoading ? 'disabled' : ''}>
              ${state.weatherLoading ? '⏳ 正在連線日本氣象廳...' : '🔄 重新抓取日本氣象廳預報'}
            </button>
          </div>
        </div>

        <div class="weather-swap-hero">
          <div class="weather-swap-kicker">🇯🇵 日本氣象廳官方 (471000) × 節假日人潮 動態調度引擎</div>
          <h3 class="weather-swap-title">${escapeHtml(analysis.headline)}</h3>
          <p class="weather-swap-summary">${escapeHtml(analysis.summary)}</p>
          <div class="weather-swap-crowd"><strong>👥 假日人潮評估：</strong>${escapeHtml(analysis.crowdVerdict)}</div>
          ${analysis.planBNote ? `<div class="weather-swap-planb"><strong>🍽️ 若餐廳訂位不改期之「方案 B」：</strong>${escapeHtml(analysis.planBNote)}</div>` : ''}
          <div class="weather-swap-actions">
            ${swapBtnHtml}
            <button type="button" class="btn-weather-scroll-backups" data-action="scroll-rain-directory">☔ 查看 5 天完整室內雨備與晴天加碼卡片 ↓</button>
          </div>
        </div>

        <h3 class="weather-sub-heading">📅 2026/12/12–12/16 日本氣象廳預報 × 假日人潮預警</h3>
        <div class="weather-5day-grid">${dayCardsHtml}</div>

        <h3 class="weather-sub-heading" data-rain-directory-anchor>☔ 每日對應室內雨備 ＆ 好天氣移轉備案總覽（附 MapCode＋導航）</h3>
        <div class="rain-directory-stack">${backupDirectoryHtml}</div>
      </div>
    `;

    const refreshBtn = board.querySelector('[data-action="refresh-weather"]');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => fetchLiveOkinawaWeather(true));
    }

    const swapBtn = board.querySelector('[data-action="apply-swap-btn"]');
    if (swapBtn) {
      swapBtn.addEventListener('click', () => {
        const rawPair = swapBtn.dataset.pair;
        applyWeatherSwapPair(rawPair ? JSON.parse(rawPair) : null);
      });
    }

    const scrollBtn = board.querySelector('[data-action="scroll-rain-directory"]');
    if (scrollBtn) {
      scrollBtn.addEventListener('click', () => {
        const target = board.querySelector('[data-rain-directory-anchor]');
        if (target && typeof target.scrollIntoView === 'function') {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    board.querySelectorAll('[data-jump-weather-day]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dNum = parseInt(btn.dataset.jumpWeatherDay, 10);
        if (!isNaN(dNum)) {
          switchItineraryMode('official');
          state.openRainBackupDays[dNum] = true;
          selectOfficialDay(dNum, true);
        }
      });
    });
  }

  /* ==========================================================================
     Baby Care (Diaper Changing, Nursing & Warm-Water Wash Bottom) Module
     ========================================================================== */
  function getSpotBabyCare(item) {
    if (typeof BABY_CARE_GUIDE === 'undefined' || !BABY_CARE_GUIDE.bySpot || !item) return null;
    const key = item.spotId || item.id;
    return BABY_CARE_GUIDE.bySpot[key] || BABY_CARE_GUIDE.bySpot[item.id] || null;
  }

  function renderSpotBabyCareHtml(item, isModal = false) {
    const bc = getSpotBabyCare(item);
    if (!bc) return '';
    const tierCls = bc.tier === 'excellent' ? 'is-excellent' : (bc.tier === 'nearby' ? 'is-nearby' : 'is-good');

    const rowsHtml = `
      <div class="babycare-row"><strong>🧷 換尿布：</strong>${escapeHtml(bc.diaper)}</div>
      <div class="babycare-row"><strong>🍼 餵奶／熱水：</strong>${escapeHtml(bc.feeding)}</div>
      <div class="babycare-row"><strong>🚿 洗屁屁攻略：</strong>${escapeHtml(bc.washBottom)}</div>
      ${bc.backupNear ? `<div class="babycare-row is-backup"><strong>🔁 最近完整備援：</strong>${escapeHtml(bc.backupNear)}</div>` : ''}
      ${bc.gmapUrl ? `<a href="${escapeHtml(bc.gmapUrl)}" target="_blank" rel="noopener" class="btn-babycare-nav">📍 開啟最近哺乳／洗屁屁據點導航 ↗</a>` : ''}
    `;

    if (isModal) {
      return `
        <div class="modal-babycare-card ${tierCls}">
          <div class="modal-babycare-head">
            <h4>🍼 親子照護指南（換尿布・餵奶・洗屁屁）</h4>
            <span class="babycare-tier-pill ${tierCls}">${escapeHtml(bc.tierLabel)}</span>
          </div>
          <div class="babycare-primary-spot">📍 推薦據點：${escapeHtml(bc.primarySpot)}</div>
          <div class="babycare-rows-stack">${rowsHtml}</div>
        </div>
      `;
    }

    return `
      <details class="spot-babycare-box ${tierCls}">
        <summary class="spot-babycare-summary">
          <span class="spot-babycare-label">🍼 換尿布・餵奶・洗屁屁</span>
          <span class="babycare-tier-pill ${tierCls}">${escapeHtml(bc.tierLabel)}</span>
          <span class="spot-babycare-arrow">▾</span>
        </summary>
        <div class="spot-babycare-body">
          <div class="babycare-primary-spot">📍 <strong>推薦據點：</strong>${escapeHtml(bc.primarySpot)}</div>
          <div class="babycare-rows-stack">${rowsHtml}</div>
        </div>
      </details>
    `;
  }

  function renderBabyCareToolkitBoard() {
    const board = document.getElementById('babycare-guide-board');
    if (!board || typeof BABY_CARE_GUIDE === 'undefined' || typeof SCHEDULE_ITEMS === 'undefined') return;

    const kitCardsHtml = (BABY_CARE_GUIDE.carKitTips || []).map(tip => `
      <div class="babycare-kit-card">
        <div class="babycare-kit-title">${escapeHtml(tip.icon)} ${escapeHtml(tip.title)}</div>
        <p class="babycare-kit-desc">${escapeHtml(tip.desc)}</p>
      </div>
    `).join('');

    const dayGroupsHtml = [1, 2, 3, 4, 5].map(dayNum => {
      const items = SCHEDULE_ITEMS.filter(x => x.day === dayNum);
      const dayMeta = (typeof DAY_SUMMARIES !== 'undefined') ? DAY_SUMMARIES.find(d => d.day === dayNum) : null;
      const cardsHtml = items.map(it => {
        const bc = getSpotBabyCare(it);
        if (!bc) return '';
        const tierCls = bc.tier === 'excellent' ? 'is-excellent' : (bc.tier === 'nearby' ? 'is-nearby' : 'is-good');
        return `
          <article class="babycare-stop-card ${tierCls}">
            <div class="babycare-stop-head">
              <div class="babycare-stop-name">${it.icon} ${escapeHtml(it.nameZh)}</div>
              <span class="babycare-tier-pill ${tierCls}">${escapeHtml(bc.tierLabel)}</span>
            </div>
            <div class="babycare-primary-spot">📍 ${escapeHtml(bc.primarySpot)}</div>
            <div class="babycare-row"><strong>🧷 尿布：</strong>${escapeHtml(bc.diaper)}</div>
            <div class="babycare-row"><strong>🍼 餵奶：</strong>${escapeHtml(bc.feeding)}</div>
            <div class="babycare-row"><strong>🚿 洗屁：</strong>${escapeHtml(bc.washBottom)}</div>
            <div class="babycare-stop-actions">
              <button type="button" class="btn-babycare-jump" data-jump-babycare-spot="${escapeHtml(it.id)}">🔎 檢視此站攻略</button>
              ${bc.gmapUrl ? `<a href="${escapeHtml(bc.gmapUrl)}" target="_blank" rel="noopener" class="btn-babycare-nav">📍 導航育嬰點 ↗</a>` : ''}
            </div>
          </article>
        `;
      }).join('');

      return `
        <section class="babycare-day-section">
          <h4 class="babycare-day-heading">Day ${dayNum}${dayMeta ? `（${escapeHtml(dayMeta.date)} ${escapeHtml(dayMeta.dayOfWeek)}）· ${escapeHtml(dayMeta.title)}` : ''}</h4>
          <div class="babycare-day-grid">${cardsHtml}</div>
        </section>
      `;
    }).join('');

    board.innerHTML = `
      <div class="babycare-kit-banner">
        <div class="babycare-kit-head">
          <h3>${escapeHtml(BABY_CARE_GUIDE.title)}</h3>
          <p>${escapeHtml(BABY_CARE_GUIDE.subtitle)}</p>
        </div>
        <div class="babycare-kit-grid">${kitCardsHtml}</div>
      </div>
      <div class="babycare-days-wrapper">${dayGroupsHtml}</div>
    `;

    board.querySelectorAll('[data-jump-babycare-spot]').forEach(btn => {
      btn.addEventListener('click', () => {
        const sId = btn.dataset.jumpBabycareSpot;
        if (sId && typeof window.appOpenModal === 'function') {
          window.appOpenModal(sId);
        }
      });
    });
  }

  function renderAllEventsToolkitBoard() {
    const board = document.getElementById('events-advisory-board');
    if (!board || typeof LOCAL_EVENTS_ADVISORY === 'undefined' || !Array.isArray(LOCAL_EVENTS_ADVISORY)) return;

    const cards = LOCAL_EVENTS_ADVISORY.map(d => renderDayEventAdvisoryHtml(d.day, true)).join('');
    board.innerHTML = `
      <div class="toolkit-intro-banner">
        <h3 class="toolkit-intro-title">🎪 2026/12/12–12/16 沖繩當地大型活動 × 交通壅塞預警總覽</h3>
        <p class="toolkit-intro-desc">
          已比對 12/12（六）至 12/16（三）全沖繩主要慶典、航空祭、市集、演唱會與平日公車專用道時段，整理每日<strong>是否塞車、是否需提早出門與避塞建議</strong>。
        </p>
      </div>
      <div class="events-master-grid">${cards}</div>
    `;

    board.querySelectorAll('[data-jump-event-day]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dNum = parseInt(btn.dataset.jumpEventDay, 10);
        if (!isNaN(dNum)) {
          switchItineraryMode('official');
          selectOfficialDay(dNum, true);
        }
      });
    });
  }

  function renderTimeline() {
    const listContainer = document.getElementById('timeline-items-list');
    const bannerContainer = document.getElementById('active-day-banner');
    const photoStripContainer = document.getElementById('day-photo-strip-bar');
    if (!listContainer) return;

    const filtered = getFilteredItems();

    // Render Active Day Header Banner
    if (bannerContainer) {
      const densityBtnHtml = `
        <button type="button" id="btn-toggle-card-density" class="btn-density-toggle ${state.lazyCompactMode ? 'is-lazy' : ''}" data-action="toggle-card-density" aria-pressed="${state.lazyCompactMode}" title="切換精簡一覽卡片與完整圖文攻略">
          ${state.lazyCompactMode ? '📖 切換完整圖文' : '⚡ 切換懶人精簡'}
        </button>
      `;
      if (state.activeDay === 0) {
        bannerContainer.innerHTML = `
          <div>
            <div class="day-header-title">🌟 5天4夜自駕行程 全景縱覽</div>
            <div class="day-header-tagline">從北谷美國村、DFS 免稅、PARCO CITY 5H 到週二晴天魚市場＆國際通 NAKAMA 13:00，${SCHEDULE_ITEMS.length} 個精彩停留時刻！</div>
          </div>
          <div class="day-header-actions">
            <div class="day-header-meta">
              <span>📍 顯示 ${filtered.length} 處停靠點</span>
              <span>⭐ 已收藏 ${state.favorites.length} 個最愛</span>
            </div>
            ${densityBtnHtml}
          </div>
        `;
      } else {
        const dayInfo = DAY_SUMMARIES.find(d => d.day === state.activeDay);
        if (dayInfo) {
          const effSourceDay = getEffectiveSourceDay(dayInfo.day);
          const swappedDayInfo = effSourceDay !== dayInfo.day ? DAY_SUMMARIES.find(d => d.day === effSourceDay) : null;
          const displayTitle = swappedDayInfo
            ? `Day ${dayInfo.day}（🔄 已晴雨對調：執行原 Day ${effSourceDay}）· ${swappedDayInfo.title}`
            : `Day ${dayInfo.day} · ${dayInfo.title}`;
          const displayTagline = swappedDayInfo
            ? `原訂日期 ${dayInfo.date} (${dayInfo.dayOfWeek})｜目前內容已調換為：${swappedDayInfo.tagline}`
            : dayInfo.tagline;
          const eventJumpBtnHtml = `<button type="button" class="btn-event-jump" data-action="jump-day-events" title="查看當日大型活動與是否需提早出門評估">🎪 活動預警</button>`;
          const weatherJumpBtnHtml = `<button type="button" class="btn-event-jump btn-weather-jump" data-action="jump-day-weather" title="查看本日即時天氣、假日人潮與雨備行程">🌦️ 天氣＆雨備</button>`;
          bannerContainer.innerHTML = `
            <div>
              <div class="day-header-title">${escapeHtml(displayTitle)}</div>
              <div class="day-header-tagline">${escapeHtml(displayTagline)}</div>
            </div>
            <div class="day-header-actions">
              <div class="day-header-meta">
                <span>📅 ${dayInfo.date} (${dayInfo.dayOfWeek})</span>
                <span>📍 ${filtered.length} 站</span>
              </div>
              ${weatherJumpBtnHtml}
              ${eventJumpBtnHtml}
              ${densityBtnHtml}
            </div>
          `;
        }
      }

      const jumpWeatherBtn = bannerContainer.querySelector('[data-action="jump-day-weather"]');
      if (jumpWeatherBtn) {
        jumpWeatherBtn.addEventListener('click', () => {
          state.openRainBackupDays[state.activeDay] = true;
          renderTimeline();
          const wb = listContainer.querySelector('.timeline-weather-banner');
          if (wb) highlightDeepLinkTarget(wb, 'is-deeplink-highlight', 2000);
        });
      }

      const jumpEventsBtn = bannerContainer.querySelector('[data-action="jump-day-events"]');
      if (jumpEventsBtn) {
        jumpEventsBtn.addEventListener('click', () => {
          const advEl = document.getElementById(`day-events-advisory-${state.activeDay}`);
          if (advEl) highlightDeepLinkTarget(advEl, 'is-deeplink-highlight', 2200);
        });
      }

      const densityBtn = bannerContainer.querySelector('#btn-toggle-card-density');
      if (densityBtn) {
        densityBtn.addEventListener('click', () => {
          state.lazyCompactMode = !state.lazyCompactMode;
          safeStorageSet('okinawa_lazy_mode', state.lazyCompactMode ? '1' : '0');
          renderTimeline();
          syncUrlToCurrentState();
          showToast(state.lazyCompactMode ? '⚡ 已切換為「懶人精簡清單」' : '📖 已切換為「完整圖文攻略」');
        });
      }
    }

    // Render Horizontal Spot Photo Quick-Strip (Swipeable in Full Detailed Mode)
    if (photoStripContainer) {
      if (filtered.length === 0 || state.lazyCompactMode) {
        photoStripContainer.style.display = 'none';
      } else {
        photoStripContainer.style.display = 'block';
        const stripCardsHtml = filtered.map((item) => {
          const imgMeta = resolveSpotImage(item);
          return `
            <button type="button" class="photo-strip-card" data-jump-id="${escapeHtml(item.id)}" title="點擊滑動至：${escapeHtml(item.nameZh)}">
              <div class="photo-strip-card-img-wrap">
                <img src="${escapeHtml(imgMeta.image)}" data-fallback="${escapeHtml(imgMeta.imageFallback)}" alt="${escapeHtml(item.nameZh)}" loading="lazy" decoding="async" onerror="window.appHandleImgError(this)">
                <span class="photo-strip-time-pill">${state.activeDay === 0 ? `D${item.day} ` : ''}${escapeHtml(item.time)}</span>
              </div>
              <div class="photo-strip-card-title">${item.icon} ${escapeHtml(item.nameZh)}</div>
            </button>
          `;
        }).join('');

        photoStripContainer.innerHTML = `
          <div class="photo-strip-header">
            <span class="photo-strip-label">景點快覽 <small>點選直達卡片</small></span>
            <button type="button" class="btn-mobile-compact-toggle ${state.mobileCompactCards ? 'is-compact' : ''}" data-action="toggle-all-mobile-cards">
              ${state.mobileCompactCards ? '展開全部攻略' : '精簡卡片模式'}
            </button>
          </div>
          <div class="photo-strip-scroller">
            ${stripCardsHtml}
          </div>
        `;

        photoStripContainer.querySelectorAll('.photo-strip-card').forEach(cardBtn => {
          cardBtn.addEventListener('click', () => {
            window.appScrollToCard(cardBtn.dataset.jumpId);
          });
        });

        const toggleCompactBtn = photoStripContainer.querySelector('[data-action="toggle-all-mobile-cards"]');
        if (toggleCompactBtn) {
          toggleCompactBtn.addEventListener('click', () => {
            state.mobileCompactCards = !state.mobileCompactCards;
            renderTimeline();
            showToast(state.mobileCompactCards ? '已切換為精簡卡片模式（點擊單張卡片可展開攻略）' : '已展開所有景點的雙世代詳細攻略');
          });
        }
      }
    }

    if (filtered.length === 0) {
      listContainer.innerHTML = `
        <div class="empty-schedule-state" style="text-align: center; padding: 3.5rem 1.25rem; background: var(--bg-surface); border: 1px dashed var(--border); border-radius: var(--radius-lg);">
          <div style="font-size: 2.25rem; margin-bottom: 0.5rem;">🔍</div>
          <h3 style="font-size: 1.15rem; margin-bottom: 0.35rem;">沒有符合條件的行程景點</h3>
          <p style="color: var(--text-muted); font-size: 0.9rem;">試著清除搜尋關鍵字，或重設分類與雙世代視角條件。</p>
          <button type="button" class="btn btn-primary btn-sm" data-action="reset-filters" style="margin-top: 1rem;">↺ 清除所有篩選條件</button>
        </div>
      `;
      const resetEmptyBtn = listContainer.querySelector('[data-action="reset-filters"]');
      if (resetEmptyBtn) resetEmptyBtn.addEventListener('click', resetAllOfficialFilters);
      return;
    }

    let html = '';
    if (state.activeDay >= 1 && state.activeDay <= 5) {
      html += renderDayWeatherBannerHtml(state.activeDay);
    } else if (state.activeDay === 0 && typeof WEATHER_DYNAMIC_GUIDE !== 'undefined') {
      const ds = getActiveForecastDataset();
      const ana = analyzeDynamicWeatherPlan(ds);
      if (ana && (ana.recommendedSwapPair || state.weatherSwapPair)) {
        const isSwappedAll = Array.isArray(state.weatherSwapPair) && state.weatherSwapPair.length === 2;
        const pBtn = isSwappedAll
          ? `<button type="button" class="btn-twb-swap is-active" data-action="toggle-weather-swap" data-pair="">↩️ 已套用 Day ${state.weatherSwapPair[0]}↔${state.weatherSwapPair[1]} 晴雨對調・還原</button>`
          : `<button type="button" class="btn-twb-swap" data-action="toggle-weather-swap" data-pair="${escapeHtml(JSON.stringify(ana.recommendedSwapPair))}">🔄 套用推薦晴雨對調（Day ${ana.recommendedSwapPair[0]}↔${ana.recommendedSwapPair[1]}）</button>`;
        html += `
          <div class="timeline-weather-banner is-rain" style="margin-bottom:1rem;">
            <div class="twb-top">
              <div class="twb-title-wrap">
                <span class="twb-kicker">🌦️ 5 天全景即時天氣預警</span>
                <div class="twb-headline" style="font-size:0.95rem;font-weight:800;">${escapeHtml(ana.headline)}</div>
              </div>
            </div>
            <div class="twb-actions">
              ${pBtn}
              <button type="button" class="btn-twb-panel" data-action="jump-weather-panel">📊 查看完整 5 日氣象＆雨備 ➔</button>
            </div>
          </div>
        `;
      }
    }
    let lastRenderedDay = null;
    for (let index = 0; index < filtered.length; index++) {
      const item = filtered[index];
      const nextItem = filtered[index + 1];

      if (state.activeDay === 0 && item.day !== lastRenderedDay && typeof DAY_SUMMARIES !== 'undefined') {
        lastRenderedDay = item.day;
        const dSum = DAY_SUMMARIES.find(d => d.day === item.day);
        if (dSum) {
          html += `
            <div class="timeline-day-divider" id="day-divider-${dSum.day}">
              <div class="timeline-day-divider-info">
                <span class="day-divider-badge">Day ${dSum.day}</span>
                <strong>${escapeHtml(dSum.title)}</strong>
                <span class="day-divider-date">${escapeHtml(dSum.date)} (${escapeHtml(dSum.dayOfWeek)})</span>
              </div>
              <button type="button" class="btn-day-divider-focus" data-focus-day="${dSum.day}">只看 Day ${dSum.day} →</button>
            </div>
          `;
        }
      }

      // Detect 2-choose-1 alternative meal group pair
      const isAltPair = Boolean(item.alternativeGroupId && nextItem && item.alternativeGroupId === nextItem.alternativeGroupId);

      if (isAltPair) {
        const afterGroupItem = filtered[index + 2];
        html += renderAlternativeMealGroupHtml(item, nextItem, afterGroupItem, index);
        index++; // Skip second item of alternative pair
        continue;
      }

      const isFav = state.favorites.includes(item.id);
      const isLast = index === filtered.length - 1;
      const itemGmapLinks = getSpotGmapLinks(item);
      const imgMeta = resolveSpotImage(item);
      const isSensitiveLocked = isSensitiveSpot(item) && !state.privacyUnlocked;
      const isSensitiveUnlocked = isSensitiveSpot(item) && state.privacyUnlocked;

      const isLazy = Boolean(state.lazyCompactMode);

      // Accurate Haversine Transit calculation
      let transitHtml = '';
      if (!isLast && nextItem && item.day === nextItem.day) {
        const transitInfo = calculateTransit(item, nextItem);
        transitHtml = isLazy
          ? `
          <div class="transit-connector is-lazy-transit">
            <span>${transitInfo.text}</span>
          </div>
        `
          : `
          <div class="transit-connector">
            <span>${transitInfo.isWalk ? '🚶' : '🚗'}</span>
            <span>${transitInfo.text} · 下一站：<strong>${escapeHtml(nextItem.nameZh)}</strong></span>
          </div>
        `;
      }

      // Generation Perspective UI
      const genCardsHtml = renderGenerationCardHtml(item.generation);
      const seniorObj = (item.generation && item.generation.senior) || {};
      const harmonyScore = (item.generation && item.generation.harmony && item.generation.harmony.score) || 9.5;
      const isCollapsedMobile = Boolean(state.mobileCompactCards);

      const mcTopBadgeHtml = isSensitiveLocked
        ? `<button type="button" class="btn-copy-mc-badge btn-mc-locked" data-action="unlock-privacy" title="點擊輸入密碼解鎖車機 MapCode">🔒 MC: 需密碼</button>`
        : `<button type="button" class="btn-copy-mc-badge" data-mapcode="${escapeHtml(item.mapCode)}" title="點擊直接複製日本車機 MapCode">MC: ${escapeHtml(item.mapCode)}</button>`;

      const addressBlockHtml = isSensitiveLocked
        ? `<button type="button" class="card-address-locked-btn" data-action="unlock-privacy" title="點擊輸入密碼解鎖民宿詳細地址"><span>🔒 ${escapeHtml(item.address)}</span></button>`
        : `<div class="card-address"><span>📍 ${escapeHtml(item.address)}</span>${isSensitiveUnlocked ? `<button type="button" class="btn-inline-copy-addr" data-action="copy-address" data-address="${escapeHtml(item.address)}" title="複製民宿詳細地址">📋 複製</button>` : ''}</div>`;

      const shopHub = (typeof SHOPPING_SPOT_GUIDES !== 'undefined' && Array.isArray(SHOPPING_SPOT_GUIDES))
        ? SHOPPING_SPOT_GUIDES.find(g => g.spotId === item.spotId && g.primaryItemIds && g.primaryItemIds.length > 0)
        : null;
      const shopPillHtml = shopHub
        ? `<button type="button" class="btn-card-action btn-spot-shop-pill" data-shop-spot="${escapeHtml(item.spotId)}" title="查看此站必買清單">🛍️ 必買 ${shopHub.primaryItemIds.length} 項</button>`
        : '';

      const gmapBarHtml = isSensitiveLocked
        ? `<button type="button" class="btn-gmap-action btn-gmap-locked" data-action="unlock-privacy" title="輸入 4 位數密碼以解鎖精準 Google Maps 導航與民宿地址">
             <span>🔒 ${isLazy ? '解鎖' : '解鎖民宿導航與地址'}</span>
           </button>
           <button type="button" class="btn-card-action" data-action="modal" data-id="${escapeHtml(item.id)}" title="查看景點實景大圖與雙世代指南">
             <span>📖 詳情</span>
           </button>
           <button type="button" class="btn-card-action locate" data-action="locate" data-id="${escapeHtml(item.id)}" title="在地圖顯示概略區域">
             <span>🗺️ 區域</span>
           </button>
           <button type="button" class="btn-card-action" data-action="add-to-custom" data-id="${escapeHtml(item.id)}" title="將此景點加入自訂行程">
             <span>＋ 規劃</span>
           </button>
           <button type="button" class="btn-card-action btn-card-share" data-action="share-spot" data-id="${escapeHtml(item.id)}" title="分享目前站點狀態網址">
             <span>🔗 分享</span>
           </button>`
        : `<a href="${itemGmapLinks.navUrl}" target="_blank" rel="noopener" class="btn-gmap-action btn-gmap-nav" title="開啟 Google Maps 即時自駕導航">
             <span>📍 導航</span>
           </a>
           <a href="${itemGmapLinks.infoUrl}" target="_blank" rel="noopener" class="btn-gmap-action btn-gmap-info" title="查看 Google Maps 地點詳細資訊與老饕評價">
             <span>🔍 評價</span>
           </a>
           ${shopPillHtml}
           <button type="button" class="btn-card-action locate" data-action="locate" data-id="${escapeHtml(item.id)}" title="在地圖標記定位">
             <span>🗺️ 定位</span>
           </button>
           <button type="button" class="btn-card-action" data-action="modal" data-id="${escapeHtml(item.id)}" title="查看景點實景大圖與雙世代指南">
             <span>📖 詳情</span>
           </button>
           <button type="button" class="btn-card-action" data-action="add-to-custom" data-id="${escapeHtml(item.id)}" title="將此景點加入自訂行程">
             <span>＋ 規劃</span>
           </button>
           <button type="button" class="btn-card-action btn-card-share" data-action="share-spot" data-id="${escapeHtml(item.id)}" title="分享目前站點狀態網址">
             <span>🔗 分享</span>
           </button>`;

      html += `
        <div class="timeline-item${isLazy ? ' is-lazy-item' : ''}" id="item-${escapeHtml(item.id)}">
          <div class="timeline-node">${item.icon}</div>
          <div class="timeline-card ${isCollapsedMobile ? 'mobile-detail-collapsed' : ''}${isLazy ? ' is-lazy-card' : ''}">
            <!-- Real Attraction Photo Banner -->
            <div class="spot-photo-banner" data-action="modal" data-id="${escapeHtml(item.id)}" title="點擊檢視「${escapeHtml(item.nameZh)}」大圖與詳細資訊">
              <img class="spot-photo-img" src="${escapeHtml(imgMeta.image)}" data-fallback="${escapeHtml(imgMeta.imageFallback)}" alt="${escapeHtml(item.nameZh)}" loading="lazy" decoding="async" onerror="window.appHandleImgError(this)">
              <div class="spot-photo-top-badges">
                <span class="spot-photo-step-badge">${state.activeDay === 0 ? `Day ${item.day}` : `第 ${index + 1} 站`}</span>
              </div>
              <div class="spot-photo-caption-bar">
                <span class="spot-photo-caption-text">${escapeHtml(imgMeta.imageCaption)}</span>
              </div>
            </div>

            <div class="card-top">
              <div class="card-top-meta">
                <span class="card-time-badge">${item.time}</span>
                <span class="card-duration-badge">${item.duration}</span>
                <span class="tag-badge" style="background: var(--primary-light); color: var(--primary);">${escapeHtml(item.categoryLabel)}</span>
              </div>
              <div class="card-actions-top">
                <button class="btn-star-fav ${isFav ? 'favorited' : ''}" data-id="${escapeHtml(item.id)}" title="${isFav ? '取消收藏' : '加入收藏'}">
                  ${isFav ? '★' : '☆'}
                </button>
              </div>
            </div>

            <div class="card-title-group">
              <h3 class="card-title" data-action="modal" data-id="${escapeHtml(item.id)}" title="點擊檢視「${escapeHtml(item.nameZh)}」完整攻略">${escapeHtml(item.nameZh)}</h3>
              <div class="card-subtitle">${escapeHtml(item.name)} · ${escapeHtml(item.nameJa)}</div>
            </div>

            <p class="card-desc">${escapeHtml(item.desc)}</p>

            <!-- Quick Summary & Expand Button (Desktop & Mobile) -->
            <button type="button" class="btn-mobile-card-expand" data-action="toggle-card-detail" aria-expanded="${!isCollapsedMobile}">
              <span class="mobile-expand-chips">
                <span>熟齡：${escapeHtml(seniorObj.walkingLoad || '輕鬆')}</span>
                <span>· 契合 ${harmonyScore}/10</span>
              </span>
              <span class="mobile-expand-label">${isCollapsedMobile ? '熟齡／年輕重點 ▾' : '收合重點 ▴'}</span>
            </button>

            <div class="card-collapsible-detail">
              ${genCardsHtml}

              <div class="card-tags" style="margin-top:0.75rem;">
                ${item.tags.map(tag => `<span class="tag-badge">#${escapeHtml(tag)}</span>`).join('')}
              </div>
            </div>

            ${renderSpotBabyCareHtml(item, false)}

            <div class="card-footer">
              <div class="card-location-row">
                ${addressBlockHtml}
                ${mcTopBadgeHtml}
              </div>
            </div>

            <!-- Single Clean Action Bar -->
            <div class="spot-gmap-actions-bar">
              ${gmapBarHtml}
            </div>
            ${item.spotId === 'spot-kokusai-dori' ? renderKokusaiParkingHtml(false) : ''}
          </div>
          ${transitHtml}
        </div>
      `;
    }

    if (state.activeDay >= 1 && state.activeDay <= 5 && typeof DAY_SUMMARIES !== 'undefined') {
      html += renderDayEventAdvisoryHtml(state.activeDay, false);
      const prevSum = DAY_SUMMARIES.find(d => d.day === state.activeDay - 1);
      const nextSum = DAY_SUMMARIES.find(d => d.day === state.activeDay + 1);
      html += `
        <div class="day-pagination-bar">
          ${prevSum
            ? `<button type="button" class="btn btn-secondary day-pagination-btn prev" data-jump-day="${prevSum.day}">← 上一天 Day ${prevSum.day}</button>`
            : `<button type="button" class="btn btn-secondary day-pagination-btn" data-jump-day="0">📋 查看 5 天全覽</button>`
          }
          ${nextSum
            ? `<button type="button" class="btn btn-primary day-pagination-btn next" data-jump-day="${nextSum.day}">下一天 Day ${nextSum.day} · ${escapeHtml(nextSum.title)} →</button>`
            : `<button type="button" class="btn btn-primary day-pagination-btn" data-jump-day="0">🌟 回到 5 天全覽 →</button>`
          }
        </div>
      `;
    }

    listContainer.innerHTML = html;

    // Attach Day Weather Banner listeners
    listContainer.querySelectorAll('[data-action="toggle-day-rain-backup"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dNum = parseInt(btn.dataset.day, 10);
        if (!isNaN(dNum)) {
          state.openRainBackupDays[dNum] = !state.openRainBackupDays[dNum];
          renderTimeline();
        }
      });
    });

    listContainer.querySelectorAll('[data-action="toggle-weather-swap"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const rawPair = btn.dataset.pair;
        applyWeatherSwapPair(rawPair ? JSON.parse(rawPair) : null);
      });
    });

    listContainer.querySelectorAll('[data-action="jump-weather-panel"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tabBtn = document.querySelector('.toolkit-tab-btn[data-target="panel-weather"]');
        if (tabBtn) tabBtn.click();
        const tkEl = document.getElementById('toolkit-section');
        if (tkEl && typeof tkEl.scrollIntoView === 'function') {
          tkEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // Attach Day Divider & Day Pagination listeners
    listContainer.querySelectorAll('[data-focus-day]').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetDay = parseInt(btn.dataset.focusDay, 10);
        if (!isNaN(targetDay)) selectOfficialDay(targetDay, true);
      });
    });

    listContainer.querySelectorAll('[data-action="open-events-toolkit"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tabBtn = document.querySelector('.toolkit-tab-btn[data-target="panel-events"]');
        if (tabBtn) tabBtn.click();
        const tkEl = document.getElementById('toolkit-section');
        if (tkEl && typeof tkEl.scrollIntoView === 'function') {
          tkEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    listContainer.querySelectorAll('[data-jump-day]').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetDay = parseInt(btn.dataset.jumpDay, 10);
        if (!isNaN(targetDay)) selectOfficialDay(targetDay, true);
      });
    });

    // Attach Event Listeners
    listContainer.querySelectorAll('.btn-star-fav').forEach(btn => {
      btn.addEventListener('click', () => {
        toggleFavorite(btn.dataset.id);
      });
    });

    listContainer.querySelectorAll('[data-action="toggle-card-detail"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = btn.closest('.timeline-card');
        if (!card) return;
        const collapsed = card.classList.toggle('mobile-detail-collapsed');
        btn.setAttribute('aria-expanded', String(!collapsed));
        const labelEl = btn.querySelector('.mobile-expand-label');
        if (labelEl) {
          labelEl.textContent = collapsed ? '熟齡／年輕重點 ▾' : '收合重點 ▴';
        }
      });
    });

    listContainer.querySelectorAll('[data-action="modal"]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.appOpenModal(btn.dataset.id);
      });
    });

    listContainer.querySelectorAll('[data-action="locate"]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.appFocusOnMap(btn.dataset.id);
      });
    });

    listContainer.querySelectorAll('[data-action="add-to-custom"]').forEach(btn => {
      btn.addEventListener('click', () => {
        addSpotToCurrentPlannerDay(btn.dataset.id);
      });
    });

    listContainer.querySelectorAll('.btn-spot-shop-pill').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (btn.dataset.shopSpot) {
          jumpToShoppingForSpot(btn.dataset.shopSpot);
        }
      });
    });

    listContainer.querySelectorAll('[data-action="share-spot"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const spotId = btn.dataset.id;
        const spotItem = spotId ? findCatalogSpot(spotId) : null;
        if (spotItem) {
          shareCurrentState(
            {
              mode: 'official',
              day: spotItem.day || state.activeDay,
              spot: spotId,
              modal: false,
              shopItem: '',
              hash: `#item-${spotId}`
            },
            btn,
            `🔗 已複製「${spotItem.nameZh}」分享網址`
          );
        }
      });
    });

    listContainer.querySelectorAll('[data-action="unlock-privacy"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openPrivacyModal('請輸入 4 位數密碼以檢視民宿詳細地址與精準導航');
      });
    });

    listContainer.querySelectorAll('[data-action="copy-address"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const addr = btn.dataset.address;
        if (addr) {
          copyTextToClipboard(addr, `📋 已複製民宿地址：${addr}`);
        }
      });
    });

    listContainer.querySelectorAll('[data-action="copy-mc"], .btn-copy-mc-badge:not(.btn-mc-locked)').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const mc = btn.dataset.mapcode;
        if (mc) {
          const cleanCode = mc.trim();
          copyTextToClipboard(cleanCode, `📋 已複製 MapCode：${cleanCode}`);
          const origHtml = btn.innerHTML;
          btn.innerHTML = btn.classList.contains('btn-copy-mc-badge') ? `✓ 已複製 ${escapeHtml(cleanCode)}` : `<span>✓ 已複製</span>`;
          btn.style.borderColor = 'var(--emerald)';
          btn.style.color = 'var(--emerald)';
          setTimeout(() => {
            btn.innerHTML = origHtml;
            btn.style.borderColor = '';
            btn.style.color = '';
          }, 1600);
        }
      });
    });

    listContainer.querySelectorAll('.alt-toggle-pill').forEach(pill => {
      pill.addEventListener('click', (e) => {
        e.stopPropagation();
        const groupCard = (typeof pill.closest === 'function') ? pill.closest('.card-alt-group') : null;
        if (!groupCard) return;
        const target = pill.dataset.altTarget; // 'a', 'b', or 'both'

        groupCard.querySelectorAll('.alt-toggle-pill').forEach(p => {
          if (p.classList && typeof p.classList.remove === 'function') {
            p.classList.remove('active');
          }
          if (typeof p.setAttribute === 'function') {
            p.setAttribute('aria-selected', 'false');
          }
        });
        if (pill.classList && typeof pill.classList.add === 'function') {
          pill.classList.add('active');
        }
        if (typeof pill.setAttribute === 'function') {
          pill.setAttribute('aria-selected', 'true');
        }

        groupCard.dataset.activeOption = target;

        const cardA = groupCard.querySelector('.alt-option-card.option-a');
        const cardB = groupCard.querySelector('.alt-option-card.option-b');
        if (target === 'a') {
          if (cardA && cardA.classList && typeof cardA.classList.add === 'function') cardA.classList.add('active-focus');
          if (cardB && cardB.classList && typeof cardB.classList.remove === 'function') cardB.classList.remove('active-focus');
        } else if (target === 'b') {
          if (cardB && cardB.classList && typeof cardB.classList.add === 'function') cardB.classList.add('active-focus');
          if (cardA && cardA.classList && typeof cardA.classList.remove === 'function') cardA.classList.remove('active-focus');
        } else {
          if (cardA && cardA.classList && typeof cardA.classList.remove === 'function') cardA.classList.remove('active-focus');
          if (cardB && cardB.classList && typeof cardB.classList.remove === 'function') cardB.classList.remove('active-focus');
        }
      });
    });
  }

  function toggleFavorite(id) {
    if (state.favorites.includes(id)) {
      state.favorites = state.favorites.filter(favId => favId !== id);
      showToast('已從最愛移除');
    } else {
      state.favorites.push(id);
      showToast('⭐ 已加入最愛！');
    }
    safeStorageSet('okinawa_favorites', JSON.stringify(state.favorites));
    renderTimeline();
    updateCategoryPillCounts();
  }

  /* ==========================================================================
     Google Maps 全方位自駕路網與雙模地圖 (Google Maps Embed & JS API System)
     ========================================================================== */
  // 精準 Google Maps 搜尋關鍵字（官方日文店名），null 代表改用座標（如住宿無公開店名）
  // 以函式宣告提升，避免初始化順序 (TDZ) 問題
  function getSpotMapQueries() { return {
    'spot-toyota': 'トヨタレンタカー 那覇空港店',
    'spot-depo-island-parking': 'デポアイランド 駐車場 北谷美浜',
    'spot-san-a-shiozaki': 'サンエー しおざきシティ',
    'spot-ocean-tree': null,
    'spot-costco-nanjo': 'コストコ 沖縄南城倉庫店',
    'spot-american-village': '美浜アメリカンビレッジ',
    'spot-itoman-fish': '糸満漁業協同組合 お魚センター',
    'spot-makishi-market': '第一牧志公設市場',
    'spot-iias-toyosaki': 'iias沖縄豊崎',
    'spot-dmm-aquarium': 'DMMかりゆし水族館',
    'spot-chura-sun-beach': '豊崎美らSUNビーチ',
    'spot-itoman-gyomin': '糸満漁民食堂',
    'spot-gokoku-shrine': '沖縄県護国神社',
    'spot-naminoue-shrine': '波上宮',
    'spot-dfs-okinawa': 'Tギャラリア 沖縄 by DFS',
    'spot-kokusai-dori': '国際通り 那覇',
    'spot-shabu-nakama': '島しゃぶしゃぶ NAKAMA 国際通り',
    'spot-inaka-soba': '田舎 公設市場南店 ソーキそば',
    'spot-eibun-soba': 'OKINAWA SOBA EIBUN',
    'spot-sports-depo': 'スポーツデポ 天久店',
    'spot-senagajima': '瀬長島ウミカジテラス',
    'spot-maxvalu': 'マックスバリュ 豊見城店',
    'spot-daruma-temple': '西来院 達磨寺',
    'spot-seven-eleven-shuri': 'セブンイレブン 首里城下町JAおきなわ店',
    'spot-jojoen': '叙々苑 沖縄浦添パルコシティ店',
    'spot-parco-city': 'サンエー浦添西海岸 PARCO CITY',
    'spot-workman-plus': 'ワークマンプラス 浦添経塚店',
    'spot-katsunoya': 'かつ乃屋 那覇メインプレイス店',
    'spot-tonkatsu-koyaji': '豚かつ 小やじ 那覇',
    'spot-toyosaki-roadside': '道の駅 豊崎',
    'spot-aeon-naha': 'イオン那覇店',
    'spot-tondo-ramen': '琉球新麺 通堂 小禄本店',
    'spot-naha-airport': '那覇空港'
  }; }

  function getSpotPlaceQuery(spotId, nameJa) {
    if (spotId === 'spot-ocean-tree') {
      return (state.privacyUnlocked && state.unlockedSecrets && state.unlockedSecrets.accommodation)
        ? state.unlockedSecrets.accommodation.googleQuery
        : null;
    }
    const queries = getSpotMapQueries();
    if (spotId && Object.prototype.hasOwnProperty.call(queries, spotId)) {
      return queries[spotId];
    }
    return nameJa ? nameJa.replace(/\s*[\(（][^)）]*[\)）]\s*/g, ' ').trim() : '';
  }
  window.getSpotPlaceQuery = getSpotPlaceQuery;

  function getSpotGmapLinks(itemOrSpot) {
    if (!itemOrSpot) {
      return {
        navUrl: 'https://www.google.com/maps',
        infoUrl: 'https://www.google.com/maps',
        isLocked: false,
        hasCoords: false,
        lat: null,
        lng: null,
        nameZh: '沖繩景點'
      };
    }
    const spotMeta = (typeof findCatalogSpot === 'function' ? findCatalogSpot(itemOrSpot.id || itemOrSpot.spotId) : null) || itemOrSpot.spotData || itemOrSpot;
    const lat = typeof itemOrSpot.lat === 'number' ? itemOrSpot.lat : (typeof spotMeta.lat === 'number' ? spotMeta.lat : null);
    const lng = typeof itemOrSpot.lng === 'number' ? itemOrSpot.lng : (typeof spotMeta.lng === 'number' ? spotMeta.lng : null);
    const nameZh = itemOrSpot.nameZh || spotMeta.nameZh || itemOrSpot.name || '沖繩景點';
    const nameJa = spotMeta.nameJa || itemOrSpot.nameJa || '';

    const hasCoords = (typeof lat === 'number' && typeof lng === 'number' && !isNaN(lat) && !isNaN(lng));
    if (isSensitiveSpot(itemOrSpot) && !state.privacyUnlocked) {
      return {
        navUrl: '#unlock-privacy',
        infoUrl: '#unlock-privacy',
        isLocked: true,
        hasCoords,
        lat,
        lng,
        nameZh
      };
    }

    const coordStr = hasCoords ? `${lat},${lng}` : '';
    const spotKey = spotMeta.spotId || spotMeta.id || itemOrSpot.spotId || itemOrSpot.id;
    const placeQuery = getSpotPlaceQuery(spotKey, nameJa);
    const destination = placeQuery || coordStr || nameZh;

    // 1. 📍 Google Maps 即時導航（以真實店名/POI 搜尋，避免概略座標造成定位偏差）
    const navUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}&travelmode=driving`;

    // 2. 🔍 Google Maps 地點資訊與評價
    const infoUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination)}`;

    return { navUrl, infoUrl, isLocked: false, hasCoords, lat, lng, nameZh };
  }

  function buildGoogleMapsDayNavUrl(stops) {
    if (!stops || stops.length === 0) {
      return 'https://www.google.com/maps';
    }
    const validStops = stops.filter(s => {
      const lat = typeof s.lat === 'number' ? s.lat : (s.spotData && s.spotData.lat);
      const lng = typeof s.lng === 'number' ? s.lng : (s.spotData && s.spotData.lng);
      return typeof lat === 'number' && typeof lng === 'number' && !isNaN(lat) && !isNaN(lng);
    });

    if (validStops.length === 0) {
      return 'https://www.google.com/maps';
    }

    const getCoord = (s) => {
      const lat = typeof s.lat === 'number' ? s.lat : (s.spotData && s.spotData.lat);
      const lng = typeof s.lng === 'number' ? s.lng : (s.spotData && s.spotData.lng);
      return `${lat},${lng}`;
    };

    if (validStops.length === 1) {
      return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(getCoord(validStops[0]))}&travelmode=driving`;
    }

    const origin = getCoord(validStops[0]);
    const destination = getCoord(validStops[validStops.length - 1]);

    if (validStops.length === 2) {
      return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&travelmode=driving`;
    }

    // 中繼站點以 | 連接
    const waypoints = validStops.slice(1, -1).map(getCoord).join('|');
    return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&waypoints=${encodeURIComponent(waypoints)}&travelmode=driving`;
  }

  function buildGoogleMapsEmbedUrl(stops, apiKey) {
    const defaultCenter = { lat: 26.3, lng: 127.8 };
    if (!stops || stops.length === 0) {
      return `https://maps.google.com/maps?q=${defaultCenter.lat},${defaultCenter.lng}&z=10&hl=zh-TW&output=embed`;
    }

    const validStops = stops.filter(s => {
      const lat = typeof s.lat === 'number' ? s.lat : (s.spotData && s.spotData.lat);
      const lng = typeof s.lng === 'number' ? s.lng : (s.spotData && s.spotData.lng);
      return typeof lat === 'number' && typeof lng === 'number' && !isNaN(lat) && !isNaN(lng);
    });

    if (validStops.length === 0) {
      return `https://maps.google.com/maps?q=${defaultCenter.lat},${defaultCenter.lng}&z=10&hl=zh-TW&output=embed`;
    }

    const getCoord = (s) => {
      const lat = typeof s.lat === 'number' ? s.lat : (s.spotData && s.spotData.lat);
      const lng = typeof s.lng === 'number' ? s.lng : (s.spotData && s.spotData.lng);
      return `${lat},${lng}`;
    };

    if (validStops.length === 1) {
      const s0 = validStops[0];
      const name = s0.nameZh || s0.name || (s0.spotData && (s0.spotData.nameZh || s0.spotData.name)) || '';
      return `https://maps.google.com/maps?q=${getCoord(s0)}+(${encodeURIComponent(name)})&z=13&hl=zh-TW&output=embed`;
    }

    // 若使用者設定了個人 API Key，優先啟用 Google Embed API 官方自駕路線
    if (apiKey) {
      const origin = getCoord(validStops[0]);
      const destination = getCoord(validStops[validStops.length - 1]);
      const waypoints = validStops.slice(1, -1).map(getCoord).join('|');
      let url = `https://www.google.com/maps/embed/v1/directions?key=${encodeURIComponent(apiKey)}&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&mode=driving&language=zh-TW`;
      if (waypoints) {
        url += `&waypoints=${encodeURIComponent(waypoints)}`;
      }
      return url;
    }

    // 免 API Key 動態 Google Maps 路線嵌入模式
    const origin = getCoord(validStops[0]);
    const destParts = [];
    for (let i = 1; i < validStops.length; i++) {
      destParts.push(getCoord(validStops[i]));
    }
    const daddr = destParts.join('+to:');
    return `https://maps.google.com/maps?saddr=${origin}&daddr=${daddr}&hl=zh-TW&output=embed`;
  }

  function updateGoogleMapsDayNavBtn(validStops) {
    const navBtn = document.getElementById('btn-open-gmaps-day-nav');
    const subText = document.getElementById('gmaps-day-nav-stops-sub');
    if (!navBtn) return;

    const titleEl = (typeof navBtn.querySelector === 'function') ? navBtn.querySelector('.gmaps-nav-title') : null;
    if (titleEl) {
      if (state.itineraryMode === 'planner') {
        const dNum = (state.plannerData && state.plannerData.days && state.plannerData.days[state.plannerData.activeDayIndex])
          ? state.plannerData.days[state.plannerData.activeDayIndex].day
          : 1;
        titleEl.textContent = `在 Google Maps 開啟自訂 Day ${dNum} 自駕導航`;
      } else if (state.activeDay === 0) {
        titleEl.textContent = '在 Google Maps 開啟 5 天全部篩選路線導航';
      } else {
        titleEl.textContent = `在 Google Maps 開啟 Day ${state.activeDay} 自駕導航`;
      }
    }

    if (!validStops || validStops.length === 0) {
      navBtn.href = 'https://www.google.com/maps';
      if (subText) subText.textContent = '本日尚無排定景點';
      return;
    }

    navBtn.href = buildGoogleMapsDayNavUrl(validStops);

    if (subText) {
      if (validStops.length === 1) {
        subText.textContent = `單站直達：${validStops[0].nameZh || validStops[0].name || '景點'}`;
      } else {
        const first = validStops[0].nameZh || validStops[0].name || '出發點';
        const last = validStops[validStops.length - 1].nameZh || validStops[validStops.length - 1].name || '終點';
        const intermediateCount = Math.max(0, validStops.length - 2);
        subText.textContent = intermediateCount > 0 
          ? `共 ${validStops.length} 站：${first} ➔ 途經 ${intermediateCount} 處中繼站 ➔ ${last}`
          : `起迄 2 站：${first} ➔ ${last}`;
      }
    }
  }

  function syncMapGestureState() {
    const btn = document.getElementById('btn-map-gesture-toggle');
    const iframe = document.getElementById('okinawa-gmap-iframe');
    const canvas = document.getElementById('okinawa-gmap-canvas');

    if (typeof window !== 'undefined' && window.innerWidth > 768) {
      if (iframe) iframe.style.pointerEvents = 'auto';
      if (canvas) canvas.style.pointerEvents = 'auto';
      if (btn) btn.style.display = 'none';
      if (state.map && state.map.dragging) {
        state.map.dragging.enable();
        if (state.map.touchZoom) state.map.touchZoom.enable();
      }
      return;
    }

    if (btn) btn.style.display = 'flex';

    if (mapGestureLocked) {
      if (iframe) iframe.style.pointerEvents = 'none';
      if (canvas) canvas.style.pointerEvents = 'none';
      if (state.map && state.map.dragging) {
        state.map.dragging.disable();
        if (state.map.touchZoom) state.map.touchZoom.disable();
      }
      if (btn) {
        btn.classList.remove('unlocked');
        btn.innerHTML = `<span class="gesture-icon">🔒</span><span class="gesture-text">地圖已鎖定（滑動不卡手）· 點擊啟用互動</span>`;
      }
    } else {
      if (iframe) iframe.style.pointerEvents = 'auto';
      if (canvas) canvas.style.pointerEvents = 'auto';
      if (state.map && state.map.dragging) {
        state.map.dragging.enable();
        if (state.map.touchZoom) state.map.touchZoom.enable();
      }
      if (btn) {
        btn.classList.add('unlocked');
        btn.innerHTML = `<span class="gesture-icon">🔓</span><span class="gesture-text">地圖互動中 · 點擊鎖定（恢復順暢滑動）</span>`;
      }
    }
  }

  function initGoogleMap() {
    const mapContainer = document.getElementById('map');
    if (!mapContainer) return;

    const gestureBtn = document.getElementById('btn-map-gesture-toggle');
    if (gestureBtn) {
      gestureBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        mapGestureLocked = !mapGestureLocked;
        syncMapGestureState();
      });
    }

    // 視圖切換 (Embed 路線 vs JS API)
    const modeBtn = document.getElementById('btn-toggle-gmap-mode');
    if (modeBtn) {
      modeBtn.addEventListener('click', () => {
        if (state.gmapMode === 'embed') {
          if (!state.gmapApiKey) {
            openGmapKeyModal('您目前尚未設置 Google Maps API Key。輸入金鑰即可啟用原生 JS API 模式與即時路況圖層！');
            return;
          }
          state.gmapMode = 'js';
        } else {
          state.gmapMode = 'embed';
        }
        safeStorageSet('okinawa_gmap_mode', state.gmapMode);
        if (state.itineraryMode === 'planner') {
          const timeline = calculateDayTimeline(state.plannerData.days[state.plannerData.activeDayIndex]);
          updatePlannerMapMarkers(timeline.computedStops);
        } else {
          updateMapMarkers();
        }
        showToast(state.gmapMode === 'js' ? '已切換至 Google Maps JS API 模式' : '已切換至 Google Maps 嵌入模式');
      });
    }

    // 即時路況切換按鈕
    const trafficBtn = document.getElementById('btn-toggle-gmap-traffic');
    if (trafficBtn) {
      trafficBtn.addEventListener('click', () => {
        if (!state.googleMap || typeof google === 'undefined' || !google.maps) {
          showToast('即時路況僅支援 Google Maps JS API 模式');
          return;
        }
        state.googleTrafficEnabled = !state.googleTrafficEnabled;
        if (!state.googleTrafficLayer) {
          state.googleTrafficLayer = new google.maps.TrafficLayer();
        }
        state.googleTrafficLayer.setMap(state.googleTrafficEnabled ? state.googleMap : null);
        trafficBtn.classList.toggle('active', state.googleTrafficEnabled);
        trafficBtn.textContent = state.googleTrafficEnabled ? '🚦 路況開啟中' : '🚦 即時路況';
        showToast(state.googleTrafficEnabled ? '已開啟 Google Maps 即時路況圖層' : '已關閉即時路況圖層');
      });
    }

    initGmapKeyModal();
    syncMapGestureState();
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', syncMapGestureState);
    }

    // 返回當日完整自駕路線按鈕
    const resetRouteBtn = document.getElementById('btn-reset-gmap-route');
    if (resetRouteBtn) {
      resetRouteBtn.addEventListener('click', () => {
        if (state.itineraryMode === 'planner') {
          const timeline = calculateDayTimeline(state.plannerData.days[state.plannerData.activeDayIndex]);
          updatePlannerMapMarkers(timeline.computedStops);
        } else {
          updateMapMarkers();
        }
        resetRouteBtn.style.display = 'none';
        showToast('已恢復當日完整自駕路線');
      });
    }

    // 嘗試初始化 Google Maps JS SDK (若有儲存金鑰)
    if (state.gmapApiKey && state.gmapMode === 'js') {
      loadGoogleMapsJsApi(state.gmapApiKey);
    }

    updateMapMarkers();
  }

  function initMap() {
    initGoogleMap();
  }

  function initGmapKeyModal() {
    const modal = document.getElementById('gmap-key-modal');
    const openBtn = document.getElementById('btn-open-gmap-key-modal');
    const closeBtn = document.getElementById('btn-close-gmap-key-modal');
    const saveBtn = document.getElementById('btn-save-gmap-key');
    const clearBtn = document.getElementById('btn-clear-gmap-key');
    const keyInput = document.getElementById('input-gmap-api-key');
    if (!modal) return;

    if (openBtn) {
      openBtn.addEventListener('click', () => {
        if (keyInput) keyInput.value = state.gmapApiKey || '';
        document.body.style.overflow = 'hidden';
        modal.style.display = 'flex';
        modal.classList.add('open');
      });
    }

    const closeModal = () => {
      document.body.style.overflow = '';
      modal.classList.remove('open');
      modal.style.display = 'none';
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e && e.key === 'Escape' && modal.classList && typeof modal.classList.contains === 'function' && modal.classList.contains('open')) {
        closeModal();
      }
    });

    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const key = (keyInput ? keyInput.value.trim() : '');
        if (!key) {
          alert('請輸入有效的 Google Maps API Key');
          return;
        }
        state.gmapApiKey = key;
        state.gmapMode = 'js';
        safeStorageSet('google_maps_api_key', key);
        safeStorageSet('okinawa_gmap_mode', 'js');
        loadGoogleMapsJsApi(key);
        closeModal();
        if (state.itineraryMode === 'planner') {
          const timeline = calculateDayTimeline(state.plannerData.days[state.plannerData.activeDayIndex]);
          updatePlannerMapMarkers(timeline.computedStops);
        } else {
          updateMapMarkers();
        }
        showToast('Google Maps API Key 已成功儲存並套用！');
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.gmapApiKey = '';
        state.gmapMode = 'embed';
        safeStorageSet('google_maps_api_key', '');
        safeStorageSet('okinawa_gmap_mode', 'embed');
        if (keyInput) keyInput.value = '';
        closeModal();
        if (state.itineraryMode === 'planner') {
          const timeline = calculateDayTimeline(state.plannerData.days[state.plannerData.activeDayIndex]);
          updatePlannerMapMarkers(timeline.computedStops);
        } else {
          updateMapMarkers();
        }
        showToast('已清除 API Key，已切換回免 Key 嵌入模式');
      });
    }
  }

  function openGmapKeyModal(msg) {
    const modal = document.getElementById('gmap-key-modal');
    const keyInput = document.getElementById('input-gmap-api-key');
    if (modal) {
      if (keyInput) keyInput.value = state.gmapApiKey || '';
      document.body.style.overflow = 'hidden';
      modal.style.display = 'flex';
      modal.classList.add('open');
      if (msg) showToast(msg);
    }
  }

  function loadGoogleMapsJsApi(apiKey) {
    if (typeof window === 'undefined') return;
    if (typeof google !== 'undefined' && google.maps) {
      ensureGoogleMapCanvasReady();
      return;
    }
    if (document.querySelector('#google-maps-js-sdk')) return;

    const script = document.createElement('script');
    script.id = 'google-maps-js-sdk';
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&libraries=places,geometry`;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      ensureGoogleMapCanvasReady();
      if (state.itineraryMode === 'planner') {
        const timeline = calculateDayTimeline(state.plannerData.days[state.plannerData.activeDayIndex]);
        updatePlannerMapMarkers(timeline.computedStops);
      } else {
        updateMapMarkers();
      }
    };
    script.onerror = () => {
      console.warn('Google Maps JS API 載入失敗，降級至嵌入模式');
      state.gmapMode = 'embed';
      if (state.itineraryMode === 'planner') {
        const timeline = calculateDayTimeline(state.plannerData.days[state.plannerData.activeDayIndex]);
        updatePlannerMapMarkers(timeline.computedStops);
      } else {
        updateMapMarkers();
      }
    };
    document.head.appendChild(script);
  }

  function ensureGoogleMapCanvasReady() {
    const canvas = document.getElementById('okinawa-gmap-canvas');
    if (!canvas || typeof google === 'undefined' || !google.maps) return;
    if (!state.googleMap) {
      state.googleMap = new google.maps.Map(canvas, {
        center: { lat: 26.3, lng: 127.8 },
        zoom: 10,
        mapTypeControl: true,
        streetViewControl: false,
        fullscreenControl: false,
        zoomControl: true
      });
    }
  }

  function updateGoogleMapsView(stops) {
    const validStops = (stops || []).filter(s => {
      const lat = typeof s.lat === 'number' ? s.lat : (s.spotData && s.spotData.lat);
      const lng = typeof s.lng === 'number' ? s.lng : (s.spotData && s.spotData.lng);
      return typeof lat === 'number' && typeof lng === 'number' && !isNaN(lat) && !isNaN(lng);
    });

    const iframe = document.getElementById('okinawa-gmap-iframe');
    const canvas = document.getElementById('okinawa-gmap-canvas');
    const modeBadge = document.getElementById('gmaps-mode-badge');
    const trafficBtn = document.getElementById('btn-toggle-gmap-traffic');
    const resetBtn = document.getElementById('btn-reset-gmap-route');
    if (resetBtn) resetBtn.style.display = 'none';

    if (state.gmapMode === 'js' && state.gmapApiKey && typeof google !== 'undefined' && google.maps) {
      if (iframe) iframe.style.display = 'none';
      if (canvas) canvas.style.display = 'block';
      if (modeBadge) {
        modeBadge.textContent = 'Google Maps JS API 模式';
        modeBadge.style.background = '';
        modeBadge.style.color = '';
        if (modeBadge.classList && typeof modeBadge.classList.add === 'function') {
          modeBadge.classList.add('is-js-api');
        }
      }
      if (trafficBtn) trafficBtn.style.display = 'inline-block';

      renderGoogleMapsJsRoute(validStops);
    } else {
      if (canvas) canvas.style.display = 'none';
      if (iframe) {
        iframe.style.display = 'block';
        const embedUrl = buildGoogleMapsEmbedUrl(validStops, state.gmapApiKey);
        if (iframe.src !== embedUrl) {
          iframe.src = embedUrl;
        }
      }
      if (modeBadge) {
        modeBadge.textContent = 'Google Maps 嵌入模式';
        modeBadge.style.background = '';
        modeBadge.style.color = '';
        if (modeBadge.classList && typeof modeBadge.classList.remove === 'function') {
          modeBadge.classList.remove('is-js-api');
        }
      }
      if (trafficBtn) trafficBtn.style.display = 'none';
    }
  }

  function renderGoogleMapsJsRoute(validStops) {
    if (!state.googleMap || typeof google === 'undefined' || !google.maps) return;

    state.googleMarkers.forEach(m => m.setMap(null));
    state.googleMarkers = [];
    state.googleMarkerMap = new Map();
    if (state.googlePolyline) {
      state.googlePolyline.setMap(null);
      state.googlePolyline = null;
    }

    if (validStops.length === 0) return;

    const bounds = new google.maps.LatLngBounds();
    const pathCoords = [];

    validStops.forEach((stop, idx) => {
      const lat = typeof stop.lat === 'number' ? stop.lat : (stop.spotData && stop.spotData.lat);
      const lng = typeof stop.lng === 'number' ? stop.lng : (stop.spotData && stop.spotData.lng);
      const pos = { lat, lng };
      bounds.extend(pos);
      pathCoords.push(pos);

      const gLinks = getSpotGmapLinks(stop);
      const nameZh = stop.nameZh || stop.name || '景點';

      const marker = new google.maps.Marker({
        position: pos,
        map: state.googleMap,
        title: nameZh,
        label: {
          text: String(idx + 1),
          color: '#ffffff',
          fontWeight: 'bold',
          fontSize: '12px'
        },
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 14,
          fillColor: '#1E3A5F',
          fillOpacity: 1,
          strokeColor: '#ffffff',
          strokeWeight: 2
        }
      });

      const isLockedStop = gLinks.isLocked || (isSensitiveSpot(stop) && !state.privacyUnlocked);
      const infoContent = `
        <div style="font-family:sans-serif; min-width:200px; padding:4px;">
          <div style="font-weight:800; font-size:14px; margin-bottom:4px; color:#11161A;">${idx + 1}. ${escapeHtml(nameZh)}</div>
          <div style="font-size:12px; color:#4A5560; margin-bottom:8px;">${stop.time ? `抵達：${stop.time} | ` : ''}MC: ${escapeHtml(stop.mapCode || '無')}</div>
          ${isLockedStop
            ? `<div style="font-size:12px; font-weight:700; color:#8A2E0F; background:rgba(179, 71, 34, 0.1); padding:6px 8px; border-radius:8px;">🔒 民宿導航已鎖定，請點擊右上角 🔒 輸入密碼解鎖</div>`
            : `<div style="display:flex; flex-direction:column; gap:4px;">
                 <a href="${gLinks.navUrl}" target="_blank" rel="noopener" style="color:#1E3A5F; font-size:12px; font-weight:700; text-decoration:none;">📍 即時導航 ↗</a>
                 <a href="${gLinks.infoUrl}" target="_blank" rel="noopener" style="color:#8A2E0F; font-size:12px; font-weight:700; text-decoration:none;">🔍 地點資訊與評價 ↗</a>
               </div>`
          }
        </div>
      `;

      const infoWindow = new google.maps.InfoWindow({ content: infoContent });
      marker.__infoWindow = infoWindow;
      marker.addListener('click', () => {
        infoWindow.open(state.googleMap, marker);
      });

      state.googleMarkers.push(marker);
      if (stop.id) state.googleMarkerMap.set(stop.id, marker);
      if (nameZh) state.googleMarkerMap.set(nameZh, marker);
    });

    if (pathCoords.length > 1) {
      state.googlePolyline = new google.maps.Polyline({
        path: pathCoords,
        geodesic: true,
        strokeColor: '#1E3A5F',
        strokeOpacity: 0.88,
        strokeWeight: 4
      });
      state.googlePolyline.setMap(state.googleMap);
      state.googleMap.fitBounds(bounds);
    } else if (pathCoords.length === 1) {
      state.googleMap.setCenter(pathCoords[0]);
      state.googleMap.setZoom(13);
    }
  }

  function updateMapMarkers() {
    const filtered = getFilteredItems();
    renderMapSpotsScroller();

    // 1. 更新「🚗 在 Google Maps 開啟當日完整自駕導航」操作鈕
    updateGoogleMapsDayNavBtn(filtered);

    // 2. 更新 Google Maps 視圖 (Embed 或 JS API)
    updateGoogleMapsView(filtered);
  }

  function updatePlannerMapMarkers(computedStops) {
    // 1. 更新「🚗 在 Google Maps 開啟當日完整自駕導航」操作鈕
    updateGoogleMapsDayNavBtn(computedStops);

    // 2. 更新 Google Maps 視圖 (Embed 或 JS API)
    updateGoogleMapsView(computedStops);
  }

  /* ==========================================================================
     Custom Planner Studio Implementation
     ========================================================================== */
  function initPlannerStudio() {
    const addDayBtn = document.getElementById('btn-planner-add-day');
    const delDayBtn = document.getElementById('btn-planner-del-day');
    const startTimeInput = document.getElementById('planner-day-start-time');
    const presetSelect = document.getElementById('planner-preset-select');
    const openPickerBtn = document.getElementById('btn-planner-open-spot-picker');
    const copyTextBtn = document.getElementById('btn-planner-copy-text');
    const printBtn = document.getElementById('btn-planner-print');
    const exportJsonBtn = document.getElementById('btn-planner-export-json');
    const importJsonBtn = document.getElementById('btn-planner-import-json-btn');
    const importFileInput = document.getElementById('planner-import-file-input');
    const clearDayBtn = document.getElementById('btn-planner-clear-day');

    if (addDayBtn) {
      addDayBtn.addEventListener('click', () => {
        const newDayNum = state.plannerData.days.length + 1;
        state.plannerData.days.push({
          day: newDayNum,
          title: `自訂第 ${newDayNum} 天行程`,
          startTime: '09:00',
          stops: []
        });
        state.plannerData.activeDayIndex = state.plannerData.days.length - 1;
        savePlannerData();
        renderPlannerStudio();
        showToast(`➕ 已新增第 ${newDayNum} 天行程！`);
      });
    }

    if (delDayBtn) {
      delDayBtn.addEventListener('click', () => {
        if (state.plannerData.days.length <= 1) {
          alert('至少需保留 1 天自訂行程，無法全數刪除。若需重新編排可點擊「清空當日」。');
          return;
        }
        const curDay = state.plannerData.activeDayIndex + 1;
        if (confirm(`確定要刪除「第 ${curDay} 天」的所有景點節點嗎？此動作無法復原。`)) {
          state.plannerData.days.splice(state.plannerData.activeDayIndex, 1);
          // Renumber days
          state.plannerData.days.forEach((d, idx) => d.day = idx + 1);
          state.plannerData.activeDayIndex = Math.max(0, state.plannerData.activeDayIndex - 1);
          savePlannerData();
          renderPlannerStudio();
          showToast(`🗑️ 已刪除第 ${curDay} 天行程`);
        }
      });
    }

    if (startTimeInput) {
      startTimeInput.addEventListener('change', (e) => {
        const activeDay = state.plannerData.days[state.plannerData.activeDayIndex];
        if (activeDay) {
          activeDay.startTime = e.target.value || '09:00';
          savePlannerData();
          renderPlannerStudio();
          showToast(`⏰ 已將第 ${activeDay.day} 天出發時間更新為 ${activeDay.startTime}`);
        }
      });
    }

    if (presetSelect) {
      presetSelect.addEventListener('change', (e) => {
        const presetKey = e.target.value;
        if (!presetKey || typeof PRESET_ITINERARIES === 'undefined' || !PRESET_ITINERARIES[presetKey]) return;

        const preset = PRESET_ITINERARIES[presetKey];
        if (confirm(`確定載入範本【${preset.title}】嗎？這將會取代目前自訂規劃中的行程天數。`)) {
          state.plannerData.days = preset.days.map((d, idx) => ({
            day: idx + 1,
            title: d.title || `第 ${idx + 1} 天行程`,
            startTime: d.startTime || '09:00',
            stops: d.spotIds.map(id => createPlannerStop(id)).filter(Boolean)
          }));
          state.plannerData.activeDayIndex = 0;
          savePlannerData();
          renderPlannerStudio();
          showToast(`🌟 已成功載入【${preset.title}】！`);
        }
        presetSelect.value = '';
      });
    }

    if (openPickerBtn) {
      openPickerBtn.addEventListener('click', () => {
        openSpotPickerModal();
      });
    }

    if (copyTextBtn) {
      copyTextBtn.addEventListener('click', () => {
        exportPlannerAsText();
      });
    }

    if (printBtn) {
      printBtn.addEventListener('click', () => {
        window.print();
      });
    }

    if (exportJsonBtn) {
      exportJsonBtn.addEventListener('click', () => {
        const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(state.plannerData, null, 2));
        const dlAnchor = document.createElement('a');
        dlAnchor.setAttribute('href', dataStr);
        dlAnchor.setAttribute('download', `okinawa-trip-custom-plan-${Date.now()}.json`);
        document.body.appendChild(dlAnchor);
        dlAnchor.click();
        dlAnchor.remove();
        showToast('📤 已匯出自訂行程 JSON 備份檔！');
      });
    }

    if (importJsonBtn && importFileInput) {
      importJsonBtn.addEventListener('click', () => {
        importFileInput.click();
      });

      importFileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const imported = JSON.parse(event.target.result);
            if (imported && Array.isArray(imported.days) && imported.days.length > 0) {
              const sanitizedDays = imported.days.map((day, dIdx) => {
                const stops = Array.isArray(day.stops) ? day.stops.map(s => createPlannerStop(s)) : [];
                return {
                  day: (typeof day.day === 'number') ? day.day : (dIdx + 1),
                  title: day.title || `第 ${dIdx + 1} 天自訂行程`,
                  startTime: (typeof day.startTime === 'string' && /^\d{1,2}:\d{2}$/.test(day.startTime)) ? day.startTime : '09:00',
                  stops: stops
                };
              });
              let activeDayIndex = parseInt(imported.activeDayIndex, 10);
              if (isNaN(activeDayIndex) || activeDayIndex < 0 || activeDayIndex >= sanitizedDays.length) {
                activeDayIndex = 0;
              }
              state.plannerData = {
                activeDayIndex: activeDayIndex,
                days: sanitizedDays
              };
              savePlannerData();
              renderPlannerStudio();
              showToast('📥 成功匯入自訂行程備份！');
            } else {
              alert('匯入失敗：JSON 格式不符合行程結構。');
            }
          } catch (err) {
            alert('檔案讀取解析錯誤，請確認上傳有效的 JSON 檔案。');
          }
          importFileInput.value = '';
        };
        reader.readAsText(file);
      });
    }

    if (clearDayBtn) {
      clearDayBtn.addEventListener('click', () => {
        const activeDay = state.plannerData.days[state.plannerData.activeDayIndex];
        if (!activeDay) return;
        if (confirm(`確定要清空第 ${activeDay.day} 天的所有景點嗎？`)) {
          activeDay.stops = [];
          savePlannerData();
          renderPlannerStudio();
          showToast(`🗑️ 已清空第 ${activeDay.day} 天所有景點`);
        }
      });
    }
  }

  function renderPlannerStudio() {
    const days = state.plannerData.days;
    if (!days || days.length === 0) return;

    if (state.plannerData.activeDayIndex >= days.length) {
      state.plannerData.activeDayIndex = 0;
    }

    const activeDay = days[state.plannerData.activeDayIndex];

    // 1. Render Planner Day Navigation Tabs
    const tabsContainer = document.getElementById('planner-day-tabs');
    if (tabsContainer) {
      tabsContainer.innerHTML = days.map((d, idx) => `
        <button class="planner-day-tab-btn ${idx === state.plannerData.activeDayIndex ? 'active' : ''}" data-day-index="${idx}">
          Day ${d.day} (${d.stops.length} 站)
        </button>
      `).join('');

      const activeTab = tabsContainer.querySelector('.planner-day-tab-btn.active');
      if (activeTab && tabsContainer) {
        tabsContainer.scrollLeft = activeTab.offsetLeft - (tabsContainer.clientWidth / 2) + (activeTab.clientWidth / 2);
      }

      tabsContainer.querySelectorAll('.planner-day-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          tabsContainer.scrollLeft = btn.offsetLeft - (tabsContainer.clientWidth / 2) + (btn.clientWidth / 2);
          state.plannerData.activeDayIndex = parseInt(btn.dataset.dayIndex, 10);
          renderPlannerStudio();
        });
      });
    }

    // 2. Set Start Time Input
    const startTimeInput = document.getElementById('planner-day-start-time');
    if (startTimeInput) {
      startTimeInput.value = activeDay.startTime || '09:00';
    }

    // 3. Ripple Timeline Propagation Calculation
    const timeline = calculateDayTimeline(activeDay);

    // 4. Update Dashboard Stats
    const statDriveTime = document.getElementById('stat-drive-time');
    const statDriveDist = document.getElementById('stat-drive-dist');
    const statActivityTime = document.getElementById('stat-activity-time');
    const statFinishTime = document.getElementById('stat-finish-time');
    const statStopsCount = document.getElementById('stat-stops-count');
    const statSeniorLoad = document.getElementById('stat-senior-load');
    const statYoungScore = document.getElementById('stat-young-score');
    const statHarmonyScore = document.getElementById('stat-harmony-score');

    if (statDriveTime) {
      if (timeline.totalDriveMins >= 60) {
        const dh = Math.floor(timeline.totalDriveMins / 60);
        const dm = timeline.totalDriveMins % 60;
        statDriveTime.textContent = `${dh} 時 ${dm} 分`;
      } else {
        statDriveTime.textContent = `${timeline.totalDriveMins} 分`;
      }
    }
    if (statDriveDist) statDriveDist.textContent = `${timeline.totalDriveKm} km`;
    if (statActivityTime) {
      if (timeline.totalActivityMins >= 60) {
        const ah = Math.floor(timeline.totalActivityMins / 60);
        const am = timeline.totalActivityMins % 60;
        statActivityTime.textContent = `${ah} 時 ${am} 分`;
      } else {
        statActivityTime.textContent = `${timeline.totalActivityMins} 分`;
      }
    }
    if (statFinishTime) statFinishTime.textContent = timeline.finishTime;
    if (statStopsCount) statStopsCount.textContent = `${timeline.stopsCount} 處`;

    if (statSeniorLoad) {
      statSeniorLoad.textContent = timeline.seniorLoadLabel;
      statSeniorLoad.style.color = '';
      if (statSeniorLoad.classList && typeof statSeniorLoad.classList.remove === 'function') {
        statSeniorLoad.classList.remove('load-green', 'load-amber', 'load-red');
        if (timeline.seniorLoadLabel.startsWith('🟢')) statSeniorLoad.classList.add('load-green');
        else if (timeline.seniorLoadLabel.startsWith('🟡')) statSeniorLoad.classList.add('load-amber');
        else statSeniorLoad.classList.add('load-red');
      }
    }
    if (statYoungScore) statYoungScore.textContent = `${timeline.youngPhotoCount} 處必拍`;
    if (statHarmonyScore) statHarmonyScore.textContent = `${timeline.avgHarmonyScore} / 10`;

    // 5. Update Alert Box
    const alertBox = document.getElementById('planner-alert-box');
    if (alertBox) {
      const alerts = [];

      // Check long drive transit segments (>45m)
      const longTransit = timeline.computedStops.find(s => s.transitFromPrev && s.transitFromPrev.durationMins >= 45);
      if (longTransit) {
        alerts.push(`⚠️ <strong>長途行車如廁提醒：</strong> 前往「${escapeHtml(longTransit.nameZh || longTransit.name)}」車程預估 ${longTransit.transitFromPrev.durationMins} 分鐘。依據「90分鐘如廁律」，強烈建議在中途之道之驛（道の駅）或超商停靠5分鐘，維護40~60歲長輩膝關節與如廁舒適。`);
      }

      // Check late return time (>21:00)
      if (timeline.finishTime !== '--:--') {
        const finishH = parseInt(timeline.finishTime.split(':')[0], 10);
        if (finishH >= 21 || finishH < 4) {
          alerts.push(`🌙 <strong>熟齡晚間作息提醒：</strong> 預計 ${timeline.finishTime} 返宿，行程偏晚。40~60歲熟齡族群易感體力透支，建議適度精簡最後一站或提早返宿休息。`);
        }
      }

      if (timeline.stopsCount === 0) {
        alerts.push(`📍 <strong>目前此日尚未安排景點：</strong> 請點擊上方「➕ 新增景點」瀏覽 ${SPOTS_CATALOG.length} 處精選景點或新增自訂停靠站！`);
      }

      if (alertBox.classList && typeof alertBox.classList.remove === 'function') {
        alertBox.classList.remove('is-warning', 'is-ok');
      }
      if (alerts.length > 0) {
        alertBox.innerHTML = alerts.join('<br style="margin-bottom:0.4rem;">');
        alertBox.style.display = 'block';
        if (alertBox.classList) alertBox.classList.add('is-warning');
      } else {
        alertBox.innerHTML = `✨ <strong>行程節奏極佳：</strong> 步調兼顧40~60歲長輩舒活休憩與25~35歲年輕探索打卡！`;
        alertBox.style.display = 'block';
        if (alertBox.classList) alertBox.classList.add('is-ok');
      }
    }

    // 6. Render Ordered Stops Stream
    const streamContainer = document.getElementById('planner-stops-stream');
    if (streamContainer) {
      if (timeline.computedStops.length === 0) {
        streamContainer.innerHTML = `
          <div style="text-align:center; padding:3.5rem 1.5rem; background:var(--bg-surface); border:2px dashed var(--border); border-radius:var(--radius-lg);">
            <div style="font-size:2.5rem; margin-bottom:0.5rem;">🏖️</div>
            <h3 style="font-size:1.15rem; font-weight:800; margin-bottom:0.35rem;">第 ${activeDay.day} 天尚未加入任何行程</h3>
            <p style="color:var(--text-muted); font-size:0.875rem; margin-bottom:1.25rem;">可直接從 ${SPOTS_CATALOG.length} 處沖繩精選節點挑選，或快速載入經典範本。</p>
            <button class="btn btn-primary" onclick="document.getElementById('btn-planner-open-spot-picker').click()">
              ➕ 立即瀏覽景點庫並加入
            </button>
          </div>
        `;
      } else {
        let streamHtml = '';
        timeline.computedStops.forEach((stop, idx) => {
          // Transit connector before this stop
          let transitConnectorHtml = '';
          if (idx > 0 && stop.transitFromPrev) {
            transitConnectorHtml = `
              <div class="planner-transit-connector">
                <div class="planner-transit-left">
                  <span>${stop.transitFromPrev.isWalk ? '🚶' : '🚗'}</span>
                  <span>${stop.transitFromPrev.text}</span>
                </div>
                <div class="planner-transit-right">
                  <span>路段：第 ${idx} 站 ➜ 第 ${idx + 1} 站</span>
                </div>
              </div>
            `;
          }

          // Generation highlights
          const genCardsHtml = renderGenerationCardHtml(stop.generation);
          const seniorObj = (stop.generation && stop.generation.senior) || {};
          const harmonyScore = (stop.generation && stop.generation.harmony && stop.generation.harmony.score) || 9.5;
          const stopGLinks = getSpotGmapLinks(stop);
          const stopImg = resolveSpotImage(stop);
          const isPlannerCollapsed = Boolean(state.mobileCompactCards);
          const isStopSensLocked = isSensitiveSpot(stop) && !state.privacyUnlocked;
          const isStopSensUnlocked = isSensitiveSpot(stop) && state.privacyUnlocked;

          // Duration options
          const durations = [15, 30, 45, 60, 90, 120, 150, 180, 240];
          const optionsHtml = durations.map(d => `
            <option value="${d}" ${stop.durationMinutes === d ? 'selected' : ''}>停留 ${d} 分</option>
          `).join('');

          streamHtml += `
            <div class="planner-stop-item" data-index="${idx}" draggable="${window.innerWidth > 900 ? 'true' : 'false'}">
              ${transitConnectorHtml}
              <div class="planner-stop-card ${isPlannerCollapsed ? 'planner-detail-collapsed' : ''}">
                ${stopImg.src ? `
                  <div class="planner-spot-photo-banner" data-action="view-stop-modal" data-id="${escapeHtml(stop.id)}" title="點擊檢視景點實景大圖與深度攻略">
                    <img src="${escapeHtml(stopImg.src)}" data-fallback="${escapeHtml(stopImg.fallback)}" alt="${escapeHtml(stop.nameZh || stop.name)}" loading="lazy" onerror="window.appHandleImgError(this)">
                    <div class="planner-spot-photo-overlay">
                      <span class="planner-spot-photo-caption">📷 ${escapeHtml(stopImg.caption || stop.nameZh || stop.name)}</span>
                      <span class="planner-spot-photo-Order">第 ${idx + 1} 站 · ${stop.arrivalTime}~${stop.departureTime}</span>
                    </div>
                  </div>
                ` : ''}
                <div class="planner-stop-header">
                  <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                    <span class="stop-drag-handle" title="按住拖曳可自由調換站點前後順序">⠿</span>
                    <span class="stop-order-badge">${idx + 1}</span>
                    <h3 style="font-size:1.05rem; font-weight:800; margin:0; color:var(--text-main);">
                      ${stop.icon || '📍'} ${escapeHtml(stop.nameZh || stop.name)}
                    </h3>
                    <span class="stop-time-chip">⏰ ${stop.arrivalTime} ~ ${stop.departureTime}</span>
                    <div class="stop-duration-stepper">
                      <button type="button" class="btn-stop-dur-step btn-stop-dur-minus" data-index="${idx}" title="減少15分鐘" aria-label="減少15分鐘">－</button>
                      <select class="stop-duration-select" data-index="${idx}" title="調整此景點預計停留時間">
                        ${optionsHtml}
                      </select>
                      <button type="button" class="btn-stop-dur-step btn-stop-dur-plus" data-index="${idx}" title="增加15分鐘" aria-label="增加15分鐘">＋</button>
                    </div>
                    ${state.plannerData.days.length > 1 ? `
                      <select class="stop-move-day-select" data-index="${idx}" title="移動此站點至其他天數">
                        <option value="" disabled selected>移至天數...</option>
                        ${state.plannerData.days.map((d, dIdx) => dIdx !== state.plannerData.activeDayIndex ? `<option value="${dIdx}">移至 Day ${dIdx + 1}</option>` : '').join('')}
                      </select>
                    ` : ''}
                  </div>
                  <div class="stop-reorder-btns">
                    <button class="btn-stop-ctrl" data-action="stop-up" data-index="${idx}" ${idx === 0 ? 'disabled' : ''} title="上移">⬆️</button>
                    <button class="btn-stop-ctrl" data-action="stop-down" data-index="${idx}" ${idx === timeline.computedStops.length - 1 ? 'disabled' : ''} title="下移">⬇️</button>
                    <button class="btn-stop-ctrl btn-stop-delete" data-action="stop-delete" data-index="${idx}" title="刪除此站">✕</button>
                  </div>
                </div>

                <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap; font-size:0.825rem; color:var(--text-muted); margin-top:0.35rem;">
                  <span>${escapeHtml(stop.name)} · ${escapeHtml(stop.nameJa || '')}</span>
                  <span class="tag-badge" style="background:var(--primary-light); color:var(--primary); font-size:0.75rem;">${escapeHtml(stop.categoryLabel || '景點')}</span>
                </div>

                ${genCardsHtml ? `
                  <button type="button" class="btn-mobile-card-expand" data-action="toggle-planner-detail" aria-expanded="${!isPlannerCollapsed}">
                    <span class="mobile-expand-chips">
                      <span>熟齡：${escapeHtml(seniorObj.walkingLoad || '輕鬆')}</span>
                      <span>· 契合 ${harmonyScore}/10</span>
                    </span>
                    <span class="mobile-expand-label">${isPlannerCollapsed ? '熟齡／年輕重點 ▾' : '收合重點 ▴'}</span>
                  </button>
                  <div class="planner-collapsible-detail">
                    ${genCardsHtml}
                  </div>
                ` : ''}

                ${renderSpotBabyCareHtml(stop, false)}

            <div class="card-footer">
                  <div class="card-location-row">
                    ${isStopSensLocked
                      ? `<button type="button" class="card-address-locked-btn" data-action="unlock-privacy" title="點擊輸入密碼解鎖民宿詳細地址"><span>🔒 ${escapeHtml(stop.address || '沖縄県糸満市')}</span></button>`
                      : `<div class="card-address" style="font-size:0.82rem;"><span>📍 ${escapeHtml(stop.address || '沖繩縣')}</span>${isStopSensUnlocked ? `<button type="button" class="btn-inline-copy-addr" data-action="copy-address" data-address="${escapeHtml(stop.address)}" title="複製民宿詳細地址">📋 複製</button>` : ''}</div>`
                    }
                    ${isStopSensLocked
                      ? `<button type="button" class="btn-copy-mc-badge btn-mc-locked" data-action="unlock-privacy" title="點擊輸入密碼解鎖 MapCode">🔒 MC: 需密碼</button>`
                      : `<button type="button" class="btn-copy-mc-badge" data-mapcode="${escapeHtml(stop.mapCode || '')}" title="點擊複製日本車機 MapCode">MC: ${escapeHtml(stop.mapCode || '無')}</button>`
                    }
                  </div>
                </div>

                <!-- Unified Action Bar -->
                <div class="spot-gmap-actions-bar">
                  ${isStopSensLocked
                    ? `<button type="button" class="btn-gmap-action btn-gmap-locked" data-action="unlock-privacy" title="輸入 4 位數密碼以解鎖精準 Google Maps 導航與民宿地址">
                         <span>🔒 解鎖民宿導航與地址</span>
                       </button>
                       <button type="button" class="btn-card-action" data-action="view-stop-modal" data-id="${escapeHtml(stop.id)}" title="檢視詳情">
                         <span>📖 詳情</span>
                       </button>`
                    : `<a href="${stopGLinks.navUrl}" target="_blank" rel="noopener" class="btn-gmap-action btn-gmap-nav" title="開啟 Google Maps 即時自駕導航">
                         <span>📍 導航</span>
                       </a>
                       <a href="${stopGLinks.infoUrl}" target="_blank" rel="noopener" class="btn-gmap-action btn-gmap-info" title="查看 Google Maps 地點詳細資訊與評價">
                         <span>🔍 評價</span>
                       </a>
                       <button type="button" class="btn-card-action locate" data-action="locate-planner-stop" data-index="${idx}" title="在地圖標記定位">
                         <span>🗺️ 定位</span>
                       </button>
                       <button type="button" class="btn-card-action" data-action="view-stop-modal" data-id="${escapeHtml(stop.id)}" title="檢視詳細攻略">
                         <span>📖 詳情</span>
                       </button>`
                  }
                </div>
              </div>
            </div>
          `;
        });

        streamContainer.innerHTML = streamHtml;

        streamContainer.querySelectorAll('[data-action="toggle-planner-detail"]').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = (typeof btn.closest === 'function') ? btn.closest('.planner-stop-card') : null;
            if (!card) return;
            const collapsed = card.classList.toggle('planner-detail-collapsed');
            btn.setAttribute('aria-expanded', String(!collapsed));
            const labelEl = btn.querySelector('.mobile-expand-label');
            if (labelEl) {
              labelEl.textContent = collapsed ? '熟齡／年輕重點 ▾' : '收合重點 ▴';
            }
          });
        });

        streamContainer.querySelectorAll('.btn-copy-mc-badge:not(.btn-mc-locked)').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const mc = (btn.dataset.mapcode || '').trim();
            if (mc && mc !== '無') {
              copyTextToClipboard(mc, `📋 已複製 MapCode：${mc}`);
            }
          });
        });

        streamContainer.querySelectorAll('[data-action="unlock-privacy"]').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            openPrivacyModal('請輸入 4 位數密碼以檢視民宿詳細地址與精準導航');
          });
        });

        streamContainer.querySelectorAll('[data-action="copy-address"]').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const addr = btn.dataset.address;
            if (addr) copyTextToClipboard(addr, `📋 已複製民宿地址：${addr}`);
          });
        });

        // Attach HTML5 Drag & Drop reordering
        let draggedIndex = null;
        streamContainer.querySelectorAll('.planner-stop-item').forEach(itemEl => {
          itemEl.addEventListener('dragstart', (e) => {
            draggedIndex = parseInt(itemEl.dataset.index, 10);
            itemEl.classList.add('dragging');
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', String(draggedIndex));
          });

          itemEl.addEventListener('dragend', () => {
            itemEl.classList.remove('dragging');
            streamContainer.querySelectorAll('.planner-stop-item').forEach(el => el.classList.remove('drag-over'));
          });

          itemEl.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            itemEl.classList.add('drag-over');
          });

          itemEl.addEventListener('dragleave', () => {
            itemEl.classList.remove('drag-over');
          });

          itemEl.addEventListener('drop', (e) => {
            e.preventDefault();
            itemEl.classList.remove('drag-over');
            const targetIdx = parseInt(itemEl.dataset.index, 10);
            if (draggedIndex !== null && !isNaN(targetIdx) && draggedIndex !== targetIdx && activeDay.stops[draggedIndex]) {
              const moved = activeDay.stops.splice(draggedIndex, 1)[0];
              activeDay.stops.splice(targetIdx, 0, moved);
              savePlannerData();
              renderPlannerStudio();
              showToast(`🔀 已調整行程順序：【${moved.nameZh || moved.name}】移至第 ${targetIdx + 1} 站`);
            }
          });
        });

        // Attach Inter-day move select
        streamContainer.querySelectorAll('.stop-move-day-select').forEach(sel => {
          sel.addEventListener('change', (e) => {
            const stopIdx = parseInt(e.target.dataset.index, 10);
            const targetDayIdx = parseInt(e.target.value, 10);
            if (!isNaN(targetDayIdx) && targetDayIdx >= 0 && targetDayIdx < days.length && activeDay.stops[stopIdx]) {
              const movedStop = activeDay.stops.splice(stopIdx, 1)[0];
              days[targetDayIdx].stops.push(movedStop);
              savePlannerData();
              renderPlannerStudio();
              showToast(`🚚 已將【${movedStop.nameZh || movedStop.name}】移至第 ${days[targetDayIdx].day} 天！`);
            }
          });
        });

        // Attach listeners to stop controls
        streamContainer.querySelectorAll('.stop-duration-select').forEach(sel => {
          sel.addEventListener('change', (e) => {
            const stopIdx = parseInt(e.target.dataset.index, 10);
            const val = parseInt(e.target.value, 10);
            if (!isNaN(val) && activeDay.stops[stopIdx]) {
              activeDay.stops[stopIdx].durationMinutes = val;
              savePlannerData();
              renderPlannerStudio();
            }
          });
        });

        // Duration Stepper (- / +)
        const durSteps = [15, 30, 45, 60, 90, 120, 150, 180, 240];

        streamContainer.querySelectorAll('.btn-stop-dur-minus').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const stopIdx = parseInt(btn.dataset.index, 10);
            if (activeDay.stops[stopIdx]) {
              const cur = parseInt(activeDay.stops[stopIdx].durationMinutes, 10) || 60;
              let next = cur - 15;
              for (let i = durSteps.length - 1; i >= 0; i--) {
                if (durSteps[i] < cur) {
                  next = durSteps[i];
                  break;
                }
              }
              activeDay.stops[stopIdx].durationMinutes = Math.max(15, next);
              savePlannerData();
              renderPlannerStudio();
            }
          });
        });

        streamContainer.querySelectorAll('.btn-stop-dur-plus').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const stopIdx = parseInt(btn.dataset.index, 10);
            if (activeDay.stops[stopIdx]) {
              const cur = parseInt(activeDay.stops[stopIdx].durationMinutes, 10) || 60;
              let next = cur + 15;
              for (let i = 0; i < durSteps.length; i++) {
                if (durSteps[i] > cur) {
                  next = durSteps[i];
                  break;
                }
              }
              activeDay.stops[stopIdx].durationMinutes = Math.min(240, next);
              savePlannerData();
              renderPlannerStudio();
            }
          });
        });

        streamContainer.querySelectorAll('[data-action="stop-up"]').forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.index, 10);
            if (idx > 0) {
              const temp = activeDay.stops[idx];
              activeDay.stops[idx] = activeDay.stops[idx - 1];
              activeDay.stops[idx - 1] = temp;
              savePlannerData();
              renderPlannerStudio();
            }
          });
        });

        streamContainer.querySelectorAll('[data-action="stop-down"]').forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.index, 10);
            if (idx < activeDay.stops.length - 1) {
              const temp = activeDay.stops[idx];
              activeDay.stops[idx] = activeDay.stops[idx + 1];
              activeDay.stops[idx + 1] = temp;
              savePlannerData();
              renderPlannerStudio();
            }
          });
        });

        streamContainer.querySelectorAll('[data-action="stop-delete"]').forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.index, 10);
            const removed = activeDay.stops[idx];
            activeDay.stops.splice(idx, 1);
            savePlannerData();
            renderPlannerStudio();
            showToast(`🗑️ 已移除停靠站：${removed.nameZh || removed.name}`);
          });
        });

        streamContainer.querySelectorAll('[data-action="view-stop-modal"]').forEach(btn => {
          btn.addEventListener('click', () => {
            window.appOpenModal(btn.dataset.id);
          });
        });

        streamContainer.querySelectorAll('[data-action="locate-planner-stop"]').forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.index, 10);
            const stop = timeline.computedStops[idx];
            if (!stop) return;
            const targetId = stop.spotId || stop.id;
            if (targetId && findCatalogSpot(targetId)) {
              window.appFocusOnMap(targetId);
            } else if (stop.lat && stop.lng) {
              const iframe = document.getElementById('okinawa-gmap-iframe');
              if (iframe) {
                iframe.src = `https://maps.google.com/maps?q=${stop.lat},${stop.lng}&z=15&hl=zh-TW&output=embed`;
              }
              if (typeof window !== 'undefined' && window.innerWidth <= 900) {
                switchMobileView('map');
                const targetEl = document.getElementById('map-section') || document.getElementById('main-layout-grid');
                if (targetEl && typeof targetEl.scrollIntoView === 'function') {
                  targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }
              showToast(`📍 地圖已定位至第 ${idx + 1} 站：${stop.nameZh || stop.name}`);
            }
          });
        });
      }
    }

    // 7. Update Map Markers for Planner Mode
    updatePlannerMapMarkers(timeline.computedStops);
  }

  function addSpotToPlannerDay(spotIdOrObj, dayIndex) {
    if (!state.plannerData.days || state.plannerData.days.length === 0) {
      state.plannerData.days = [{ day: 1, title: '第 1 天自訂行程', startTime: '09:00', stops: [] }];
      state.plannerData.activeDayIndex = 0;
    }

    const targetIdx = (typeof dayIndex === 'number' && dayIndex >= 0 && dayIndex < state.plannerData.days.length)
      ? dayIndex
      : state.plannerData.activeDayIndex;

    const targetDay = state.plannerData.days[targetIdx];
    const newStop = createPlannerStop(spotIdOrObj);
    targetDay.stops.push(newStop);

    savePlannerData();

    if (state.itineraryMode === 'planner') {
      renderPlannerStudio();
    }

    showToast(`✅ 已將【${newStop.nameZh || newStop.name}】加入第 ${targetDay.day} 天行程！`);
  }

  function addSpotToCurrentPlannerDay(spotIdOrObj) {
    addSpotToPlannerDay(spotIdOrObj, state.plannerData.activeDayIndex);
  }

  function exportPlannerAsText() {
    const days = state.plannerData.days;
    if (!days || days.length === 0) {
      showToast('尚無任何行程可複製');
      return;
    }

    let text = '🚗 2026 沖繩自由客製自駕行程手冊\n';
    text += '================================\n';

    days.forEach(day => {
      const timeline = calculateDayTimeline(day);
      text += `\n📅 第 ${day.day} 天 (${day.title || '當日行程'})\n`;
      text += `⏰ 出發時刻：${day.startTime} | 🏁 返宿結束：${timeline.finishTime}\n`;
      text += `🛣️ 總行駛里程：${timeline.totalDriveKm} km | 總行車時間：${timeline.totalDriveMins} 分鐘\n`;
      text += `⏱️ 景點活動時長：${timeline.totalActivityMins} 分鐘 | 停靠點數：${timeline.stopsCount} 處\n`;
      text += '--------------------------------\n';

      if (timeline.computedStops.length === 0) {
        text += '(當日尚未安排景點)\n';
      } else {
        timeline.computedStops.forEach((stop, idx) => {
          if (idx > 0 && stop.transitFromPrev) {
            text += `   ⬇️  ${stop.transitFromPrev.text}\n`;
          }
          text += `${idx + 1}. [${stop.arrivalTime} ~ ${stop.departureTime}] 【${stop.nameZh || stop.name}】 (停留 ${stop.durationMinutes} 分)\n`;
          text += `   - 日本車機 MapCode: ${stop.mapCode || '無'}\n`;
          text += `   - 地點/地址: ${stop.address || '沖繩'}\n`;
          if (stop.generation) {
            if (stop.generation.senior && stop.generation.senior.keyTip) {
              text += `   - 🧓 熟齡舒活指南: ${stop.generation.senior.keyTip}\n`;
            }
            if (stop.generation.young && stop.generation.young.photoSpot) {
              text += `   - 📸 年輕探索重點: ${stop.generation.young.photoSpot}\n`;
            }
          }
        });
      }
    });

    text += '\n================================\n';
    text += '👥 跨世代共融黃金律：每 60~90 分鐘主動停靠道之驛或超商如廁活動筋骨，全家出遊零負擔！';

    copyTextToClipboard(text, '📋 已複製自訂行程時間表至剪貼簿！');
  }

  /* ==========================================================================
     Spot Picker Modal
     ========================================================================== */
  function attachModalBottomSheetGestures(modalEl, closeFn) {
    if (!modalEl) return;
    const dialog = modalEl.querySelector('.modal-dialog');
    const dragHandle = modalEl.querySelector('.modal-drag-handle');
    const header = modalEl.querySelector('.modal-header');
    if (!dialog) return;

    let startY = 0;
    let currentY = 0;
    let isSwiping = false;

    const onStart = (e) => {
      if (window.innerWidth > 768) return;
      const modalBody = modalEl.querySelector('.modal-body') || modalEl.querySelector('.picker-modal-body');
      if (modalBody && modalBody.scrollTop > 0 && e.target.closest('.modal-body, .picker-modal-body')) {
        return;
      }
      startY = e.touches[0].clientY;
      currentY = startY;
      isSwiping = true;
      dialog.style.transition = 'none';
    };

    const onMove = (e) => {
      if (!isSwiping) return;
      currentY = e.touches[0].clientY;
      const diffY = currentY - startY;
      if (diffY > 0) {
        dialog.style.transform = `translateY(${diffY}px)`;
      }
    };

    const onEnd = () => {
      if (!isSwiping) return;
      isSwiping = false;
      dialog.style.transition = 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)';
      const diffY = currentY - startY;
      if (diffY > 70) {
        dialog.style.transform = 'translateY(100%)';
        setTimeout(() => {
          closeFn();
          dialog.style.transform = '';
        }, 220);
      } else {
        dialog.style.transform = '';
      }
    };

    [dragHandle, header].forEach(el => {
      if (el) {
        el.addEventListener('touchstart', onStart, { passive: true });
        el.addEventListener('touchmove', onMove, { passive: true });
        el.addEventListener('touchend', onEnd, { passive: true });
        el.addEventListener('touchcancel', onEnd, { passive: true });
      }
    });
  }

  function initSpotPickerModal() {
    const modal = document.getElementById('spot-picker-modal');
    const closeBtn = document.getElementById('picker-modal-close-btn');
    const doneBtn = document.getElementById('btn-picker-done');
    const targetDaySelect = document.getElementById('picker-target-day-select');
    const searchInput = document.getElementById('picker-search-input');
    const toggleCustomBtn = document.getElementById('btn-toggle-custom-stop-form');
    const customForm = document.getElementById('custom-stop-form');
    const submitCustomBtn = document.getElementById('btn-submit-custom-stop');

    function closePicker() {
      if (modal) {
        modal.classList.remove('open');
        if (document.querySelectorAll('.modal-overlay.open').length === 0) {
          document.body.style.overflow = '';
        }
      }
    }

    if (closeBtn && modal) {
      closeBtn.addEventListener('click', closePicker);
      if (doneBtn) doneBtn.addEventListener('click', closePicker);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          closePicker();
        }
      });
      attachModalBottomSheetGestures(modal, closePicker);
      document.addEventListener('keydown', (e) => {
        if (e && e.key === 'Escape' && modal.classList && typeof modal.classList.contains === 'function' && modal.classList.contains('open')) {
          const detailModal = document.getElementById('spot-detail-modal');
          if (detailModal && detailModal.classList && typeof detailModal.classList.contains === 'function' && detailModal.classList.contains('open')) {
            return;
          }
          closePicker();
        }
      });
    }

    if (targetDaySelect) {
      targetDaySelect.addEventListener('change', (e) => {
        const nextIdx = parseInt(e.target.value, 10);
        if (!isNaN(nextIdx) && state.plannerData && state.plannerData.days[nextIdx]) {
          state.plannerData.activeDayIndex = nextIdx;
          savePlannerData();
          if (state.itineraryMode === 'planner') renderPlannerStudio();
          renderPickerCatalog();
        }
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        pickerState.query = e.target.value.trim().toLowerCase();
        renderPickerCatalog();
      });
    }

    // Category pills in picker
    const catPills = document.querySelectorAll('[data-picker-cat]');
    catPills.forEach(pill => {
      pill.addEventListener('click', () => {
        catPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        pickerState.category = pill.dataset.pickerCat;
        renderPickerCatalog();
      });
    });

    // Gen pills in picker
    const genPills = document.querySelectorAll('[data-picker-gen]');
    genPills.forEach(pill => {
      pill.addEventListener('click', () => {
        genPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        pickerState.gen = pill.dataset.pickerGen;
        renderPickerCatalog();
      });
    });

    // Custom Stop toggle & submit
    if (toggleCustomBtn && customForm) {
      toggleCustomBtn.addEventListener('click', () => {
        customForm.style.display = customForm.style.display === 'none' ? 'block' : 'none';
      });
    }

    if (submitCustomBtn) {
      submitCustomBtn.addEventListener('click', () => {
        const nameInput = document.getElementById('custom-spot-name');
        const catSelect = document.getElementById('custom-spot-category');
        const durInput = document.getElementById('custom-spot-duration');
        const addrInput = document.getElementById('custom-spot-address');
        const regionSelect = document.getElementById('custom-spot-region');

        const name = nameInput ? nameInput.value.trim() : '';
        if (!name) {
          alert('請輸入景點或自訂地點名稱');
          return;
        }

        const category = catSelect ? catSelect.value : 'attraction';
        const duration = durInput ? (parseInt(durInput.value, 10) || 60) : 60;
        const address = addrInput ? addrInput.value.trim() : '沖繩自訂地點';
        const selectedRegion = regionSelect ? regionSelect.value : 'naha';

        const catIcons = {
          food: '🍣',
          shopping: '🛍️',
          attraction: '⛩️',
          hotel: '🏡',
          transport: '🚗'
        };

        const regionCoords = {
          naha: { lat: 26.2124, lng: 127.6809 },
          south: { lat: 26.1360, lng: 127.6780 },
          central_west: { lat: 26.3167, lng: 127.7570 },
          central_north: { lat: 26.4950, lng: 127.8550 },
          north: { lat: 26.6940, lng: 127.8780 },
          east: { lat: 26.3350, lng: 127.9150 }
        };

        let targetCoords = regionCoords[selectedRegion] || regionCoords.naha;
        const textToCheck = (name + ' ' + address).toLowerCase();
        if (textToCheck.includes('名護') || textToCheck.includes('本部') || textToCheck.includes('美麗海') || textToCheck.includes('古宇利') || textToCheck.includes('今歸仁')) {
          targetCoords = regionCoords.north;
        } else if (textToCheck.includes('恩納') || textToCheck.includes('讀谷') || textToCheck.includes('殘波')) {
          targetCoords = regionCoords.central_north;
        } else if (textToCheck.includes('北谷') || textToCheck.includes('美國村') || textToCheck.includes('宜野灣') || textToCheck.includes('浦添') || textToCheck.includes('parco')) {
          targetCoords = regionCoords.central_west;
        } else if (textToCheck.includes('糸滿') || textToCheck.includes('南城') || textToCheck.includes('豐見城') || textToCheck.includes('八重瀨') || textToCheck.includes('奧武島')) {
          targetCoords = regionCoords.south;
        } else if (textToCheck.includes('宇流麻') || textToCheck.includes('海中道路') || textToCheck.includes('勝連') || textToCheck.includes('伊計')) {
          targetCoords = regionCoords.east;
        }

        const customObj = {
          id: 'custom-' + Date.now(),
          name: name,
          nameZh: name,
          nameJa: '',
          category: category,
          categoryLabel: getCategoryLabel(category),
          icon: catIcons[category] || '📍',
          lat: targetCoords.lat + (Math.random() - 0.5) * 0.01,
          lng: targetCoords.lng + (Math.random() - 0.5) * 0.01,
          address: address || '沖繩自訂地點',
          mapCode: '自訂私房地點',
          durationMinutes: duration,
          tags: ['自訂私房點', getCategoryLabel(category)],
          desc: `旅客自訂私房節點：${name} (${address})`,
          tips: '私房自選景點，請依現場開放時間靈活調整。',
          generation: {
            senior: {
              walkingLoad: '平緩舒適',
              walkingScore: 'green',
              seatingRest: '設有休憩環境，可依自身步調放鬆歇息',
              foodHighlights: '品嚐沖繩在地風味小吃或茶飲',
              cultureShopping: '深入體驗在地南國海島氛圍',
              keyTip: '抵達時先確認洗手間動線，長輩放慢腳步'
            },
            young: {
              photoSpot: '私房特色取景點，記錄專屬沖繩打卡美照',
              trendyFood: '發掘巷弄私房美味與潮流亮點',
              shoppingNightlife: '彈性探索自由拍照',
              keyTip: '注意營業時間與出發動線'
            },
            harmony: {
              score: 9.3,
              advice: '自由調配停留時間，長輩舒適品茶、年輕人拍照探索，皆大歡喜。',
              splitMeetingPoint: '景點大門或就近咖啡沙發座'
            }
          }
        };

        addSpotToCurrentPlannerDay(customObj);
        nameInput.value = '';
        if (addrInput) addrInput.value = '';
        if (customForm) customForm.style.display = 'none';
        if (modal) modal.classList.remove('open');
        document.body.style.overflow = '';
      });
    }
  }

  function getCategoryLabel(cat) {
    const labels = {
      food: '老饕美食',
      shopping: '購物商場',
      attraction: '景點文化',
      hotel: '住宿基地',
      transport: '交通租還'
    };
    return labels[cat] || '景點文化';
  }

  function syncPickerTargetDaySelect() {
    const sel = document.getElementById('picker-target-day-select');
    if (!sel || !state.plannerData || !Array.isArray(state.plannerData.days)) return;
    sel.innerHTML = state.plannerData.days.map((d, dIdx) => `
      <option value="${dIdx}" ${dIdx === state.plannerData.activeDayIndex ? 'selected' : ''}>加入 Day ${d.day} (${(d.stops || []).length} 站)</option>
    `).join('');
  }

  function openSpotPickerModal() {
    const modal = document.getElementById('spot-picker-modal');
    if (!modal) return;
    syncPickerTargetDaySelect();
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    renderPickerCatalog();
  }

  function renderPickerCatalog() {
    const grid = document.getElementById('picker-spots-grid');
    if (!grid || typeof SPOTS_CATALOG === 'undefined') return;

    syncPickerTargetDaySelect();
    const activeDayObj = (state.plannerData && state.plannerData.days && state.plannerData.days[state.plannerData.activeDayIndex]) || null;
    const activeDayNum = activeDayObj ? activeDayObj.day : 1;
    const existingSpotIds = new Set((activeDayObj && activeDayObj.stops ? activeDayObj.stops : []).map(s => s.spotId || s.id));

    const filtered = SPOTS_CATALOG.filter(spot => {
      // Category filter
      if (pickerState.category !== 'all') {
        if (spot.category !== pickerState.category) return false;
      }

      // Gen filter
      if (pickerState.gen === 'senior') {
        if (!spot.generation || !spot.generation.senior || spot.generation.senior.walkingScore === 'red') return false;
      } else if (pickerState.gen === 'young') {
        if (!spot.generation || !spot.generation.young || (!spot.generation.young.photoSpot && !spot.generation.young.trendyFood)) return false;
      } else if (pickerState.gen === 'harmony') {
        const score = (spot.generation && spot.generation.harmony && spot.generation.harmony.score) || (spot.generation && spot.generation.harmonyScore) || 0;
        if (score < 9.0) return false;
      }

      // Query filter
      if (pickerState.query) {
        const q = pickerState.query;
        const match = (spot.nameZh && spot.nameZh.toLowerCase().includes(q)) ||
                      (spot.name && spot.name.toLowerCase().includes(q)) ||
                      (spot.nameJa && spot.nameJa.toLowerCase().includes(q)) ||
                      (spot.address && spot.address.toLowerCase().includes(q)) ||
                      (spot.mapCode && spot.mapCode.toLowerCase().includes(q)) ||
                      (spot.tags && spot.tags.some(t => t.toLowerCase().includes(q)));
        if (!match) return false;
      }

      return true;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align:center; padding:3rem 1rem; color:var(--text-muted);">
          <div style="font-size:2rem; margin-bottom:0.4rem;">🔍</div>
          <div style="font-weight:700;">查無符合條件的景點</div>
          <div style="font-size:0.8rem; margin-top:0.25rem;">請更換分類標籤或清除關鍵字搜尋</div>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(spot => {
      const senior = spot.generation ? spot.generation.senior : null;
      const young = spot.generation ? spot.generation.young : null;
      const walkScore = senior && senior.walkingScore === 'green' ? '🟢 輕鬆低步數' : (senior && senior.walkingScore === 'amber' ? '🟡 中度平坦' : '🔴 坡度較多');
      const spotImg = resolveSpotImage(spot);
      const isAlreadyAdded = existingSpotIds.has(spot.id);

      return `
        <div class="picker-spot-card ${isAlreadyAdded ? 'is-in-day' : ''}">
          <div>
            ${spotImg.src ? `
              <div class="picker-spot-photo-wrap btn-picker-preview" data-id="${escapeHtml(spot.id)}" title="點擊查看大圖與完整攻略">
                <img src="${escapeHtml(spotImg.src)}" data-fallback="${escapeHtml(spotImg.fallback)}" alt="${escapeHtml(spot.nameZh)}" loading="lazy" onerror="window.appHandleImgError(this)">
                <span class="picker-spot-cat-badge">${spot.icon} ${escapeHtml(spot.categoryLabel)}</span>
                <span class="picker-spot-dur-badge">${isAlreadyAdded ? `✓ 已在 D${activeDayNum}` : `⏱️ ${spot.defaultDurationMinutes || 60}分`}</span>
              </div>
            ` : `
              <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:0.35rem;">
                <span style="font-size:1.4rem;">${spot.icon}</span>
                <span class="tag-badge" style="background:var(--primary-light); color:var(--primary); font-size:0.75rem;">${escapeHtml(spot.categoryLabel)}</span>
              </div>
            `}
            <div class="picker-spot-title">${escapeHtml(spot.nameZh)}</div>
            <div class="picker-spot-cat">${escapeHtml(spot.name)} · 建議 ${spot.defaultDurationMinutes || 60} 分</div>
            
            <div style="margin-top:0.5rem; font-size:0.775rem; color:var(--text-muted); display:flex; flex-direction:column; gap:0.25rem;">
              <div>🧓 <strong>熟齡：</strong><span style="color:#059669;">${walkScore}</span></div>
              <div style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${escapeHtml(young && young.photoSpot ? young.photoSpot : '')}">
                📸 <strong>年輕：</strong>${escapeHtml(young && young.photoSpot ? young.photoSpot : '打卡勝地')}
              </div>
            </div>
          </div>

          <div class="picker-spot-footer">
            <button class="btn btn-secondary btn-sm btn-picker-preview" data-id="${escapeHtml(spot.id)}">
              🔍 攻略
            </button>
            <button class="btn-picker-add ${isAlreadyAdded ? 'is-added' : ''}" data-id="${escapeHtml(spot.id)}">
              ${isAlreadyAdded ? `✓ 已在 D${activeDayNum} · +1` : `➕ 加入 D${activeDayNum}`}
            </button>
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.btn-picker-add').forEach(btn => {
      btn.addEventListener('click', () => {
        addSpotToCurrentPlannerDay(btn.dataset.id);
        renderPickerCatalog();
      });
    });

    grid.querySelectorAll('.btn-picker-preview').forEach(btn => {
      btn.addEventListener('click', () => {
        window.appOpenModal(btn.dataset.id);
      });
    });
  }

  /* ==========================================================================
     Spot Detail Modal with 3-Perspective Tabs & Planner Action
     ========================================================================== */
  window.appOpenModal = function(id) {
    const item = findCatalogSpot(id);
    const modalOverlay = document.getElementById('spot-detail-modal');
    if (!item || !modalOverlay) return;

    state.currentModalSpotId = id;
    document.getElementById('modal-title').textContent = item.nameZh;
    document.getElementById('modal-subtitle').textContent = `${item.name} (${item.nameJa || ''})`;

    const gen = item.generation || {};
    const senior = gen.senior || {};
    const young = gen.young || {};
    const harmonyScore = (gen.harmony && typeof gen.harmony.score === 'number') ? gen.harmony.score : (gen.harmonyScore || 9.5);
    const harmonyAdvice = (gen.harmony && gen.harmony.advice) ? gen.harmony.advice : (gen.harmonyAdvice || '');

    const walkColor = senior.walkingScore === 'green' ? '#10b981' : (senior.walkingScore === 'amber' ? '#f59e0b' : '#ef4444');
    const spotImg = resolveSpotImage(item);
    const isSensitiveLocked = isSensitiveSpot(item) && !state.privacyUnlocked;
    const isSensitiveUnlocked = isSensitiveSpot(item) && state.privacyUnlocked && state.unlockedSecrets && state.unlockedSecrets.accommodation;
    const acc = isSensitiveUnlocked ? state.unlockedSecrets.accommodation : null;

    const modalContentEl = document.getElementById('modal-content');
    modalContentEl.innerHTML = `
      ${spotImg.src ? `
        <div class="modal-spot-hero-photo" onclick="this.classList.toggle('expanded-photo')" title="點擊可切換放大檢視完整實景照">
          <img src="${escapeHtml(spotImg.src)}" data-fallback="${escapeHtml(spotImg.fallback)}" alt="${escapeHtml(item.nameZh)}" onerror="window.appHandleImgError(this)">
          <div class="modal-spot-hero-caption">
            <span>📷 ${escapeHtml(spotImg.caption || item.nameZh)}</span>
            <span class="modal-photo-zoom-hint">🔍 點擊放大/縮小</span>
          </div>
        </div>
      ` : ''}
      <div class="modal-practical-meta-strip">
        <span class="card-duration-badge">⏱️ 建議停留：${item.defaultDurationMinutes || item.duration || '60'} 分鐘</span>
        <span class="tag-badge" style="background: var(--primary-light); color: var(--primary); font-size: 0.8rem;">${escapeHtml(item.categoryLabel || '沖繩精選')}</span>
      </div>

      <!-- Practical Navigation Info First (MapCode & Address) -->
      <div class="modal-practical-grid">
        <div class="modal-practical-box">
          <div class="modal-practical-label">日本車機 MapCode</div>
          ${isSensitiveLocked
            ? `<button type="button" class="card-address-locked-btn" data-action="modal-unlock-privacy" style="margin-top:0.25rem; width:100%;">🔒 密碼保護（點擊解鎖）</button>`
            : `<div style="font-family: monospace; font-size: 1rem; font-weight: 700; color: var(--primary); margin-top: 0.2rem;">${escapeHtml(item.mapCode || '無')}</div>`
          }
        </div>
        <div class="modal-practical-box">
          <div class="modal-practical-label">地址 / 區域</div>
          ${isSensitiveLocked
            ? `<button type="button" class="card-address-locked-btn" data-action="modal-unlock-privacy" style="margin-top:0.25rem; width:100%;">🔒 詳細地址已隱藏（點擊解鎖）</button>`
            : (isSensitiveUnlocked && acc
              ? `<div style="font-size: 0.85rem; font-weight: 700; margin-top: 0.2rem; line-height: 1.4; word-break: break-word;">
                   <div>${escapeHtml(acc.address)}</div>
                   <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.15rem;">${escapeHtml(acc.addressFormatted)}</div>
                   ${acc.notes ? `<div style="font-size: 0.75rem; color: var(--primary); margin-top: 0.25rem;">💡 ${escapeHtml(acc.notes)}</div>` : ''}
                   <button type="button" class="btn-inline-copy-addr" data-action="modal-copy-address" data-address="${escapeHtml(acc.address)}" style="margin-top:0.4rem;">📋 複製地址</button>
                 </div>`
              : `<div style="font-size: 0.85rem; font-weight: 600; margin-top: 0.2rem; word-break: break-word;" title="${escapeHtml(item.address)}">${escapeHtml(item.address)}</div>`)
          }
        </div>
      </div>

      <!-- Tips & Spot Overview -->
      <div class="modal-tips-box">
        <h4>💡 實用攻略與注意事項</h4>
        <p>${escapeHtml(item.tips || '自駕導航請優先輸入MapCode，進入停車場請遵從引導。')}</p>
      </div>
      ${(item.spotId === 'spot-kokusai-dori' || item.spotId === 'spot-makishi-market' || item.spotId === 'spot-shabu-nakama') ? renderKokusaiParkingHtml(true) : ''}

      <div style="margin-bottom: 1.15rem;">
        <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 0.35rem;">景點介紹與特色亮點</h4>
        <p style="font-size: 0.925rem; color: var(--text-muted); line-height: 1.65;">${escapeHtml(item.desc)}</p>
      </div>

      <!-- 3 Structured Generation Perspective Cards (Dark-Mode Safe) -->
      <div style="display:flex; flex-direction:column; gap:0.75rem; margin-bottom:0.5rem;">
        <div class="modal-gen-card senior">
          <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:0.4rem; flex-wrap:wrap; gap:0.4rem;">
            <h4 class="modal-gen-title senior">🧓 40~60歲 熟齡舒活指南</h4>
            <span class="modal-walk-pill" style="color:${walkColor}; border-color:${walkColor};">
              🚶 步數強度：${escapeHtml(senior.walkingLoad || '輕鬆舒適')}
            </span>
          </div>
          <div class="modal-gen-row"><strong>🪑 座椅空調：</strong>${escapeHtml(senior.seatingRest || '設有座位環境可供歇息')}</div>
          <div class="modal-gen-row"><strong>🍵 餐飲解渴：</strong>${escapeHtml(senior.foodHighlights || '提供清淡海鮮、熱茶或在地小點')}</div>
          <div class="modal-gen-row" style="margin-bottom:0.4rem;"><strong>⛩️ 文化伴手：</strong>${escapeHtml(senior.cultureShopping || '在地身心祈福與精選特產')}</div>
          <div class="gen-tip-highlight senior">
            💡 舒活實戰對策：${escapeHtml(senior.keyTip || '下車可先確認洗手間與電梯動線，放慢遊覽步調。')}
          </div>
        </div>

        <div class="modal-gen-card young">
          <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:0.4rem;">
            <h4 class="modal-gen-title young">📸 25~35歲 年輕探索指南</h4>
            <span class="tag-badge gen-young-badge" style="font-size: 0.75rem;">#打卡熱點</span>
          </div>
          <div class="modal-gen-row"><strong>📷 IG絕景拍照：</strong>${escapeHtml(young.photoSpot || '熱門出片打卡取景點')}</div>
          <div class="modal-gen-row"><strong>🍜 話題必吃：</strong>${escapeHtml(young.trendyFood || '網路排隊熱門美食')}</div>
          <div class="modal-gen-row" style="margin-bottom:0.4rem;"><strong>🛍️ 潮流亮點：</strong>${escapeHtml(young.shoppingNightlife || '特色服飾、露營戶外選品或夜間氛圍')}</div>
          <div class="gen-tip-highlight young">
            ⚡ 探索實戰攻略：${escapeHtml(young.keyTip || '把握自然光最佳時間拍照，分流採購更加高效。')}
          </div>
        </div>

        <div class="modal-gen-card harmony">
          <h4 class="modal-gen-title harmony">
            🤝 跨世代共榮契合度：${harmonyScore} / 10
          </h4>
          <p class="modal-gen-row" style="margin:0;">
            ${escapeHtml(harmonyAdvice || '全體各取所需，長輩在舒適座位喝茶看海，年輕人前往打卡拍照，約定集合時間皆大歡喜。')}
          </p>
        </div>
        ${renderSpotBabyCareHtml(item, true)}
      </div>
    `;

    modalContentEl.querySelectorAll('[data-action="modal-unlock-privacy"]').forEach(btn => {
      btn.addEventListener('click', () => {
        openPrivacyModal('請輸入 4 位數密碼以檢視民宿詳細地址與精準導航');
      });
    });

    modalContentEl.querySelectorAll('[data-action="modal-copy-address"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const addr = btn.dataset.address;
        if (addr) copyTextToClipboard(addr, `📋 已複製民宿地址：${addr}`);
      });
    });

    modalContentEl.querySelectorAll('[data-action="copy-mc"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const mc = btn.dataset.mapcode;
        if (mc) {
          const cleanCode = mc.trim();
          copyTextToClipboard(cleanCode, `📋 已複製 MapCode：${cleanCode}`);
          const origHtml = btn.innerHTML;
          btn.innerHTML = `<span>✓ 已複製 ${escapeHtml(cleanCode)}</span>`;
          btn.style.borderColor = 'var(--emerald)';
          btn.style.color = 'var(--emerald)';
          setTimeout(() => {
            btn.innerHTML = origHtml;
            btn.style.borderColor = '';
            btn.style.color = '';
          }, 1600);
        }
      });
    });

    const gLinks = getSpotGmapLinks(item);
    const navLink = document.getElementById('modal-nav-link');
    const reviewsLink = document.getElementById('modal-reviews-link');
    if (isSensitiveLocked) {
      if (navLink) {
        navLink.href = '#unlock-privacy';
        if (typeof navLink.removeAttribute === 'function') navLink.removeAttribute('target');
        navLink.textContent = '🔒 解鎖導航';
        navLink.onclick = (e) => {
          e.preventDefault();
          openPrivacyModal('請輸入 4 位數密碼以解鎖 Google Maps 精準導航');
        };
      }
      if (reviewsLink) {
        reviewsLink.href = '#unlock-privacy';
        if (typeof reviewsLink.removeAttribute === 'function') reviewsLink.removeAttribute('target');
        reviewsLink.textContent = '🔒 解鎖位置';
        reviewsLink.onclick = (e) => {
          e.preventDefault();
          openPrivacyModal('請輸入 4 位數密碼以檢視民宿位置');
        };
      }
    } else {
      if (navLink) {
        navLink.href = gLinks.navUrl;
        navLink.setAttribute('target', '_blank');
        navLink.setAttribute('rel', 'noopener');
        navLink.textContent = '📍 即時導航';
        navLink.onclick = null;
      }
      if (reviewsLink) {
        reviewsLink.href = gLinks.infoUrl;
        reviewsLink.setAttribute('target', '_blank');
        reviewsLink.setAttribute('rel', 'noopener');
        reviewsLink.textContent = '🔍 老饕評價';
        reviewsLink.onclick = null;
      }
    }

    const copyBtn = document.getElementById('modal-copy-mapcode-btn');
    if (copyBtn) {
      if (isSensitiveLocked) {
        copyBtn.textContent = '🔒 解鎖 MapCode';
        copyBtn.onclick = () => {
          openPrivacyModal('請輸入 4 位數密碼以解鎖車機 MapCode');
        };
      } else {
        copyBtn.textContent = '📋 複製 MapCode';
        copyBtn.onclick = () => {
          const cleanCode = (item.mapCode || '').trim();
          copyTextToClipboard(cleanCode, `📋 已複製 MapCode：${cleanCode}`);
          copyBtn.textContent = '✓ 已複製！';
          setTimeout(() => { copyBtn.textContent = '📋 複製 MapCode'; }, 1600);
        };
      }
    }

    // Setup day selector in modal footer
    const daySelect = document.getElementById('modal-select-planner-day');
    if (daySelect && state.plannerData && Array.isArray(state.plannerData.days)) {
      daySelect.innerHTML = state.plannerData.days.map((d, dIdx) => `
        <option value="${dIdx}" ${dIdx === state.plannerData.activeDayIndex ? 'selected' : ''}>Day ${d.day} (${(d.stops || []).length} 站)</option>
      `).join('');
    }

    const addPlannerBtn = document.getElementById('btn-modal-add-to-custom');
    if (addPlannerBtn) {
      addPlannerBtn.onclick = () => {
        const selectedDayIdx = daySelect ? parseInt(daySelect.value, 10) : state.plannerData.activeDayIndex;
        addSpotToPlannerDay(item, selectedDayIdx);
        state.currentModalSpotId = null;
        modalOverlay.classList.remove('open');
        document.body.style.overflow = '';
        syncUrlToCurrentState({ spot: '', modal: false });
      };
    }

    const quickAddBtn = modalOverlay.querySelector('.btn-modal-quick-add');
    if (quickAddBtn) {
      quickAddBtn.onclick = () => {
        addSpotToCurrentPlannerDay(item);
        state.currentModalSpotId = null;
        modalOverlay.classList.remove('open');
        document.body.style.overflow = '';
        syncUrlToCurrentState({ spot: '', modal: false });
      };
    }

    const modalShareBtn = document.getElementById('modal-share-spot-btn');
    if (modalShareBtn) {
      modalShareBtn.onclick = () => {
        shareCurrentState(
          {
            mode: 'official',
            day: item.day || state.activeDay,
            spot: id,
            modal: true,
            shopItem: '',
            hash: ''
          },
          modalShareBtn,
          `🔗 已複製「${item.nameZh}」攻略詳情頁分享網址`
        );
      };
    }

    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    syncUrlToCurrentState({
      mode: 'official',
      day: item.day || state.activeDay,
      spot: id,
      modal: true,
      shopItem: '',
      hash: ''
    });
  };

  function initModal() {
    const modalOverlay = document.getElementById('spot-detail-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    if (!modalCloseBtn || !modalOverlay) return;

    function closeSpotModal() {
      state.currentModalSpotId = null;
      modalOverlay.classList.remove('open');
      if (document.querySelectorAll('.modal-overlay.open').length === 0) {
        document.body.style.overflow = '';
      }
      syncUrlToCurrentState({ spot: '', modal: false });
    }

    modalCloseBtn.addEventListener('click', closeSpotModal);

    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeSpotModal();
      }
    });

    attachModalBottomSheetGestures(modalOverlay, closeSpotModal);

    document.addEventListener('keydown', (e) => {
      if (e && e.key === 'Escape' && modalOverlay.classList && typeof modalOverlay.classList.contains === 'function' && modalOverlay.classList.contains('open')) {
        const privModal = document.getElementById('privacy-unlock-modal');
        if (privModal && privModal.classList && typeof privModal.classList.contains === 'function' && privModal.classList.contains('open')) {
          return;
        }
        closeSpotModal();
      }
    });
  }

  /* ==========================================================================
     Global Coordinate Helpers
     ========================================================================== */
  window.appFocusOnMap = function(itemId) {
    const item = findCatalogSpot(itemId);
    if (!item) return;

    state.lastFocusedCardId = itemId;
    const isSensitiveLocked = isSensitiveSpot(item) && !state.privacyUnlocked;
    const backBtn = document.getElementById('btn-back-to-timeline-card');
    if (backBtn && window.innerWidth <= 900) {
      backBtn.style.display = 'inline-flex';
    }

    if (window.innerWidth <= 900) {
      switchMobileView('map');
    }

    const resetBtn = document.getElementById('btn-reset-gmap-route');
    if (resetBtn) resetBtn.style.display = 'inline-block';

    if (state.gmapMode === 'js' && state.googleMap && typeof google !== 'undefined' && google.maps) {
      state.googleMap.setCenter({ lat: item.lat, lng: item.lng });
      state.googleMap.setZoom(isSensitiveLocked ? 12 : 15);
      let targetMarker = state.googleMarkerMap ? state.googleMarkerMap.get(itemId) : null;
      if (!targetMarker && state.googleMarkers) {
        targetMarker = state.googleMarkers.find(m => {
          const pos = typeof m.getPosition === 'function' ? m.getPosition() : null;
          return pos && Math.abs(pos.lat() - item.lat) < 0.0001 && Math.abs(pos.lng() - item.lng) < 0.0001;
        });
      }
      if (targetMarker && targetMarker.__infoWindow) {
        targetMarker.__infoWindow.open(state.googleMap, targetMarker);
      }
    } else {
      const iframe = document.getElementById('okinawa-gmap-iframe');
      if (iframe && item.lat && item.lng) {
        if (isSensitiveLocked) {
          iframe.src = `https://maps.google.com/maps?q=${item.lat},${item.lng}&z=12&hl=zh-TW&output=embed`;
        } else {
          const q = getSpotPlaceQuery(item.spotId || item.id, item.nameJa) || `${item.lat},${item.lng}`;
          iframe.src = `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=16&hl=zh-TW&output=embed`;
        }
      }
    }

    syncScrollerActiveChip(itemId);

    const targetEl = document.getElementById('map-section') || document.getElementById('main-layout-grid');
    if (typeof window !== 'undefined' && window.innerWidth <= 900) {
      if (targetEl && typeof targetEl.scrollIntoView === 'function') {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      const mapCard = document.querySelector('.map-card-container');
      if (mapCard && mapCard.classList && typeof mapCard.classList.add === 'function') {
        mapCard.classList.remove('map-focus-pulse');
        void mapCard.offsetWidth;
        mapCard.classList.add('map-focus-pulse');
        setTimeout(() => {
          if (mapCard && mapCard.classList) mapCard.classList.remove('map-focus-pulse');
        }, 900);
      }
    }
    if (isSensitiveLocked) {
      showToast('🔒 民宿精準地址已隱藏（目前顯示糸滿概略區域），點擊右上角 🔒 解鎖精準定位');
    } else {
      showToast(`📍 已在地圖定位：${item.nameZh}`);
    }
  };

  window.appScrollToCard = function(itemId) {
    if (window.innerWidth <= 900) {
      switchMobileView('timeline');
    }

    let cardEl = document.getElementById(`item-${itemId}`);
    
    if (!cardEl) {
      const item = SCHEDULE_ITEMS.find(s => s.id === itemId);
      if (item) {
        state.activeDay = item.day;
        const dayTabs = document.querySelectorAll('.day-tab-btn');
        dayTabs.forEach(b => {
          if (b.dataset.day === String(item.day)) {
            b.classList.add('active');
          } else {
            b.classList.remove('active');
          }
        });
        state.activeCategory = 'all';
        document.querySelectorAll('.cat-pill').forEach(p => {
          if (p.dataset.category === 'all') p.classList.add('active');
          else p.classList.remove('active');
        });
        renderTimeline();
        updateMapMarkers();
        updateCategoryPillCounts();
        cardEl = document.getElementById(`item-${itemId}`);
      }
    }

    if (cardEl) {
      const altGroup = (typeof cardEl.closest === 'function') ? cardEl.closest('.card-alt-group') : null;
      if (altGroup) {
        const opt = cardEl.dataset.option;
        if (opt) {
          altGroup.dataset.activeOption = opt;
          altGroup.querySelectorAll('.alt-toggle-pill').forEach(p => {
            const matches = p.dataset.altTarget === opt;
            if (matches) {
              if (p.classList && typeof p.classList.add === 'function') p.classList.add('active');
              if (typeof p.setAttribute === 'function') p.setAttribute('aria-selected', 'true');
            } else {
              if (p.classList && typeof p.classList.remove === 'function') p.classList.remove('active');
              if (typeof p.setAttribute === 'function') p.setAttribute('aria-selected', 'false');
            }
          });
        }
      }
      if (typeof cardEl.scrollIntoView === 'function') {
        cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      if (cardEl.classList && typeof cardEl.classList.remove === 'function') {
        cardEl.classList.remove('highlight-pulse');
        void cardEl.offsetWidth; // Trigger reflow
        cardEl.classList.add('highlight-pulse');
        setTimeout(() => {
          if (cardEl && cardEl.classList && typeof cardEl.classList.remove === 'function') {
            cardEl.classList.remove('highlight-pulse');
          }
        }, 2400);
      }
    }
  };

  /* ==========================================================================
     Travel Toolkit Tabs
     ========================================================================== */
  function initToolkitTabs() {
    const tabBtns = document.querySelectorAll('.toolkit-tab-btn');
    const panels = document.querySelectorAll('.toolkit-panel');

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));

        btn.classList.add('active');
        const targetId = btn.dataset.target;
        const panel = document.getElementById(targetId);
        if (panel) panel.classList.add('active');
        state.activeToolkitTab = targetId || 'panel-crossgen';
        state.activeSectionHash = '#toolkit-section';
        syncUrlToCurrentState({ spot: '', modal: false, shopItem: '', tab: state.activeToolkitTab, hash: '#toolkit-section' });
      });
    });

    renderAllEventsToolkitBoard();
    renderTaxFreeGuideBoard();
    renderWeatherMonitorBoard();
    renderBabyCareToolkitBoard();
    fetchLiveOkinawaWeather(false);

    const jumpTaxBtn = document.getElementById('btn-jump-taxfree-guide');
    if (jumpTaxBtn) {
      jumpTaxBtn.addEventListener('click', () => {
        const taxTabBtn = document.querySelector('.toolkit-tab-btn[data-target="panel-taxfree"]');
        if (taxTabBtn) taxTabBtn.click();
        const toolkitSec = document.getElementById('toolkit-section');
        if (toolkitSec && typeof toolkitSec.scrollIntoView === 'function') {
          toolkitSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('focus', () => renderTaxFreeGuideBoard());
      window.addEventListener('storage', () => renderTaxFreeGuideBoard());
    }
  }

  /* ==========================================================================
     Okinawa Shopping Wishlist & Spot-Mapped Guide (24 Cloud Drive Photos)
     ========================================================================== */
  function saveBoughtShopping() {
    safeStorageSet('okinawa_bought_shopping_v1', JSON.stringify(state.boughtShoppingIds || []));
  }

  function isShoppingItemBought(id) {
    return Array.isArray(state.boughtShoppingIds) && state.boughtShoppingIds.includes(id);
  }

  function toggleShoppingItemBought(id) {
    if (!Array.isArray(state.boughtShoppingIds)) state.boughtShoppingIds = [];
    const idx = state.boughtShoppingIds.indexOf(id);
    if (idx >= 0) {
      state.boughtShoppingIds.splice(idx, 1);
    } else {
      state.boughtShoppingIds.push(id);
    }
    saveBoughtShopping();
    renderShoppingGuide();
    if (state.currentLightboxShopId === id) {
      updateLightboxToggleButton(id);
    }
  }

  function updateLightboxToggleButton(itemId) {
    const btn = document.getElementById('btn-lightbox-toggle-bought');
    if (!btn) return;
    const bought = isShoppingItemBought(itemId);
    btn.textContent = bought ? '✅ 已標記購買（點擊取消）' : '⬜ 標記為已購買';
    if (btn.classList) {
      if (bought) {
        btn.classList.add('is-bought');
      } else {
        btn.classList.remove('is-bought');
      }
    }
  }

  function openShoppingLightbox(itemId) {
    if (typeof SHOPPING_WISHLIST_DATA === 'undefined') return;
    const item = SHOPPING_WISHLIST_DATA.find(x => x.id === itemId);
    if (!item) return;
    const modal = document.getElementById('shopping-lightbox-modal');
    if (!modal) return;
    state.currentLightboxShopId = itemId;

    const catEl = document.getElementById('shopping-lightbox-cat');
    const titleEl = document.getElementById('shopping-lightbox-title');
    const jaEl = document.getElementById('shopping-lightbox-ja');
    const imgEl = document.getElementById('shopping-lightbox-img');
    const descEl = document.getElementById('shopping-lightbox-desc');
    const whereEl = document.getElementById('shopping-lightbox-where');

    if (catEl) catEl.textContent = `${item.categoryLabel} · ${item.priceHint}`;
    if (titleEl) titleEl.textContent = item.name;
    if (jaEl) jaEl.textContent = item.nameJa;
    if (imgEl) {
      imgEl.src = item.image;
      imgEl.alt = item.name;
    }
    if (descEl) descEl.textContent = item.highlight;
    if (whereEl) {
      const backups = (item.backupStops || []).length
        ? `<div class="lightbox-where-row"><strong>備援站點：</strong>${escapeHtml(item.backupStops.join('、'))}</div>`
        : '';
      const luggage = item.luggageNote
        ? `<div class="lightbox-where-row is-luggage"><strong>🧳 行李提醒：</strong>${escapeHtml(item.luggageNote)}</div>`
        : '';
      whereEl.innerHTML = `
        <div class="lightbox-where-row"><strong>📍 最佳採買站：</strong>${escapeHtml(item.primaryStoreHint)}</div>
        ${backups}
        ${luggage}
      `;
    }
    updateLightboxToggleButton(itemId);

    modal.style.display = 'flex';
    if (modal.setAttribute) modal.setAttribute('aria-hidden', 'false');
    if (modal.classList) modal.classList.add('open');
    state.activeSectionHash = '#shopping-guide-section';
    syncUrlToCurrentState({ spot: '', modal: false, shopItem: itemId, hash: '#shopping-guide-section' });
  }

  function closeShoppingLightbox() {
    const modal = document.getElementById('shopping-lightbox-modal');
    if (!modal) return;
    if (modal.classList) modal.classList.remove('open');
    modal.style.display = 'none';
    if (modal.setAttribute) modal.setAttribute('aria-hidden', 'true');
    state.currentLightboxShopId = null;
    const nextHash = state.activeShopHubSpotId ? `#shop-hub-${state.activeShopHubSpotId}` : '#shopping-guide-section';
    state.activeSectionHash = nextHash;
    syncUrlToCurrentState({ shopItem: '', hash: nextHash });
  }

  function renderShoppingItemCardHtml(item, showPrimarySpotPill = true) {
    const bought = isShoppingItemBought(item.id);
    const dayTag = item.primaryDay === 0 ? '沿途' : `Day ${item.primaryDay}`;
    const backupsText = (item.backupStops && item.backupStops.length)
      ? `<div class="shop-item-backups">備援：${escapeHtml(item.backupStops.join(' · '))}</div>`
      : '';
    const luggageHtml = item.luggageNote
      ? `<div class="shop-item-luggage">🧳 ${escapeHtml(item.luggageNote)}</div>`
      : '';
    const spotLineHtml = showPrimarySpotPill
      ? `<div class="shop-item-spot-pill"><span class="shop-day-badge">${escapeHtml(dayTag)}</span><span>${escapeHtml(item.primaryStoreHint)}</span></div>`
      : '';

    return `
      <article class="shopping-item-card${bought ? ' is-bought' : ''}" data-shop-id="${escapeHtml(item.id)}">
        <button type="button" class="shopping-item-photo-btn" data-shop-zoom="${escapeHtml(item.id)}" title="點擊放大「${escapeHtml(item.name)}」方便給店員看">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" decoding="async">
          <span class="shop-photo-zoom-tag">🔍 看大圖</span>
        </button>
        <div class="shopping-item-body">
          <div class="shop-item-top-row">
            <span class="shop-cat-badge cat-${escapeHtml(item.category)}">${escapeHtml(item.categoryLabel)}</span>
            <span class="shop-price-hint">${escapeHtml(item.priceHint)}</span>
          </div>
          <h4 class="shop-item-title">${escapeHtml(item.name)}</h4>
          <div class="shop-item-ja">${escapeHtml(item.nameJa)}</div>
          <p class="shop-item-desc">${escapeHtml(item.highlight)}</p>
          ${spotLineHtml}
          ${backupsText}
          ${luggageHtml}
          <div class="shop-item-actions">
            <button type="button" class="btn-shop-check${bought ? ' is-bought' : ''}" data-shop-toggle="${escapeHtml(item.id)}" aria-pressed="${bought}">
              ${bought ? '✅ 已購得' : '⬜ 加入已買'}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderShoppingFilterBar() {
    const bar = document.getElementById('shopping-filter-bar');
    if (!bar) return;

    if (state.shoppingView === 'by-stop') {
      const stopFilters = [
        { key: 'all', label: '✨ 全部站點 (10)' },
        { key: 'd2', label: 'Day 2 MainPlace／Depo' },
        { key: 'd3', label: 'Day 3 7-11／PARCO' },
        { key: 'd4', label: 'Day 4 國際通／MaxValu' },
        { key: 'd5', label: 'Day 5 豐崎／AEON／機場' },
        { key: 'anytime', label: '沿途全家超商' }
      ];
      bar.innerHTML = stopFilters.map(f => `
        <button type="button" class="shopping-filter-pill${state.shoppingStopFilter === f.key ? ' active' : ''}" data-stop-filter="${f.key}">${f.label}</button>
      `).join('');
      bar.querySelectorAll('[data-stop-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.shoppingStopFilter = btn.dataset.stopFilter || 'all';
          state.activeShopHubSpotId = '';
          state.activeSectionHash = '#shopping-guide-section';
          renderShoppingFilterBar();
          renderShoppingGuide();
          syncUrlToCurrentState({ spot: '', modal: false, shopItem: '', hash: '#shopping-guide-section' });
        });
      });
    } else {
      const allShopItems = typeof SHOPPING_WISHLIST_DATA !== 'undefined' ? SHOPPING_WISHLIST_DATA : [];
      const catCounts = {
        all: allShopItems.length,
        souvenir: allShopItems.filter(x => x.category === 'souvenir').length,
        seasoning: allShopItems.filter(x => x.category === 'seasoning').length,
        snack: allShopItems.filter(x => x.category === 'snack').length,
        cosmetics: allShopItems.filter(x => x.category === 'cosmetics').length,
        health: allShopItems.filter(x => x.category === 'health').length
      };
      const catFilters = [
        { key: 'all', label: `✨ 全部 ${catCounts.all} 項` },
        { key: 'souvenir', label: `🎁 沖繩伴手禮 (${catCounts.souvenir})` },
        { key: 'seasoning', label: `🧂 調味料香料 (${catCounts.seasoning})` },
        { key: 'snack', label: `🍫 超市超商零食 (${catCounts.snack})` },
        { key: 'cosmetics', label: `💄 美妝保養 (${catCounts.cosmetics})` },
        { key: 'health', label: `💊 藥妝＆服飾 (${catCounts.health})` },
        { key: 'pending', label: '⬜ 只看未買' }
      ];
      bar.innerHTML = catFilters.map(f => `
        <button type="button" class="shopping-filter-pill${state.shoppingCatFilter === f.key ? ' active' : ''}" data-cat-filter="${f.key}">${f.label}</button>
      `).join('');
      bar.querySelectorAll('[data-cat-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.shoppingCatFilter = btn.dataset.catFilter || 'all';
          state.activeShopHubSpotId = '';
          state.activeSectionHash = '#shopping-guide-section';
          renderShoppingFilterBar();
          renderShoppingGuide();
          syncUrlToCurrentState({ spot: '', modal: false, shopItem: '', hash: '#shopping-guide-section' });
        });
      });
    }
  }

  function renderShoppingGuide() {
    if (typeof SHOPPING_WISHLIST_DATA === 'undefined' || typeof SHOPPING_SPOT_GUIDES === 'undefined') return;
    const container = document.getElementById('shopping-guide-content');
    const progText = document.getElementById('shopping-progress-text');
    const progFill = document.getElementById('shopping-progress-fill');

    const total = SHOPPING_WISHLIST_DATA.length;
    const boughtCount = SHOPPING_WISHLIST_DATA.filter(x => isShoppingItemBought(x.id)).length;
    if (progText) progText.textContent = `已採購 ${boughtCount} / ${total} 項`;
    if (progFill && progFill.style) {
      progFill.style.width = `${total > 0 ? Math.round((boughtCount / total) * 100) : 0}%`;
    }

    if (!container) return;

    const itemById = {};
    SHOPPING_WISHLIST_DATA.forEach(x => { itemById[x.id] = x; });

    if (state.shoppingView === 'by-stop') {
      const hubs = SHOPPING_SPOT_GUIDES.filter(g => state.shoppingStopFilter === 'all' || g.filterGroup === state.shoppingStopFilter);
      container.innerHTML = hubs.map(hub => {
        const primaryItems = (hub.primaryItemIds || []).map(id => itemById[id]).filter(Boolean);
        const backupItems = (hub.alsoAvailableIds || []).map(id => itemById[id]).filter(Boolean);
        const dayBadge = hub.day === 0 ? '沿途補給' : `Day ${hub.day} · ${hub.time}`;
        const mcBadge = hub.mapCode ? `<span class="shop-hub-mc">MC: ${escapeHtml(hub.mapCode)}</span>` : '';

        const primaryGridHtml = primaryItems.length
          ? `<div class="shopping-items-grid">${primaryItems.map(it => renderShoppingItemCardHtml(it, false)).join('')}</div>`
          : `<div class="shopping-backup-only-note">此站以備援補貨／同商場順逛為主，可直接對照下方「同站可補貨項目」：</div>`;

        const backupChipsHtml = backupItems.length
          ? `<div class="shop-hub-backups">
               <span class="shop-hub-backups-label">同站也可買到 (${backupItems.length})：</span>
               <div class="shop-backup-chips">
                 ${backupItems.map(b => `<button type="button" class="shop-backup-chip${isShoppingItemBought(b.id) ? ' is-bought' : ''}" data-shop-zoom="${escapeHtml(b.id)}">${isShoppingItemBought(b.id) ? '✅ ' : ''}${escapeHtml(b.name)}</button>`).join('')}
               </div>
             </div>`
          : '';

        return `
          <section class="shopping-stop-block" id="shop-hub-${escapeHtml(hub.spotId)}">
            <div class="shop-hub-header">
              <div class="shop-hub-title-wrap">
                <div class="shop-hub-badges">
                  <span class="shop-hub-day">${escapeHtml(dayBadge)}</span>
                  ${mcBadge}
                  <span class="shop-hub-count">主打 ${primaryItems.length} 項${backupItems.length ? ` · 備援 ${backupItems.length} 項` : ''}</span>
                </div>
                <h3 class="shop-hub-title">${escapeHtml(hub.title)}</h3>
                <div class="shop-hub-substores">🏬 對應店鋪：${escapeHtml(hub.subStores)}</div>
                <p class="shop-hub-summary">${escapeHtml(hub.summary)}</p>
              </div>
              <button type="button" class="btn-shop-hub-share" data-shop-hub-share="${escapeHtml(hub.spotId)}" data-shop-hub-title="${escapeHtml(hub.title)}" title="分享此購物站點指南網址">
                🔗 分享此站
              </button>
            </div>
            ${primaryGridHtml}
            ${backupChipsHtml}
          </section>
        `;
      }).join('');
    } else {
      let items = SHOPPING_WISHLIST_DATA.slice();
      if (state.shoppingCatFilter === 'pending') {
        items = items.filter(x => !isShoppingItemBought(x.id));
      } else if (state.shoppingCatFilter !== 'all') {
        items = items.filter(x => x.category === state.shoppingCatFilter);
      }

      if (items.length === 0) {
        container.innerHTML = `<div class="shopping-empty-box">🎉 這組篩選條件下已無待買項目！</div>`;
      } else {
        container.innerHTML = `<div class="shopping-items-grid is-flat">${items.map(it => renderShoppingItemCardHtml(it, true)).join('')}</div>`;
      }
    }

    container.querySelectorAll('[data-shop-zoom]').forEach(el => {
      el.addEventListener('click', () => {
        openShoppingLightbox(el.dataset.shopZoom);
      });
    });

    container.querySelectorAll('[data-shop-toggle]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleShoppingItemBought(btn.dataset.shopToggle);
      });
    });

    container.querySelectorAll('[data-shop-hub-share]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const hubSpotId = btn.dataset.shopHubShare;
        const hubTitle = btn.dataset.shopHubTitle || '購物清單站點';
        if (hubSpotId) {
          state.activeShopHubSpotId = hubSpotId;
          state.activeSectionHash = `#shop-hub-${hubSpotId}`;
          shareCurrentState(
            {
              spot: '',
              modal: false,
              shopItem: '',
              shopView: 'by-stop',
              shopStop: hubSpotId,
              hash: `#shop-hub-${hubSpotId}`
            },
            btn,
            `🔗 已複製「${hubTitle}」購物清單分享網址`
          );
        }
      });
    });
  }

  function readLocalTaxRefundSummary() {
    let count = 0;
    let totalNet = 0;
    let totalSpent = 0;
    let fxRate = 0.215;
    try {
      const sRaw = safeStorageGet('okinawa_tax_refund_settings_v1');
      if (sRaw) {
        const parsedSet = JSON.parse(sRaw);
        if (parsedSet && typeof parsedSet.fxRate === 'number' && parsedSet.fxRate > 0) {
          fxRate = parsedSet.fxRate;
        }
      }
      const rRaw = safeStorageGet('okinawa_tax_refund_receipts_v1');
      if (rRaw) {
        const list = JSON.parse(rRaw);
        if (Array.isArray(list)) {
          count = list.length;
          list.forEach(r => {
            const a10 = Math.max(0, Math.round(Number(r.amount10) || 0));
            const a8 = Math.max(0, Math.round(Number(r.amount8) || 0));
            const tax10 = Math.floor((a10 * 10) / 110);
            const tax8 = Math.floor((a8 * 8) / 108);
            const grossTax = tax10 + tax8;
            const spent = a10 + a8;
            const taxExcl = (a10 - tax10) + (a8 - tax8);
            const feeVal = Math.max(0, Number(r.feeVal) || 0);
            const feeYen = r.feeMode === 'fixed'
              ? (spent > 0 ? Math.round(feeVal) : 0)
              : Math.round((taxExcl * feeVal) / 100);
            totalSpent += spent;
            totalNet += Math.max(0, grossTax - feeYen);
          });
        }
      }
    } catch (e) {}
    return {
      count,
      totalNet,
      totalSpent,
      totalTwd: Math.round(totalNet * fxRate)
    };
  }

  function updateShoppingTaxAppSummary() {
    const el = document.getElementById('shopping-taxapp-live-summary');
    if (!el) return;
    const summary = readLocalTaxRefundSummary();
    if (summary.count > 0) {
      el.innerHTML = `目前退稅管家已收錄 <strong>${summary.count} 張收據</strong>，預估實領淨退稅 <strong>¥${summary.totalNet.toLocaleString('en-US')}</strong>（約 NT$ ${summary.totalTwd.toLocaleString('en-US')}）`;
    } else {
      el.textContent = '支援拍照上傳收據・按 6 大退稅公司歸檔・扣除手續費自動試算實領退稅總額';
    }
  }

  function renderTaxFreeGuideBoard() {
    updateShoppingTaxAppSummary();
    const board = document.getElementById('taxfree-guide-board');
    if (!board || typeof TAX_FREE_APPS_GUIDE === 'undefined') return;

    const guide = TAX_FREE_APPS_GUIDE;
    const ref = guide.reformSummary || {};
    const live = readLocalTaxRefundSummary();
    const gp = guide.geminiPrompt || {};
    const gpSteps = Array.isArray(gp.steps) ? gp.steps : [];

    const keyChangesHtml = (ref.keyChanges || []).map(item => `<li>${escapeHtml(item)}</li>`).join('');
    const paymentTipsHtml = (ref.paymentTips || []).map(item => `<li>${escapeHtml(item)}</li>`).join('');

    const appCardsHtml = (guide.apps || []).map(app => `
      <article class="taxfree-app-card is-${escapeHtml(app.badgeColor || 'blue')}">
        <div class="taxfree-app-head">
          <div>
            <span class="taxfree-app-cat">${escapeHtml(app.category)}</span>
            <h4 class="taxfree-app-name">${escapeHtml(app.name)}</h4>
          </div>
          <span class="taxfree-app-fee">${escapeHtml(app.feeRateText)}</span>
        </div>
        <div class="taxfree-app-row"><strong>支援方式：</strong>${escapeHtml(app.platform)}</div>
        <div class="taxfree-app-row"><strong>本趟適用門市：</strong>${escapeHtml(app.tripStops)}</div>
        <div class="taxfree-app-row"><strong>操作步驟：</strong>${escapeHtml(app.howToUse)}</div>
        <div class="taxfree-app-tip">💡 ${escapeHtml(app.prosTips)}</div>
      </article>
    `).join('');

    const specialHtml = (guide.specialStoreNotes || []).map(note => `
      <div class="taxfree-special-item">
        <div class="taxfree-special-head">
          <strong>${escapeHtml(note.store)}</strong>
          <span class="taxfree-special-badge">${escapeHtml(note.status)}</span>
        </div>
        <p>${escapeHtml(note.detail)}</p>
      </div>
    `).join('');

    const stepsHtml = (guide.nahaAirportSteps || []).map(st => `
      <div class="taxfree-step-card">
        <span class="taxfree-step-num">STEP ${escapeHtml(st.step)}</span>
        <h5 class="taxfree-step-title">${escapeHtml(st.title)}</h5>
        <p class="taxfree-step-desc">${escapeHtml(st.detail)}</p>
      </div>
    `).join('');

    const geminiStepsHtml = gpSteps.map((s, idx) => `
      <div class="taxfree-gemini-step"><strong>STEP ${idx + 1}</strong><br>${escapeHtml(s)}</div>
    `).join('');

    board.innerHTML = `
      <div class="taxfree-live-banner">
        <div class="taxfree-live-copy">
          <div class="taxfree-live-tag">🧾 退稅收據整理 App（與本機收據資料即時同步）</div>
          <h3 class="taxfree-live-title">
            ${live.count > 0
              ? `已歸檔 ${live.count} 張收據 · 預估實領 ¥${live.totalNet.toLocaleString('en-US')}（約 NT$ ${live.totalTwd.toLocaleString('en-US')}）`
              : '上傳沖繩戰利品收據照片・分類各退稅公司 App・試算實領稅金'}
          </h3>
          <p class="taxfree-live-desc">依 2026/11 日本新制先付後退公式計算（10% 一般品＋8% 食品飲料，並可依 J-TaxRefund / Global Blue / GLOBAL TAX FREE / PIE VAT / JPrefund 扣除實際手續費）。</p>
        </div>
        <a href="./tax-refund-app.html" class="btn-taxapp-hero">📱 立即開啟退稅收據管家 App ➔</a>
      </div>

      ${gp.fullPrompt ? `
      <div class="taxfree-gemini-card">
        <div class="taxfree-gemini-head">
          <h4>${escapeHtml(gp.title || '🤖 Gemini 專用退稅收據照片整理咒語')}</h4>
          <span class="taxfree-gemini-badge">批次拍照整理＋最佳退稅方案</span>
        </div>
        <p class="taxfree-gemini-desc">${escapeHtml(gp.subtitle || '')}</p>
        <div class="taxfree-gemini-steps">${geminiStepsHtml}</div>
        <div class="taxfree-prompt-tabs" role="tablist" aria-label="Gemini 咒語版本選擇">
          <button type="button" class="taxfree-prompt-tab active" data-gemini-mode="full" role="tab" aria-selected="true">✨ 完整精算＋匯入 App 版（推薦）</button>
          <button type="button" class="taxfree-prompt-tab" data-gemini-mode="quick" role="tab" aria-selected="false">⚡ 純策略快速檢視版</button>
        </div>
        <pre class="taxfree-prompt-box" data-gemini-prompt-box>${escapeHtml(gp.fullPrompt)}</pre>
        <div class="taxfree-gemini-actions">
          <button type="button" class="btn-taxfree-copy" data-action="copy-gemini-prompt">📋 一鍵複製 Gemini 咒語</button>
          <a href="https://gemini.google.com/" target="_blank" rel="noopener noreferrer" class="btn-taxfree-gemini">🚀 前往 Gemini 上傳照片 ↗</a>
          <a href="./tax-refund-app.html#gemini-prompt-section" class="btn-taxfree-gemini">📥 前往退稅管家貼上匯入 ➔</a>
        </div>
      </div>
      ` : ''}

      <div class="taxfree-reform-box">
        <div class="taxfree-reform-head">
          <span class="taxfree-reform-badge">${escapeHtml(ref.badge || '2026/11 新制')}</span>
          <h4>${escapeHtml(ref.ruleName || '')}（${escapeHtml(ref.effectiveDate || '')}）</h4>
        </div>
        <p class="taxfree-threshold-note">📌 <strong>${escapeHtml(ref.thresholdNote || '')}</strong></p>
        <div class="taxfree-reform-cols">
          <div>
            <h5>🔄 現場退稅＆打包規則變動</h5>
            <ul>${keyChangesHtml}</ul>
          </div>
          <div>
            <h5>💳 選卡與避坑防呆建議</h5>
            <ul>${paymentTipsHtml}</ul>
          </div>
        </div>
      </div>

      <h3 class="taxfree-section-sub">📱 本趟沖繩必備 6 大退稅 App 與退稅公司比較</h3>
      <div class="taxfree-apps-grid">${appCardsHtml}</div>

      <h3 class="taxfree-section-sub">🛫 Day 5 那霸機場出境海關 4 步驟（託運行李前必看）</h3>
      <div class="taxfree-steps-grid">${stepsHtml}</div>

      <h3 class="taxfree-section-sub">⚠️ 特殊門市規則＆避坑提醒（DFS／COSTCO／機場換現機）</h3>
      <div class="taxfree-special-grid">${specialHtml}</div>
    `;

    if (gp.fullPrompt) {
      let currentPromptMode = 'full';
      const promptPre = board.querySelector('[data-gemini-prompt-box]');
      board.querySelectorAll('[data-gemini-mode]').forEach(tabBtn => {
        tabBtn.addEventListener('click', () => {
          currentPromptMode = tabBtn.dataset.geminiMode === 'quick' ? 'quick' : 'full';
          board.querySelectorAll('[data-gemini-mode]').forEach(other => {
            const isAct = other === tabBtn;
            if (other.classList) other.classList.toggle('active', isAct);
            if (typeof other.setAttribute === 'function') other.setAttribute('aria-selected', isAct ? 'true' : 'false');
          });
          if (promptPre) {
            promptPre.textContent = currentPromptMode === 'quick' ? (gp.quickPrompt || gp.fullPrompt) : gp.fullPrompt;
          }
        });
      });

      const copyPromptBtn = board.querySelector('[data-action="copy-gemini-prompt"]');
      if (copyPromptBtn) {
        copyPromptBtn.addEventListener('click', async () => {
          const textToCopy = currentPromptMode === 'quick' ? (gp.quickPrompt || gp.fullPrompt) : gp.fullPrompt;
          let copied = false;
          if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            try {
              await navigator.clipboard.writeText(textToCopy);
              copied = true;
            } catch (e) {}
          }
          if (!copied && typeof document !== 'undefined' && typeof document.createElement === 'function') {
            try {
              const ta = document.createElement('textarea');
              ta.value = textToCopy;
              ta.setAttribute('readonly', '');
              ta.style.position = 'fixed';
              ta.style.top = '-9999px';
              document.body.appendChild(ta);
              ta.select();
              copied = document.execCommand('copy');
              ta.remove();
            } catch (e) {}
          }
          if (copied) {
            const orig = copyPromptBtn.textContent;
            copyPromptBtn.textContent = '✅ 已複製咒語！請開啟 Gemini 貼上';
            setTimeout(() => { copyPromptBtn.textContent = orig; }, 2400);
          }
        });
      }
    }
  }

  function jumpToShoppingForSpot(spotId) {
    state.shoppingView = 'by-stop';
    state.shoppingStopFilter = 'all';
    state.activeShopHubSpotId = spotId || '';
    state.activeSectionHash = spotId ? `#shop-hub-${spotId}` : '#shopping-guide-section';
    const viewTabs = document.getElementById('shopping-view-tabs');
    if (viewTabs) {
      viewTabs.querySelectorAll('[data-shop-view]').forEach(btn => {
        const active = btn.dataset.shopView === 'by-stop';
        if (btn.classList) {
          if (active) btn.classList.add('active');
          else btn.classList.remove('active');
        }
        if (btn.setAttribute) btn.setAttribute('aria-selected', String(active));
      });
    }
    renderShoppingFilterBar();
    renderShoppingGuide();
    syncUrlToCurrentState({
      spot: '',
      modal: false,
      shopItem: '',
      shopView: 'by-stop',
      shopStop: spotId || 'all',
      hash: state.activeSectionHash
    });

    const targetEl = document.getElementById(`shop-hub-${spotId}`) || document.getElementById('shopping-guide-section');
    if (targetEl && typeof targetEl.scrollIntoView === 'function') {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (targetEl && targetEl.classList) {
      targetEl.classList.add('is-highlighted');
      setTimeout(() => {
        if (targetEl.classList) targetEl.classList.remove('is-highlighted');
      }, 1800);
    }
  }

  function initShoppingGuide() {
    if (typeof SHOPPING_WISHLIST_DATA === 'undefined' || typeof SHOPPING_SPOT_GUIDES === 'undefined') return;

    const viewTabs = document.getElementById('shopping-view-tabs');
    if (viewTabs) {
      viewTabs.querySelectorAll('[data-shop-view]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.shoppingView = btn.dataset.shopView || 'by-stop';
          state.activeShopHubSpotId = '';
          state.activeSectionHash = '#shopping-guide-section';
          viewTabs.querySelectorAll('[data-shop-view]').forEach(b => {
            const active = b === btn;
            if (b.classList) {
              if (active) b.classList.add('active');
              else b.classList.remove('active');
            }
            if (b.setAttribute) b.setAttribute('aria-selected', String(active));
          });
          renderShoppingFilterBar();
          renderShoppingGuide();
          syncUrlToCurrentState({ spot: '', modal: false, shopItem: '', hash: '#shopping-guide-section' });
        });
      });
    }

    const resetBtn = document.getElementById('btn-shopping-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.boughtShoppingIds = [];
        saveBoughtShopping();
        renderShoppingGuide();
        showToast('↺ 已清除沖繩買買清單勾選紀錄');
      });
    }

    const closeBtn = document.getElementById('btn-close-shopping-lightbox');
    if (closeBtn) closeBtn.addEventListener('click', closeShoppingLightbox);
    const modal = document.getElementById('shopping-lightbox-modal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeShoppingLightbox();
      });
    }
    const lbToggle = document.getElementById('btn-lightbox-toggle-bought');
    if (lbToggle) {
      lbToggle.addEventListener('click', () => {
        if (state.currentLightboxShopId) {
          toggleShoppingItemBought(state.currentLightboxShopId);
        }
      });
    }
    const lbShareBtn = document.getElementById('btn-lightbox-share-item');
    if (lbShareBtn) {
      lbShareBtn.addEventListener('click', () => {
        if (state.currentLightboxShopId) {
          shareCurrentState(
            {
              spot: '',
              modal: false,
              shopItem: state.currentLightboxShopId,
              hash: '#shopping-guide-section'
            },
            lbShareBtn,
            '🔗 已複製此必買商品的專屬分享網址'
          );
        }
      });
    }

    renderShoppingFilterBar();
    renderShoppingGuide();
  }

  /* ==========================================================================
     Packing Checklist Logic (XSS Safe)
     ========================================================================== */
  function initChecklist() {
    renderChecklist();

    const filterBar = document.getElementById('checklist-filter-bar');
    if (filterBar) {
      filterBar.querySelectorAll('.checklist-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.checklistFilter = btn.dataset.checklistFilter || 'all';
          filterBar.querySelectorAll('.checklist-filter-btn').forEach(b => {
            if (b.classList) {
              if (b === btn) b.classList.add('active');
              else b.classList.remove('active');
            }
          });
          renderChecklist();
        });
      });
    }

    const resetBtn = document.getElementById('checklist-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm('確定要重設行李清單嗎？所有勾選將被清除。')) {
          if (typeof PACKING_CHECKLIST_DATA !== 'undefined') {
            state.checklist = PACKING_CHECKLIST_DATA.map(item => ({ ...item, checked: false }));
            saveChecklist();
            renderChecklist();
            showToast('已重設行李清單');
          }
        }
      });
    }

    const addBtn = document.getElementById('checklist-add-btn');
    const input = document.getElementById('checklist-add-input');
    if (addBtn && input) {
      addBtn.addEventListener('click', () => {
        const text = input.value.trim();
        if (!text) return;
        state.checklist.push({
          id: 'custom-' + Date.now(),
          category: 'convenience',
          categoryName: '自訂項目',
          text: text,
          essential: false,
          checked: false
        });
        input.value = '';
        saveChecklist();
        renderChecklist();
        showToast('已新增自訂項目');
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          addBtn.click();
        }
      });
    }
  }

  function saveChecklist() {
    safeStorageSet('okinawa_checklist', JSON.stringify(state.checklist));
  }

  function renderChecklist() {
    const container = document.getElementById('checklist-items-container');
    const progressFill = document.getElementById('checklist-progress-fill');
    const progressText = document.getElementById('checklist-progress-text');
    if (!container) return;

    const total = state.checklist.length;
    const checkedCount = state.checklist.filter(i => i.checked).length;
    const pct = total === 0 ? 0 : Math.round((checkedCount / total) * 100);

    if (progressFill) progressFill.style.width = pct + '%';
    if (progressText) progressText.textContent = `已準備 ${checkedCount} / ${total} 項 (${pct}%)`;

    const visibleItems = state.checklist.filter(item => {
      if (state.checklistFilter === 'pending') return !item.checked;
      if (state.checklistFilter === 'essential') return Boolean(item.essential);
      return true;
    });

    if (visibleItems.length === 0) {
      container.innerHTML = `<div style="text-align:center; padding:2rem 1rem; color:var(--text-muted); font-size:0.9rem;">${state.checklistFilter === 'pending' ? '🎉 太棒了！所有行李項目皆已準備完成' : '此篩選條件下無清單項目'}</div>`;
      return;
    }

    // Group items by categoryName while preserving order
    const groups = [];
    const groupMap = new Map();
    visibleItems.forEach(item => {
      const gName = item.categoryName || '其他項目';
      if (!groupMap.has(gName)) {
        const gObj = { name: gName, items: [] };
        groupMap.set(gName, gObj);
        groups.push(gObj);
      }
      groupMap.get(gName).items.push(item);
    });

    container.innerHTML = groups.map(group => `
      <div class="checklist-group-block">
        <div class="checklist-group-header">${escapeHtml(group.name)} (${group.items.filter(i => i.checked).length}/${group.items.length})</div>
        ${group.items.map(item => `
          <div class="checklist-item ${item.checked ? 'checked' : ''}" data-id="${escapeHtml(item.id)}">
            <label class="checklist-item-label">
              <input type="checkbox" class="checklist-checkbox" ${item.checked ? 'checked' : ''} data-id="${escapeHtml(item.id)}">
              <span style="flex: 1; font-size: 0.925rem;">
                ${escapeHtml(item.text)}
                ${item.essential ? '<span class="checklist-essential-tag">[必備]</span>' : ''}
              </span>
            </label>
            ${String(item.id).startsWith('custom-')
              ? `<button type="button" class="btn-delete-checklist-item" data-delete-id="${escapeHtml(item.id)}" aria-label="刪除此項目" title="刪除自訂項目">✕</button>`
              : ''
            }
          </div>
        `).join('')}
      </div>
    `).join('');

    container.querySelectorAll('.checklist-checkbox').forEach(cb => {
      cb.addEventListener('change', () => {
        const id = cb.dataset.id;
        const target = state.checklist.find(i => i.id === id);
        if (target) {
          target.checked = cb.checked;
          saveChecklist();
          renderChecklist();
        }
      });
    });

    container.querySelectorAll('.btn-delete-checklist-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const delId = btn.dataset.deleteId;
        state.checklist = state.checklist.filter(i => i.id !== delId);
        saveChecklist();
        renderChecklist();
        showToast('已刪除自訂行李項目');
      });
    });
  }

  /* ==========================================================================
     Budget Tracker & Currency Calculator (XSS Safe & Responsive)
     ========================================================================== */
  function initBudgetTracker() {
    const rateInput = document.getElementById('currency-rate-input');
    const jpyInput = document.getElementById('calc-jpy-input');
    const twdOutput = document.getElementById('calc-twd-output');
    const bringToExpenseBtn = document.getElementById('btn-calc-to-expense');

    if (rateInput) {
      rateInput.value = state.exchangeRate;
      rateInput.addEventListener('input', (e) => {
        state.exchangeRate = parseFloat(e.target.value) || 0.215;
        safeStorageSet('okinawa_rate', String(state.exchangeRate));
        updateCalculator();
        renderExpenses();
      });
    }

    function updateCalculator() {
      if (!jpyInput || !twdOutput) return;
      const jpy = parseFloat(jpyInput.value) || 0;
      const twd = Math.round(jpy * state.exchangeRate);
      twdOutput.textContent = `約 NT$ ${twd.toLocaleString()}`;
    }

    if (jpyInput && twdOutput) {
      jpyInput.addEventListener('input', updateCalculator);
      updateCalculator();
    }

    document.querySelectorAll('.jpy-quick-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.jpy;
        if (jpyInput && val) {
          jpyInput.value = val;
          updateCalculator();
        }
      });
    });

    if (bringToExpenseBtn) {
      bringToExpenseBtn.addEventListener('click', () => {
        const expJpy = document.getElementById('expense-jpy-input');
        const expName = document.getElementById('expense-name-input');
        const val = jpyInput ? (parseFloat(jpyInput.value) || 0) : 0;
        if (expJpy && val > 0) {
          expJpy.value = String(val);
        }
        if (expName && typeof expName.focus === 'function') {
          expName.focus();
        }
        showToast('💴 已帶入金額，請輸入品名後點擊「記帳」');
      });
    }

    // Add Expense Entry Form
    const form = document.getElementById('add-expense-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('expense-name-input');
        const catSelect = document.getElementById('expense-cat-select');
        const jpyInputBox = document.getElementById('expense-jpy-input');

        const name = nameInput ? nameInput.value.trim() : '';
        const category = catSelect ? catSelect.value : '其他雜支';
        const jpy = jpyInputBox ? (parseFloat(jpyInputBox.value) || 0) : 0;

        if (!name || jpy <= 0) return;

        state.expenses.unshift({
          id: 'exp-' + Date.now(),
          name,
          category,
          jpy,
          timestamp: new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' })
        });

        safeStorageSet('okinawa_expenses', JSON.stringify(state.expenses));
        form.reset();
        renderExpenses();
        showToast('💰 已新增記帳記錄！');
      });
    }

    renderExpenses();
  }

  function renderExpenses() {
    const list = document.getElementById('expenses-history-list');
    const summaryEl = document.getElementById('expenses-category-summary');
    const totalJpyEl = document.getElementById('expenses-total-jpy');
    const totalTwdEl = document.getElementById('expenses-total-twd');
    if (!list) return;

    let sumJpy = 0;
    const catTotals = {};
    state.expenses.forEach(e => {
      sumJpy += e.jpy;
      const cat = e.category || '其他雜支';
      catTotals[cat] = (catTotals[cat] || 0) + e.jpy;
    });
    const sumTwd = Math.round(sumJpy * state.exchangeRate);

    if (totalJpyEl) totalJpyEl.textContent = `¥ ${sumJpy.toLocaleString()}`;
    if (totalTwdEl) totalTwdEl.textContent = `NT$ ${sumTwd.toLocaleString()}`;

    if (summaryEl) {
      const entries = Object.entries(catTotals);
      if (entries.length === 0) {
        summaryEl.innerHTML = '';
        summaryEl.style.display = 'none';
      } else {
        summaryEl.style.display = 'flex';
        summaryEl.innerHTML = entries.map(([cat, amt]) => `
          <span class="expense-cat-chip">${escapeHtml(cat)}：¥ ${amt.toLocaleString()}</span>
        `).join('');
      }
    }

    if (state.expenses.length === 0) {
      list.innerHTML = '<div style="text-align:center;padding:2rem 0;color:var(--text-muted);font-size:0.875rem;">尚無記帳記錄，可透過上方表單新增</div>';
      return;
    }

    list.innerHTML = state.expenses.map(e => `
      <div style="display: flex; align-items: center; justify-content: space-between; padding: 0.65rem 0; border-bottom: 1px solid var(--border);">
        <div>
          <div style="font-weight: 600; font-size: 0.9rem;">${escapeHtml(e.name)} <span style="font-size:0.75rem;color:var(--text-muted);">(${escapeHtml(e.category)})</span></div>
          <div style="font-size: 0.75rem; color: var(--text-subtle);">${escapeHtml(e.timestamp)}</div>
        </div>
        <div style="display: flex; align-items: center; gap: 0.75rem;">
          <div style="text-align: right;">
            <div style="font-weight: 700; color: var(--primary);">¥ ${e.jpy.toLocaleString()}</div>
            <div style="font-size: 0.75rem; color: var(--text-muted);">NT$ ${Math.round(e.jpy * state.exchangeRate).toLocaleString()}</div>
          </div>
          <button class="btn-delete-expense" data-id="${escapeHtml(e.id)}" title="刪除" aria-label="刪除此筆支出">✕</button>
        </div>
      </div>
    `).join('');

    list.querySelectorAll('.btn-delete-expense').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        state.expenses = state.expenses.filter(e => e.id !== id);
        safeStorageSet('okinawa_expenses', JSON.stringify(state.expenses));
        renderExpenses();
        showToast('已刪除該筆支出');
      });
    });
  }

  /* ==========================================================================
     ChicTrip Official Integration & Share Copy (Privacy Protected)
     ========================================================================== */
  function initChicTripSharing() {
    document.querySelectorAll('[data-sensitive-chictrip="link"]').forEach(link => {
      link.addEventListener('click', (e) => {
        if (!state.privacyUnlocked || typeof TRIP_METADATA === 'undefined' || !TRIP_METADATA.chictripUrl) {
          e.preventDefault();
          openPrivacyModal('請輸入 4 位數密碼以解鎖去趣 App 專屬行程連結與民宿資訊');
        }
      });
    });

    const chicPill = document.getElementById('chictrip-url-pill');
    if (chicPill) {
      const handlePillTrigger = () => {
        if (!state.privacyUnlocked || typeof TRIP_METADATA === 'undefined' || !TRIP_METADATA.chictripUrl) {
          openPrivacyModal('請輸入 4 位數密碼以檢視去趣 App 專屬行程連結');
        } else {
          copyTextToClipboard(TRIP_METADATA.chictripUrl, '🔗 已複製去趣行程專屬分享連結！');
        }
      };
      chicPill.addEventListener('click', handlePillTrigger);
      chicPill.addEventListener('keydown', (e) => {
        if (e && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          handlePillTrigger();
        }
      });
    }

    const copyBtns = document.querySelectorAll('.btn-copy-chictrip');
    copyBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (!state.privacyUnlocked || typeof TRIP_METADATA === 'undefined' || !TRIP_METADATA.chictripUrl) {
          openPrivacyModal('請輸入 4 位數密碼以複製去趣行程專屬連結');
          return;
        }
        copyTextToClipboard(TRIP_METADATA.chictripUrl, '🔗 已複製去趣行程專屬分享連結！');
      });
    });

    const printBtns = document.querySelectorAll('.btn-print-itinerary');
    printBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        window.print();
      });
    });
  }

  /* ==========================================================================
     Privacy Vault UI, Modal & Global Sync
     ========================================================================== */
  function syncPrivacyIndicatorsAndLinks() {
    const unlocked = Boolean(state.privacyUnlocked && state.unlockedSecrets && state.unlockedSecrets.accommodation);
    const acc = unlocked ? state.unlockedSecrets.accommodation : null;
    const chicUrl = unlocked ? (state.unlockedSecrets.chictripUrl || '') : '';

    const lockBtn = document.getElementById('btn-privacy-lock');
    const headerIcon = document.getElementById('header-privacy-icon');
    const headerLabel = document.getElementById('header-privacy-label');
    if (lockBtn) {
      if (lockBtn.classList) {
        if (unlocked && typeof lockBtn.classList.add === 'function') lockBtn.classList.add('unlocked');
        else if (!unlocked && typeof lockBtn.classList.remove === 'function') lockBtn.classList.remove('unlocked');
      }
      lockBtn.title = unlocked ? '敏感資訊已解鎖 · 點擊檢視或重新鎖定' : '輸入密碼解鎖民宿地址與敏感資訊';
    }
    if (headerIcon) headerIcon.textContent = unlocked ? '🔓' : '🔒';
    if (headerLabel) headerLabel.textContent = unlocked ? '已解鎖' : '隱私解鎖';

    const heroPill = document.getElementById('hero-privacy-pill');
    if (heroPill) {
      if (heroPill.classList) {
        if (unlocked && typeof heroPill.classList.add === 'function') heroPill.classList.add('unlocked');
        else if (!unlocked && typeof heroPill.classList.remove === 'function') heroPill.classList.remove('unlocked');
      }
      heroPill.textContent = unlocked && acc
        ? `🔓 民宿已解鎖：${acc.address}`
        : '🔒 民宿地址已加密 · 點擊輸入密碼解鎖';
    }

    document.querySelectorAll('[data-sensitive-chictrip="link"]').forEach(link => {
      if (unlocked && chicUrl) {
        link.setAttribute('href', chicUrl);
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener');
      } else {
        link.setAttribute('href', '#chictrip-section');
        if (typeof link.removeAttribute === 'function') {
          link.removeAttribute('target');
          link.removeAttribute('rel');
        }
      }
    });

    const chicDisplay = document.getElementById('chictrip-url-display');
    if (chicDisplay) {
      chicDisplay.textContent = unlocked && chicUrl
        ? chicUrl
        : '🔒 專屬行程連結已加密（點擊輸入密碼解鎖）';
    }

    const lockedView = document.getElementById('privacy-locked-view');
    const unlockedView = document.getElementById('privacy-unlocked-view');
    if (lockedView) lockedView.style.display = unlocked ? 'none' : 'block';
    if (unlockedView) unlockedView.style.display = unlocked ? 'block' : 'none';

    if (unlocked && acc) {
      const addrEl = document.getElementById('vault-address-text');
      const fmtEl = document.getElementById('vault-address-formatted');
      const mcEl = document.getElementById('vault-mapcode-text');
      const notesEl = document.getElementById('vault-notes-text');
      const gmapNavEl = document.getElementById('btn-vault-gmap-nav');
      const vaultChicUrlEl = document.getElementById('vault-chictrip-url');
      const vaultOpenChicEl = document.getElementById('btn-vault-open-chictrip');

      if (addrEl) addrEl.textContent = acc.address || '--';
      if (fmtEl) fmtEl.textContent = acc.addressFormatted || acc.googleQuery || '--';
      if (mcEl) mcEl.textContent = acc.mapCode || '--';
      if (notesEl) notesEl.textContent = acc.notes || '';
      if (gmapNavEl) {
        const dest = acc.googleQuery || acc.address || `${acc.lat},${acc.lng}`;
        gmapNavEl.href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}&travelmode=driving`;
      }
      if (vaultChicUrlEl) vaultChicUrlEl.textContent = chicUrl || '--';
      if (vaultOpenChicEl && chicUrl) vaultOpenChicEl.href = chicUrl;
    } else {
      const addrEl = document.getElementById('vault-address-text');
      const fmtEl = document.getElementById('vault-address-formatted');
      const mcEl = document.getElementById('vault-mapcode-text');
      const notesEl = document.getElementById('vault-notes-text');
      const gmapNavEl = document.getElementById('btn-vault-gmap-nav');
      const vaultChicUrlEl = document.getElementById('vault-chictrip-url');
      const vaultOpenChicEl = document.getElementById('btn-vault-open-chictrip');

      if (addrEl) addrEl.textContent = '--';
      if (fmtEl) fmtEl.textContent = '--';
      if (mcEl) mcEl.textContent = '--';
      if (notesEl) notesEl.textContent = '';
      if (gmapNavEl) gmapNavEl.href = '#unlock-privacy';
      if (vaultChicUrlEl) vaultChicUrlEl.textContent = '--';
      if (vaultOpenChicEl) vaultOpenChicEl.href = '#unlock-privacy';
    }
  }

  function refreshAllPrivacyUI() {
    syncPrivacyIndicatorsAndLinks();
    if (typeof renderTimeline === 'function') renderTimeline();
    if (state.itineraryMode === 'planner') {
      if (typeof renderPlannerStudio === 'function') renderPlannerStudio();
    } else {
      if (typeof updateMapMarkers === 'function') updateMapMarkers();
    }
    if (state.currentModalSpotId) {
      const spotModal = document.getElementById('spot-detail-modal');
      if (spotModal && spotModal.classList && typeof spotModal.classList.contains === 'function' && spotModal.classList.contains('open')) {
        window.appOpenModal(state.currentModalSpotId);
      }
    }
  }

  function openPrivacyModal(customSubtitle) {
    const modal = document.getElementById('privacy-unlock-modal');
    if (!modal) return;

    const subtitleEl = document.getElementById('privacy-modal-subtitle');
    if (subtitleEl) {
      subtitleEl.textContent = customSubtitle || (
        state.privacyUnlocked
          ? '敏感資訊已解鎖，可檢視完整民宿地址與專屬連結，或重新鎖定'
          : '請輸入 4 位數家庭專用密碼，解鎖民宿精準地址與專屬連結'
      );
    }

    const pinInput = document.getElementById('privacy-pin-input');
    const errorEl = document.getElementById('privacy-pin-error');
    if (pinInput) pinInput.value = '';
    if (errorEl) {
      errorEl.style.display = 'none';
      errorEl.textContent = '';
    }

    syncPrivacyIndicatorsAndLinks();
    document.body.style.overflow = 'hidden';
    modal.style.display = 'flex';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');

    if (!state.privacyUnlocked && pinInput && typeof pinInput.focus === 'function') {
      setTimeout(() => {
        try { pinInput.focus(); } catch (e) {}
      }, 60);
    }
  }

  function closePrivacyModal() {
    const modal = document.getElementById('privacy-unlock-modal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    modal.style.display = 'none';

    const openModals = document.querySelectorAll('.modal-overlay.open');
    if (!openModals || openModals.length === 0) {
      document.body.style.overflow = '';
    }
  }

  function initPrivacyVaultModal() {
    syncPrivacyIndicatorsAndLinks();

    const headerLockBtn = document.getElementById('btn-privacy-lock');
    if (headerLockBtn) headerLockBtn.addEventListener('click', () => openPrivacyModal());

    const heroPrivacyPill = document.getElementById('hero-privacy-pill');
    if (heroPrivacyPill) heroPrivacyPill.addEventListener('click', () => openPrivacyModal());

    const modal = document.getElementById('privacy-unlock-modal');
    const closeBtn = document.getElementById('btn-close-privacy-modal');
    if (closeBtn) closeBtn.addEventListener('click', closePrivacyModal);

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closePrivacyModal();
      });
      attachModalBottomSheetGestures(modal, closePrivacyModal);
    }

    document.addEventListener('keydown', (e) => {
      if (e && e.key === 'Escape' && modal && modal.classList && typeof modal.classList.contains === 'function' && modal.classList.contains('open')) {
        closePrivacyModal();
      }
    });

    const unlockForm = document.getElementById('privacy-unlock-form');
    const pinInput = document.getElementById('privacy-pin-input');
    const errorEl = document.getElementById('privacy-pin-error');
    const rememberCheckbox = document.getElementById('privacy-remember-device');

    if (unlockForm) {
      unlockForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const pinVal = pinInput ? pinInput.value : '';
        const remember = Boolean(rememberCheckbox && rememberCheckbox.checked);
        const result = unlockSensitiveVault(pinVal, remember);
        if (!result.ok) {
          if (errorEl) {
            errorEl.textContent = result.error || '密碼錯誤，請重新輸入';
            errorEl.style.display = 'block';
          }
          if (pinInput && pinInput.classList) {
            if (typeof pinInput.classList.remove === 'function') pinInput.classList.remove('pin-shake');
            void pinInput.offsetWidth;
            if (typeof pinInput.classList.add === 'function') pinInput.classList.add('pin-shake');
            pinInput.value = '';
            if (typeof pinInput.focus === 'function') pinInput.focus();
          }
          return;
        }
        if (errorEl) {
          errorEl.style.display = 'none';
          errorEl.textContent = '';
        }
        const subtitleEl = document.getElementById('privacy-modal-subtitle');
        if (subtitleEl) {
          subtitleEl.textContent = '敏感資訊已解鎖，可檢視完整民宿地址與專屬連結，或重新鎖定';
        }
        showToast('🔓 敏感資訊已解鎖！民宿地址與導航已更新');
      });
    }

    const copyAddrBtn = document.getElementById('btn-vault-copy-address');
    if (copyAddrBtn) {
      copyAddrBtn.addEventListener('click', () => {
        if (state.unlockedSecrets && state.unlockedSecrets.accommodation) {
          const addr = state.unlockedSecrets.accommodation.address;
          copyTextToClipboard(addr, `📋 已複製民宿地址：${addr}`);
        }
      });
    }

    const copyMcBtn = document.getElementById('btn-vault-copy-mapcode');
    if (copyMcBtn) {
      copyMcBtn.addEventListener('click', () => {
        if (state.unlockedSecrets && state.unlockedSecrets.accommodation) {
          const mc = state.unlockedSecrets.accommodation.mapCode;
          copyTextToClipboard(mc, `📋 已複製 MapCode：${mc}`);
        }
      });
    }

    const copyChicBtn = document.getElementById('btn-vault-copy-chictrip');
    if (copyChicBtn) {
      copyChicBtn.addEventListener('click', () => {
        if (state.unlockedSecrets && state.unlockedSecrets.chictripUrl) {
          copyTextToClipboard(state.unlockedSecrets.chictripUrl, '🔗 已複製去趣行程專屬分享連結！');
        }
      });
    }

    const relockBtn = document.getElementById('btn-privacy-relock');
    if (relockBtn) {
      relockBtn.addEventListener('click', () => {
        lockSensitiveVault();
        closePrivacyModal();
        showToast('🔒 已重新鎖定並隱藏敏感資訊');
      });
    }
  }

  /* ==========================================================================
     Scrollspy & Back to Top Controller
     ========================================================================== */
  function initScrollspyAndBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top-btn');
    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const raf = (typeof window !== 'undefined' && window.requestAnimationFrame)
      ? window.requestAnimationFrame.bind(window)
      : (typeof requestAnimationFrame === 'function' ? requestAnimationFrame : function(cb) { return setTimeout(cb, 16); });

    let scrollRafId = null;
    function onScroll() {
      if (scrollRafId) return;
      scrollRafId = raf(() => {
        scrollRafId = null;
        const scrollY = window.pageYOffset || (document.documentElement && document.documentElement.scrollTop) || 0;

        if (backToTopBtn) {
          if (scrollY > 350) {
            backToTopBtn.classList.add('visible');
          } else {
            backToTopBtn.classList.remove('visible');
          }
        }

        sections.forEach(current => {
          const sectionHeight = current.offsetHeight || 0;
          const sectionTop = (current.offsetTop || 0) - 120;
          const sectionId = current.getAttribute('id');

          if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            setActiveNav(sectionId);
          }
        });
      });
    }

    function setActiveNav(targetId) {
      navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          if (href.substring(1) === targetId) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        }
      });
      document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
        const href = btn.getAttribute('href');
        const target = btn.dataset.target || (href && href.startsWith('#') ? href.substring(1) : null);
        if (target) {
          btn.classList.toggle('active', target === targetId);
        }
      });
    }

    const mobileNavBtns = document.querySelectorAll('.mobile-bottom-nav .mobile-nav-btn');
    mobileNavBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const target = btn.dataset.target;
        if (!target) return;
        e.preventDefault();

        if (target === 'schedule-section') {
          if (window.innerWidth <= 900) {
            switchMobileView('timeline');
          }
          const sec = document.getElementById('schedule-section');
          if (sec) sec.scrollIntoView({ behavior: 'smooth' });
          setActiveNav('schedule-section');
        } else if (target === 'map-section') {
          if (window.innerWidth <= 900) {
            switchMobileView('map');
          }
          const sec = document.getElementById('map-section');
          if (sec) sec.scrollIntoView({ behavior: 'smooth' });
          setTimeout(() => {
            if (state.map) state.map.invalidateSize();
          }, 250);
          setActiveNav('map-section');
        } else if (target === 'toolkit-section') {
          const sec = document.getElementById('toolkit-section');
          if (sec) sec.scrollIntoView({ behavior: 'smooth' });
          setActiveNav('toolkit-section');
        }
      });
    });

    const bottomSpotsBtn = document.getElementById('bottom-nav-open-spots');
    if (bottomSpotsBtn) {
      bottomSpotsBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openSpotPickerModal();
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    // Smooth Anchor Scroll
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        if (targetId && targetId.startsWith('#')) {
          const targetEl = document.querySelector(targetId);
          if (targetEl) {
            e.preventDefault();
            const headerOffset = 70;
            const elementPosition = targetEl.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            });
          }
        }
      });
    });
  }

  /* ==========================================================================
     Flight Selector & Dynamic Time Sync Module (華航/星宇/長榮)
     ========================================================================== */
  function parseTimeToMinutes(timeStr) {
    if (!timeStr) return 0;
    const match = String(timeStr).match(/(\d{1,2}):(\d{2})/);
    if (!match) return 0;
    return parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
  }

  function getSelectedFlight() {
    if (state.selectedFlightId === 'custom' && state.customFlightData) {
      return state.customFlightData;
    }
    const flights = (typeof OKINAWA_FLIGHTS !== 'undefined') ? OKINAWA_FLIGHTS : (window.OKINAWA_FLIGHTS || []);
    const found = flights.find(f => f.id === state.selectedFlightId);
    return found || flights[0] || null;
  }

  function updateFlightUI(flight) {
    if (!flight) flight = getSelectedFlight();
    if (!flight) return;

    // 更新頂部 Hero 晶片
    const heroFlightName = document.getElementById('hero-flight-name');
    if (heroFlightName) {
      const outNo = flight.outbound ? flight.outbound.flightNo : '';
      const inNo = flight.inbound ? flight.inbound.flightNo : '';
      heroFlightName.textContent = `${flight.airline} ${outNo}/${inNo}`;
    }

    // 更新規劃區工具列晶片
    const plannerFlightLabel = document.getElementById('planner-flight-label');
    if (plannerFlightLabel) {
      const outNo = flight.outbound ? flight.outbound.flightNo : '';
      const inNo = flight.inbound ? flight.inbound.flightNo : '';
      plannerFlightLabel.textContent = `${outNo}/${inNo}`;
    }
  }

  function syncFlightToItinerary(flight, showToastMsg = true) {
    if (!flight) return;

    state.selectedFlightId = flight.id;
    safeStorageSet('okinawa_selected_flight', flight.id);

    // 1. 同步 Day 1 (入境取車：保留約 60 分鐘通關、提行李與接駁取車手續)
    const day1Items = (typeof SCHEDULE_ITEMS !== 'undefined') ? SCHEDULE_ITEMS.filter(it => it.day === 1) : [];
    if (day1Items.length > 0 && flight.outbound) {
      const arrTime = flight.outbound.arrTime || '10:45';
      const arrMins = parseTimeToMinutes(arrTime);
      const pickupMins = arrMins + 60; // 落地後預留 60 分鐘入境與租車手續

      // Day 1 首站：d1-1 (Toyota租車 沖繩那霸機場店)
      day1Items[0].time = formatMinutesToTime(pickupMins);
      day1Items[0].desc = `搭乘 ${flight.airline} ${flight.outbound.flightNo} (${flight.outbound.depTime} ➔ ${flight.outbound.arrTime}) 抵達沖繩那霸機場。落地預留約 60 分鐘入境通關、提領行李與接駁取車手續。完成手續後展開自駕旅程！`;

      // 連鎖推算 Day 1 後續所有景點抵達時刻
      for (let i = 1; i < day1Items.length; i++) {
        const prev = day1Items[i - 1];
        const curr = day1Items[i];
        const prevMins = parseTimeToMinutes(prev.time);
        const prevDur = (prev.durationMinutes !== undefined) ? prev.durationMinutes : 60;
        const transit = calculateTransit(prev, curr);
        const transitMins = (transit && transit.durationMins) ? transit.durationMins : 20;
        curr.time = formatMinutesToTime(prevMins + prevDur + transitMins);
      }
    }

    // 2. 同步 Day 5 (機場還車報到：起飛前約 120 分鐘抵達租車營業所還車)
    let isEarlyDay5Departure = false;
    const day5Items = (typeof SCHEDULE_ITEMS !== 'undefined') ? SCHEDULE_ITEMS.filter(it => it.day === 5) : [];
    if (day5Items.length > 0 && flight.inbound) {
      const depTime = flight.inbound.depTime || '11:55';
      const depMins = parseTimeToMinutes(depTime);
      const targetReturnMins = depMins - 120; // 起飛前 120 分鐘抵達營業所還車

      let returnIdx = day5Items.findIndex(it => it.id === 'd5-5');
      if (returnIdx < 0) returnIdx = Math.max(0, day5Items.length - 2);

      // 倒推計算 Day 5 出發時間：使還車處正好在 targetReturnMins 抵達
      let elapsedBeforeReturn = 0;
      for (let i = 0; i < returnIdx; i++) {
        const it = day5Items[i];
        const dur = (it.durationMinutes !== undefined) ? it.durationMinutes : 60;
        elapsedBeforeReturn += dur;
        const transit = calculateTransit(it, day5Items[i + 1]);
        elapsedBeforeReturn += (transit && transit.durationMins ? transit.durationMins : 20);
      }

      let computedDay5Start = targetReturnMins - elapsedBeforeReturn;
      while (computedDay5Start < 0) computedDay5Start += 24 * 60;
      computedDay5Start = computedDay5Start % (24 * 60);
      if (computedDay5Start < 390) isEarlyDay5Departure = true; // 06:30 前出發

      // 設定 Day 5 第一站時間
      day5Items[0].time = formatMinutesToTime(computedDay5Start);

      // 順推連鎖更新 Day 5 所有站點時刻
      for (let i = 1; i < day5Items.length; i++) {
        const prev = day5Items[i - 1];
        const curr = day5Items[i];
        const prevMins = parseTimeToMinutes(prev.time);
        const prevDur = (prev.durationMinutes !== undefined) ? prev.durationMinutes : 60;
        const transit = calculateTransit(prev, curr);
        const transitMins = (transit && transit.durationMins) ? transit.durationMins : 20;
        curr.time = formatMinutesToTime(prevMins + prevDur + transitMins);
      }

      // 更新還車處與航廈註記
      if (day5Items[returnIdx]) {
        day5Items[returnIdx].desc = `搭乘 ${flight.airline} ${flight.inbound.flightNo} (${flight.inbound.depTime} ➔ ${flight.inbound.arrTime}) 返台。起飛前 120 分鐘抵達豐田租車站，辦理驗車與油單核對，搭乘免費接駁車前往航廈。`;
      }

      const airportItem = day5Items[day5Items.length - 1];
      if (airportItem) {
        airportItem.nameZh = `那霸機場 國際線航廈 (${flight.inbound.flightNo} 登機返台)`;
        airportItem.desc = `抵達那霸機場辦理航空公司登機報到與行李託運手續（${flight.inbound.flightNo} ${flight.inbound.depTime}起飛）。通關後至DFS免稅提貨櫃台領貨，候機準備返台！`;
      }
    }

    // 3. 同步 Planner 自訂行程資料庫
    if (state.plannerData && Array.isArray(state.plannerData.days)) {
      // Day 1
      if (state.plannerData.days.length >= 1 && flight.outbound) {
        const arrTime = flight.outbound.arrTime || '10:45';
        const arrMins = parseTimeToMinutes(arrTime);
        state.plannerData.days[0].startTime = formatMinutesToTime(arrMins + 60);
      }

      // Day 5
      if (state.plannerData.days.length >= 5 && flight.inbound) {
        const depTime = flight.inbound.depTime || '11:55';
        const depMins = parseTimeToMinutes(depTime);
        const targetReturnMins = depMins - 120;

        const day5Stops = state.plannerData.days[4].stops || [];
        if (day5Stops.length > 0) {
          let elapsedBeforeLast = 0;
          for (let i = 0; i < day5Stops.length - 1; i++) {
            const s = day5Stops[i];
            const dur = (s.durationMinutes !== undefined) ? s.durationMinutes : 60;
            elapsedBeforeLast += dur;
            const transit = calculateTransit(s, day5Stops[i + 1]);
            elapsedBeforeLast += (transit && transit.durationMins ? transit.durationMins : 20);
          }
          let day5StartMins = targetReturnMins - elapsedBeforeLast;
          while (day5StartMins < 0) day5StartMins += 24 * 60;
          day5StartMins = day5StartMins % (24 * 60);
          state.plannerData.days[4].startTime = formatMinutesToTime(day5StartMins);
        }
      }
      savePlannerData();
    }

    // 4. 更新 UI 與重繪時間軸
    updateFlightUI(flight);
    if (typeof renderTripOverviewBoard === 'function') renderTripOverviewBoard();
    if (typeof renderTimeline === 'function') renderTimeline();
    if (typeof renderPlannerStudio === 'function') renderPlannerStudio();
    if (!state.isRestoringFromUrl) {
      syncUrlToCurrentState();
    }

    if (showToastMsg) {
      if (isEarlyDay5Departure) {
        showToast(`✈️ 已切換為【${flight.name}】！⚠️ 回程為早班機，Day 5 出發較早，建議適度精簡當日景點停留。`);
      } else {
        showToast(`✈️ 已成功切換為【${flight.name}】！Day 1 抵達與 Day 5 機場還車時間已智慧同步連鎖推算。`);
      }
    }
  }

  function renderFlightCards(filter = 'all') {
    const container = document.getElementById('flight-cards-container');
    const customForm = document.getElementById('custom-flight-form-card');
    if (!container) return;

    if (filter === 'custom') {
      container.style.display = 'none';
      if (customForm) customForm.style.display = 'block';
      return;
    }

    container.style.display = 'flex';
    if (customForm) customForm.style.display = 'none';

    const flights = (typeof OKINAWA_FLIGHTS !== 'undefined') ? OKINAWA_FLIGHTS : (window.OKINAWA_FLIGHTS || []);
    let filtered = flights;
    if (filter === 'CI') filtered = flights.filter(f => f.airlineCode === 'CI');
    else if (filter === 'JX') filtered = flights.filter(f => f.airlineCode === 'JX');
    else if (filter === 'BR') filtered = flights.filter(f => f.airlineCode === 'BR');
    else if (filter === 'all' && state.customFlightData) {
      filtered = [state.customFlightData, ...flights];
    }

    const currentFlight = getSelectedFlight();

    container.innerHTML = filtered.map(flight => {
      const isCurrent = currentFlight && (currentFlight.id === flight.id);
      return `
        <div class="flight-card ${isCurrent ? 'active-flight' : ''}" style="border-left-color: ${flight.airlineColor || '#0284c7'};" data-flight-id="${flight.id}">
          <div class="flight-card-header">
            <div class="flight-card-airline-title">
              <span style="font-size:1.3rem;">${flight.airlineLogo || '✈️'}</span>
              <span class="flight-airline-badge" style="color:${flight.airlineColor || '#0f172a'};">${escapeHtml(flight.name)}</span>
            </div>
            <div class="flight-card-tags">
              <span class="badge ${flight.badgeClass || 'badge-primary'}">${escapeHtml(flight.badge || flight.tag)}</span>
              ${isCurrent ? '<span class="badge badge-success" style="font-weight:700;">✓ 當前套用中</span>' : ''}
            </div>
          </div>

          <div class="flight-legs-grid">
            <div class="flight-leg-box">
              <span class="flight-leg-label">🛫 去程班機 (${flight.outbound.flightNo})</span>
              <div class="flight-leg-route">
                <span>${escapeHtml(flight.outbound.from)}</span>
                <span class="flight-route-arrow">➔</span>
                <span>${escapeHtml(flight.outbound.to)}</span>
              </div>
              <div class="flight-leg-timing">
                <span>起降：<strong>${flight.outbound.depTime}</strong> 起飛 ➔ <strong>${flight.outbound.arrTime}</strong> 抵達</span>
                <span style="color:var(--text-muted); font-size:0.75rem;">(${flight.outbound.duration})</span>
              </div>
            </div>

            <div class="flight-leg-box">
              <span class="flight-leg-label">🛬 回程班機 (${flight.inbound.flightNo})</span>
              <div class="flight-leg-route">
                <span>${escapeHtml(flight.inbound.from)}</span>
                <span class="flight-route-arrow">➔</span>
                <span>${escapeHtml(flight.inbound.to)}</span>
              </div>
              <div class="flight-leg-timing">
                <span>起降：<strong>${flight.inbound.depTime}</strong> 起飛 ➔ <strong>${flight.inbound.arrTime}</strong> 抵達</span>
                <span style="color:var(--text-muted); font-size:0.75rem;">(${flight.inbound.duration})</span>
              </div>
            </div>
          </div>

          <div class="flight-card-footer">
            <div class="flight-notes-text">
              💡 ${escapeHtml(flight.notes || '')}
            </div>
            <div>
              <button type="button" class="btn-apply-flight ${isCurrent ? 'is-current' : 'btn-primary'}" data-flight-id="${flight.id}">
                ${isCurrent ? '✓ 當前航班' : '✈️ 選擇此航班'}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // 綁定卡片整張點擊與按鈕選擇 (支援行動端單手直接輕觸切換)
    container.querySelectorAll('.flight-card').forEach(card => {
      card.addEventListener('click', () => {
        const fId = card.dataset.flightId;
        let targetFlight = (state.customFlightData && state.customFlightData.id === fId) ? state.customFlightData : flights.find(f => f.id === fId);
        if (targetFlight) {
          syncFlightToItinerary(targetFlight, true);
          renderFlightCards(state.flightFilter);
          closeFlightModal();
        }
      });
    });

    container.querySelectorAll('.btn-apply-flight').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const fId = btn.dataset.flightId;
        let targetFlight = (state.customFlightData && state.customFlightData.id === fId) ? state.customFlightData : flights.find(f => f.id === fId);
        if (targetFlight) {
          syncFlightToItinerary(targetFlight, true);
          renderFlightCards(state.flightFilter);
          closeFlightModal();
        }
      });
    });
  }

  function openFlightModal() {
    const modal = document.getElementById('flight-modal-overlay');
    if (!modal) return;
    document.body.style.overflow = 'hidden';
    modal.style.display = 'flex';
    setTimeout(() => {
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    }, 10);
    renderFlightCards(state.flightFilter);
  }

  function closeFlightModal() {
    const modal = document.getElementById('flight-modal-overlay');
    if (!modal) return;
    document.body.style.overflow = '';
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      modal.style.display = 'none';
    }, 250);
  }

  function initFlightSelector() {
    const triggerBtn = document.getElementById('btn-flight-selector');
    if (triggerBtn) triggerBtn.addEventListener('click', openFlightModal);

    const heroPill = document.getElementById('hero-flight-pill');
    if (heroPill) heroPill.addEventListener('click', openFlightModal);

    const plannerChangeBtn = document.getElementById('btn-planner-change-flight');
    if (plannerChangeBtn) plannerChangeBtn.addEventListener('click', openFlightModal);

    const plannerBadge = document.getElementById('planner-flight-badge');
    if (plannerBadge) plannerBadge.addEventListener('click', openFlightModal);

    const closeBtn = document.getElementById('btn-close-flight-modal');
    if (closeBtn) closeBtn.addEventListener('click', closeFlightModal);

    const modalOverlay = document.getElementById('flight-modal-overlay');
    if (modalOverlay) {
      modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeFlightModal();
      });
    }

    // Filter tabs
    const filterTabs = document.getElementById('flight-filter-tabs');
    if (filterTabs) {
      filterTabs.querySelectorAll('.flight-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          filterTabs.querySelectorAll('.flight-filter-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          state.flightFilter = btn.dataset.filter || 'all';
          renderFlightCards(state.flightFilter);
        });
      });
    }

    // Custom flight form buttons
    const btnCancelCustom = document.getElementById('btn-custom-flight-cancel');
    if (btnCancelCustom) {
      btnCancelCustom.addEventListener('click', () => {
        state.flightFilter = 'all';
        if (filterTabs) {
          filterTabs.querySelectorAll('.flight-filter-btn').forEach(b => b.classList.remove('active'));
          const allBtn = filterTabs.querySelector('.flight-filter-btn[data-filter="all"]');
          if (allBtn) allBtn.classList.add('active');
        }
        renderFlightCards('all');
      });
    }

    const btnSaveCustom = document.getElementById('btn-custom-flight-save');
    if (btnSaveCustom) {
      btnSaveCustom.addEventListener('click', () => {
        const airline = (document.getElementById('custom-flight-airline') && document.getElementById('custom-flight-airline').value.trim()) || '自訂航班';
        const outNo = (document.getElementById('custom-flight-outbound-no') && document.getElementById('custom-flight-outbound-no').value.trim()) || '自訂去程';
        const outFrom = (document.getElementById('custom-flight-outbound-from') && document.getElementById('custom-flight-outbound-from').value.trim()) || 'TPE 桃園 (T2)';
        const outTo = (document.getElementById('custom-flight-outbound-to') && document.getElementById('custom-flight-outbound-to').value.trim()) || 'OKA 那霸 (國際線)';
        const outDep = (document.getElementById('custom-flight-outbound-deptime') && document.getElementById('custom-flight-outbound-deptime').value) || '08:15';
        const outArr = (document.getElementById('custom-flight-outbound-arrtime') && document.getElementById('custom-flight-outbound-arrtime').value) || '10:45';

        const inNo = (document.getElementById('custom-flight-inbound-no') && document.getElementById('custom-flight-inbound-no').value.trim()) || '自訂回程';
        const inFrom = (document.getElementById('custom-flight-inbound-from') && document.getElementById('custom-flight-inbound-from').value.trim()) || 'OKA 那霸 (國際線)';
        const inTo = (document.getElementById('custom-flight-inbound-to') && document.getElementById('custom-flight-inbound-to').value.trim()) || 'TPE 桃園 (T2)';
        const inDep = (document.getElementById('custom-flight-inbound-deptime') && document.getElementById('custom-flight-inbound-deptime').value) || '11:55';
        const inArr = (document.getElementById('custom-flight-inbound-arrtime') && document.getElementById('custom-flight-inbound-arrtime').value) || '12:35';

        const customObj = {
          id: 'custom',
          airline: airline,
          airlineEn: airline,
          airlineCode: 'CUSTOM',
          airlineColor: '#8b5cf6',
          airlineLogo: '✈️',
          name: `${airline} · 自訂班機`,
          routeType: 'tpe-oka',
          badge: '自訂航班',
          badgeClass: 'badge-secondary',
          tag: '自訂',
          outbound: {
            flightNo: outNo,
            airline: airline,
            from: outFrom,
            to: outTo,
            airportCode: 'OKA',
            depTime: outDep,
            arrTime: outArr,
            duration: '自訂時長'
          },
          inbound: {
            flightNo: inNo,
            airline: airline,
            from: inFrom,
            to: inTo,
            airportCode: 'OKA',
            depTime: inDep,
            arrTime: inArr,
            duration: '自訂時長'
          },
          notes: '使用者自訂航班與起降時刻，已智慧同步 Day 1 入境與 Day 5 機場還車時間。'
        };

        state.selectedFlightId = 'custom';
        state.customFlightData = customObj;
        safeStorageSet('okinawa_selected_flight', 'custom');
        safeStorageSet('okinawa_custom_flight_data', JSON.stringify(customObj));
        syncFlightToItinerary(customObj, true);
        closeFlightModal();
      });
    }
  }

  /* ==========================================================================
     Toast Notification System
     ========================================================================== */
  function showToast(msg) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast-message';
    toast.textContent = msg;

    if (container.children && typeof container.removeChild === 'function') {
      while (container.children.length >= 2 && container.firstElementChild) {
        container.removeChild(container.firstElementChild);
      }
    }
    if (typeof container.appendChild === 'function') {
      container.appendChild(toast);
    }

    setTimeout(() => {
      toast.style.animation = 'toastOut 0.3s forwards ease-in';
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, 3200);
  }

  /* ==========================================================================
     URL State Sync & Deep-Link Share Engine (Privacy-Safe, JSC-Safe)
     ========================================================================== */
  function parseQueryParamsSafe(searchStr) {
    const out = {};
    if (!searchStr || typeof searchStr !== 'string') return out;
    const trimmed = searchStr.charAt(0) === '?' ? searchStr.slice(1) : searchStr;
    if (!trimmed) return out;
    trimmed.split('&').forEach(part => {
      if (!part) return;
      const eqIdx = part.indexOf('=');
      const rawKey = eqIdx >= 0 ? part.slice(0, eqIdx) : part;
      const rawVal = eqIdx >= 0 ? part.slice(eqIdx + 1) : '';
      try {
        const key = decodeURIComponent(rawKey.replace(/\+/g, ' '));
        const val = decodeURIComponent(rawVal.replace(/\+/g, ' '));
        if (key) out[key] = val;
      } catch (_) {
        if (rawKey) out[rawKey] = rawVal;
      }
    });
    return out;
  }

  function serializeQueryParamsSafe(pairs) {
    if (!Array.isArray(pairs) || pairs.length === 0) return '';
    return '?' + pairs.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`).join('&');
  }

  function getBaseShareUrlParts() {
    if (typeof window === 'undefined' || !window.location) {
      return {
        fullBase: 'https://xuanlii.github.io/okinawa-2026/',
        relBase: '/'
      };
    }
    const loc = window.location;
    const protocol = loc.protocol || '';
    const origin = (loc.origin && loc.origin !== 'null') ? loc.origin : '';
    const pathname = loc.pathname || '';
    const fullBase = protocol === 'file:'
      ? `${protocol}//${pathname}`
      : (origin ? `${origin}${pathname || '/'}` : (pathname || 'https://xuanlii.github.io/okinawa-2026/'));
    const relBase = pathname || '';
    return { fullBase, relBase };
  }

  function buildShareableUrl(overrides = {}) {
    const mode = overrides.mode !== undefined ? overrides.mode : (state.itineraryMode || 'official');
    const spot = overrides.spot !== undefined ? overrides.spot : (state.currentModalSpotId || '');
    const modal = overrides.modal !== undefined ? Boolean(overrides.modal) : Boolean(state.currentModalSpotId);
    const dayVal = overrides.day !== undefined ? overrides.day : state.activeDay;
    const cat = overrides.cat !== undefined ? overrides.cat : (state.activeCategory || 'all');
    const gen = overrides.gen !== undefined ? overrides.gen : (state.generationPerspective || 'both');
    const view = overrides.view !== undefined ? overrides.view : (state.lazyCompactMode ? 'lazy' : 'full');
    const shopView = overrides.shopView !== undefined ? overrides.shopView : (state.shoppingView || 'by-stop');
    const shopStop = overrides.shopStop !== undefined
      ? overrides.shopStop
      : (state.activeShopHubSpotId || (state.shoppingStopFilter && state.shoppingStopFilter !== 'all' ? state.shoppingStopFilter : ''));
    const shopCat = overrides.shopCat !== undefined ? overrides.shopCat : (state.shoppingCatFilter || 'all');
    const shopItem = overrides.shopItem !== undefined ? overrides.shopItem : (state.currentLightboxShopId || '');
    const tab = overrides.tab !== undefined ? overrides.tab : (state.activeToolkitTab || 'panel-crossgen');
    const defaultFlightId = (typeof OKINAWA_FLIGHTS !== 'undefined' && Array.isArray(OKINAWA_FLIGHTS) && OKINAWA_FLIGHTS[0])
      ? OKINAWA_FLIGHTS[0].id
      : 'ci-oka-morning-roundtrip';
    const flight = overrides.flight !== undefined ? overrides.flight : (state.selectedFlightId || defaultFlightId);
    const rawHash = overrides.hash !== undefined ? overrides.hash : (state.activeSectionHash || '');
    const hash = rawHash ? (rawHash.charAt(0) === '#' ? rawHash : `#${rawHash}`) : '';

    // Strict allowlist ensures sensitive PIN / Ocean Tree address / MapCode never leak into URLs
    const pairs = [];
    if (mode === 'planner') {
      pairs.push(['mode', 'planner']);
    } else {
      const hasExplicitSpot = Boolean(spot);
      if (overrides.explicitDay || hasExplicitSpot || dayVal !== 1) {
        pairs.push(['day', dayVal === 0 ? 'all' : String(dayVal)]);
      }
      if (cat && cat !== 'all') pairs.push(['cat', cat]);
      if (gen && gen !== 'both') pairs.push(['gen', gen]);
      if (view === 'full') pairs.push(['view', 'full']);
      if (spot) {
        pairs.push(['spot', spot]);
        if (modal) pairs.push(['modal', '1']);
      }
    }

    if (shopView && shopView !== 'by-stop') pairs.push(['shopView', shopView]);
    if (shopStop && shopStop !== 'all') pairs.push(['shopStop', shopStop]);
    if (shopView === 'by-cat' && shopCat && shopCat !== 'all') pairs.push(['shopCat', shopCat]);
    if (shopItem) pairs.push(['shopItem', shopItem]);
    if (tab && tab !== 'panel-crossgen') pairs.push(['tab', tab]);
    if (flight && flight !== defaultFlightId && !String(flight).startsWith('CUSTOM')) {
      pairs.push(['flight', flight]);
    }

    const queryStr = serializeQueryParamsSafe(pairs);
    const { fullBase, relBase } = getBaseShareUrlParts();
    return {
      url: `${fullBase}${queryStr}${hash}`,
      relativeUrl: `${relBase}${queryStr}${hash}`
    };
  }

  function syncUrlToCurrentState(overrides = {}) {
    if (state.isRestoringFromUrl) return;
    if (typeof window === 'undefined' || !window.location || !window.history || typeof window.history.replaceState !== 'function') {
      return;
    }
    const { relativeUrl } = buildShareableUrl(overrides);
    try {
      window.history.replaceState(null, '', relativeUrl);
    } catch (_) {
      // Ignore if running in a restricted sandbox origin
    }
  }

  function flashShareButtonFeedback(btnEl) {
    if (!btnEl || !btnEl.classList) return;
    if (!btnEl.dataset.origShareHtml) {
      btnEl.dataset.origShareHtml = btnEl.innerHTML;
    }
    btnEl.classList.add('is-copied');
    btnEl.innerHTML = (btnEl.id === 'btn-share-current-state')
      ? '✓ <span class="share-btn-label">已複製</span>'
      : '✓ 已複製';
    if (btnEl._shareTimer) clearTimeout(btnEl._shareTimer);
    btnEl._shareTimer = setTimeout(() => {
      if (btnEl && btnEl.dataset && btnEl.dataset.origShareHtml) {
        btnEl.innerHTML = btnEl.dataset.origShareHtml;
      }
      if (btnEl && btnEl.classList) btnEl.classList.remove('is-copied');
    }, 1800);
  }

  function shareCurrentState(overrides = {}, sourceBtn = null, customToastMsg = '') {
    syncUrlToCurrentState(overrides);
    const { url } = buildShareableUrl(overrides);
    const msg = customToastMsg || '🔗 已複製目前瀏覽狀態的專屬分享網址！';
    copyTextToClipboard(url, msg, '🔗 網址列已更新為目前狀態，可直接從瀏覽器複製分享！');
    if (sourceBtn) flashShareButtonFeedback(sourceBtn);
    return url;
  }

  function initShareUrlControls() {
    const headerShareBtn = document.getElementById('btn-share-current-state');
    if (headerShareBtn) {
      headerShareBtn.addEventListener('click', () => {
        const useExplicitDay = !state.activeSectionHash && !state.currentModalSpotId && !state.currentLightboxShopId;
        shareCurrentState(
          useExplicitDay ? { explicitDay: true } : {},
          headerShareBtn,
          '🔗 已複製目前頁面狀態的分享網址，可直接貼給旅伴！'
        );
      });
    }
  }

  function highlightDeepLinkTarget(targetEl, highlightClass = 'is-deeplink-highlight', durationMs = 2800) {
    if (!targetEl) return;
    if (typeof targetEl.scrollIntoView === 'function') {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    if (targetEl.classList && typeof targetEl.classList.add === 'function') {
      targetEl.classList.add(highlightClass);
      setTimeout(() => {
        if (targetEl && targetEl.classList && typeof targetEl.classList.remove === 'function') {
          targetEl.classList.remove(highlightClass);
        }
      }, durationMs);
    }
  }

  function applyUrlStateOnLoad() {
    if (typeof window === 'undefined' || !window.location) return;
    const rawSearch = window.location.search || '';
    const rawHash = window.location.hash || '';
    if (!rawSearch && !rawHash) return;

    const params = parseQueryParamsSafe(rawSearch);
    const supportedKeys = ['day', 'mode', 'cat', 'gen', 'view', 'spot', 'modal', 'shopView', 'shopStop', 'shopCat', 'shopItem', 'tab', 'flight'];
    const hasSupportedParam = supportedKeys.some(k => Object.prototype.hasOwnProperty.call(params, k));
    if (!hasSupportedParam && !rawHash) return;

    state.isRestoringFromUrl = true;
    try {
      // 1. Flight preset restore (before rendering timeline)
      if (params.flight && typeof OKINAWA_FLIGHTS !== 'undefined') {
        const matchedFlight = OKINAWA_FLIGHTS.find(f => f.id === params.flight);
        if (matchedFlight) {
          syncFlightToItinerary(matchedFlight, false);
        }
      }

      // 2. View density (lazy compact vs full detail)
      if (params.view === 'full' || params.view === 'lazy') {
        state.lazyCompactMode = params.view !== 'full';
      }

      // 3. Generation perspective
      if (params.gen === 'both' || params.gen === 'senior' || params.gen === 'young') {
        state.generationPerspective = params.gen;
        const genBar = document.getElementById('generation-perspective-bar');
        if (genBar) {
          genBar.querySelectorAll('.gen-btn').forEach(b => {
            if (b.classList) b.classList.toggle('active', b.dataset.gen === params.gen);
          });
        }
      }

      // 4. Category filter
      const validCats = ['all', 'food', 'shopping', 'attraction', 'transport-hotel', 'senior', 'young', 'harmony', 'favorites'];
      if (params.cat && validCats.includes(params.cat)) {
        state.activeCategory = params.cat;
        document.querySelectorAll('.cat-pill').forEach(p => {
          if (p.classList) p.classList.toggle('active', p.dataset.category === params.cat);
        });
      }

      // 5. Mode & Day / Spot resolution
      const spotItem = params.spot ? findCatalogSpot(params.spot) : null;
      if (params.mode === 'planner') {
        switchItineraryMode('planner');
      } else {
        let targetDay = state.activeDay;
        if (params.day === 'all' || params.day === '0') {
          targetDay = 0;
        } else if (params.day) {
          const parsedDay = parseInt(params.day, 10);
          if (parsedDay >= 1 && parsedDay <= 5) targetDay = parsedDay;
        } else if (spotItem && spotItem.day) {
          targetDay = spotItem.day;
        }

        // Ensure shared spot won't be hidden by an incompatible saved category filter
        if (spotItem && state.activeCategory !== 'all') {
          const prevDay = state.activeDay;
          state.activeDay = targetDay;
          const visibleIds = getFilteredItems().map(i => i.id);
          if (!visibleIds.includes(spotItem.id)) {
            state.activeCategory = 'all';
            document.querySelectorAll('.cat-pill').forEach(p => {
              if (p.classList) p.classList.toggle('active', p.dataset.category === 'all');
            });
          }
          state.activeDay = prevDay;
        }

        selectOfficialDay(targetDay, false);
      }

      // 6. Toolkit tab restore
      if (params.tab) {
        const tabBtn = document.querySelector(`.toolkit-tab-btn[data-target="${params.tab}"]`);
        const panel = document.getElementById(params.tab);
        if (tabBtn && panel) {
          state.activeToolkitTab = params.tab;
          document.querySelectorAll('.toolkit-tab-btn').forEach(b => b.classList && b.classList.remove('active'));
          document.querySelectorAll('.toolkit-panel').forEach(p => p.classList && p.classList.remove('active'));
          tabBtn.classList.add('active');
          panel.classList.add('active');
        }
      }

      // 7. Shopping guide view/filter/hub/lightbox restore
      const hasShoppingParam = Boolean(params.shopView || params.shopStop || params.shopCat || params.shopItem);
      if (hasShoppingParam) {
        if (params.shopView === 'by-cat' || params.shopView === 'by-stop') {
          state.shoppingView = params.shopView;
        } else if (params.shopStop) {
          state.shoppingView = 'by-stop';
        }

        const viewTabs = document.getElementById('shopping-view-tabs');
        if (viewTabs) {
          viewTabs.querySelectorAll('[data-shop-view]').forEach(btn => {
            const active = btn.dataset.shopView === state.shoppingView;
            if (btn.classList) btn.classList.toggle('active', active);
            if (btn.setAttribute) btn.setAttribute('aria-selected', String(active));
          });
        }

        const validStopGroups = ['all', 'd2', 'd3', 'd4', 'd5', 'anytime'];
        if (params.shopStop) {
          if (validStopGroups.includes(params.shopStop)) {
            state.shoppingStopFilter = params.shopStop;
            state.activeShopHubSpotId = '';
          } else {
            state.shoppingStopFilter = 'all';
            state.activeShopHubSpotId = params.shopStop;
          }
        }

        const validShopCats = ['all', 'souvenir', 'seasoning', 'snack', 'cosmetics', 'health', 'pending'];
        if (params.shopCat && validShopCats.includes(params.shopCat)) {
          state.shoppingCatFilter = params.shopCat;
        }

        renderShoppingFilterBar();
        renderShoppingGuide();
      }

      if (rawHash) {
        state.activeSectionHash = rawHash;
      }

      // 8. Final focus: Modal / Shopping Lightbox / Spot Card / Shopping Hub / Hash Section
      if (spotItem) {
        const cardWrap = document.getElementById(`item-${spotItem.id}`);
        const cardEl = cardWrap ? (cardWrap.querySelector('.timeline-card') || cardWrap) : null;
        if (cardEl) highlightDeepLinkTarget(cardEl, 'is-deeplink-highlight', 3000);
        if (params.modal === '1') {
          window.appOpenModal(spotItem.id);
        }
      } else if (params.shopItem) {
        const shopSec = document.getElementById('shopping-guide-section');
        if (shopSec && typeof shopSec.scrollIntoView === 'function') {
          shopSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        openShoppingLightbox(params.shopItem);
      } else if (state.activeShopHubSpotId) {
        const hubEl = document.getElementById(`shop-hub-${state.activeShopHubSpotId}`) || document.getElementById('shopping-guide-section');
        highlightDeepLinkTarget(hubEl, 'is-highlighted', 2600);
      } else if (rawHash && rawHash.length > 1) {
        const hashId = rawHash.slice(1);
        const targetEl = document.getElementById(hashId);
        if (targetEl) {
          highlightDeepLinkTarget(targetEl, hashId.startsWith('shop-hub-') ? 'is-highlighted' : 'is-deeplink-highlight', 2400);
        }
      }
    } finally {
      state.isRestoringFromUrl = false;
    }
  }

  /* Expose internal engine for testing and programmatic automation */
  window.__okinawaApp__ = {
    calcDistanceKm,
    calculateTransit,
    formatMinutesToTime,
    parseTimeToMinutes,
    calculateDayTimeline,
    createPlannerStop,
    findCatalogSpot,
    resolveSpotImage,
    addSpotToPlannerDay,
    addSpotToCurrentPlannerDay,
    getSelectedFlight,
    syncFlightToItinerary,
    buildGoogleMapsDayNavUrl,
    buildGoogleMapsEmbedUrl,
    getSpotGmapLinks,
    updateGoogleMapsDayNavBtn,
    updateGoogleMapsView,
    initGoogleMap,
    appFocusOnMap: window.appFocusOnMap,
    restoreOfficialBaseline,
    renderAlternativeMealGroupHtml,
    unlockSensitiveVault,
    lockSensitiveVault,
    openPrivacyModal,
    isSensitiveSpot,
    renderShoppingGuide,
    jumpToShoppingForSpot,
    buildShareableUrl,
    syncUrlToCurrentState,
    shareCurrentState,
    applyUrlStateOnLoad,
    state
  };
  window.OKINAWA_GMAPS = window.__okinawaApp__;
  initShareUrlControls();
  applyUrlStateOnLoad();
});
