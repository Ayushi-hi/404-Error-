document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('drawingCanvas');
    const ctx = canvas.getContext('2d');

    // Get control elements
    const colorInput = document.getElementById('color');
    const brushSizeInput = document.getElementById('brush-size');
    const brushSizeValueSpan = document.getElementById('brush-size-value');
    const brushBtn = document.getElementById('brush-btn');
    const eraserBtn = document.getElementById('eraser-btn');
    const clearBtn = document.getElementById('clear-btn');

    // Set initial canvas dimensions
    function resizeCanvas() {
        canvas.width = Math.min(800, window.innerWidth - 60);
        canvas.height = Math.min(500, window.innerHeight - 300);
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Drawing variables
    let isDrawing = false;
    let lastX = 0;
    let lastY = 0;
    let currentColor = colorInput.value;
    let currentBrushSize = brushSizeInput.value;
    let isErasing = false;

    // Drawing function
    function draw(e) {
        if (!isDrawing) return;

        const rect = canvas.getBoundingClientRect();
        const clientX = e.clientX || (e.touches && e.touches[0].clientX);
        const clientY = e.clientY || (e.touches && e.touches[0].clientY);
        const mouseX = clientX - rect.left;
        const mouseY = clientY - rect.top;

        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(mouseX, mouseY);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = currentBrushSize;
        
        if (isErasing) {
            ctx.strokeStyle = '#fefefe'; // Match canvas background color
        } else {
            ctx.strokeStyle = currentColor;
        }

        ctx.stroke();

        [lastX, lastY] = [mouseX, mouseY];
    }

    // Event listeners for drawing
    function startDrawing(e) {
        isDrawing = true;
        const rect = canvas.getBoundingClientRect();
        const clientX = e.clientX || (e.touches && e.touches[0].clientX);
        const clientY = e.clientY || (e.touches && e.touches[0].clientY);
        [lastX, lastY] = [clientX - rect.left, clientY - rect.top];
        e.preventDefault(); // Prevent default touch actions
    }

    function stopDrawing() {
        isDrawing = false;
    }

    // Mouse events
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);

    // Touch events for mobile
    canvas.addEventListener('touchstart', startDrawing);
    canvas.addEventListener('touchmove', draw);
    canvas.addEventListener('touchend', stopDrawing);
    canvas.addEventListener('touchcancel', stopDrawing);

    // Event listeners for controls
    colorInput.addEventListener('input', (e) => {
        currentColor = e.target.value;
        isErasing = false;
        brushBtn.classList.add('active');
        eraserBtn.classList.remove('active');
    });

    brushSizeInput.addEventListener('input', (e) => {
        currentBrushSize = e.target.value;
        brushSizeValueSpan.textContent = currentBrushSize;
    });

    brushBtn.addEventListener('click', () => {
        isErasing = false;
        brushBtn.classList.add('active');
        eraserBtn.classList.remove('active');
        canvas.style.cursor = 'crosshair';
    });

    eraserBtn.addEventListener('click', () => {
        isErasing = true;
        eraserBtn.classList.add('active');
        brushBtn.classList.remove('active');
        canvas.style.cursor = 'url("data:image/svg+xml;utf8,<svg xmlns=\\"http://www.w3.org/2000/svg\\" width=\\"24\\" height=\\"24\\" viewBox=\\"0 0 24 24\\"><path fill=\\"black\\" d=\\"M16.24 3.52c-.78-.78-2.05-.78-2.83 0L3 13.93l-.93 4.24 4.24-.93L20.48 7.08c.78-.78.78-2.05 0-2.83zM4.93 18.07l-2.83 2.83 2.83-2.83z\\"/></svg>") 12 12, auto';
    });

    clearBtn.addEventListener('click', () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    });
});