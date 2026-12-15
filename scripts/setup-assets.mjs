import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_ASSETS_DIR = path.join(ROOT_DIR, 'public', 'assets');
const SRC_ASSETS_DIR = path.join(ROOT_DIR, 'src', 'assets');

const ASSETS = [
  {
    filename: 'hero-wedding-moment.jpg',
    width: 1280,
    height: 720,
    palette: { bgTop: [250, 246, 240], bgBottom: [242, 224, 194], primary: [194, 89, 63], accent: [229, 169, 59], brass: [184, 134, 11] },
    motif: 'mandap-arch',
  },
  {
    filename: 'tamilnadu-drinks.jpg',
    width: 1200,
    height: 900,
    palette: { bgTop: [252, 246, 236], bgBottom: [238, 212, 186], primary: [194, 89, 63], accent: [229, 169, 59], brass: [184, 134, 11] },
    motif: 'drinks-row',
  },
  {
    filename: 'veg-banquet.jpg',
    width: 1200,
    height: 900,
    palette: { bgTop: [248, 242, 231], bgBottom: [224, 218, 186], primary: [58, 112, 62], accent: [229, 169, 59], brass: [184, 134, 11] },
    motif: 'banana-leaf',
  },
  {
    filename: 'nonveg-feast.jpg',
    width: 1200,
    height: 900,
    palette: { bgTop: [250, 241, 228], bgBottom: [232, 196, 162], primary: [184, 72, 48], accent: [229, 169, 59], brass: [184, 134, 11] },
    motif: 'feast-handi',
  },
  {
    filename: 'buffet-spread.jpg',
    width: 1200,
    height: 900,
    palette: { bgTop: [252, 245, 232], bgBottom: [236, 214, 178], primary: [184, 134, 11], accent: [229, 169, 59], brass: [194, 89, 63] },
    motif: 'buffet-line',
  },
  {
    filename: 'live-counter.jpg',
    width: 1200,
    height: 900,
    palette: { bgTop: [252, 244, 228], bgBottom: [236, 196, 146], primary: [229, 145, 38], accent: [194, 89, 63], brass: [184, 134, 11] },
    motif: 'live-counter',
  },
  {
    filename: 'candid-photo.jpg',
    width: 1200,
    height: 900,
    palette: { bgTop: [251, 243, 232], bgBottom: [235, 207, 179], primary: [194, 89, 63], accent: [229, 169, 59], brass: [184, 134, 11] },
    motif: 'candid-frames',
  },
  {
    filename: 'prewedding-shoot.jpg',
    width: 1200,
    height: 900,
    palette: { bgTop: [253, 245, 229], bgBottom: [236, 200, 152], primary: [194, 89, 63], accent: [229, 169, 59], brass: [184, 134, 11] },
    motif: 'prewedding-arch',
  },
  {
    filename: 'drone-coverage.jpg',
    width: 1200,
    height: 900,
    palette: { bgTop: [249, 242, 228], bgBottom: [230, 210, 176], primary: [184, 134, 11], accent: [229, 169, 59], brass: [194, 89, 63] },
    motif: 'drone-courtyard',
  },
  {
    filename: 'mandap-decor.jpg',
    width: 1200,
    height: 900,
    palette: { bgTop: [253, 248, 239], bgBottom: [244, 218, 174], primary: [229, 169, 59], accent: [194, 89, 63], brass: [184, 134, 11] },
    motif: 'mandap-arch',
  },
];

function encodeJpeg(rgbBuffer, width, height, quality = 85) {
  const YQT = [
    16, 11, 10, 16, 24, 40, 51, 61, 12, 12, 14, 19, 26, 58, 60, 55,
    14, 13, 16, 24, 40, 57, 69, 56, 14, 17, 22, 29, 51, 87, 80, 62,
    18, 22, 37, 56, 68, 109, 103, 77, 24, 35, 55, 64, 81, 104, 113, 92,
    49, 64, 78, 87, 103, 121, 120, 101, 72, 92, 95, 98, 112, 100, 103, 99,
  ];
  const UVQT = [
    17, 18, 24, 47, 99, 99, 99, 99, 18, 21, 26, 66, 99, 99, 99, 99,
    24, 26, 56, 99, 99, 99, 99, 99, 47, 66, 99, 99, 99, 99, 99, 99,
    99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99,
    99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99,
  ];
  const ZigZag = [
    0, 1, 5, 6, 14, 15, 27, 28, 2, 4, 7, 13, 16, 26, 29, 42,
    3, 8, 12, 17, 25, 30, 41, 43, 9, 11, 18, 24, 31, 40, 44, 53,
    10, 19, 23, 32, 39, 45, 52, 54, 20, 22, 33, 38, 46, 51, 55, 60,
    21, 34, 37, 47, 50, 56, 59, 61, 35, 36, 48, 49, 57, 58, 62, 63,
  ];

  const stdDcLumNrcodes = [0, 0, 1, 5, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0];
  const stdDcLumValues = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const stdAcLumNrcodes = [0, 0, 2, 1, 3, 3, 2, 4, 3, 5, 5, 4, 4, 0, 0, 1, 0x7d];
  const stdAcLumValues = [
    0x01, 0x02, 0x03, 0x00, 0x04, 0x11, 0x05, 0x12, 0x21, 0x31, 0x41, 0x06, 0x13, 0x51, 0x61, 0x07,
    0x22, 0x71, 0x14, 0x32, 0x81, 0x91, 0xa1, 0x08, 0x23, 0x42, 0xb1, 0xc1, 0x15, 0x52, 0xd1, 0xf0,
    0x24, 0x33, 0x62, 0x72, 0x82, 0x09, 0x0a, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x25, 0x26, 0x27, 0x28,
    0x29, 0x2a, 0x34, 0x35, 0x36, 0x37, 0x38, 0x39, 0x3a, 0x43, 0x44, 0x45, 0x46, 0x47, 0x48, 0x49,
    0x4a, 0x53, 0x54, 0x55, 0x56, 0x57, 0x58, 0x59, 0x5a, 0x63, 0x64, 0x65, 0x66, 0x67, 0x68, 0x69,
    0x6a, 0x73, 0x74, 0x75, 0x76, 0x77, 0x78, 0x79, 0x7a, 0x83, 0x84, 0x85, 0x86, 0x87, 0x88, 0x89,
    0x8a, 0x92, 0x93, 0x94, 0x95, 0x96, 0x97, 0x98, 0x99, 0x9a, 0xa2, 0xa3, 0xa4, 0xa5, 0xa6, 0xa7,
    0xa8, 0xa9, 0xaa, 0xb2, 0xb3, 0xb4, 0xb5, 0xb6, 0xb7, 0xb8, 0xb9, 0xba, 0xc2, 0xc3, 0xc4, 0xc5,
    0xc6, 0xc7, 0xc8, 0xc9, 0xca, 0xd2, 0xd3, 0xd4, 0xd5, 0xd6, 0xd7, 0xd8, 0xd9, 0xda, 0xe1, 0xe2,
    0xe3, 0xe4, 0xe5, 0xe6, 0xe7, 0xe8, 0xe9, 0xea, 0xf1, 0xf2, 0xf3, 0xf4, 0xf5, 0xf6, 0xf7, 0xf8,
    0xf9, 0xfa,
  ];
  const stdDcChromNrcodes = [0, 0, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0];
  const stdDcChromValues = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const stdAcChromNrcodes = [0, 0, 2, 1, 2, 4, 4, 3, 4, 7, 5, 4, 4, 0, 1, 2, 0x77];
  const stdAcChromValues = [
    0x00, 0x01, 0x02, 0x03, 0x11, 0x04, 0x05, 0x21, 0x31, 0x06, 0x12, 0x41, 0x51, 0x07, 0x61, 0x71,
    0x13, 0x22, 0x32, 0x81, 0x08, 0x14, 0x42, 0x91, 0xa1, 0xb1, 0xc1, 0x09, 0x23, 0x33, 0x52, 0xf0,
    0x15, 0x62, 0x72, 0xd1, 0x0a, 0x16, 0x24, 0x34, 0xe1, 0x25, 0xf1, 0x17, 0x18, 0x19, 0x1a, 0x26,
    0x27, 0x28, 0x29, 0x2a, 0x35, 0x36, 0x37, 0x38, 0x39, 0x3a, 0x43, 0x44, 0x45, 0x46, 0x47, 0x48,
    0x49, 0x4a, 0x53, 0x54, 0x55, 0x56, 0x57, 0x58, 0x59, 0x5a, 0x63, 0x64, 0x65, 0x66, 0x67, 0x68,
    0x69, 0x6a, 0x73, 0x74, 0x75, 0x76, 0x77, 0x78, 0x79, 0x7a, 0x82, 0x83, 0x84, 0x85, 0x86, 0x87,
    0x88, 0x89, 0x8a, 0x92, 0x93, 0x94, 0x95, 0x96, 0x97, 0x98, 0x99, 0x9a, 0xa2, 0xa3, 0xa4, 0xa5,
    0xa6, 0xa7, 0xa8, 0xa9, 0xaa, 0xb2, 0xb3, 0xb4, 0xb5, 0xb6, 0xb7, 0xb8, 0xb9, 0xba, 0xc2, 0xc3,
    0xc4, 0xc5, 0xc6, 0xc7, 0xc8, 0xc9, 0xca, 0xd2, 0xd3, 0xd4, 0xd5, 0xd6, 0xd7, 0xd8, 0xd9, 0xda,
    0xe2, 0xe3, 0xe4, 0xe5, 0xe6, 0xe7, 0xe8, 0xe9, 0xea, 0xf2, 0xf3, 0xf4, 0xf5, 0xf6, 0xf7, 0xf8,
    0xf9, 0xfa,
  ];

  const sf = quality < 50 ? Math.floor(5000 / quality) : 200 - quality * 2;
  const YTable = new Array(64);
  const UVTable = new Array(64);
  const fdtblY = new Float64Array(64);
  const fdtblUV = new Float64Array(64);
  const aasf = [1.0, 1.387039845, 1.306562965, 1.175875602, 1.0, 0.785694958, 0.5411961, 0.275899379];

  for (let i = 0; i < 64; i++) {
    let t = Math.floor((YQT[i] * sf + 50) / 100);
    YTable[ZigZag[i]] = Math.min(255, Math.max(1, t));
    t = Math.floor((UVQT[i] * sf + 50) / 100);
    UVTable[ZigZag[i]] = Math.min(255, Math.max(1, t));
  }
  let k = 0;
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      fdtblY[k] = 1.0 / (YTable[ZigZag[k]] * aasf[row] * aasf[col] * 8.0);
      fdtblUV[k] = 1.0 / (UVTable[ZigZag[k]] * aasf[row] * aasf[col] * 8.0);
      k++;
    }
  }

  const computeHuffmanTbl = (nrcodes, stdTable) => {
    let codevalue = 0;
    let posInTable = 0;
    const HT = [];
    for (let kLen = 1; kLen <= 16; kLen++) {
      for (let j = 1; j <= nrcodes[kLen]; j++) {
        HT[stdTable[posInTable]] = [codevalue, kLen];
        posInTable++;
        codevalue++;
      }
      codevalue *= 2;
    }
    return HT;
  };

  const YDC_HT = computeHuffmanTbl(stdDcLumNrcodes, stdDcLumValues);
  const UVDC_HT = computeHuffmanTbl(stdDcChromNrcodes, stdDcChromValues);
  const YAC_HT = computeHuffmanTbl(stdAcLumNrcodes, stdAcLumValues);
  const UVAC_HT = computeHuffmanTbl(stdAcChromNrcodes, stdAcChromValues);

  const bitcode = new Array(65535);
  const category = new Array(65535);
  let nrlower = 1;
  let nrupper = 2;
  for (let cat = 1; cat <= 15; cat++) {
    for (let nr = nrlower; nr < nrupper; nr++) {
      category[32767 + nr] = cat;
      bitcode[32767 + nr] = [nr, cat];
    }
    for (let nrNeg = -(nrupper - 1); nrNeg <= -nrlower; nrNeg++) {
      category[32767 + nrNeg] = cat;
      bitcode[32767 + nrNeg] = [nrupper - 1 + nrNeg, cat];
    }
    nrlower <<= 1;
    nrupper <<= 1;
  }

  const byteout = [];
  let bytenew = 0;
  let bytepos = 7;

  const writeByte = (b) => byteout.push(b & 0xff);
  const writeWord = (w) => {
    writeByte((w >> 8) & 0xff);
    writeByte(w & 0xff);
  };
  const writeBits = ([val, len]) => {
    let posval = len - 1;
    while (posval >= 0) {
      if (val & (1 << posval)) bytenew |= 1 << bytepos;
      posval--;
      bytepos--;
      if (bytepos < 0) {
        if (bytenew === 0xff) {
          writeByte(0xff);
          writeByte(0x00);
        } else {
          writeByte(bytenew);
        }
        bytepos = 7;
        bytenew = 0;
      }
    }
  };

  const fDCTQuant = (data, fdtbl) => {
    let dataOff = 0;
    for (let i = 0; i < 8; i++) {
      const d0 = data[dataOff];
      const d1 = data[dataOff + 1];
      const d2 = data[dataOff + 2];
      const d3 = data[dataOff + 3];
      const d4 = data[dataOff + 4];
      const d5 = data[dataOff + 5];
      const d6 = data[dataOff + 6];
      const d7 = data[dataOff + 7];
      const tmp0 = d0 + d7;
      const tmp7 = d0 - d7;
      const tmp1 = d1 + d6;
      const tmp6 = d1 - d6;
      const tmp2 = d2 + d5;
      const tmp5 = d2 - d5;
      const tmp3 = d3 + d4;
      const tmp4 = d3 - d4;
      const tmp10 = tmp0 + tmp3;
      const tmp13 = tmp0 - tmp3;
      const tmp11 = tmp1 + tmp2;
      const tmp12 = tmp1 - tmp2;
      data[dataOff] = tmp10 + tmp11;
      data[dataOff + 4] = tmp10 - tmp11;
      const z1 = (tmp12 + tmp13) * 0.707106781;
      data[dataOff + 2] = tmp13 + z1;
      data[dataOff + 6] = tmp13 - z1;
      const t10 = tmp4 + tmp5;
      const t11 = tmp5 + tmp6;
      const t12 = tmp6 + tmp7;
      const z5 = (t10 - t12) * 0.382683433;
      const z2 = 0.5411961 * t10 + z5;
      const z4 = 1.306562965 * t12 + z5;
      const z3 = t11 * 0.707106781;
      const z11 = tmp7 + z3;
      const z13 = tmp7 - z3;
      data[dataOff + 5] = z13 + z2;
      data[dataOff + 3] = z13 - z2;
      data[dataOff + 1] = z11 + z4;
      data[dataOff + 7] = z11 - z4;
      dataOff += 8;
    }
    for (let i = 0; i < 8; i++) {
      const d0 = data[i];
      const d1 = data[i + 8];
      const d2 = data[i + 16];
      const d3 = data[i + 24];
      const d4 = data[i + 32];
      const d5 = data[i + 40];
      const d6 = data[i + 48];
      const d7 = data[i + 56];
      const tmp0 = d0 + d7;
      const tmp7 = d0 - d7;
      const tmp1 = d1 + d6;
      const tmp6 = d1 - d6;
      const tmp2 = d2 + d5;
      const tmp5 = d2 - d5;
      const tmp3 = d3 + d4;
      const tmp4 = d3 - d4;
      const tmp10 = tmp0 + tmp3;
      const tmp13 = tmp0 - tmp3;
      const tmp11 = tmp1 + tmp2;
      const tmp12 = tmp1 - tmp2;
      data[i] = tmp10 + tmp11;
      data[i + 32] = tmp10 - tmp11;
      const z1 = (tmp12 + tmp13) * 0.707106781;
      data[i + 16] = tmp13 + z1;
      data[i + 48] = tmp13 - z1;
      const t10 = tmp4 + tmp5;
      const t11 = tmp5 + tmp6;
      const t12 = tmp6 + tmp7;
      const z5 = (t10 - t12) * 0.382683433;
      const z2 = 0.5411961 * t10 + z5;
      const z4 = 1.306562965 * t12 + z5;
      const z3 = t11 * 0.707106781;
      const z11 = tmp7 + z3;
      const z13 = tmp7 - z3;
      data[i + 40] = z13 + z2;
      data[i + 24] = z13 - z2;
      data[i + 8] = z11 + z4;
      data[i + 56] = z11 - z4;
    }
    const DU = new Int32Array(64);
    for (let i = 0; i < 64; i++) {
      const f = data[i] * fdtbl[i];
      DU[ZigZag[i]] = f > 0 ? Math.floor(f + 0.5) : Math.ceil(f - 0.5);
    }
    return DU;
  };

  const processDU = (CDU, fdtbl, DC, HTDC, HTAC) => {
    const DU = fDCTQuant(CDU, fdtbl);
    const Diff = DU[0] - DC;
    const nextDC = DU[0];
    if (Diff === 0) {
      writeBits(HTDC[0]);
    } else {
      const pos = 32767 + Diff;
      writeBits(HTDC[category[pos]]);
      writeBits(bitcode[pos]);
    }
    let end0pos = 63;
    while (end0pos > 0 && DU[end0pos] === 0) end0pos--;
    if (end0pos === 0) {
      writeBits(HTAC[0x00]);
      return nextDC;
    }
    let i = 1;
    while (i <= end0pos) {
      const startpos = i;
      while (DU[i] === 0 && i <= end0pos) i++;
      let nrzeroes = i - startpos;
      while (nrzeroes >= 16) {
        writeBits(HTAC[0xf0]);
        nrzeroes -= 16;
      }
      const pos = 32767 + DU[i];
      writeBits(HTAC[(nrzeroes << 4) + category[pos]]);
      writeBits(bitcode[pos]);
      i++;
    }
    if (end0pos !== 63) writeBits(HTAC[0x00]);
    return nextDC;
  };

  writeWord(0xffd8);
  writeWord(0xffe0);
  writeWord(16);
  writeByte(0x4a); writeByte(0x46); writeByte(0x49); writeByte(0x46); writeByte(0x00);
  writeByte(1); writeByte(1); writeByte(0);
  writeWord(1); writeWord(1); writeByte(0); writeByte(0);

  writeWord(0xffdb);
  writeWord(132);
  writeByte(0);
  for (let i = 0; i < 64; i++) writeByte(YTable[i]);
  writeByte(1);
  for (let i = 0; i < 64; i++) writeByte(UVTable[i]);

  writeWord(0xffc0);
  writeWord(17);
  writeByte(8);
  writeWord(height);
  writeWord(width);
  writeByte(3);
  writeByte(1); writeByte(0x11); writeByte(0);
  writeByte(2); writeByte(0x11); writeByte(1);
  writeByte(3); writeByte(0x11); writeByte(1);

  const writeDht = (cls, id, nr, vals) => {
    writeByte(cls | id);
    for (let i = 1; i <= 16; i++) writeByte(nr[i]);
    for (let i = 0; i < vals.length; i++) writeByte(vals[i]);
  };
  writeWord(0xffc4);
  writeWord(
    2 + 1 + 16 + stdDcLumValues.length +
    1 + 16 + stdAcLumValues.length +
    1 + 16 + stdDcChromValues.length +
    1 + 16 + stdAcChromValues.length
  );
  writeDht(0x00, 0, stdDcLumNrcodes, stdDcLumValues);
  writeDht(0x10, 0, stdAcLumNrcodes, stdAcLumValues);
  writeDht(0x00, 1, stdDcChromNrcodes, stdDcChromValues);
  writeDht(0x10, 1, stdAcChromNrcodes, stdAcChromValues);

  writeWord(0xffda);
  writeWord(12);
  writeByte(3);
  writeByte(1); writeByte(0x00);
  writeByte(2); writeByte(0x11);
  writeByte(3); writeByte(0x11);
  writeByte(0); writeByte(63); writeByte(0);

  let DCY = 0;
  let DCU = 0;
  let DCV = 0;
  const YDU = new Float64Array(64);
  const UDU = new Float64Array(64);
  const VDU = new Float64Array(64);

  for (let ypos = 0; ypos < height; ypos += 8) {
    for (let xpos = 0; xpos < width; xpos += 8) {
      let pos = 0;
      for (let y = 0; y < 8; y++) {
        const sy = Math.min(height - 1, ypos + y);
        for (let x = 0; x < 8; x++) {
          const sx = Math.min(width - 1, xpos + x);
          const idx = (sy * width + sx) * 3;
          const r = rgbBuffer[idx];
          const g = rgbBuffer[idx + 1];
          const b = rgbBuffer[idx + 2];
          YDU[pos] = 0.299 * r + 0.587 * g + 0.114 * b - 128;
          UDU[pos] = -0.16874 * r - 0.33126 * g + 0.5 * b;
          VDU[pos] = 0.5 * r - 0.41869 * g - 0.08131 * b;
          pos++;
        }
      }
      DCY = processDU(YDU, fdtblY, DCY, YDC_HT, YAC_HT);
      DCU = processDU(UDU, fdtblUV, DCU, UVDC_HT, UVAC_HT);
      DCV = processDU(VDU, fdtblUV, DCV, UVDC_HT, UVAC_HT);
    }
  }

  if (bytepos >= 0) writeBits([(1 << (bytepos + 1)) - 1, bytepos + 1]);
  writeWord(0xffd9);
  return Buffer.from(byteout);
}

function renderArtworkPlate({ width, height, palette, motif }) {
  const buf = new Uint8Array(width * height * 3);
  const { bgTop, bgBottom, primary, accent, brass } = palette;

  const mix = (c1, c2, t) => [
    Math.round(c1[0] + (c2[0] - c1[0]) * t),
    Math.round(c1[1] + (c2[1] - c1[1]) * t),
    Math.round(c1[2] + (c2[2] - c1[2]) * t),
  ];

  const blendPixel = (x, y, color, alpha) => {
    const ix = Math.round(x);
    const iy = Math.round(y);
    if (ix < 0 || ix >= width || iy < 0 || iy >= height) return;
    const idx = (iy * width + ix) * 3;
    buf[idx] = Math.round(buf[idx] * (1 - alpha) + color[0] * alpha);
    buf[idx + 1] = Math.round(buf[idx + 1] * (1 - alpha) + color[1] * alpha);
    buf[idx + 2] = Math.round(buf[idx + 2] * (1 - alpha) + color[2] * alpha);
  };

  const drawCircle = (cx, cy, r, color, alpha = 1) => {
    const minX = Math.max(0, Math.floor(cx - r - 2));
    const maxX = Math.min(width - 1, Math.ceil(cx + r + 2));
    const minY = Math.max(0, Math.floor(cy - r - 2));
    const maxY = Math.min(height - 1, Math.ceil(cy + r + 2));
    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        const d = Math.hypot(x - cx, y - cy);
        if (d <= r + 1) {
          const edge = d > r - 1 ? Math.max(0, 1 - (d - (r - 1)) / 2) : 1;
          blendPixel(x, y, color, alpha * edge);
        }
      }
    }
  };

  const drawRing = (cx, cy, r, thickness, color, alpha = 1) => {
    const minX = Math.max(0, Math.floor(cx - r - thickness - 2));
    const maxX = Math.min(width - 1, Math.ceil(cx + r + thickness + 2));
    const minY = Math.max(0, Math.floor(cy - r - thickness - 2));
    const maxY = Math.min(height - 1, Math.ceil(cy + r + thickness + 2));
    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        const d = Math.abs(Math.hypot(x - cx, y - cy) - r);
        if (d <= thickness / 2 + 1) {
          const edge = Math.max(0, Math.min(1, thickness / 2 + 1 - d));
          blendPixel(x, y, color, alpha * edge);
        }
      }
    }
  };

  const drawRect = (x0, y0, w, h, color, alpha = 1) => {
    const startX = Math.max(0, Math.floor(x0));
    const endX = Math.min(width - 1, Math.ceil(x0 + w));
    const startY = Math.max(0, Math.floor(y0));
    const endY = Math.min(height - 1, Math.ceil(y0 + h));
    for (let y = startY; y <= endY; y++) {
      for (let x = startX; x <= endX; x++) {
        blendPixel(x, y, color, alpha);
      }
    }
  };

  const cx = width * 0.5;
  const cy = height * 0.46;
  for (let y = 0; y < height; y++) {
    const ty = y / height;
    const rowBase = mix(bgTop, bgBottom, ty);
    for (let x = 0; x < width; x++) {
      const dist = Math.hypot(x - cx, (y - cy) * 1.2) / (width * 0.65);
      const glow = Math.max(0, 1 - dist);
      const idx = (y * width + x) * 3;
      buf[idx] = Math.min(255, Math.round(rowBase[0] + glow * 16));
      buf[idx + 1] = Math.min(255, Math.round(rowBase[1] + glow * 14));
      buf[idx + 2] = Math.min(255, Math.round(rowBase[2] + glow * 10));
    }
  }

  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const gx = width * (0.08 + 0.84 * t);
    const gy = height * 0.1 + Math.sin(t * Math.PI) * height * 0.08;
    drawCircle(gx, gy, 15, accent, 0.85);
    drawCircle(gx, gy + 20, 10, [255, 252, 246], 0.8);
  }

  if (motif === 'drinks-row') {
    for (let i = 0; i < 4; i++) {
      const dx = width * (0.23 + i * 0.18);
      drawRect(dx - 28, height * 0.42, 56, 175, brass, 0.72);
      drawCircle(dx, height * 0.42, 28, i % 2 === 0 ? [242, 182, 194] : accent, 0.88);
    }
  } else if (motif === 'feast-handi' || motif === 'buffet-line') {
    for (let i = 0; i < 4; i++) {
      const fx = width * (0.22 + i * 0.19);
      drawCircle(fx, height * 0.55, 62, brass, 0.84);
      drawCircle(fx, height * 0.55, 48, i % 2 === 0 ? primary : accent, 0.88);
    }
  } else if (motif === 'banana-leaf') {
    for (let y = Math.floor(height * 0.28); y < Math.floor(height * 0.78); y++) {
      for (let x = Math.floor(width * 0.15); x < Math.floor(width * 0.85); x++) {
        const nx = (x - cx) / (width * 0.34);
        const ny = (y - height * 0.53) / (height * 0.22);
        if (nx * nx + ny * ny <= 1) {
          blendPixel(x, y, primary, 0.9);
        }
      }
    }
    drawCircle(width * 0.5, height * 0.56, 50, [255, 253, 248], 0.95);
  } else if (motif === 'drone-courtyard') {
    drawRing(cx, height * 0.54, height * 0.34, 10, brass, 0.55);
    drawRing(cx, height * 0.54, height * 0.22, 6, primary, 0.65);
    drawCircle(cx, height * 0.54, 46, accent, 0.75);
  } else {
    drawRing(cx, height * 0.52, 130, 5, brass, 0.75);
    drawCircle(cx, height * 0.52, 52, accent, 0.6);
  }

  return encodeJpeg(buf, width, height, 88);
}

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function run() {
  const force = process.argv.includes('--force');
  ensureDir(PUBLIC_ASSETS_DIR);
  ensureDir(SRC_ASSETS_DIR);

  let generatedCount = 0;
  let mirroredCount = 0;

  for (const asset of ASSETS) {
    const publicPath = path.join(PUBLIC_ASSETS_DIR, asset.filename);
    const srcPath = path.join(SRC_ASSETS_DIR, asset.filename);

    const publicExists = fs.existsSync(publicPath) && fs.statSync(publicPath).size > 2048;

    if (!publicExists || force) {
      const jpegBuffer = renderArtworkPlate(asset);
      fs.writeFileSync(publicPath, jpegBuffer);
      generatedCount++;
      console.log(`[setup:assets] Generated ${asset.filename} (${asset.width}x${asset.height}) -> public/assets/`);
    } else {
      console.log(`[setup:assets] Verified existing ${asset.filename} in public/assets/`);
    }

    const srcExists = fs.existsSync(srcPath);
    if (!srcExists || force || fs.statSync(srcPath).size !== fs.statSync(publicPath).size) {
      fs.copyFileSync(publicPath, srcPath);
      mirroredCount++;
    }
  }

  console.log(
    `[setup:assets] Done. ${ASSETS.length} unique assets ready (${generatedCount} generated, ${mirroredCount} mirrored to src/assets/).`
  );
}

run();
