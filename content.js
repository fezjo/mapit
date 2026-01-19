let selectedText = "";

// Listen for mouse up to detect text selection
document.addEventListener('mouseup', function(e) {
    let selection = window.getSelection().toString().trim();
    
    // Remove existing button if it exists
    const oldBtn = document.getElementById('map-search-btn');
    if (oldBtn) oldBtn.remove();

    if (selection.length > 0) {
        selectedText = selection;
        createButton(e.pageX, e.pageY);
    }
});

function createButton(x, y) {
    const btn = document.createElement('button');
    btn.id = 'map-search-btn';
    btn.innerText = '📍 Map It';
    btn.style.left = `${x + 10}px`;
    btn.style.top = `${y + 10}px`;
    
    // Prevent the click from being swallowed by the page
    btn.onmousedown = (e) => {
        e.preventDefault();
        e.stopPropagation();
        showMapFrame(selectedText);
        btn.remove();
    };
    
    document.body.appendChild(btn);
}

function showMapFrame(query) {
    const oldFrame = document.getElementById('map-frame-container');
    if (oldFrame) oldFrame.remove();

    const container = document.createElement('div');
    container.id = 'map-frame-container';

    const header = document.createElement('div');
    header.id = 'map-frame-header';
    header.innerHTML = `<strong>Maps: ${query}</strong><button id="close-map-frame">✖</button>`;
    
    const iframe = document.createElement('iframe');
    
    /** * THE CHANGE: 
     * added "&z=13" for a wider neighborhood view.
     * Change 13 to a lower number (like 10) to zoom out even more.
     */
    const zoomLevel = 13;
    iframe.src = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=${zoomLevel}&output=embed`;

    container.appendChild(header);
    container.appendChild(iframe);
    document.body.appendChild(container);

    document.getElementById('close-map-frame').onclick = () => container.remove();
}

// Close map if clicking elsewhere
document.addEventListener('mousedown', function(e) {
    const container = document.getElementById('map-frame-container');
    if (container && !container.contains(e.target) && e.target.id !== 'map-search-btn') {
        container.remove();
    }
});
