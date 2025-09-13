const grid = document.createElement("div");
const container = document.querySelector("#container");
const resetButton = document.querySelector("#resetGrid");
const enterButton = document.querySelector("#enterGrid");
let gridSize = document.querySelector("#gridNumber");

enterButton.addEventListener("click", getGridSize);
resetButton.addEventListener("click", resetGrid);

resetGrid();

function getGridSize(){
    const sizeNumber = parseInt(gridSize.value);
    
    if(isNaN(sizeNumber) || sizeNumber >= 100){
        gridNumber.value = "";

        return alert("Only accept natural number (1, 2, 3, ...) dan max size is 100!");   
    }

    makeGrid(sizeNumber);
}

function resetGrid(){
    gridNumber.value = "";
    
    while (container.firstChild) {
        container.removeChild(container.lastChild);
    }

    makeGrid(16);
}

function makeGrid(value){
    while (container.firstChild) {
        container.removeChild(container.lastChild);
    }

    const gridSize = value ** 2;
    const gridWidth = 100 / value;

    grid.classList.add("grid");
    grid.style.width = gridWidth + '%';
    grid.style.height = gridWidth + '%';

    for(i = 0; i < gridSize; i++){
        container.appendChild(grid.cloneNode(true));
    }

    const allGrid = document.querySelectorAll(".grid");
    
    allGrid.forEach((grid) => {
        grid.addEventListener('pointerover', applyRandomColor);
    });
}

function getRandomColor(){
    const r = Math.floor(Math.random() * 256); // 0-255 for Red
    const g = Math.floor(Math.random() * 256); // 0-255 for Green
    const b = Math.floor(Math.random() * 256); // 0-255 for Blue
    return `rgb(${r}, ${g}, ${b})`;
}

function applyRandomColor(){
    this.style.backgroundColor = getRandomColor();
}