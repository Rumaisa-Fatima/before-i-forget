// Canvas is the one new browser feature used in this project.
const canvas = document.getElementById('paper');
const ctx = canvas.getContext('2d');
const colour = document.getElementById('colour');
const size = document.getElementById('size');
let drawing = false;
let erasing = false;
let history = [];
let hasDrawing = false;

function saveState() {
    history.push({image: ctx.getImageData(0, 0, canvas.width, canvas.height), hasDrawing: hasDrawing});
    if (history.length > 20) history.shift();
}
function position(event) {
    const rect = canvas.getBoundingClientRect();
    return [(event.clientX - rect.left) * canvas.width / rect.width,
            (event.clientY - rect.top) * canvas.height / rect.height];
}
canvas.addEventListener('pointerdown', function(event) {
    saveState();
    drawing = true;
    canvas.setPointerCapture(event.pointerId);
    const [x, y] = position(event);
    ctx.globalCompositeOperation = erasing ? 'destination-out' : 'source-over';
    ctx.strokeStyle = colour.value;
    ctx.lineWidth = Number(size.value) * (erasing ? 3 : 1);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 0.01, y + 0.01);
    ctx.stroke();
    hasDrawing = true;
});
canvas.addEventListener('pointermove', function(event) {
    if (!drawing) return;
    const [x, y] = position(event);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
});
canvas.addEventListener('pointerup', function() { drawing = false; });
canvas.addEventListener('pointercancel', function() { drawing = false; });
document.getElementById('eraser').onclick = function() {
    erasing = !erasing;
    this.textContent = erasing ? 'Use brush' : 'Eraser';
};
colour.oninput = function() { erasing = false; document.getElementById('eraser').textContent = 'Eraser'; };
document.getElementById('undo').onclick = function() {
    if (history.length > 0) {
        const previous = history.pop();
        ctx.putImageData(previous.image, 0, 0);
        hasDrawing = previous.hasDrawing;
    }
};
document.getElementById('clear').onclick = function() {
    saveState();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hasDrawing = false;
};
document.getElementById('memory-form').onsubmit = function() {
    document.getElementById('drawing').value = hasDrawing ? canvas.toDataURL('image/png') : '';
};
