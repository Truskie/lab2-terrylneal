const boxes = document.querySelectorAll('.box');

const redBtn = document.getElementById('btn-red');
const blueBtn = document.getElementById('btn-blue');
const greenBtn = document.getElementById('btn-green');
const resetBtn = document.getElementById('reset-btn');

if (!boxes || boxes.length === 0) {
    console.error('No elements found');
} else {
    console.log(`Found ${boxes.length} boxes`);
}

const buttons = [
    { element: redBtn, name: 'btn-red', found: !!redBtn },
    { element: blueBtn, name: 'btn-blue', found: !!blueBtn },
    { element: greenBtn, name: 'btn-green', found: !!greenBtn },
    { element: resetBtn, name: 'reset-btn', found: !!resetBtn }
];

buttons.forEach(btn => {
    if (!btn.found) {
        console.error(`Button with id="${btn.name}" not found`);
    }
});

function changeAllColors(color) {
   boxes.forEach(box => {
        box.style.backgroundColor = color;
    });
}

if (redBtn && boxes.length > 0) {
   redBtn.addEventListener('click', () => {
        console.log('Changing everything to red');
        changeAllColors('red');
    });
}

if (blueBtn && boxes.length > 0) {
   blueBtn.addEventListener('click', () => {
        console.log('Changing everything to blue');
        changeAllColors('blue');
    });
}

if (greenBtn && boxes.length > 0) {
   greenBtn.addEventListener('click', () => {
        console.log('Changing everything to green');
        changeAllColors('green');
    });
}

if (resetBtn && boxes.length > 0) {
   resetBtn.addEventListener('click', () => {
        console.log('Resetting all boxes to gray');
        changeAllColors('lightgray');
    });
}