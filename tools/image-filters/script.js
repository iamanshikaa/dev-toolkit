
const upload = document.getElementById('upload');
const selectBtn = document.getElementById('select-image-btn');
const dropZone = document.getElementById('drop-zone');
const previewArea = document.getElementById('preview-area');
const image = document.getElementById('image');

const brightness = document.getElementById('brightness');
const contrast = document.getElementById('contrast');
const grayscale = document.getElementById('grayscale');
const blur = document.getElementById('blur');
const rotate = document.getElementById('rotate');

const resetBtn = document.getElementById('reset');
const downloadBtn = document.getElementById('download');

let originalSrc = '';

// Open file dialog on button click
selectBtn.addEventListener('click', () => upload.click());

// Handle file selection
upload.addEventListener('change', e => {
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    image.src = reader.result;
    originalSrc = reader.result;
    previewArea.style.display = 'block';
  };
  reader.readAsDataURL(file);
});

// Drag & drop
dropZone.addEventListener('dragover', e => { e.preventDefault(); dropZone.classList.add('dragover'); });
dropZone.addEventListener('dragleave', e => { e.preventDefault(); dropZone.classList.remove('dragover'); });
dropZone.addEventListener('drop', e => {
  e.preventDefault();
  dropZone.classList.remove('dragover');
  const file = e.dataTransfer.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    image.src = reader.result;
    originalSrc = reader.result;
    previewArea.style.display = 'block';
  };
  reader.readAsDataURL(file);
});

// Apply filters
function applyFilters() {
  image.style.filter = `
    brightness(${brightness.value}%)
    contrast(${contrast.value}%)
    grayscale(${grayscale.value}%)
    blur(${blur.value}px)
  `;
  image.style.transform = `rotate(${rotate.value}deg)`;
}

brightness.addEventListener('input', applyFilters);
contrast.addEventListener('input', applyFilters);
grayscale.addEventListener('input', applyFilters);
blur.addEventListener('input', applyFilters);
rotate.addEventListener('input', applyFilters);

// Reset
resetBtn.addEventListener('click', () => {
  brightness.value = 100;
  contrast.value = 100;
  grayscale.value = 0;
  blur.value = 0;
  rotate.value = 0;
  image.src = originalSrc;
  image.style.filter = 'none';
  image.style.transform = 'rotate(0deg)';
});

// Download
downloadBtn.addEventListener('click', () => {
  if(!image.src) return alert('Upload an image first!');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const tempImg = new Image();
  tempImg.crossOrigin = 'anonymous';
  tempImg.src = image.src;
  tempImg.onload = () => {
    const angle = parseInt(rotate.value) * Math.PI / 180;
    const sin = Math.abs(Math.sin(angle));
    const cos = Math.abs(Math.cos(angle));
    canvas.width = tempImg.width * cos + tempImg.height * sin;
    canvas.height = tempImg.width * sin + tempImg.height * cos;

    ctx.filter = `
      brightness(${brightness.value}%)
      contrast(${contrast.value}%)
      grayscale(${grayscale.value}%)
      blur(${blur.value}px)
    `;
    ctx.translate(canvas.width/2, canvas.height/2);
    ctx.rotate(angle);
    ctx.drawImage(tempImg, -tempImg.width/2, -tempImg.height/2);

    const link = document.createElement('a');
    link.download = 'edited-image.png';
    link.href = canvas.toDataURL();
    link.click();
  };
});
