// =============================================
// NAVII - Travel Planning App JavaScript
// =============================================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    initCategoryFilters();
    initAddToPlanButtons();
    initModal();
    initDayTabs();
    initRemoveButtons();
    initNavigation();
}

// =============================================
// CATEGORY FILTERS
// =============================================
function initCategoryFilters() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            categoryBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            // Add a subtle animation to experience cards
            const cards = document.querySelectorAll('.experience-card');
            cards.forEach((card, index) => {
                card.style.animation = 'none';
                card.offsetHeight; // Trigger reflow
                card.style.animation = `fadeInUp 0.5s ease forwards ${index * 0.1}s`;
            });
        });
    });
}

// =============================================
// ADD TO PLAN FUNCTIONALITY
// =============================================
function initAddToPlanButtons() {
    const addBtns = document.querySelectorAll('.add-to-plan-btn');
    
    addBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = btn.closest('.experience-card');
            const placeName = card.dataset.place;
            openModal(placeName);
        });
    });
}

// =============================================
// MODAL FUNCTIONALITY
// =============================================
function initModal() {
    const modal = document.getElementById('add-modal');
    const closeBtn = document.getElementById('modal-close');
    const cancelBtn = document.getElementById('modal-cancel');
    const confirmBtn = document.getElementById('modal-confirm');
    const backdrop = modal.querySelector('.modal-backdrop');
    
    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', closeModal);
    
    confirmBtn.addEventListener('click', () => {
        const placeName = document.getElementById('modal-place-name').textContent;
        addToItinerary(placeName);
        closeModal();
        showToast();
    });
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

function openModal(placeName) {
    const modal = document.getElementById('add-modal');
    const placeNameEl = document.getElementById('modal-place-name');
    
    placeNameEl.textContent = placeName;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('add-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// =============================================
// ITINERARY MANAGEMENT
// =============================================
function addToItinerary(placeName) {
    const itineraryList = document.getElementById('itinerary-list');
    const emptySlot = document.querySelector('.itinerary-empty-slot');
    
    // Create new itinerary item
    const newItem = document.createElement('div');
    newItem.className = 'itinerary-item';
    newItem.innerHTML = `
        <div class="item-time">4:00 PM</div>
        <div class="item-content">
            <div class="item-icon">📍</div>
            <div class="item-details">
                <h4 class="item-title">${placeName}</h4>
                <p class="item-subtitle">Added just now</p>
            </div>
            <button class="item-remove" title="Remove">×</button>
        </div>
    `;
    
    // Add animation
    newItem.style.animation = 'fadeInUp 0.3s ease forwards';
    
    // Insert before empty slot
    itineraryList.insertBefore(newItem, emptySlot);
    
    // Initialize remove button for new item
    const removeBtn = newItem.querySelector('.item-remove');
    removeBtn.addEventListener('click', () => removeItineraryItem(newItem));
    
    // Update summary
    updateSummary();
}

function removeItineraryItem(item) {
    item.style.animation = 'fadeOut 0.3s ease forwards';
    setTimeout(() => {
        item.remove();
        updateSummary();
    }, 300);
}

function initRemoveButtons() {
    const removeBtns = document.querySelectorAll('.item-remove');
    removeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.itinerary-item');
            removeItineraryItem(item);
        });
    });
}

function updateSummary() {
    const items = document.querySelectorAll('.itinerary-item');
    const statValue = document.querySelector('.summary-stat .stat-value');
    if (statValue) {
        statValue.textContent = items.length;
    }
}

// =============================================
// DAY TABS
// =============================================
function initDayTabs() {
    const dayTabs = document.querySelectorAll('.day-tab:not(.add-day)');
    const addDayTab = document.querySelector('.day-tab.add-day');
    
    dayTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            dayTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });
    
    if (addDayTab) {
        addDayTab.addEventListener('click', () => {
            const tabsContainer = document.querySelector('.day-tabs');
            const newDayNum = dayTabs.length + 1;
            
            const newTab = document.createElement('button');
            newTab.className = 'day-tab';
            newTab.textContent = `Day ${newDayNum}`;
            
            // Insert before add button
            tabsContainer.insertBefore(newTab, addDayTab);
            
            // Add click handler to new tab
            newTab.addEventListener('click', () => {
                document.querySelectorAll('.day-tab:not(.add-day)').forEach(t => t.classList.remove('active'));
                newTab.classList.add('active');
            });
            
            // Update days planned stat
            const daysPlanned = document.querySelectorAll('.summary-stat')[1];
            if (daysPlanned) {
                const statValue = daysPlanned.querySelector('.stat-value');
                statValue.textContent = newDayNum;
            }
        });
    }
}

// =============================================
// NAVIGATION
// =============================================
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

// =============================================
// TOAST NOTIFICATION
// =============================================
function showToast(message = 'Added to your itinerary!') {
    const toast = document.getElementById('toast');
    const toastMessage = toast.querySelector('.toast-message');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// =============================================
// SEARCH FUNCTIONALITY
// =============================================
const searchInput = document.querySelector('.search-input');
const searchBtn = document.querySelector('.search-btn');

if (searchInput && searchBtn) {
    searchBtn.addEventListener('click', () => {
        performSearch(searchInput.value);
    });
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch(searchInput.value);
        }
    });
}

function performSearch(query) {
    if (!query.trim()) return;
    
    // Add visual feedback
    const cards = document.querySelectorAll('.experience-card');
    cards.forEach(card => {
        card.style.opacity = '0.5';
    });
    
    setTimeout(() => {
        cards.forEach(card => {
            const placeName = card.dataset.place.toLowerCase();
            const text = card.querySelector('.experience-text').textContent.toLowerCase();
            
            if (placeName.includes(query.toLowerCase()) || text.includes(query.toLowerCase())) {
                card.style.opacity = '1';
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }, 300);
}

// =============================================
// ACTION BUTTONS (Like, Comment, Share)
// =============================================
document.querySelectorAll('.action-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const icon = this.querySelector('svg');
        
        // Check if this is a like button (heart icon)
        if (icon && this.textContent.includes('124') || this.textContent.includes('89') || this.textContent.includes('256') || this.textContent.includes('312')) {
            // Toggle liked state
            if (this.classList.contains('liked')) {
                this.classList.remove('liked');
                icon.style.fill = 'none';
                icon.style.stroke = 'currentColor';
            } else {
                this.classList.add('liked');
                icon.style.fill = 'var(--color-accent-primary)';
                icon.style.stroke = 'var(--color-accent-primary)';
                
                // Add pop animation
                icon.style.transform = 'scale(1.3)';
                setTimeout(() => {
                    icon.style.transform = 'scale(1)';
                }, 200);
            }
        }
    });
});

// =============================================
// FADE OUT ANIMATION (for removing items)
// =============================================
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(-20px);
        }
    }
`;
document.head.appendChild(style);

// =============================================
// DRAG AND DROP (Future enhancement placeholder)
// =============================================
// TODO: Implement drag and drop for itinerary items
// This would allow users to reorder their plans

console.log('🌍 Navii - Travel Planning App Initialized');

