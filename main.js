
let blockX = 0;
let blockY = 0;
let blockColor = 255;
let drawTimer;
const speed = 10;
const distance = 2;

//canvas size, background color & color mode
function setup () {
    createCanvas (500, 500);
    background(0);
    colorMode (HSB, 360, 100, 100);
}

//Press a number key and change the block color, can also see in console
function keyTyped(){
    let keyToNumber = Number(key);
    if (isNaN(keyToNumber)){
        return;
    }
    //turn block into pastel colors that pop on the background
    let hueValue = map(keyToNumber, 1, 9, 0, 360);
    console.log ('converted number', keyToNumber);
    blockColor = color(hueValue, 30, 100);
    console.log('pastel block', hueValue);
}

function drawBlock (x, y, color){
    fill(color || 255);
    rect(x, y, 50, 50);   
}

drawTimer = window.setInterval(() => {
    if(blockY - 50 <= height) {
    drawBlock(blockX, blockY, blockColor);
    blockY += distance;
    } else {
        blockY = 0;
        blockX += 50;
    }
    if (blockY - 50 > height && blockX - 50 > width){
    window.clearInterval(drawTimer);
    alert('done');
    }

}, speed);