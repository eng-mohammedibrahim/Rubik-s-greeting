"use strict";

/* ---- DOM References ---- */
const canvas = document.getElementById("greetingCanvas");
const ctx = canvas.getContext("2d");
const nameInput = document.getElementById("nameInput");
const clearBtn = document.getElementById("clearBtn");
const downloadBtn = document.getElementById("downloadBtn");
const resetBtn = document.getElementById("resetBtn");
const charCount = document.getElementById("charCount");
const toast = document.getElementById("toast");
const toastMsg = document.getElementById("toastMsg");
const prefixInputs = Array.from(document.querySelectorAll('input[name="namePrefix"]'));

/* ---- Canvas Dimensions ---- */
const CARD_W = 800;
const CARD_H = 1200;

/* ---- State ---- */
let logoImage = null;
let bgImage = null;
let assetsLoaded = 0;
const TOTAL_ASSETS = 2;

function areAssetsReady() {
  return assetsLoaded >= TOTAL_ASSETS;
}

function isImageReady(image) {
  return !image || (image.complete && image.naturalWidth > 0);
}

/* ---- Load Assets ---- */
function loadAssets() {
  logoImage = new Image();
  logoImage.crossOrigin = "anonymous";
  logoImage.onload = onAssetLoaded;
  logoImage.onerror = onAssetLoaded;
  logoImage.src = "rubik_logo.png";

  bgImage = new Image();
  bgImage.crossOrigin = "anonymous";
  bgImage.onload = onAssetLoaded;
  bgImage.onerror = onAssetLoaded;
  bgImage.src = "card_bg.jpg";
}

function onAssetLoaded() {
  assetsLoaded += 1;
  if (areAssetsReady()) {
    drawCard(nameInput.value.trim());
  }
}

/* ---- Draw Card ---- */
function drawCard(name) {
  const prefix = getSelectedPrefix();
  ctx.clearRect(0, 0, CARD_W, CARD_H);
  drawBackground();
  drawDecorations();
  drawLogo();
  drawGreetingText();
  drawEmployeeName(name, prefix);
  drawBottomBar();
  drawShine();
}

function getSelectedPrefix() {
  const selected = prefixInputs.find((input) => input.checked);
  return selected ? selected.value : "";
}

function drawBackground() {
  if (isImageReady(bgImage)) {
    ctx.drawImage(bgImage, 0, 0, CARD_W, CARD_H);

    const overlay = ctx.createLinearGradient(0, 0, CARD_W, CARD_H);
    overlay.addColorStop(0, "rgba(6, 9, 26, 0.55)");
    overlay.addColorStop(0.5, "rgba(10, 14, 39, 0.45)");
    overlay.addColorStop(1, "rgba(6, 9, 26, 0.65)");
    ctx.fillStyle = overlay;
    ctx.fillRect(0, 0, CARD_W, CARD_H);
    return;
  }

  const grad = ctx.createLinearGradient(0, 0, CARD_W, CARD_H);
  grad.addColorStop(0, "#06091A");
  grad.addColorStop(0.5, "#0A0E27");
  grad.addColorStop(1, "#0D1535");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  drawFallbackPattern();
}

function drawFallbackPattern() {
  ctx.save();
  ctx.globalAlpha = 0.06;
  ctx.strokeStyle = "#4F8EF7";
  ctx.lineWidth = 1;

  const size = 40;
  for (let x = 0; x < CARD_W + size; x += size) {
    for (let y = 0; y < CARD_H + size; y += size) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + size * 0.5, y + size * 0.3);
      ctx.lineTo(x + size, y);
      ctx.lineTo(x + size * 0.5, y - size * 0.3);
      ctx.closePath();
      ctx.stroke();
    }
  }

  ctx.restore();
}

function drawDecorations() {
  ctx.save();
  ctx.globalAlpha = 0.7;

  const orbGrad1 = ctx.createRadialGradient(CARD_W - 80, 80, 0, CARD_W - 80, 80, 150);
  orbGrad1.addColorStop(0, "rgba(79, 142, 247, 0.25)");
  orbGrad1.addColorStop(1, "rgba(79, 142, 247, 0)");
  ctx.fillStyle = orbGrad1;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  const orbGrad2 = ctx.createRadialGradient(80, CARD_H - 80, 0, 80, CARD_H - 80, 180);
  orbGrad2.addColorStop(0, "rgba(255, 107, 107, 0.2)");
  orbGrad2.addColorStop(1, "rgba(255, 107, 107, 0)");
  ctx.fillStyle = orbGrad2;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  ctx.restore();

  const topLine = ctx.createLinearGradient(0, 0, CARD_W, 0);
  topLine.addColorStop(0, "rgba(79, 142, 247, 0)");
  topLine.addColorStop(0.3, "rgba(79, 142, 247, 0.8)");
  topLine.addColorStop(0.7, "rgba(255, 107, 107, 0.8)");
  topLine.addColorStop(1, "rgba(255, 107, 107, 0)");
  ctx.fillStyle = topLine;
  ctx.fillRect(0, 0, CARD_W, 3);

  const bottomLine = ctx.createLinearGradient(0, 0, CARD_W, 0);
  bottomLine.addColorStop(0, "rgba(255, 107, 107, 0)");
  bottomLine.addColorStop(0.3, "rgba(255, 107, 107, 0.6)");
  bottomLine.addColorStop(0.7, "rgba(79, 142, 247, 0.6)");
  bottomLine.addColorStop(1, "rgba(79, 142, 247, 0)");
  ctx.fillStyle = bottomLine;
  ctx.fillRect(0, CARD_H - 3, CARD_W, 3);

  drawCornerDecor(40, 40, "#4F8EF7");
  drawCornerDecor(CARD_W - 40, 40, "#FF6B6B");
  drawCornerDecor(40, CARD_H - 40, "#FF6B6B");
  drawCornerDecor(CARD_W - 40, CARD_H - 40, "#4F8EF7");
}

function drawCornerDecor(x, y, color) {
  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  const s = 18;

  ctx.beginPath();
  if (x < CARD_W / 2 && y < CARD_H / 2) {
    ctx.moveTo(x, y + s);
    ctx.lineTo(x, y);
    ctx.lineTo(x + s, y);
  } else if (x > CARD_W / 2 && y < CARD_H / 2) {
    ctx.moveTo(x - s, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + s);
  } else if (x < CARD_W / 2 && y > CARD_H / 2) {
    ctx.moveTo(x, y - s);
    ctx.lineTo(x, y);
    ctx.lineTo(x + s, y);
  } else {
    ctx.moveTo(x - s, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y - s);
  }

  ctx.stroke();
  ctx.restore();
}

function drawLogo() {
  if (isImageReady(logoImage)) {
    const logoW = 180;
    const logoH = (logoImage.naturalHeight / logoImage.naturalWidth) * logoW;
    const logoX = (CARD_W - logoW) / 2;
    const logoY = 72;

    ctx.save();
    ctx.shadowColor = "rgba(79, 142, 247, 0.5)";
    ctx.shadowBlur = 20;
    ctx.drawImage(logoImage, logoX, logoY, logoW, logoH);
    ctx.restore();
    return;
  }

  ctx.save();
  ctx.font = "bold 42px 'Cairo', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const grad = ctx.createLinearGradient(CARD_W / 2 - 100, 0, CARD_W / 2 + 100, 0);
  grad.addColorStop(0, "#4F8EF7");
  grad.addColorStop(1, "#FF6B6B");
  ctx.fillStyle = grad;
  ctx.shadowColor = "rgba(79, 142, 247, 0.6)";
  ctx.shadowBlur = 15;
  ctx.fillText("RUBIK AGENCY", CARD_W / 2, 120);
  ctx.restore();
}

function drawGreetingText() {
  const centerX = CARD_W / 2;
  const titleY = 320;
  const introY = 500;
  const eidY = 572;
  const paragraphStartY = 672;
  const titleText = "\u0639\u064A\u062F\u0643\u0645 \u0645\u0628\u0627\u0631\u0643";
  const introText = "\u0623\u0628\u0627\u0631\u0643 \u0644\u0643\u0645 \u062D\u0644\u0648\u0644";
  const eidText = "\u0639\u064A\u062F \u0627\u0644\u0641\u0637\u0631 \u0627\u0644\u0645\u0628\u0627\u0631\u0643";

  ctx.save();
  ctx.font = "700 110px 'Aref Ruqaa', 'Cairo', serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.direction = "rtl";

  const mainGrad = ctx.createLinearGradient(centerX - 260, 0, centerX + 260, 0);
  mainGrad.addColorStop(0, "#FFFFFF");
  mainGrad.addColorStop(0.5, "#F4F7FF");
  mainGrad.addColorStop(1, "#FFFFFF");
  ctx.fillStyle = mainGrad;
  ctx.shadowColor = "rgba(255, 255, 255, 0.18)";
  ctx.shadowBlur = 14;
  ctx.fillText(titleText, centerX, titleY);
  ctx.restore();

  ctx.save();
  ctx.font = "700 42px 'Cairo', 'Tajawal', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.direction = "rtl";
  ctx.fillStyle = "rgba(232, 238, 255, 0.94)";
  ctx.fillText(introText, centerX, introY);
  ctx.restore();

  const pillW = 560;
  const pillH = 74;
  const pillX = centerX - pillW / 2;
  const pillY = eidY - pillH / 2;
  ctx.save();
  const pillGrad = ctx.createLinearGradient(pillX, pillY, pillX + pillW, pillY + pillH);
  pillGrad.addColorStop(0, "rgba(255, 255, 255, 0.88)");
  pillGrad.addColorStop(1, "rgba(232, 238, 255, 0.74)");
  ctx.fillStyle = pillGrad;
  roundRect(ctx, pillX, pillY, pillW, pillH, 37);
  ctx.fill();

  ctx.font = "800 42px 'Cairo', 'Tajawal', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.direction = "rtl";
  ctx.fillStyle = "#194978";
  ctx.fillText(eidText, centerX, eidY + 2);
  ctx.restore();

  drawParagraphLines(
    [
      "وأسأل الله أن يجعل أيامه لكم مواسم خير وساعات بركة،",
      "ورمضان مقبول، وأن يعيده عليكم بالأمن والإيمان،",
      "والسلامة والغفران."
    ],
    centerX,
    paragraphStartY,
    28,
    44,
    "rgba(232, 238, 255, 0.86)"
  );
}

function drawParagraphLines(lines, centerX, startY, fontSize, lineHeight, color) {
  ctx.save();
  ctx.font = `500 ${fontSize}px 'Cairo', 'Tajawal', sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.direction = "rtl";
  ctx.fillStyle = color;

  lines.forEach((line, index) => {
    ctx.fillText(line, centerX, startY + index * lineHeight);
  });
  ctx.restore();
}

function drawEmployeeName(name, prefix) {
  const centerX = CARD_W / 2;
  const prefixY = 934;
  const nameY = 1010;
  const cleanPrefix = prefix ? prefix.trim() : "";
  const displayName = name ? name.trim() : "";

  if (cleanPrefix) {
    ctx.save();
    ctx.font = "700 26px 'Cairo', 'Tajawal', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.direction = "rtl";
    ctx.fillStyle = "rgba(232, 238, 255, 0.95)";
    ctx.fillText(cleanPrefix, centerX, prefixY);
    ctx.restore();
  }

  if (!displayName) {
    ctx.save();
    ctx.font = "600 20px 'Cairo', 'Tajawal', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.direction = "rtl";
    ctx.fillStyle = "rgba(232, 238, 255, 0.52)";

    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = "rgba(232, 238, 255, 0.42)";
    ctx.lineWidth = 1.5;
    const boxW = 430;
    const boxH = 62;
    roundRect(ctx, centerX - boxW / 2, nameY - boxH / 2, boxW, boxH, 12);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillText("اسمك سيظهر هنا", centerX, nameY);
    ctx.restore();
    return;
  }

  const pillW = Math.min(Math.max(displayName.length * 18 + 100, 300), 560);
  const pillH = 56;
  const pillX = centerX - pillW / 2;
  const pillY = nameY - pillH / 2;

  ctx.save();
  const pillGrad = ctx.createLinearGradient(pillX, pillY, pillX + pillW, pillY + pillH);
  pillGrad.addColorStop(0, "rgba(14, 27, 63, 0.96)");
  pillGrad.addColorStop(1, "rgba(22, 40, 86, 0.96)");
  ctx.fillStyle = pillGrad;
  roundRect(ctx, pillX, pillY, pillW, pillH, 28);
  ctx.fill();

  const borderGrad = ctx.createLinearGradient(pillX, 0, pillX + pillW, 0);
  borderGrad.addColorStop(0, "rgba(255, 255, 255, 0.42)");
  borderGrad.addColorStop(1, "rgba(255, 255, 255, 0.2)");
  ctx.strokeStyle = borderGrad;
  ctx.lineWidth = 1;
  roundRect(ctx, pillX, pillY, pillW, pillH, 28);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.direction = "rtl";

  let fontSize = 30;
  if (displayName.length > 22) fontSize = 25;
  if (displayName.length > 30) fontSize = 21;

  ctx.font = `900 ${fontSize}px 'Cairo', 'Tajawal', sans-serif`;
  ctx.fillStyle = "#FFFFFF";
  ctx.shadowColor = "rgba(0, 0, 0, 0.3)";
  ctx.shadowBlur = 10;
  ctx.fillText(displayName, centerX, nameY);
  ctx.restore();
}

function drawBottomBar() {
  const barH = 120;
  const barY = CARD_H - barH;

  const barGrad = ctx.createLinearGradient(0, barY, CARD_W, barY + barH);
  barGrad.addColorStop(0, "rgba(6, 9, 26, 0.85)");
  barGrad.addColorStop(1, "rgba(10, 14, 39, 0.9)");
  ctx.fillStyle = barGrad;
  ctx.fillRect(0, barY, CARD_W, barH);

  const barBorder = ctx.createLinearGradient(0, 0, CARD_W, 0);
  barBorder.addColorStop(0, "rgba(79, 142, 247, 0)");
  barBorder.addColorStop(0.5, "rgba(79, 142, 247, 0.4)");
  barBorder.addColorStop(1, "rgba(79, 142, 247, 0)");
  ctx.fillStyle = barBorder;
  ctx.fillRect(0, barY, CARD_W, 1);

  if (isImageReady(logoImage)) {
    const logoW = 96;
    const logoH = (logoImage.naturalHeight / logoImage.naturalWidth) * logoW;
    ctx.save();
    ctx.globalAlpha = 0.82;
    ctx.drawImage(logoImage, CARD_W / 2 - logoW / 2, barY + 12, logoW, logoH);
    ctx.restore();
  }

  ctx.save();
  ctx.font = "400 16px 'Cairo', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.direction = "rtl";
  ctx.fillStyle = "rgba(138, 155, 200, 0.72)";
  ctx.fillText("Rubik Agency • www.rubikagency.com • © 2025", CARD_W / 2, barY + 86);
  ctx.restore();
}

function drawShine() {
  const shineGrad = ctx.createLinearGradient(0, 0, CARD_W, CARD_H);
  shineGrad.addColorStop(0, "rgba(255, 255, 255, 0.04)");
  shineGrad.addColorStop(0.5, "rgba(255, 255, 255, 0)");
  shineGrad.addColorStop(1, "rgba(255, 255, 255, 0.02)");
  ctx.fillStyle = shineGrad;
  ctx.fillRect(0, 0, CARD_W, CARD_H);
}

function roundRect(context, x, y, w, h, r) {
  context.beginPath();
  context.moveTo(x + r, y);
  context.lineTo(x + w - r, y);
  context.quadraticCurveTo(x + w, y, x + w, y + r);
  context.lineTo(x + w, y + h - r);
  context.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  context.lineTo(x + r, y + h);
  context.quadraticCurveTo(x, y + h, x, y + h - r);
  context.lineTo(x, y + r);
  context.quadraticCurveTo(x, y, x + r, y);
  context.closePath();
}

/* ---- Event Handlers ---- */
nameInput.addEventListener("input", () => {
  const value = nameInput.value;
  charCount.textContent = value.length;

  if (value.length > 0) {
    clearBtn.classList.add("visible");
  } else {
    clearBtn.classList.remove("visible");
  }

  drawCard(value.trim());
});

prefixInputs.forEach((input) => {
  input.addEventListener("change", () => {
    updatePrefixSelectionState();
    drawCard(nameInput.value.trim());
  });
});

function updatePrefixSelectionState() {
  prefixInputs.forEach((input) => {
    const option = input.closest(".prefix-option");
    if (!option) return;
    option.classList.toggle("selected", input.checked);
  });
}

clearBtn.addEventListener("click", () => {
  nameInput.value = "";
  charCount.textContent = "0";
  clearBtn.classList.remove("visible");
  nameInput.focus();
  drawCard("");
});

resetBtn.addEventListener("click", () => {
  nameInput.value = "";
  charCount.textContent = "0";
  clearBtn.classList.remove("visible");
  if (prefixInputs[0]) {
    prefixInputs[0].checked = true;
  }
  updatePrefixSelectionState();
  nameInput.focus();
  drawCard("");
  showToast("تمت إعادة تعيين البطاقة", "info");
});

downloadBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();

  if (!name) {
    showToast("يرجى كتابة اسمك أولاً!", "warn");
    nameInput.focus();
    nameInput.classList.add("shake");
    setTimeout(() => nameInput.classList.remove("shake"), 600);
    return;
  }

  downloadBtn.disabled = true;
  downloadBtn.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="12" r="10" stroke-dasharray="60" stroke-dashoffset="60">
        <animate attributeName="stroke-dashoffset" dur="0.8s" values="60;0" fill="freeze"/>
      </circle>
    </svg>
    جاري التحميل...
  `;

  setTimeout(() => {
    downloadCard(name).finally(resetDownloadButton);
  }, 800);
});

function resetDownloadButton() {
  downloadBtn.disabled = false;
  downloadBtn.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
    تحميل البطاقة
  `;
}

async function downloadCard(name) {
  try {
    drawCard(name);

    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = CARD_W;
    exportCanvas.height = CARD_H;

    const exportCtx = exportCanvas.getContext("2d");
    if (!exportCtx) {
      throw new Error("Canvas context unavailable");
    }

    exportCtx.drawImage(canvas, 0, 0, CARD_W, CARD_H);

    const safeName = name.replace(/[^a-zA-Z\u0600-\u06FF\s]/g, "").trim() || "بطاقة";
    const fileName = `بطاقة-معايدة-${safeName}-Rubik-Agency.png`;
    const blob = await canvasToBlob(exportCanvas);
    triggerDownload(blob, fileName);

    showToast(`تم تحميل بطاقة ${name} بنجاح!`);
  } catch (error) {
    console.error("Download failed:", error);
    showToast("حدث خطأ أثناء التحميل، يرجى المحاولة مرة أخرى", "warn");
  }
}

function canvasToBlob(sourceCanvas) {
  return new Promise((resolve, reject) => {
    if (typeof sourceCanvas.toBlob === "function") {
      sourceCanvas.toBlob((blob) => {
        if (blob) {
          resolve(blob);
          return;
        }

        reject(new Error("Canvas blob generation failed"));
      }, "image/png");
      return;
    }

    try {
      const dataUrl = sourceCanvas.toDataURL("image/png", 1.0);
      resolve(dataURLToBlob(dataUrl));
    } catch (error) {
      reject(error);
    }
  });
}

function dataURLToBlob(dataUrl) {
  const parts = dataUrl.split(",");
  const mimeMatch = parts[0].match(/:(.*?);/);

  if (!mimeMatch) {
    throw new Error("Invalid data URL");
  }

  const mime = mimeMatch[1];
  const binary = atob(parts[1]);
  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }

  return new Blob([bytes], { type: mime });
}

function triggerDownload(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

nameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    downloadBtn.click();
  }
});

/* ---- Toast ---- */
let toastTimer = null;

function showToast(message, type = "success") {
  toastMsg.textContent = message;

  const iconEl = toast.querySelector("svg");
  if (type === "warn") {
    iconEl.outerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFD166" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
  } else if (type === "info") {
    iconEl.outerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4F8EF7" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;
  } else {
    iconEl.outerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4CAF50" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`;
  }

  toast.classList.add("show");

  if (toastTimer) {
    clearTimeout(toastTimer);
  }

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3500);
}

/* ---- Particles ---- */
function createParticles() {
  const container = document.getElementById("particles");
  const count = window.innerWidth < 640 ? 20 : 40;

  for (let i = 0; i < count; i += 1) {
    const particle = document.createElement("div");
    particle.classList.add("particle");

    const size = Math.random() * 4 + 1;
    const colors = [
      "rgba(79,142,247,0.6)",
      "rgba(255,107,107,0.5)",
      "rgba(255,209,102,0.4)"
    ];
    const color = colors[Math.floor(Math.random() * colors.length)];

    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * 10}s;
      box-shadow: 0 0 ${size * 2}px ${color};
    `;

    container.appendChild(particle);
  }
}

const shakeStyle = document.createElement("style");
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-8px); }
    40% { transform: translateX(8px); }
    60% { transform: translateX(-5px); }
    80% { transform: translateX(5px); }
  }
  .shake { animation: shake 0.5s ease !important; }
`;
document.head.appendChild(shakeStyle);

function init() {
  createParticles();
  loadAssets();
  updatePrefixSelectionState();
  drawCard("");

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      drawCard(nameInput.value.trim());
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
