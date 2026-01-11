const map = document.getElementById("mapCanvas");
const mapctx = map.getContext("2d");
map.width = window.innerWidth;
map.height = window.innerHeight;

const img = new Image();
img.src = 'unnamed.jpg';

let viewport = {x:0, y:0, w:img.width/2, h:img.height/2};

let isDragging = false;
let lastX, lastY;
let isRedrawRequested = false;

function draw(){
    const x = Math.max(0, Math.min(viewport.x, map.width - viewport.w));
    const y = Math.max(0, Math.min(viewport.y, map.height - viewport.h));
    const w = Math.min(viewport.w, map.width - x);
    const h = Math.min(viewport.h, map.height - y);
    mapctx.drawImage(img, x, y, w, h, 0, 0, map.width, map.height);
}

function requestRedraw(){
    if(isRedrawRequested == false){
        isRedrawRequested = true;
        requestAnimationFrame(redrawWhenRequested);
    }
}

function redrawWhenRequested(){
    if(isRedrawRequested == false) return;
    draw();
    isRedrawRequested = false;
}

function startDrag(e){
    if(e.touches?.length !== 1) return;
    e.preventDefault();
    isDragging = true;
    lastX = e.touches.clientX;
    lastY = e.touches.clientY;
}

function moveDrag(e){
    if(isDragging == false) return;
    if(e.touches?.length !== 1) return;
    e.preventDefault();
    let dx = e.touches[0].clientX - lastX;
    let dy = e.touches[0].clientY - lastY;
    viewport.x -= dx;
    viewport.y -= dy;
    lastX = e.touches[0].clientX;
    lastY = e.touches[0].clientY;
    requestRedraw();
}

function endDrag(){
    isDragging = false;
}

//Initially draw image
img.onload = requestRedraw;

window.addEventListener('resize', () =>{
    map.width = window.innerWidth;
    map.height = window.innerHeight;
    requestRedraw();
});

map.addEventListener('touchstart',startDrag,{passive: false});
map.addEventListener('touchmove',moveDrag,{passive: false});
map.addEventListener('touchend',endDrag);
map.addEventListener('touchcancel',endDrag);
