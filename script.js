const svgCanvas = document.getElementById("waterSVG");
const output = document.getElementById("waterResult");
const button = document.getElementById("calcButton");

const BLOCK_WIDTH = 35;
const BLOCK_GAP = 12;
const HEIGHT_SCALE = 25;
const BASELINE = 280;

// Compute trapped water using a two-pointer approach
function computeWater(heights) {
    let left = 0, right = heights.length - 1;
    let leftMax = 0, rightMax = 0;
    let totalWater = 0;
    const waterAbove = Array(heights.length).fill(0);

    while (left <= right) {
        if (heights[left] < heights[right]) {
            if (heights[left] >= leftMax) leftMax = heights[left];
            else waterAbove[left] = leftMax - heights[left];
            left++;
        } else {
            if (heights[right] >= rightMax) rightMax = heights[right];
            else waterAbove[right] = rightMax - heights[right];
            right--;
        }
    }

    totalWater = waterAbove.reduce((sum, val) => sum + val, 0);
    return { totalWater, waterAbove };
}

// Draw blocks and water on SVG
function renderWater(heights) {
    svgCanvas.innerHTML = "";

    const { totalWater, waterAbove } = computeWater(heights);
    output.textContent = totalWater;

    heights.forEach((h, i) => {
        const xPos = i * (BLOCK_WIDTH + BLOCK_GAP);
        const blockHeight = h * HEIGHT_SCALE;
        const blockY = BASELINE - blockHeight;

        // Draw block
        drawRect(xPos, blockY, BLOCK_WIDTH, blockHeight, "#333");

        // Draw water above block
        if (waterAbove[i] > 0) {
            const waterHeight = waterAbove[i] * HEIGHT_SCALE;
            const waterY = blockY - waterHeight;
            drawRect(xPos, waterY, BLOCK_WIDTH, waterHeight, "#1E90FF");
        }
    });
}

// Utility: draw rectangle in SVG
function drawRect(x, y, width, height, color) {
    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("x", x);
    rect.setAttribute("y", y);
    rect.setAttribute("width", width);
    rect.setAttribute("height", height);
    rect.setAttribute("fill", color);
    svgCanvas.appendChild(rect);
}

// Handle input
button.addEventListener("click", () => {
    const input = document.getElementById("heightsInput").value;
    const heights = input.split(",").map(n => Number(n.trim()));

    if (heights.some(isNaN) || heights.some(h => h < 0)) {
        alert("Please enter valid non-negative numbers.");
        return;
    }

    renderWater(heights);
});

// Initial render
renderWater([0,4,0,0,0,6,0,6,4,0]);
