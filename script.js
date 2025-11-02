// Data Tanaman dengan SVG
const PLANTS_DATA = {
    // Level 1 - Tanaman Dasar
    'bunga_merah': {
        name: 'Bunga Merah',
        svg: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="15" fill="#ff6b6b"/><circle cx="35" cy="35" r="10" fill="#ff8787"/><circle cx="65" cy="35" r="10" fill="#ff8787"/><circle cx="35" cy="65" r="10" fill="#ff8787"/><circle cx="65" cy="65" r="10" fill="#ff8787"/><circle cx="50" cy="50" r="8" fill="#ffd93d"/></svg>',
        level: 1,
        category: 'bunga'
    },
    'bunga_kuning': {
        name: 'Bunga Kuning',
        svg: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="15" fill="#ffd93d"/><circle cx="35" cy="35" r="10" fill="#ffed4e"/><circle cx="65" cy="35" r="10" fill="#ffed4e"/><circle cx="35" cy="65" r="10" fill="#ffed4e"/><circle cx="65" cy="65" r="10" fill="#ffed4e"/><circle cx="50" cy="50" r="8" fill="#6bcf7f"/></svg>',
        level: 1,
        category: 'bunga'
    },
    'bunga_ungu': {
        name: 'Bunga Ungu',
        svg: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="15" fill="#a855f7"/><circle cx="35" cy="35" r="10" fill="#c084fc"/><circle cx="65" cy="35" r="10" fill="#c084fc"/><circle cx="35" cy="65" r="10" fill="#c084fc"/><circle cx="65" cy="65" r="10" fill="#c084fc"/><circle cx="50" cy="50" r="8" fill="#ffd93d"/></svg>',
        level: 1,
        category: 'bunga'
    },
    'rumput_hijau': {
        name: 'Rumput Hijau',
        svg: '<svg viewBox="0 0 100 100"><path d="M30 80 Q35 40 40 80" stroke="#22c55e" stroke-width="4" fill="none"/><path d="M45 80 Q50 35 55 80" stroke="#16a34a" stroke-width="4" fill="none"/><path d="M60 80 Q65 40 70 80" stroke="#22c55e" stroke-width="4" fill="none"/></svg>',
        level: 1,
        category: 'rumput'
    },
    'pohon_kecil': {
        name: 'Pohon Kecil',
        svg: '<svg viewBox="0 0 100 100"><rect x="45" y="60" width="10" height="25" fill="#92400e"/><circle cx="50" cy="45" r="20" fill="#16a34a"/><circle cx="40" cy="50" r="15" fill="#22c55e"/><circle cx="60" cy="50" r="15" fill="#22c55e"/></svg>',
        level: 1,
        category: 'pohon'
    },
    'kaktus_mini': {
        name: 'Kaktus Mini',
        svg: '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="60" rx="15" ry="25" fill="#16a34a"/><ellipse cx="35" cy="50" rx="8" ry="12" fill="#22c55e"/><ellipse cx="65" cy="55" rx="8" ry="10" fill="#22c55e"/><circle cx="45" cy="50" r="2" fill="#fbbf24"/><circle cx="55" cy="55" r="2" fill="#fbbf24"/></svg>',
        level: 1,
        category: 'kaktus'
    },
    'biji': {
        name: 'Biji',
        svg: '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="12" ry="8" fill="#92400e"/><ellipse cx="50" cy="50" rx="8" ry="5" fill="#78350f"/></svg>',
        level: 1,
        category: 'biji'
    },
    'akar': {
        name: 'Akar',
        svg: '<svg viewBox="0 0 100 100"><path d="M50 30 L50 70 M50 50 L30 65 M50 50 L70 65 M50 60 L35 75 M50 60 L65 75" stroke="#92400e" stroke-width="3" fill="none"/></svg>',
        level: 1,
        category: 'akar'
    },
    'daun': {
        name: 'Daun',
        svg: '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="20" ry="12" fill="#22c55e" transform="rotate(30 50 50)"/><line x1="50" y1="50" x2="50" y2="70" stroke="#16a34a" stroke-width="2"/></svg>',
        level: 1,
        category: 'daun'
    },
    'batang': {
        name: 'Batang',
        svg: '<svg viewBox="0 0 100 100"><rect x="45" y="20" width="10" height="60" fill="#92400e"/><rect x="43" y="20" width="14" height="5" fill="#78350f"/></svg>',
        level: 1,
        category: 'batang'
    },

    // Level 2 - Tanaman Menengah
    'bunga_besar': {
        name: 'Bunga Besar',
        svg: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="25" fill="#ff6b6b"/><circle cx="30" cy="30" r="15" fill="#ff8787"/><circle cx="70" cy="30" r="15" fill="#ff8787"/><circle cx="30" cy="70" r="15" fill="#ff8787"/><circle cx="70" cy="70" r="15" fill="#ff8787"/><circle cx="50" cy="50" r="12" fill="#ffd93d"/><circle cx="50" cy="50" r="6" fill="#f59e0b"/></svg>',
        level: 2,
        category: 'bunga'
    },
    'mawar': {
        name: 'Mawar',
        svg: '<svg viewBox="0 0 100 100"><circle cx="50" cy="45" r="20" fill="#ef4444"/><circle cx="35" cy="40" r="12" fill="#f87171"/><circle cx="65" cy="40" r="12" fill="#f87171"/><circle cx="40" cy="55" r="10" fill="#f87171"/><circle cx="60" cy="55" r="10" fill="#f87171"/><rect x="48" y="65" width="4" height="20" fill="#16a34a"/></svg>',
        level: 2,
        category: 'bunga'
    },
    'tulip': {
        name: 'Tulip',
        svg: '<svg viewBox="0 0 100 100"><path d="M50 30 Q30 50 50 70 Q70 50 50 30" fill="#fbbf24"/><rect x="48" y="70" width="4" height="15" fill="#16a34a"/><ellipse cx="35" cy="75" rx="8" ry="4" fill="#22c55e"/><ellipse cx="65" cy="75" rx="8" ry="4" fill="#22c55e"/></svg>',
        level: 2,
        category: 'bunga'
    },
    'semak': {
        name: 'Semak',
        svg: '<svg viewBox="0 0 100 100"><circle cx="40" cy="50" r="18" fill="#16a34a"/><circle cx="60" cy="50" r="18" fill="#22c55e"/><circle cx="50" cy="40" r="15" fill="#16a34a"/><circle cx="50" cy="60" r="15" fill="#22c55e"/><circle cx="35" cy="35" r="10" fill="#16a34a"/><circle cx="65" cy="35" r="10" fill="#22c55e"/><circle cx="35" cy="65" r="10" fill="#16a34a"/><circle cx="65" cy="65" r="10" fill="#22c55e"/></svg>',
        level: 2,
        category: 'semak'
    },
    'pohon_sedang': {
        name: 'Pohon Sedang',
        svg: '<svg viewBox="0 0 100 100"><rect x="42" y="55" width="16" height="30" fill="#92400e"/><circle cx="50" cy="40" r="25" fill="#16a34a"/><circle cx="35" cy="45" r="18" fill="#22c55e"/><circle cx="65" cy="45" r="18" fill="#22c55e"/><circle cx="50" cy="25" r="15" fill="#16a34a"/></svg>',
        level: 2,
        category: 'pohon'
    },
    'kaktus_besar': {
        name: 'Kaktus Besar',
        svg: '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="55" rx="20" ry="30" fill="#16a34a"/><ellipse cx="30" cy="45" rx="12" ry="18" fill="#22c55e"/><ellipse cx="70" cy="50" rx="12" ry="15" fill="#22c55e"/><circle cx="45" cy="45" r="3" fill="#fbbf24"/><circle cx="55" cy="50" r="3" fill="#fbbf24"/><circle cx="50" cy="60" r="3" fill="#fbbf24"/></svg>',
        level: 2,
        category: 'kaktus'
    },
    'tanaman_hias': {
        name: 'Tanaman Hias',
        svg: '<svg viewBox="0 0 100 100"><rect x="35" y="60" width="30" height="25" fill="#92400e"/><circle cx="50" cy="35" r="20" fill="#ec4899"/><circle cx="35" cy="40" r="15" fill="#f472b6"/><circle cx="65" cy="40" r="15" fill="#f472b6"/><circle cx="50" cy="50" r="12" fill="#f9a8d4"/></svg>',
        level: 2,
        category: 'hias'
    },
    'herbal': {
        name: 'Tanaman Herbal',
        svg: '<svg viewBox="0 0 100 100"><path d="M50 20 L50 80 M50 40 L30 55 M50 40 L70 55 M50 50 L35 65 M50 50 L65 65 M50 60 L40 75 M50 60 L60 75" stroke="#16a34a" stroke-width="3" fill="none"/><circle cx="50" cy="20" r="5" fill="#22c55e"/></svg>',
        level: 2,
        category: 'herbal'
    },
    'palem_mini': {
        name: 'Palem Mini',
        svg: '<svg viewBox="0 0 100 100"><rect x="48" y="50" width="4" height="40" fill="#92400e"/><path d="M50 50 Q30 40 20 50" stroke="#16a34a" stroke-width="3" fill="none"/><path d="M50 50 Q70 40 80 50" stroke="#16a34a" stroke-width="3" fill="none"/><path d="M50 45 Q35 35 25 45" stroke="#22c55e" stroke-width="3" fill="none"/><path d="M50 45 Q65 35 75 45" stroke="#22c55e" stroke-width="3" fill="none"/></svg>',
        level: 2,
        category: 'palem'
    },
    'bambu_kecil': {
        name: 'Bambu Kecil',
        svg: '<svg viewBox="0 0 100 100"><rect x="45" y="20" width="10" height="70" fill="#16a34a"/><line x1="45" y1="35" x2="55" y2="35" stroke="#22c55e" stroke-width="2"/><line x1="45" y1="50" x2="55" y2="50" stroke="#22c55e" stroke-width="2"/><line x1="45" y1="65" x2="55" y2="65" stroke="#22c55e" stroke-width="2"/><ellipse cx="50" cy="15" rx="8" ry="5" fill="#22c55e"/></svg>',
        level: 2,
        category: 'bambu'
    },

    // Level 3 - Tanaman Lanjut
    'bunga_raksasa': {
        name: 'Bunga Raksasa',
        svg: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="35" fill="#ff6b6b"/><circle cx="25" cy="25" r="20" fill="#ff8787"/><circle cx="75" cy="25" r="20" fill="#ff8787"/><circle cx="25" cy="75" r="20" fill="#ff8787"/><circle cx="75" cy="75" r="20" fill="#ff8787"/><circle cx="50" cy="50" r="18" fill="#ffd93d"/><circle cx="50" cy="50" r="10" fill="#f59e0b"/><circle cx="50" cy="50" r="5" fill="#dc2626"/></svg>',
        level: 3,
        category: 'bunga'
    },
    'pohon_besar': {
        name: 'Pohon Besar',
        svg: '<svg viewBox="0 0 100 100"><rect x="40" y="50" width="20" height="40" fill="#92400e"/><circle cx="50" cy="30" r="30" fill="#16a34a"/><circle cx="30" cy="35" r="22" fill="#22c55e"/><circle cx="70" cy="35" r="22" fill="#22c55e"/><circle cx="50" cy="15" r="18" fill="#16a34a"/><circle cx="35" cy="20" r="15" fill="#22c55e"/><circle cx="65" cy="20" r="15" fill="#22c55e"/></svg>',
        level: 3,
        category: 'pohon'
    },
    'pohon_kaktus': {
        name: 'Pohon Kaktus',
        svg: '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="25" ry="35" fill="#16a34a"/><ellipse cx="25" cy="40" rx="15" ry="22" fill="#22c55e"/><ellipse cx="75" cy="45" rx="15" ry="18" fill="#22c55e"/><circle cx="40" cy="40" r="4" fill="#fbbf24"/><circle cx="60" cy="45" r="4" fill="#fbbf24"/><circle cx="50" cy="55" r="4" fill="#fbbf24"/><circle cx="35" cy="50" r="4" fill="#fbbf24"/><circle cx="65" cy="50" r="4" fill="#fbbf24"/></svg>',
        level: 3,
        category: 'kaktus'
    },
    'taman_bunga': {
        name: 'Taman Bunga',
        svg: '<svg viewBox="0 0 100 100"><circle cx="30" cy="40" r="12" fill="#ff6b6b"/><circle cx="70" cy="40" r="12" fill="#ffd93d"/><circle cx="50" cy="50" r="12" fill="#a855f7"/><circle cx="30" cy="60" r="12" fill="#3b82f6"/><circle cx="70" cy="60" r="12" fill="#ef4444"/><circle cx="50" cy="70" r="12" fill="#10b981"/><rect x="20" y="80" width="60" height="10" fill="#16a34a"/></svg>',
        level: 3,
        category: 'taman'
    },
    'hutan_kecil': {
        name: 'Hutan Kecil',
        svg: '<svg viewBox="0 0 100 100"><rect x="35" y="60" width="30" height="30" fill="#92400e"/><circle cx="50" cy="35" r="25" fill="#16a34a"/><circle cx="30" cy="40" r="18" fill="#22c55e"/><circle cx="70" cy="40" r="18" fill="#22c55e"/><circle cx="50" cy="20" r="15" fill="#16a34a"/><circle cx="25" cy="30" r="12" fill="#22c55e"/><circle cx="75" cy="30" r="12" fill="#22c55e"/></svg>',
        level: 3,
        category: 'hutan'
    },
    'kebun_buah': {
        name: 'Kebun Buah',
        svg: '<svg viewBox="0 0 100 100"><rect x="20" y="70" width="60" height="20" fill="#92400e"/><circle cx="35" cy="50" r="15" fill="#ef4444"/><circle cx="65" cy="50" r="15" fill="#fbbf24"/><circle cx="50" cy="45" r="12" fill="#a855f7"/><circle cx="30" cy="60" r="10" fill="#3b82f6"/><circle cx="70" cy="60" r="10" fill="#10b981"/><circle cx="50" cy="65" r="10" fill="#f59e0b"/></svg>',
        level: 3,
        category: 'kebun'
    },
    'tanaman_langka': {
        name: 'Tanaman Langka',
        svg: '<svg viewBox="0 0 100 100"><circle cx="50" cy="40" r="20" fill="#a855f7"/><circle cx="35" cy="45" r="15" fill="#c084fc"/><circle cx="65" cy="45" r="15" fill="#c084fc"/><circle cx="50" cy="50" r="12" fill="#e9d5ff"/><circle cx="50" cy="50" r="6" fill="#fbbf24"/><rect x="48" y="60" width="4" height="25" fill="#92400e"/><ellipse cx="35" cy="70" rx="10" ry="5" fill="#16a34a"/><ellipse cx="65" cy="70" rx="10" ry="5" fill="#16a34a"/></svg>',
        level: 3,
        category: 'langka'
    },
    'pohon_ajaib': {
        name: 'Pohon Ajaib',
        svg: '<svg viewBox="0 0 100 100"><rect x="40" y="45" width="20" height="45" fill="#92400e"/><circle cx="50" cy="25" r="30" fill="#fbbf24"/><circle cx="30" cy="30" r="20" fill="#f59e0b"/><circle cx="70" cy="30" r="20" fill="#f59e0b"/><circle cx="50" cy="10" r="15" fill="#fbbf24"/><circle cx="35" cy="15" r="12" fill="#f59e0b"/><circle cx="65" cy="15" r="12" fill="#f59e0b"/><circle cx="50" cy="25" r="8" fill="#dc2626"/></svg>',
        level: 3,
        category: 'ajaib'
    },
    'taman_eden': {
        name: 'Taman Eden',
        svg: '<svg viewBox="0 0 100 100"><rect x="15" y="75" width="70" height="15" fill="#16a34a"/><circle cx="25" cy="35" r="15" fill="#ff6b6b"/><circle cx="75" cy="35" r="15" fill="#ffd93d"/><circle cx="50" cy="40" r="15" fill="#a855f7"/><circle cx="35" cy="55" r="12" fill="#3b82f6"/><circle cx="65" cy="55" r="12" fill="#ef4444"/><circle cx="50" cy="60" r="12" fill="#10b981"/><circle cx="30" cy="45" r="10" fill="#fbbf24"/><circle cx="70" cy="45" r="10" fill="#f59e0b"/><circle cx="50" cy="25" r="10" fill="#ec4899"/></svg>',
        level: 3,
        category: 'eden'
    },
    'pohon_kehidupan': {
        name: 'Pohon Kehidupan',
        svg: '<svg viewBox="0 0 100 100"><rect x="35" y="40" width="30" height="50" fill="#92400e"/><circle cx="50" cy="20" r="35" fill="#10b981"/><circle cx="25" cy="25" r="25" fill="#16a34a"/><circle cx="75" cy="25" r="25" fill="#16a34a"/><circle cx="50" cy="5" r="20" fill="#10b981"/><circle cx="20" cy="15" r="15" fill="#16a34a"/><circle cx="80" cy="15" r="15" fill="#16a34a"/><circle cx="50" cy="20" r="12" fill="#fbbf24"/><circle cx="50" cy="20" r="6" fill="#f59e0b"/></svg>',
        level: 3,
        category: 'kehidupan'
    }
};

// Kombinasi Tanaman
const COMBINATIONS = {
    // Level 1 -> Level 2
    'bunga_merah+bunga_merah': 'bunga_besar',
    'bunga_kuning+bunga_kuning': 'mawar',
    'bunga_ungu+bunga_ungu': 'tulip',
    'rumput_hijau+rumput_hijau': 'semak',
    'pohon_kecil+pohon_kecil': 'pohon_sedang',
    'kaktus_mini+kaktus_mini': 'kaktus_besar',
    'biji+biji': 'tanaman_hias',
    'akar+akar': 'herbal',
    'daun+daun': 'palem_mini',
    'batang+batang': 'bambu_kecil',
    
    // Cross combinations Level 1
    'bunga_merah+rumput_hijau': 'tanaman_hias',
    'bunga_kuning+pohon_kecil': 'palem_mini',
    'bunga_ungu+kaktus_mini': 'kaktus_besar',
    'rumput_hijau+biji': 'herbal',
    'pohon_kecil+daun': 'bambu_kecil',
    'kaktus_mini+batang': 'kaktus_besar',
    
    // Level 2 -> Level 3
    'bunga_besar+bunga_besar': 'bunga_raksasa',
    'mawar+mawar': 'bunga_raksasa',
    'tulip+tulip': 'bunga_raksasa',
    'semak+semak': 'hutan_kecil',
    'pohon_sedang+pohon_sedang': 'pohon_besar',
    'kaktus_besar+kaktus_besar': 'pohon_kaktus',
    'tanaman_hias+tanaman_hias': 'taman_bunga',
    'herbal+herbal': 'kebun_buah',
    'palem_mini+palem_mini': 'pohon_besar',
    'bambu_kecil+bambu_kecil': 'hutan_kecil',
    
    // Cross combinations Level 2
    'bunga_besar+mawar': 'taman_bunga',
    'bunga_besar+tulip': 'taman_bunga',
    'mawar+tulip': 'taman_bunga',
    'semak+pohon_sedang': 'hutan_kecil',
    'pohon_sedang+kaktus_besar': 'pohon_ajaib',
    'tanaman_hias+herbal': 'kebun_buah',
    'palem_mini+bambu_kecil': 'pohon_besar',
    
    // Level 3 combinations (rare)
    'bunga_raksasa+pohon_besar': 'taman_eden',
    'pohon_kaktus+hutan_kecil': 'pohon_ajaib',
    'taman_bunga+kebun_buah': 'taman_eden',
    'pohon_ajaib+tanaman_langka': 'pohon_kehidupan',
    'taman_eden+pohon_kehidupan': 'pohon_kehidupan'
};

// Game State
let gameState = {
    score: 0,
    inventory: [],
    boardSlots: Array(16).fill(null),
    draggedPlant: null,
    draggedFrom: null
};

// Initialize Game
function initGame() {
    loadInventory();
    setupEventListeners();
    updateScore();
    renderBoard();
}

// Load initial inventory
function loadInventory() {
    const inventory = document.getElementById('inventory');
    inventory.innerHTML = '';
    
    // Add starter plants
    const starterPlants = ['bunga_merah', 'bunga_kuning', 'rumput_hijau', 'pohon_kecil', 'biji'];
    
    starterPlants.forEach(plantId => {
        const plant = createPlantElement(plantId);
        inventory.appendChild(plant);
        gameState.inventory.push(plantId);
    });
}

// Create plant element
function createPlantElement(plantId, quantity = 1) {
    const plant = PLANTS_DATA[plantId];
    if (!plant) return null;
    
    const template = document.getElementById('plantTemplate');
    const clone = template.content.cloneNode(true);
    
    const plantItem = clone.querySelector('.plant-item');
    plantItem.dataset.plantId = plantId;
    plantItem.dataset.quantity = quantity;
    
    const visual = clone.querySelector('.plant-visual');
    visual.innerHTML = plant.svg;
    
    const name = clone.querySelector('.plant-name');
    name.textContent = quantity > 1 ? `${plant.name} x${quantity}` : plant.name;
    
    return clone;
}

// Setup event listeners
function setupEventListeners() {
    // Drag and drop events
    document.addEventListener('dragstart', handleDragStart);
    document.addEventListener('dragover', handleDragOver);
    document.addEventListener('drop', handleDrop);
    document.addEventListener('dragend', handleDragEnd);
    
    // Touch events for mobile
    document.addEventListener('touchstart', handleTouchStart, {passive: false});
    document.addEventListener('touchmove', handleTouchMove, {passive: false});
    document.addEventListener('touchend', handleTouchEnd);
    
    // Button events
    document.getElementById('resetBtn').addEventListener('click', resetGame);
    document.getElementById('helpBtn').addEventListener('click', showHelp);
    document.getElementById('closeModal').addEventListener('click', hideHelp);
    
    // Close modal on outside click
    document.getElementById('helpModal').addEventListener('click', function(e) {
        if (e.target === this) hideHelp();
    });
}

// Drag and Drop handlers
function handleDragStart(e) {
    if (!e.target.classList.contains('plant-item')) return;
    
    gameState.draggedPlant = e.target.dataset.plantId;
    gameState.draggedFrom = e.target.parentElement;
    
    e.target.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', e.target.innerHTML);
}

function handleDragOver(e) {
    if (e.preventDefault) {
        e.preventDefault();
    }
    
    e.dataTransfer.dropEffect = 'move';
    
    const slot = e.target.closest('.grid-slot');
    if (slot) {
        slot.classList.add('drag-over');
    }
    
    return false;
}

function handleDrop(e) {
    if (e.stopPropagation) {
        e.stopPropagation();
    }
    
    e.preventDefault();
    
    const slot = e.target.closest('.grid-slot');
    if (!slot || !gameState.draggedPlant) return;
    
    const slotIndex = parseInt(slot.dataset.slot);
    placePlantInSlot(slotIndex, gameState.draggedPlant);
    
    // Remove dragging class
    document.querySelectorAll('.dragging').forEach(el => {
        el.classList.remove('dragging');
    });
    
    document.querySelectorAll('.drag-over').forEach(el => {
        el.classList.remove('drag-over');
    });
    
    return false;
}

function handleDragEnd(e) {
    document.querySelectorAll('.dragging').forEach(el => {
        el.classList.remove('dragging');
    });
    
    document.querySelectorAll('.drag-over').forEach(el => {
        el.classList.remove('drag-over');
    });
    
    gameState.draggedPlant = null;
    gameState.draggedFrom = null;
}

// Touch event handlers for mobile
let touchItem = null;
let touchOffset = {x: 0, y: 0};

function handleTouchStart(e) {
    const touch = e.touches[0];
    const target = document.elementFromPoint(touch.clientX, touch.clientY);
    
    if (!target || !target.closest('.plant-item')) return;
    
    e.preventDefault();
    
    touchItem = target.closest('.plant-item');
    gameState.draggedPlant = touchItem.dataset.plantId;
    gameState.draggedFrom = touchItem.parentElement;
    
    const rect = touchItem.getBoundingClientRect();
    touchOffset.x = touch.clientX - rect.left;
    touchOffset.y = touch.clientY - rect.top;
    
    touchItem.style.position = 'fixed';
    touchItem.style.zIndex = '1000';
    touchItem.style.pointerEvents = 'none';
    touchItem.classList.add('dragging');
}

function handleTouchMove(e) {
    if (!touchItem) return;
    
    e.preventDefault();
    
    const touch = e.touches[0];
    touchItem.style.left = (touch.clientX - touchOffset.x) + 'px';
    touchItem.style.top = (touch.clientY - touchOffset.y) + 'px';
    
    // Highlight drop target
    const dropTarget = document.elementFromPoint(touch.clientX, touch.clientY);
    document.querySelectorAll('.drag-over').forEach(el => {
        el.classList.remove('drag-over');
    });
    
    const slot = dropTarget?.closest('.grid-slot');
    if (slot) {
        slot.classList.add('drag-over');
    }
}

function handleTouchEnd(e) {
    if (!touchItem) return;
    
    e.preventDefault();
    
    const touch = e.changedTouches[0];
    const dropTarget = document.elementFromPoint(touch.clientX, touch.clientY);
    const slot = dropTarget?.closest('.grid-slot');
    
    if (slot && gameState.draggedPlant) {
        const slotIndex = parseInt(slot.dataset.slot);
        placePlantInSlot(slotIndex, gameState.draggedPlant);
    }
    
    // Reset touch item
    touchItem.style.position = '';
    touchItem.style.zIndex = '';
    touchItem.style.pointerEvents = '';
    touchItem.style.left = '';
    touchItem.style.top = '';
    touchItem.classList.remove('dragging');
    
    document.querySelectorAll('.drag-over').forEach(el => {
        el.classList.remove('drag-over');
    });
    
    touchItem = null;
    gameState.draggedPlant = null;
    gameState.draggedFrom = null;
}

// Place plant in slot
function placePlantInSlot(slotIndex, plantId) {
    const slot = document.querySelector(`[data-slot="${slotIndex}"]`);
    if (!slot) return;
    
    const currentPlant = gameState.boardSlots[slotIndex];
    
    if (currentPlant === null) {
        // Empty slot - place plant
        gameState.boardSlots[slotIndex] = plantId;
        renderBoard();
        showSuccessMessage('Tanaman ditempatkan!');
    } else if (currentPlant === plantId) {
        // Same plant - try to combine
        const combinationKey = `${plantId}+${plantId}`;
        const newPlantId = COMBINATIONS[combinationKey];
        
        if (newPlantId) {
            gameState.boardSlots[slotIndex] = newPlantId;
            gameState.score += 10;
            updateScore();
            renderBoard();
            showSuccessMessage(`Berhasil! ${PLANTS_DATA[plantId].name} → ${PLANTS_DATA[newPlantId].name}`);
            addSparkles(slot);
        } else {
            showSuccessMessage('Tidak bisa digabungkan lagi!');
        }
    } else {
        // Different plants - try cross combination
        const combinationKey1 = `${currentPlant}+${plantId}`;
        const combinationKey2 = `${plantId}+${currentPlant}`;
        const newPlantId = COMBINATIONS[combinationKey1] || COMBINATIONS[combinationKey2];
        
        if (newPlantId) {
            gameState.boardSlots[slotIndex] = newPlantId;
            gameState.score += 15;
            updateScore();
            renderBoard();
            showSuccessMessage(`Kombinasi baru! ${PLANTS_DATA[newPlantId].name}`);
            addSparkles(slot);
        } else {
            showSuccessMessage('Tidak bisa digabungkan!');
        }
    }
}

// Render board
function renderBoard() {
    const slots = document.querySelectorAll('.grid-slot');
    
    slots.forEach((slot, index) => {
        const plantId = gameState.boardSlots[index];
        slot.innerHTML = '';
        slot.classList.remove('occupied');
        
        if (plantId) {
            const plant = createPlantElement(plantId);
            if (plant) {
                const plantItem = plant.querySelector('.plant-item');
                plantItem.draggable = true;
                slot.appendChild(plant);
                slot.classList.add('occupied');
            }
        }
    });
}

// Update score
function updateScore() {
    document.getElementById('score').textContent = gameState.score;
}

// Show success message
function showSuccessMessage(message) {
    const existingMsg = document.querySelector('.success-message');
    if (existingMsg) {
        existingMsg.remove();
    }
    
    const messageEl = document.createElement('div');
    messageEl.className = 'success-message';
    messageEl.textContent = message;
    document.body.appendChild(messageEl);
    
    setTimeout(() => {
        messageEl.remove();
    }, 2000);
}

// Add sparkles effect
function addSparkles(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 6; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.left = (rect.left + Math.random() * rect.width) + 'px';
            sparkle.style.top = (rect.top + Math.random() * rect.height) + 'px';
            document.body.appendChild(sparkle);
            
            setTimeout(() => sparkle.remove(), 1000);
        }, i * 100);
    }
}

// Reset game
function resetGame() {
    if (confirm('Apakah Anda yakin ingin memulai ulang game?')) {
        gameState.score = 0;
        gameState.boardSlots = Array(16).fill(null);
        updateScore();
        renderBoard();
        loadInventory();
        showSuccessMessage('Game direset!');
    }
}

// Show help
function showHelp() {
    document.getElementById('helpModal').style.display = 'block';
}

// Hide help
function hideHelp() {
    document.getElementById('helpModal').style.display = 'none';
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', initGame);