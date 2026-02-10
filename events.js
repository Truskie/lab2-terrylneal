const paragraphs = document.querySelectorAll('.paragraph');
const firstParagraph = document.querySelector('.paragraph');
const highlightBtn = document.getElementById('highlight-btn');
const clearBtn = document.getElementById('clear-btn');
const toggleBtn = document.getElementById('toggle-btn');

if (!paragraphs || paragraphs.length === 0) {
    console.error('No paragraphs found');
} else {
    console.log(`Found ${paragraphs.length} paragraph(s)`);
}

if (!firstParagraph) {
    console.error('First paragraph not found');
} else {
    console.log('First paragraph found');
}

if (!highlightBtn) {
    console.error('Highlight button not found');
}

if (!clearBtn) {
    console.error('Clear button not found');
}

if (!toggleBtn) {
    console.error('Toggle button not found');
}

function showStatus(message, type = 'success') {
    const existingStatus = document.querySelector('.status');
    if (existingStatus) {
        existingStatus.remove();
    }
    
    const statusDiv = document.createElement('div');
    statusDiv.className = `status ${type}`;
    statusDiv.textContent = message;
    
    const buttonContainer = document.querySelector('.button-container');
    if (buttonContainer) {
        buttonContainer.after(statusDiv);
        
        setTimeout(() => {
            statusDiv.remove();
        }, 3000);
    }
}

if (highlightBtn && paragraphs.length > 0) {
    highlightBtn.addEventListener('click', () => {
        console.log('Highlighting all paragraphs');
        paragraphs.forEach(p => {
		p.classList.add('highlight');
        });
    });
}

if (clearBtn && paragraphs.length > 0) {
    clearBtn.addEventListener('click', () => {
        console.log('Clearing all highlights');
        
       paragraphs.forEach(p => {
            p.classList.remove('highlight');
        });
    });
}

if (toggleBtn && firstParagraph) {
    toggleBtn.addEventListener('click', () => {
        console.log('Toggling first paragraph highlight');
        
        const wasHighlighted = firstParagraph.classList.toggle('highlight');
    });
}
