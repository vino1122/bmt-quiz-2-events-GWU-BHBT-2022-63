// Events data
const events = [
  { 
    title: "Opening Keynote: The Future of AI", 
    type: "Keynote", 
    date: "2025-11-20T09:00:00", 
    description: "Join us for an inspiring opening keynote exploring the transformative power of artificial intelligence and its impact on our future.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=400&fit=crop"
  },
  { 
    title: "Advanced JavaScript Workshop", 
    type: "Workshop", 
    date: "2025-11-20T10:30:00", 
    description: "Deep dive into modern JavaScript features, async patterns, and performance optimization techniques.",
    image: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?w=800&h=400&fit=crop"
  },
  { 
    title: "Building Scalable Microservices", 
    type: "Talk", 
    date: "2025-11-20T13:00:00", 
    description: "Learn best practices for designing and implementing microservices architecture at scale.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop"
  },
  { 
    title: "Panel: Ethics in Tech", 
    type: "Panel", 
    date: "2025-11-20T15:30:00", 
    description: "Industry leaders discuss the ethical implications of emerging technologies and responsible innovation.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=400&fit=crop"
  },
  { 
    title: "Cloud Native Development", 
    type: "Talk", 
    date: "2025-11-21T09:00:00", 
    description: "Explore cloud-native patterns, containerization, and modern deployment strategies.",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=400&fit=crop"
  },
  { 
    title: "React Performance Workshop", 
    type: "Workshop", 
    date: "2025-11-21T11:00:00", 
    description: "Master React performance optimization, memo patterns, and rendering strategies.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop"
  },
  { 
    title: "Networking Social Hour", 
    type: "Social", 
    date: "2025-11-21T17:00:00", 
    description: "Connect with fellow developers, share ideas, and build lasting professional relationships.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=400&fit=crop"
  },
  { 
    title: "Machine Learning in Production", 
    type: "Talk", 
    date: "2025-11-22T09:30:00", 
    description: "Real-world strategies for deploying and maintaining ML models in production environments.",
    image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800&h=400&fit=crop"
  },
  { 
    title: "Closing Keynote: Innovation Ahead", 
    type: "Keynote", 
    date: "2025-11-22T16:00:00", 
    description: "A visionary closing address on the future of technology and innovation in the next decade.",
    image: "https://images.unsplash.com/photo-1478358161113-b0e11994a36b?w=800&h=400&fit=crop"
  }
];

// State
let currentFilter = 'All';
let searchQuery = '';

// Dark mode
const darkModeToggle = document.getElementById('dark-mode-toggle');
const html = document.documentElement;

// Check for saved theme or OS preference
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    html.classList.add('dark');
    darkModeToggle.textContent = '☀️';
}

darkModeToggle.addEventListener('click', () => {
    html.classList.toggle('dark');
    const isDark = html.classList.contains('dark');
    darkModeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// Highlight text
function highlightText(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Format time
function formatTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Calculate countdown
function calculateCountdown(dateString) {
    const eventDate = new Date(dateString);
    const now = new Date();
    const difference = eventDate.getTime() - now.getTime();

    if (difference < 0) {
        return { ended: true, text: '⏱️ Event has ended' };
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / 1000 / 60) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    let text;
    if (days > 0) {
        text = `⏰ Starting in: ${days}d ${hours}h ${minutes}m ${seconds}s`;
    } else if (hours > 0) {
        text = `⏰ Starting in: ${hours}h ${minutes}m ${seconds}s`;
    } else {
        text = `⏰ Starting in: ${minutes}m ${seconds}s`;
    }

    return { ended: false, text };
}

// Add to Google Calendar
function addToGoogleCalendar(event) {
    const eventDate = new Date(event.date);
    const endDate = new Date(eventDate.getTime() + 60 * 60 * 1000);
    
    const formatForCalendar = (date) => {
        return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };
    
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&details=${encodeURIComponent(event.description)}&dates=${formatForCalendar(eventDate)}/${formatForCalendar(endDate)}`;
    
    window.open(url, '_blank');
}

// Create event card
function createEventCard(event) {
    const card = document.createElement('div');
    card.className = 'event-card';
    card.dataset.type = event.type;

    const countdown = calculateCountdown(event.date);
    const badgeClass = `badge-${event.type.toLowerCase()}`;

    card.innerHTML = `
        <div class="event-image-container">
            <img src="${event.image}" alt="${event.title}" class="event-image">
            <span class="event-badge ${badgeClass}">${event.type}</span>
        </div>
        <div class="event-content">
            <h2 class="event-title">${highlightText(event.title, searchQuery)}</h2>
            <div class="event-meta">
                📅 ${formatDate(event.date)}
            </div>
            <div class="event-meta">
                🕐 ${formatTime(event.date)}
            </div>
            <p class="event-description">${highlightText(event.description, searchQuery)}</p>
            <div class="countdown-box ${countdown.ended ? 'countdown-ended' : 'countdown-active'}" data-date="${event.date}">
                ${countdown.text}
            </div>
            <button class="calendar-btn" ${countdown.ended ? 'disabled' : ''}>
                📅 Add to Calendar
            </button>
        </div>
    `;

    const btn = card.querySelector('.calendar-btn');
    if (!countdown.ended) {
        btn.addEventListener('click', () => addToGoogleCalendar(event));
    }

    return card;
}

// Render events
function renderEvents() {
    const container = document.getElementById('event-container');
    container.innerHTML = '';

    const filteredEvents = events.filter(event => {
        const matchesFilter = currentFilter === 'All' || event.type === currentFilter;
        const matchesSearch = !searchQuery || 
            event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            event.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    filteredEvents.forEach(event => {
        container.appendChild(createEventCard(event));
    });

    if (filteredEvents.length === 0) {
        container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--muted-foreground); padding: 3rem;">No events found matching your criteria.</p>';
    }
}

// Update countdowns
function updateCountdowns() {
    document.querySelectorAll('.countdown-box').forEach(box => {
        const date = box.dataset.date;
        const countdown = calculateCountdown(date);
        box.textContent = countdown.text;
        box.className = `countdown-box ${countdown.ended ? 'countdown-ended' : 'countdown-active'}`;
        
        if (countdown.ended) {
            const card = box.closest('.event-card');
            const btn = card.querySelector('.calendar-btn');
            btn.disabled = true;
        }
    });
}

// Filter buttons
document.getElementById('filter-buttons').addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        currentFilter = e.target.dataset.filter;
        renderEvents();
    }
});

// Search
document.getElementById('search-bar').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderEvents();
});

// Initialize
renderEvents();
setInterval(updateCountdowns, 1000);

// Service Worker for PWA
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
}
