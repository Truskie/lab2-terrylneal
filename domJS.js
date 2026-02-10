const titleDOM = document.getElementById('title');

if (titleDOM) {
    console.log('Title: ');
    console.log(titleDOM);
} else {
    console.error('Title element missing');
}
const paragraph = document.querySelector('.info');

if (paragraph) {
    console.log('First paragraph:');
    console.log(paragraph);
} else {
    console.error('Paragraph missing');
}

const actionButtons = document.querySelectorAll('.action-btn');

if (actionButtons.length > 0) {
    console.log(`Found ${actionButtons.length} buttons:`);
    actionButtons.forEach((btn, index) => {
        console.log(`Button ${index + 1}:`, btn);
    });
} else {
    console.error('No buttons found');
}

const specialButton = document.getElementById('special-btn');
if (specialButton) {
    console.log('Special button: ');
    console.log(specialButton);
} else {
    console.error('Special button is missing');
}