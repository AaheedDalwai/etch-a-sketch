let container = document.querySelector("#container");


function generateGrid(n){
    clearGrid();
    for (let i = 0; i < n; i++){
        let row = document.createElement("div");
        row.classList.add("row");
        container.appendChild(row);
        for (let j = 0; j < n; j++){
            let square = document.createElement("div");
            square.classList.add("square");
            row.appendChild(square);
        }
    }
    resetSquares();
}

function clearGrid() {
    let rows = document.querySelectorAll(".row");
    rows.forEach(row => container.removeChild(row));
}

function resetSquares() {
    let squares = document.querySelectorAll(".square");

    squares.forEach(square => {
        square.addEventListener('mouseenter', (event) => {
            event.currentTarget.style.backgroundColor = randomColor();
            event.currentTarget.style.opacity = String(Number(event.currentTarget.style.opacity) + 0.1) ;
        });
    });
}

function randomColor() {
    let randomRed = Math.floor(Math.random() * 256);
    let randomGreen = Math.floor(Math.random() * 256);
    let randomBlue = Math.floor(Math.random() * 256);
    return 'rgb(' + randomRed + ',' + randomGreen + ',' + randomBlue + ')';
}

setLength = document.querySelector("#set");
setLength.addEventListener('click', () => {
    let length = 0;
    while (true){
        length = prompt("Enter number of boxes per row: ");
        if (!(length > 0 && length <= 100)) {
            alert('Please enter a number between 0 and 100');
        }
        else break;
    }
    generateGrid(length);
});

generateGrid(16);
