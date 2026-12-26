/* ==========================================================================
   Minimal Zero-Dependency ISO/IEC 18004 QR Code Generator (Version 1..10, ECC M)
   Renders crisp SVG with quiet zone for client-side mobile scanning.
   ========================================================================== */
(function () {
  'use strict';

  // GF(256) primitive polynomial 0x11d (x^8 + x^4 + x^3 + x^2 + 1)
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  for (let i = 0, v = 1; i < 255; i++) {
    GF_EXP[i] = v;
    GF_LOG[v] = i;
    v <<= 1;
    if (v & 0x100) v ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];

  function gfMul(a, b) {
    return a === 0 || b === 0 ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGenerator(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecLen) {
    const gen = rsGenerator(ecLen);
    const rem = new Uint8Array(ecLen);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ rem[0];
      for (let j = 0; j < ecLen - 1; j++) rem[j] = rem[j + 1];
      rem[ecLen - 1] = 0;
      if (factor !== 0) {
        for (let j = 0; j < ecLen; j++) rem[j] ^= gfMul(gen[j + 1], factor);
      }
    }
    return rem;
  }

  // ISO/IEC 18004 Table 9 & Annex E — ECC Level M, Versions 1..10
  // [ecPerBlock, [[blockCount, dataCodewords], ...], alignmentCenters]
  const VERSIONS_M = [
    null,
    [10, [[1, 16]], []],
    [16, [[1, 28]], [6, 18]],
    [26, [[1, 44]], [6, 22]],
    [18, [[2, 32]], [6, 26]],
    [24, [[2, 43]], [6, 30]],
    [16, [[4, 27]], [6, 34]],
    [18, [[4, 31]], [6, 22, 38]],
    [22, [[2, 38], [2, 39]], [6, 24, 42]],
    [22, [[3, 36], [2, 37]], [6, 26, 46]],
    [26, [[4, 43], [1, 44]], [6, 28, 50]]
  ];

  function totalDataBytes(ver) {
    return VERSIONS_M[ver][1].reduce((sum, [cnt, dc]) => sum + cnt * dc, 0);
  }

  function selectVersion(byteLen) {
    for (let v = 1; v < VERSIONS_M.length; v++) {
      const countBits = v <= 9 ? 8 : 16;
      const neededBytes = Math.ceil((4 + countBits + byteLen * 8) / 8);
      if (neededBytes <= totalDataBytes(v)) return v;
    }
    throw new Error('QR payload too long (max 213 UTF-8 bytes)');
  }

  function encodeDataCodewords(bytes, ver) {
    const cap = totalDataBytes(ver);
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };
    // Byte mode indicator (0100)
    pushBits(0x4, 4);
    pushBits(bytes.length, ver <= 9 ? 8 : 16);
    for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);
    // Terminator (up to 4 zero bits)
    const capBits = cap * 8;
    const termLen = Math.min(4, capBits - bits.length);
    pushBits(0, termLen);
    // Pad to byte boundary
    while (bits.length % 8 !== 0) bits.push(0);
    // Convert to bytes and add alternating pad codewords 0xEC, 0x11
    const out = new Uint8Array(cap);
    let idx = 0;
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      out[idx++] = b;
    }
    const pads = [0xec, 0x11];
    for (let p = 0; idx < cap; p++) out[idx++] = pads[p & 1];
    return out;
  }

  function interleaveBlocks(dataBytes, ver) {
    const [ecLen, groups] = VERSIONS_M[ver];
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (const [count, dc] of groups) {
      for (let i = 0; i < count; i++) {
        const block = dataBytes.subarray(offset, offset + dc);
        offset += dc;
        dataBlocks.push(block);
        ecBlocks.push(rsEncode(block, ecLen));
      }
    }
    const maxDc = dataBlocks.reduce((m, b) => Math.max(m, b.length), 0);
    const result = [];
    for (let i = 0; i < maxDc; i++) {
      for (const b of dataBlocks) {
        if (i < b.length) result.push(b[i]);
      }
    }
    for (let i = 0; i < ecLen; i++) {
      for (const b of ecBlocks) result.push(b[i]);
    }
    return new Uint8Array(result);
  }

  function formatInfoBits(mask) {
    // ECC Level M => 00
    const data = (0x00 << 3) | (mask & 7);
    let rem = data << 10;
    for (let i = 14; i >= 10; i--) {
      if ((rem >>> i) & 1) rem ^= 0x537 << (i - 10);
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function versionInfoBits(ver) {
    let rem = ver << 12;
    for (let i = 17; i >= 12; i--) {
      if ((rem >>> i) & 1) rem ^= 0x1f25 << (i - 12);
    }
    return (ver << 12) | rem;
  }

  function createMatrix(ver) {
    const size = ver * 4 + 17;
    const mod = Array.from({ length: size }, () => new Uint8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    const setFunc = (r, c, dark) => {
      if (r >= 0 && r < size && c >= 0 && c < size) {
        mod[r][c] = dark ? 1 : 0;
        isFunc[r][c] = 1;
      }
    };

    // Finder patterns + 1-module white separator
    const drawFinder = (tr, tc) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = tr + dr;
          const c = tc + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const dark =
            inOuter &&
            (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          setFunc(r, c, dark);
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setFunc(6, i, (i & 1) === 0);
      setFunc(i, 6, (i & 1) === 0);
    }

    // Alignment patterns (skip only the 3 corners overlapping finder patterns)
    const centers = VERSIONS_M[ver][2];
    for (const r of centers) {
      for (const c of centers) {
        const overlapsFinder =
          (r <= 8 && c <= 8) ||
          (r <= 8 && c >= size - 8) ||
          (r >= size - 8 && c <= 8);
        if (overlapsFinder) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dist = Math.max(Math.abs(dr), Math.abs(dc));
            setFunc(r + dr, c + dc, dist !== 1);
          }
        }
      }
    }

    // Reserve format info areas + dark module
    for (let i = 0; i <= 8; i++) {
      if (i !== 6) {
        setFunc(8, i, false);
        setFunc(i, 8, false);
      }
    }
    for (let i = 0; i < 8; i++) {
      setFunc(8, size - 1 - i, false);
      setFunc(size - 1 - i, 8, false);
    }
    setFunc(size - 8, 8, true);

    // Version info (Version >= 7)
    if (ver >= 7) {
      const vBits = versionInfoBits(ver);
      for (let i = 0; i < 18; i++) {
        const dark = ((vBits >>> i) & 1) === 1;
        const a = size - 11 + (i % 3);
        const b = Math.floor(i / 3);
        setFunc(a, b, dark);
        setFunc(b, a, dark);
      }
    }

    return { size, mod, isFunc };
  }

  function placeData(matrix, codewords) {
    const { size, mod, isFunc } = matrix;
    let bitIdx = 0;
    const totalBits = codewords.length * 8;
    let upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        const r = upward ? size - 1 - vert : vert;
        for (let j = 0; j < 2; j++) {
          const c = right - j;
          if (isFunc[r][c]) continue;
          let dark = 0;
          if (bitIdx < totalBits) {
            dark = (codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1;
            bitIdx++;
          }
          mod[r][c] = dark;
        }
      }
      upward = !upward;
    }
  }

  function applyMask(base, mask) {
    const { size, mod, isFunc } = base;
    const out = mod.map((row) => new Uint8Array(row));
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (isFunc[r][c]) continue;
        let inv = false;
        switch (mask) {
          case 0: inv = (r + c) % 2 === 0; break;
          case 1: inv = r % 2 === 0; break;
          case 2: inv = c % 3 === 0; break;
          case 3: inv = (r + c) % 3 === 0; break;
          case 4: inv = (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0; break;
          case 5: inv = ((r * c) % 2) + ((r * c) % 3) === 0; break;
          case 6: inv = (((r * c) % 2) + ((r * c) % 3)) % 2 === 0; break;
          case 7: inv = (((r + c) % 2) + ((r * c) % 3)) % 2 === 0; break;
        }
        if (inv) out[r][c] ^= 1;
      }
    }

    // Write format info bits (bit 14 is MSB, placed near top-left; bit 0 is LSB)
    const fmt = formatInfoBits(mask);
    const tlCoords = [
      [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
      [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
    ];
    for (let i = 0; i < 15; i++) {
      const dark = (fmt >>> (14 - i)) & 1;
      out[tlCoords[i][0]][tlCoords[i][1]] = dark;
      if (i < 7) {
        out[size - 1 - i][8] = dark;
      } else {
        out[8][size - 15 + i] = dark;
      }
    }
    return out;
  }

  function penaltyScore(grid) {
    const n = grid.length;
    let score = 0;
    // Rule 1: adjacent runs >= 5
    for (let r = 0; r < n; r++) {
      let run = 1;
      for (let c = 1; c < n; c++) {
        if (grid[r][c] === grid[r][c - 1]) {
          run++;
          if (run === 5) score += 3;
          else if (run > 5) score += 1;
        } else {
          run = 1;
        }
      }
    }
    for (let c = 0; c < n; c++) {
      let run = 1;
      for (let r = 1; r < n; r++) {
        if (grid[r][c] === grid[r - 1][c]) {
          run++;
          if (run === 5) score += 3;
          else if (run > 5) score += 1;
        } else {
          run = 1;
        }
      }
    }
    // Rule 2: 2x2 blocks
    for (let r = 0; r < n - 1; r++) {
      for (let c = 0; c < n - 1; c++) {
        const v = grid[r][c];
        if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) {
          score += 3;
        }
      }
    }
    // Rule 3: finder-like patterns 10111010000 or 00001011101
    const matchFinderLike = (arr) => {
      let hits = 0;
      for (let i = 0; i <= arr.length - 11; i++) {
        const a =
          arr[i] === 1 && arr[i + 1] === 0 && arr[i + 2] === 1 && arr[i + 3] === 1 &&
          arr[i + 4] === 1 && arr[i + 5] === 0 && arr[i + 6] === 1 && arr[i + 7] === 0 &&
          arr[i + 8] === 0 && arr[i + 9] === 0 && arr[i + 10] === 0;
        const b =
          arr[i] === 0 && arr[i + 1] === 0 && arr[i + 2] === 0 && arr[i + 3] === 0 &&
          arr[i + 4] === 1 && arr[i + 5] === 0 && arr[i + 6] === 1 && arr[i + 7] === 1 &&
          arr[i + 8] === 1 && arr[i + 9] === 0 && arr[i + 10] === 1;
        if (a || b) hits++;
      }
      return hits;
    };
    const colBuf = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      score += matchFinderLike(grid[i]) * 40;
      for (let r = 0; r < n; r++) colBuf[r] = grid[r][i];
      score += matchFinderLike(colBuf) * 40;
    }
    // Rule 4: dark ratio balance
    let dark = 0;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) dark += grid[r][c];
    }
    const pct = (dark * 100) / (n * n);
    score += Math.floor(Math.abs(pct - 50) / 5) * 10;
    return score;
  }

  function encodeQR(text) {
    const bytes = new TextEncoder().encode(String(text));
    const ver = selectVersion(bytes.length);
    const data = encodeDataCodewords(bytes, ver);
    const codewords = interleaveBlocks(data, ver);
    const base = createMatrix(ver);
    placeData(base, codewords);

    let bestGrid = null;
    let bestScore = Infinity;
    let bestMask = 0;
    for (let m = 0; m < 8; m++) {
      const cand = applyMask(base, m);
      const s = penaltyScore(cand);
      if (s < bestScore) {
        bestScore = s;
        bestGrid = cand;
        bestMask = m;
      }
    }
    return { version: ver, mask: bestMask, size: base.size, modules: bestGrid };
  }

  function renderQRSvg(text, quietZone) {
    const qz = Number.isFinite(quietZone) && quietZone >= 0 ? Math.floor(quietZone) : 4;
    const qr = encodeQR(text);
    const total = qr.size + qz * 2;
    let d = '';
    for (let r = 0; r < qr.size; r++) {
      const row = qr.modules[r];
      let c = 0;
      while (c < qr.size) {
        if (row[c]) {
          const start = c;
          while (c < qr.size && row[c]) c++;
          d += `M${start + qz},${r + qz}h${c - start}v1h-${c - start}z`;
        } else {
          c++;
        }
      }
    }
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" ` +
      `shape-rendering="crispEdges" role="img" aria-label="QR Code">` +
      `<rect width="${total}" height="${total}" fill="#ffffff"/>` +
      `<path d="${d}" fill="#111111"/>` +
      `</svg>`
    );
  }

  const api = { encode: encodeQR, toSvg: renderQRSvg };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (typeof window !== 'undefined') {
    window.RatQR = api;
  }
})();
