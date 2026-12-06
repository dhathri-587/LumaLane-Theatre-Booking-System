const API = '/api/v1/theatre-bookings';
const ADMIN_PASSWORD = 'LumaAdmin@123';

const bookingModalEl = document.getElementById('bookingModal');
const bookingModal = new bootstrap.Modal(bookingModalEl);
const movieDetailsModalEl = document.getElementById('movieDetailsModal');
const movieDetailsModal = new bootstrap.Modal(movieDetailsModalEl);
const eventModalEl = document.getElementById('eventModal');
const eventModal = new bootstrap.Modal(eventModalEl);
const adminModalEl = document.getElementById('adminModal');
const adminModal = new bootstrap.Modal(adminModalEl);
const locationModalEl = document.getElementById('locationModal');
const locationModal = new bootstrap.Modal(locationModalEl);
const ticketDetailModalEl = document.getElementById('ticketDetailModal');
const ticketDetailModal = new bootstrap.Modal(ticketDetailModalEl);

const modalBody = document.getElementById('modalBody');
const modalTitle = document.getElementById('modalTitle');

// Dedicated poster image files under /images/posters/*.jpg for every movie
const movieCatalogue = [
  {
    title: 'Kantara: Chapter 1',
    language: 'Kannada',
    genre: 'Action · Mythology · Drama',
    rating: '8.7',
    duration: '2h 38m',
    certificate: 'UA',
    cast: 'Rishab Shetty, Rukmini Vasanth, Jayaram, Gulshan Devaiah',
    desc: 'Set in the coastal forests of Tulunadu during the Kadamba dynasty, this epic prequel explores the ancient origins of Bhoota Kola traditions and the sacred bond between nature and humanity.',
    demoScene: 'Act I Preview: Deep inside the mist-covered Western Ghats, sacred drums echo through the night as a guardian awakens to defend the ancestral forest.',
    poster: '/images/posters/kantara-chapter-1.jpg'
  },
  {
    title: 'Max',
    language: 'Kannada',
    genre: 'Action · Thriller',
    rating: '7.9',
    duration: '2h 14m',
    certificate: 'UA',
    cast: 'Kichcha Sudeepa, Varalaxmi Sarathkumar, Samyuktha Hornad, Sunil',
    desc: 'Inspector Arjun Mahakshay reports back to duty after a suspension, only to face an intense twelve-hour overnight standoff when a high-profile arrest spirals out of control.',
    demoScene: 'Act I Preview: Rain lashes the police station windows at 11:45 PM as Inspector Max locks the main gate and prepares for a relentless night.',
    poster: '/images/posters/max.jpg'
  },
  {
    title: 'UI: The Movie',
    language: 'Kannada',
    genre: 'Sci-Fi · Psychological Thriller',
    rating: '8.1',
    duration: '2h 12m',
    certificate: 'UA',
    cast: 'Upendra, Reeshma Nanaiah, Murali Sharma, Sunny Leone',
    desc: 'A visionary psychological thriller set in a dystopian society where perception, power, and artificial control collide in a mind-bending narrative.',
    demoScene: 'Act I Preview: Inside a neon-lit control room, two identical minds debate who truly controls the world outside.',
    poster: '/images/posters/ui-the-movie.jpg'
  },
  {
    title: 'Bagheera',
    language: 'Kannada',
    genre: 'Action · Vigilante',
    rating: '7.8',
    duration: '2h 28m',
    certificate: 'UA',
    cast: 'Sriimurali, Rukmini Vasanth, Prakash Raj, Rangayana Raghu',
    desc: 'An honest police officer realizes the law alone cannot stop ruthless crime syndicates, leading him to don a masked vigilante persona by night.',
    demoScene: 'Act I Preview: Under the city overpass, sirens fade as a shadow leaps across the rooftops to intercept an illegal convoy.',
    poster: '/images/posters/bagheera.jpg'
  },
  {
    title: 'Stree 2',
    language: 'Hindi',
    genre: 'Comedy · Horror',
    rating: '8.0',
    duration: '2h 29m',
    certificate: 'UA',
    cast: 'Shraddha Kapoor, Rajkummar Rao, Pankaj Tripathi, Aparshakti Khurana',
    desc: 'After the events of Stree, the quiet town of Chanderi is terrorized by Sarkata, a headless entity abducting modern women—forcing Vicky and his friends to seek help from the mysterious stranger.',
    demoScene: 'Act I Preview: Midnight lanterns flicker in Chanderi lane as Rudra bhaiya reads an ancient warning scroll.',
    poster: '/images/posters/stree-2.jpg'
  },
  {
    title: 'Jawan',
    language: 'Hindi',
    genre: 'Action · Thriller',
    rating: '7.6',
    duration: '2h 49m',
    certificate: 'UA',
    cast: 'Shah Rukh Khan, Nayanthara, Vijay Sethupathi, Deepika Padukone',
    desc: 'A prison warden teams up with a squad of women inmates to expose systemic corruption and fulfill a promise made decades earlier.',
    demoScene: 'Act I Preview: A metro train halts abruptly on the Mumbai line as a bandaged voice addresses the nation over the PA system.',
    poster: '/images/posters/jawan.jpg'
  },
  {
    title: 'Chhaava',
    language: 'Hindi',
    genre: 'Historical · Action · Drama',
    rating: '8.5',
    duration: '2h 41m',
    certificate: 'UA',
    cast: 'Vicky Kaushal, Rashmika Mandanna, Akshaye Khanna',
    desc: 'A sweeping historical saga chronicling the courage, military strategy, and indomitable spirit of Chhatrapati Sambhaji Maharaj.',
    demoScene: 'Act I Preview: War horns resound across the Sahyadri forts as cavalry banners rise against the horizon.',
    poster: '/images/posters/chhaava.jpg'
  },
  {
    title: 'Spider-Man: Across the Spider-Verse',
    language: 'English',
    genre: 'Animation · Action · Adventure',
    rating: '8.6',
    duration: '2h 20m',
    certificate: 'U',
    cast: 'Shameik Moore, Hailee Steinfeld, Oscar Isaac, Jake Johnson',
    desc: 'Miles Morales catapults across the Multiverse, encountering a team of Spider-People charged with protecting its very existence when a new threat emerges.',
    demoScene: 'Act I Preview: Gwen Stacy opens a shimmering dimensional portal over Brooklyn, pulling Miles into the Spider-Society.',
    poster: '/images/posters/spider-man-spider-verse.jpg'
  },
  {
    title: 'Dune: Part Two',
    language: 'English',
    genre: 'Sci-Fi · Adventure',
    rating: '8.5',
    duration: '2h 46m',
    certificate: 'UA',
    cast: 'Timothée Chalamet, Zendaya, Rebecca Ferguson, Javier Bardem',
    desc: 'Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.',
    demoScene: 'Act I Preview: Across the golden dunes of Arrakis, sandworms rise beneath the desert horizon.',
    poster: '/images/posters/dune-part-two.jpg'
  },
  {
    title: 'Oppenheimer',
    language: 'English',
    genre: 'Drama · History',
    rating: '8.3',
    duration: '3h 00m',
    certificate: 'UA',
    cast: 'Cillian Murphy, Emily Blunt, Matt Damon, Robert Downey Jr.',
    desc: 'The gripping story of American theoretical physicist J. Robert Oppenheimer and his pivotal role in developing the first nuclear weapons.',
    demoScene: 'Act I Preview: Countdown clocks tick inside the Los Alamos bunker just seconds before the Trinity test.',
    poster: '/images/posters/oppenheimer.jpg'
  },
  {
    title: 'The Batman',
    language: 'English',
    genre: 'Crime · Mystery · Action',
    rating: '7.8',
    duration: '2h 56m',
    certificate: 'UA',
    cast: 'Robert Pattinson, Zoë Kravitz, Paul Dano, Jeffrey Wright',
    desc: 'When a sadistic killer leaves behind a trail of cryptic clues, Batman ventures into Gotham City’s underworld to uncover deep-rooted corruption.',
    demoScene: 'Act I Preview: Footsteps echo through a rain-soaked Gotham alley as the Bat-Signal illuminates the clouds.',
    poster: '/images/posters/the-batman.jpg'
  },
  {
    title: 'Amaran',
    language: 'Tamil',
    genre: 'Action · Biography · Drama',
    rating: '8.3',
    duration: '2h 47m',
    certificate: 'UA',
    cast: 'Sivakarthikeyan, Sai Pallavi, Bhuvan Arora, Rahul Bose',
    desc: 'An inspiring biographical tribute chronicling the bravery, leadership, and personal sacrifice of Major Mukund Varadarajan.',
    demoScene: 'Act I Preview: High in the snow-covered peaks, a squad prepares for a dawn rescue mission.',
    poster: '/images/posters/amaran.jpg'
  },
  {
    title: 'Manjummel Boys',
    language: 'Malayalam',
    genre: 'Adventure · Thriller',
    rating: '8.2',
    duration: '2h 15m',
    certificate: 'U',
    cast: 'Soubin Shahir, Sreenath Bhasi, Balu Varghese, Ganapathi',
    desc: 'A group of childhood friends from Kochi embark on a holiday to Kodaikanal that turns into a daring real-life rescue mission inside the Guna Caves.',
    demoScene: 'Act I Preview: Mist rolls into the restricted Guna Caves as the friends call out into the deep cavern.',
    poster: '/images/posters/manjummel-boys.jpg'
  }
];

let selectedCity = 'Mangaluru';
let step = 0;
let booking = {
  movie: '',
  language: 'Kannada',
  format: '2D',
  theatre: '',
  date: new Date().toISOString().slice(0, 10),
  time: '',
  seats: [],
  requestedSeats: 1,
  snacks: [],
  name: '',
  email: '',
  phone: ''
};

const schedulesByCity = {
  Mangaluru: [
    {
      name: 'Bharath Cinemas · Bharath Mall, Bejai',
      address: 'Bejai Main Rd, Mangaluru',
      schedules: [
        ['10:15 AM', '01:30 PM', '04:45 PM', '07:45 PM'],
        ['11:00 AM', '02:15 PM', '06:30 PM', '10:00 PM'],
        ['09:45 AM', '01:00 PM', '04:15 PM', '07:15 PM', '10:30 PM']
      ]
    },
    {
      name: 'PVR · Nexus Mall',
      address: 'Pandeshwar, Mangaluru',
      schedules: [
        ['10:45 AM', '02:00 PM', '05:30 PM', '09:00 PM'],
        ['10:00 AM', '01:15 PM', '06:15 PM', '09:45 PM'],
        ['09:30 AM', '12:45 PM', '04:00 PM', '07:30 PM', '10:45 PM']
      ]
    },
    {
      name: 'Cine Galaxy · Surathkal',
      address: 'NH-66, Surathkal, Mangaluru',
      schedules: [
        ['11:15 AM', '03:00 PM', '06:45 PM'],
        ['12:00 PM', '03:30 PM', '07:00 PM', '10:15 PM'],
        ['10:30 AM', '02:00 PM', '05:30 PM', '08:45 PM']
      ]
    }
  ],
  Udupi: [
    {
      name: 'INOX · City Centre Mall',
      address: 'Kalsanka, Udupi',
      schedules: [
        ['10:30 AM', '02:00 PM', '06:30 PM', '09:45 PM'],
        ['11:15 AM', '02:45 PM', '06:00 PM', '09:30 PM'],
        ['09:45 AM', '01:15 PM', '04:45 PM', '08:15 PM']
      ]
    },
    {
      name: 'Diana Theatre · Udupi',
      address: 'Court Road, Udupi',
      schedules: [
        ['11:00 AM', '03:00 PM', '07:00 PM'],
        ['10:30 AM', '02:30 PM', '06:30 PM'],
        ['11:30 AM', '03:30 PM', '07:30 PM', '10:15 PM']
      ]
    }
  ],
  Bengaluru: [
    {
      name: 'PVR · Orion Mall',
      address: 'Rajajinagar, Bengaluru',
      schedules: [
        ['10:00 AM', '01:15 PM', '04:30 PM', '07:45 PM', '10:45 PM'],
        ['10:30 AM', '01:45 PM', '05:00 PM', '08:15 PM'],
        ['09:15 AM', '12:30 PM', '03:45 PM', '07:00 PM', '10:15 PM']
      ]
    },
    {
      name: 'INOX · Garuda Mall',
      address: 'Magrath Road, Bengaluru',
      schedules: [
        ['10:30 AM', '02:00 PM', '06:00 PM', '09:45 PM'],
        ['11:00 AM', '02:30 PM', '06:30 PM', '10:00 PM'],
        ['09:45 AM', '01:00 PM', '04:15 PM', '07:30 PM', '10:30 PM']
      ]
    },
    {
      name: 'Cinepolis · Nexus Shantiniketan',
      address: 'Whitefield, Bengaluru',
      schedules: [
        ['11:15 AM', '02:45 PM', '06:15 PM', '09:30 PM'],
        ['10:15 AM', '01:30 PM', '05:00 PM', '08:30 PM'],
        ['09:30 AM', '12:45 PM', '04:00 PM', '07:15 PM', '10:30 PM']
      ]
    }
  ]
};

const liveEventsByCity = {
  Mangaluru: {
    comedy: [
      { title: 'Coastal Stand-Up Comedy Night', venue: 'TMA Pai Convention Centre, Mangaluru', date: 'Sat, 05 Dec · 7:00 PM', price: '₹299' },
      { title: 'Tulu & Kannada Open Mic Laugh Club', venue: 'City Centre Atrium, Mangaluru', date: 'Sun, 06 Dec · 6:30 PM', price: '₹199' },
      { title: 'Campus Comedy Unplugged', venue: 'Forum Fiza Mall, Pandeshwar', date: 'Fri, 11 Dec · 7:30 PM', price: '₹249' }
    ],
    music: [
      { title: 'Karavali Indie & Acoustic Evening', venue: 'Kadri Park Amphitheatre, Mangaluru', date: 'Sun, 06 Dec · 5:30 PM', price: '₹349' },
      { title: 'Bollywood Retro Live Band Night', venue: 'TMA Pai Hall, Mangaluru', date: 'Sat, 12 Dec · 7:00 PM', price: '₹499' },
      { title: 'Sufi & Classical Fusion Night', venue: 'Town Hall Auditorium, Mangaluru', date: 'Fri, 18 Dec · 6:45 PM', price: '₹399' }
    ],
    workshop: [
      { title: 'Mobile Filmmaking & Editing Workshop', venue: 'Bejai Cultural Studio, Mangaluru', date: 'Sat, 05 Dec · 11:00 AM', price: '₹299' },
      { title: 'Sunrise Street Photography Walk', venue: 'Panambur Beachfront, Mangaluru', date: 'Sun, 06 Dec · 6:30 AM', price: 'Free' },
      { title: 'Pottery & Terracotta Art for Beginners', venue: 'Aloysius Art Hub, Mangaluru', date: 'Sun, 13 Dec · 3:00 PM', price: '₹450' }
    ]
  },
  Udupi: {
    comedy: [
      { title: 'Udupi Weekend Comedy Showcase', venue: 'City Centre Hall, Udupi', date: 'Sat, 05 Dec · 7:00 PM', price: '₹249' },
      { title: 'Manipal Student Open Mic Night', venue: 'End Point Amphitheatre, Manipal', date: 'Sun, 06 Dec · 6:30 PM', price: '₹199' }
    ],
    music: [
      { title: 'Acoustic Sunset Sessions', venue: 'Malpe Sea Walk, Udupi', date: 'Sat, 05 Dec · 5:30 PM', price: '₹299' },
      { title: 'Carnatic & Folk Fusion Concert', venue: 'MGM Auditorium, Udupi', date: 'Sun, 13 Dec · 6:30 PM', price: '₹349' }
    ],
    workshop: [
      { title: 'Coastal Sketching & Watercolour Workshop', venue: 'Manipal Art Space, Udupi', date: 'Sun, 06 Dec · 10:30 AM', price: '₹350' },
      { title: 'Theatre Acting & Voice Modulation', venue: 'Udupi Kalakshetra', date: 'Sat, 12 Dec · 2:30 PM', price: '₹299' }
    ]
  },
  Bengaluru: {
    comedy: [
      { title: 'Indiranagar Comedy Club Special', venue: '100 Feet Rd, Indiranagar, Bengaluru', date: 'Sat, 05 Dec · 8:00 PM', price: '₹499' },
      { title: 'Kannada Stand-Up Gala', venue: 'Chowdiah Memorial Hall, Bengaluru', date: 'Sun, 06 Dec · 7:00 PM', price: '₹399' }
    ],
    music: [
      { title: 'Bengaluru Indie Rock Festival', venue: 'Palace Grounds, Bengaluru', date: 'Sat, 05 Dec · 5:00 PM', price: '₹799' },
      { title: 'Candlelight String Quartet Tribute', venue: 'Good Shepherd Auditorium, Bengaluru', date: 'Sun, 06 Dec · 7:30 PM', price: '₹699' }
    ],
    workshop: [
      { title: 'Cinema Cinematography Masterclass', venue: 'Koramangala Creative Hub, Bengaluru', date: 'Sat, 05 Dec · 11:00 AM', price: '₹599' },
      { title: 'Latte Art & Coffee Brewing Workshop', venue: 'MG Road Roastery, Bengaluru', date: 'Sun, 06 Dec · 11:30 AM', price: '₹499' }
    ]
  }
};

const snackMenu = [
  { name: 'Classic Popcorn', price: 180, emoji: '🍿' },
  { name: 'Cheese Popcorn', price: 220, emoji: '🧀' },
  { name: 'Nachos & Salsa', price: 190, emoji: '🌮' },
  { name: 'Cold Cola', price: 100, emoji: '🥤' },
  { name: 'Movie Combo', price: 320, emoji: '🎁' },
  { name: 'Chocolate Bites', price: 150, emoji: '🍫' }
];

function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function toast(message) {
  document.getElementById('toastText').textContent = message;
  bootstrap.Toast.getOrCreateInstance(document.getElementById('liveToast')).show();
}

document.addEventListener('click', e => {
  const trigger = e.target.closest('[data-scroll]');
  if (!trigger) return;
  const targetId = trigger.dataset.scroll;
  const target = document.getElementById(targetId);
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  history.replaceState(null, '', window.location.pathname + window.location.search);
});

document.getElementById('locationButton').addEventListener('click', () => {
  locationModal.show();
});

document.querySelectorAll('.city-choice').forEach(btn => {
  btn.addEventListener('click', () => {
    selectedCity = btn.dataset.city;
    document.getElementById('currentCity').textContent = selectedCity;
    document.getElementById('filterCity').textContent = selectedCity;
    locationModal.hide();
    toast(`Location updated to ${selectedCity}. Cinemas & live events updated!`);
  });
});

function getCustomMovies() {
  try {
    return JSON.parse(localStorage.getItem('lumaCustomMovies') || '[]');
  } catch {
    return [];
  }
}

function allMovies() {
  return [...movieCatalogue, ...getCustomMovies()];
}

function renderMovieCatalogue() {
  const grid = document.getElementById('movieGrid');
  if (!grid) return;

  grid.innerHTML = allMovies().map((m, i) => `
    <article class="movie-card" data-catalogue-index="${i}" data-language="${escapeHtml(m.language)}">
      <div class="poster-wrap">
        <img src="${escapeHtml(m.poster)}" alt="${escapeHtml(m.title)} poster">
        <span class="tag">${escapeHtml(m.language)}</span>
        <button class="quick-book" type="button">View Details &amp; Book</button>
      </div>
      <div class="movie-info">
        <div class="rating">★ ${escapeHtml(m.rating || '8.0')} <small>/ 10</small></div>
        <h3>${escapeHtml(m.title)}</h3>
        <p>${escapeHtml(m.genre)} · ${escapeHtml(m.language)}</p>
      </div>
    </article>
  `).join('');

  applyMovieFilters();
}

function applyMovieFilters() {
  const activeFilter = document.querySelector('.filter.active')?.dataset.filter || 'All';
  const query = (document.getElementById('searchMovies')?.value || '').trim().toLowerCase();

  document.querySelectorAll('.movie-card').forEach(card => {
    const idx = Number(card.dataset.catalogueIndex);
    const m = allMovies()[idx];
    const cardLang = (m?.language || card.dataset.language || '').trim().toLowerCase();
    const matchLang = activeFilter.toLowerCase() === 'all' || cardLang === activeFilter.toLowerCase();
    const matchSearch = !query ||
      (m?.title || '').toLowerCase().includes(query) ||
      (m?.genre || '').toLowerCase().includes(query) ||
      (m?.cast || '').toLowerCase().includes(query) ||
      cardLang.includes(query);

    card.style.display = (matchLang && matchSearch) ? '' : 'none';
  });
}

document.querySelectorAll('.filter').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    applyMovieFilters();
  });
});

document.getElementById('viewAllMoviesBtn')?.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(b => b.classList.toggle('active', b.dataset.filter === 'All'));
  const searchInput = document.getElementById('searchMovies');
  if (searchInput) searchInput.value = '';
  applyMovieFilters();
});

document.getElementById('searchMovies')?.addEventListener('input', applyMovieFilters);

function showMovieDetails(index) {
  const m = allMovies()[index];
  if (!m) return;

  document.getElementById('movieDetailModalTitle').textContent = m.title;
  document.getElementById('movieDetailsBody').innerHTML = `
    <div class="movie-detail-layout">
      <img src="${escapeHtml(m.poster)}" alt="${escapeHtml(m.title)} poster">
      <div>
        <span class="eyebrow">${escapeHtml(m.language)} · ${escapeHtml(m.genre)} · ${escapeHtml(m.certificate || 'UA')}</span>
        <h2>${escapeHtml(m.title)}</h2>
        <p class="detail-rating mb-2">★ ${escapeHtml(m.rating || '8.0')} / 10 &nbsp;·&nbsp; <span class="text-muted fw-normal">${escapeHtml(m.duration || '2h 25m')}</span></p>

        <h6>About the Movie</h6>
        <p>${escapeHtml(m.desc || 'Experience this feature presentation on the big screen at LumaLane Cinemas.')}</p>

        <h6>Cast &amp; Starring</h6>
        <p>${escapeHtml(m.cast || 'Ensemble Cast')}</p>

        <div class="demo-preview-box">
          <div class="preview-header">
            <span class="eyebrow">SHORT DEMO PREVIEW</span>
            <span class="badge bg-success-subtle text-success">HD Theatrical Glimpse</span>
          </div>
          <div class="demo-scene">
            <small>▶ SCENE SYNOPSIS · ${escapeHtml(m.language)}</small>
            <p>${escapeHtml(m.demoScene || 'Opening sequence preview: Lights dim, surround sound engages, and the story begins.')}</p>
          </div>
        </div>

        <div class="d-flex gap-2 mt-3 flex-wrap">
          <button type="button" class="modal-next" id="proceedToBookBtn">Continue to Book Tickets →</button>
          <button type="button" class="btn-light" data-bs-dismiss="modal">Back to Movies</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('proceedToBookBtn').onclick = () => {
    movieDetailsModal.hide();
    openBooking(m);
  };

  movieDetailsModal.show();
}

document.getElementById('movieGrid')?.addEventListener('click', e => {
  const card = e.target.closest('.movie-card');
  if (!card) return;
  e.preventDefault();
  showMovieDetails(Number(card.dataset.catalogueIndex));
});

function openEventCategory(categoryKey) {
  const labels = {
    comedy: 'Comedy Shows',
    music: 'Music Concerts',
    workshop: 'Workshops & Creative Sessions'
  };
  const cityEvents = (liveEventsByCity[selectedCity] || liveEventsByCity.Mangaluru)[categoryKey] || [];
  document.getElementById('eventModalTitle').textContent = `${labels[categoryKey] || 'Live Events'} in ${selectedCity}`;
  document.getElementById('eventModalBody').innerHTML = `
    <p class="small text-muted mb-3">Showing live experiences available in <b>${escapeHtml(selectedCity)}</b>. Switch city from the top bar to see events in other cities.</p>
    <div class="event-list">
      ${cityEvents.map((ev, idx) => `
        <div class="event-list-item">
          <div>
            <b>${escapeHtml(ev.title)}</b>
            <span class="d-block mt-1">📍 ${escapeHtml(ev.venue)} &nbsp;·&nbsp; 🗓 ${escapeHtml(ev.date)} &nbsp;·&nbsp; <b>${escapeHtml(ev.price)}</b></span>
          </div>
          <button type="button" class="modal-next py-2 px-3" data-rsvp="${idx}">Reserve Pass</button>
        </div>
      `).join('')}
    </div>
  `;

  document.querySelectorAll('[data-rsvp]').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.textContent = 'Pass Reserved ✓';
      btn.disabled = true;
      toast(`Pass reserved in ${selectedCity}!`);
    });
  });

  eventModal.show();
}

document.querySelectorAll('.event-tile').forEach(tile => {
  tile.addEventListener('click', () => openEventCategory(tile.dataset.eventCategory));
  tile.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openEventCategory(tile.dataset.eventCategory);
    }
  });
});

function getUpcomingDates(days = 5) {
  const list = [];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  for (let i = 0; i < days; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const iso = d.toISOString().slice(0, 10);
    const label = i === 0 ? 'Today' : (i === 1 ? 'Tomorrow' : dayNames[d.getDay()]);
    list.push({
      iso,
      top: label,
      bottom: `${String(d.getDate()).padStart(2, '0')} ${monthNames[d.getMonth()]}`
    });
  }
  return list;
}

function getTheatresForMovieAndDate(movieTitle, dateStr) {
  const cityTheatres = schedulesByCity[selectedCity] || schedulesByCity.Mangaluru;
  const d = new Date(dateStr + 'T12:00:00');
  const movieHash = [...String(movieTitle)].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const dayOffset = d.getDate() + d.getDay();

  return cityTheatres.map((theatre, tIndex) => {
    const scheduleIndex = (movieHash + dayOffset + tIndex) % theatre.schedules.length;
    return {
      name: theatre.name,
      address: theatre.address,
      times: theatre.schedules[scheduleIndex]
    };
  });
}

function openBooking(movieObj) {
  const movieTitle = typeof movieObj === 'string' ? movieObj : movieObj.title;
  const defaultLang = typeof movieObj === 'object' && movieObj.language ? movieObj.language : 'Kannada';
  const todayIso = new Date().toISOString().slice(0, 10);

  booking = {
    movie: movieTitle,
    language: defaultLang,
    format: '2D',
    theatre: '',
    date: todayIso,
    time: '',
    seats: [],
    requestedSeats: 1,
    snacks: [],
    name: '',
    email: '',
    phone: ''
  };
  step = 0;
  renderStep();
  bookingModal.show();
}

function renderFooter(nextLabel = 'Continue', disabled = false) {
  document.querySelector('#bookingModal .modal-footer')?.remove();
  const f = document.createElement('div');
  f.className = 'modal-footer';
  f.innerHTML = `
    <div>
      ${step > 0 ? '<button type="button" class="btn-light me-2" id="prevStep">← Back</button>' : ''}
      <small>Step ${step + 1} of 6 · ${escapeHtml(selectedCity)}</small>
    </div>
    <button type="button" class="modal-next" id="nextStep" ${disabled ? 'disabled' : ''}>${nextLabel} →</button>
  `;
  document.querySelector('#bookingModal .modal-content').appendChild(f);
  document.getElementById('nextStep').onclick = nextStep;
  const prevBtn = document.getElementById('prevStep');
  if (prevBtn) {
    prevBtn.onclick = () => {
      if (step > 0) {
        step--;
        renderStep();
      }
    };
  }
}

function renderStep() {
  document.querySelector('#bookingModal .modal-footer')?.remove();

  if (step === 0) {
    modalTitle.textContent = `${booking.movie} · Language & Format`;
    modalBody.innerHTML = `
      <p class="step-note">Confirm your preferred audio language and screen format for <b>${escapeHtml(selectedCity)}</b>.</p>
      <h6>Select Language</h6>
      <div class="choice-group mb-4">
        ${['Kannada', 'Hindi', 'English', 'Tamil', 'Malayalam'].map(lang => `
          <button type="button" class="choice ${booking.language === lang ? 'selected' : ''}" data-lang="${lang}">${lang}</button>
        `).join('')}
      </div>
      <h6>Select Screen Format</h6>
      <div class="choice-group">
        ${['2D', '3D', 'IMAX 2D'].map(fmt => `
          <button type="button" class="choice ${booking.format === fmt ? 'selected' : ''}" data-format="${fmt}">${fmt}</button>
        `).join('')}
      </div>
    `;
    modalBody.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => {
      booking.language = b.dataset.lang;
      renderStep();
    });
    modalBody.querySelectorAll('[data-format]').forEach(b => b.onclick = () => {
      booking.format = b.dataset.format;
      renderStep();
    });
    renderFooter('Select Date & Theatre');
  } else if (step === 1) {
    modalTitle.textContent = `${booking.movie} · Date, Cinema & Showtime`;
    const upcomingDates = getUpcomingDates(5);
    const activeTheatres = getTheatresForMovieAndDate(booking.movie, booking.date);

    modalBody.innerHTML = `
      <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2">
        <span class="small fw-bold">1. Choose Show Date (Schedules update dynamically per date)</span>
        <div class="d-flex align-items-center gap-2">
          <label class="small text-muted" for="showDatePicker">Or pick date:</label>
          <input id="showDatePicker" type="date" class="form-control form-control-sm" style="width:155px" min="${upcomingDates[0].iso}" value="${booking.date}">
        </div>
      </div>

      <div class="date-pill-row">
        ${upcomingDates.map(d => `
          <button type="button" class="date-pill ${booking.date === d.iso ? 'active' : ''}" data-date-pill="${d.iso}">
            <small>${d.top}</small>
            ${d.bottom}
          </button>
        `).join('')}
      </div>

      <p class="small fw-bold mb-2">2. Select Theatre &amp; Showtime in ${escapeHtml(selectedCity)} (${escapeHtml(booking.language)} · ${escapeHtml(booking.format)})</p>
      ${activeTheatres.map((t, idx) => `
        <div class="theatre-card">
          <div>
            <h6>${escapeHtml(t.name)}</h6>
            <p>📍 ${escapeHtml(t.address)} · Dolby Atmos · M-Ticket</p>
          </div>
          <div class="showtime-list">
            ${t.times.map(tm => `
              <button type="button"
                class="showtime ${booking.theatre === t.name && booking.time === tm ? 'selected' : ''}"
                data-theatre-idx="${idx}"
                data-time="${tm}">
                ${tm}
              </button>
            `).join('')}
          </div>
        </div>
      `).join('')}

      <div class="alert alert-info py-2 small mt-3 mb-0" id="chosenShowtimeBanner">
        ${booking.theatre && booking.time
          ? `Selected: <b>${escapeHtml(booking.theatre)}</b> on <b>${booking.date}</b> at <b>${escapeHtml(booking.time)}</b>`
          : 'Please click a showtime button above to continue.'}
      </div>
    `;

    modalBody.querySelectorAll('[data-date-pill]').forEach(pill => {
      pill.onclick = () => {
        booking.date = pill.dataset.datePill;
        booking.time = '';
        renderStep();
      };
    });

    document.getElementById('showDatePicker').onchange = e => {
      if (e.target.value) {
        booking.date = e.target.value;
        booking.time = '';
        renderStep();
      }
    };

    modalBody.querySelectorAll('[data-theatre-idx]').forEach(btn => {
      btn.onclick = () => {
        const t = activeTheatres[Number(btn.dataset.theatreIdx)];
        booking.theatre = t.name;
        booking.time = btn.dataset.time;
        renderStep();
      };
    });

    renderFooter('Choose Seat Count', !(booking.theatre && booking.time));
  } else if (step === 2) {
    modalTitle.textContent = 'How many seats do you need?';
    let count = Math.max(1, booking.requestedSeats || 1);
    modalBody.innerHTML = `
      <p class="step-note text-center">Select the number of tickets. Available seats will be auto-assigned on the seat map.</p>
      <div class="seat-quantity">
        <button type="button" id="seatMinus">−</button>
        <strong id="seatCount">${count}</strong>
        <button type="button" id="seatPlus">+</button>
      </div>
      <p class="text-center fw-bold">₹240 × <span id="seatCountText">${count}</span> = ₹<span id="seatEstimate">${count * 240}</span></p>
      <p class="text-center small text-muted">Maximum 10 seats per booking</p>
    `;

    const syncCount = () => {
      booking.requestedSeats = count;
      document.getElementById('seatCount').textContent = count;
      document.getElementById('seatCountText').textContent = count;
      document.getElementById('seatEstimate').textContent = count * 240;
      document.getElementById('seatMinus').disabled = count <= 1;
      document.getElementById('seatPlus').disabled = count >= 10;
    };
    document.getElementById('seatMinus').onclick = () => { count = Math.max(1, count - 1); syncCount(); };
    document.getElementById('seatPlus').onclick = () => { count = Math.min(10, count + 1); syncCount(); };
    syncCount();
    renderFooter('Select Seats');
  } else if (step === 3) {
    modalTitle.textContent = 'Select your seats';
    const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
    const sold = ['A3', 'A4', 'B7', 'C2', 'C3', 'D9', 'E5'];
    if (!booking.seats.length) {
      const available = rows.flatMap(r => Array.from({ length: 10 }, (_, i) => r + (i + 1))).filter(s => !sold.includes(s));
      booking.seats = available.slice(0, booking.requestedSeats || 1);
    }

    modalBody.innerHTML = `
      <p class="step-note text-center">${escapeHtml(booking.movie)} · ${escapeHtml(booking.theatre)} · ${booking.date} · ${escapeHtml(booking.time)}</p>
      <div class="seat-layout">
        <div class="screen-label">SCREEN THIS WAY</div>
        ${rows.map(r => `
          <div class="seat-row">
            <span class="row-label">${r}</span>
            ${Array.from({ length: 10 }, (_, i) => {
              const seat = r + (i + 1);
              const isSold = sold.includes(seat);
              const isSel = booking.seats.includes(seat);
              return `<button type="button" class="seat ${isSold ? 'booked' : ''} ${isSel ? 'selected' : ''}" data-seat="${seat}" ${isSold ? 'disabled' : ''}>${i + 1}</button>`;
            }).join('')}
          </div>
        `).join('')}
      </div>
      <div class="seat-legend">
        <span><i></i>Available</span>
        <span><i class="sold"></i>Booked</span>
        <span><i class="sel"></i>Selected</span>
      </div>
      <p class="text-center fw-bold small" id="seatSelectionTotal">${booking.seats.length} seat(s) selected · ₹${booking.seats.length * 240}</p>
    `;

    modalBody.querySelectorAll('[data-seat]').forEach(btn => {
      btn.onclick = () => {
        const s = btn.dataset.seat;
        if (booking.seats.includes(s)) {
          booking.seats = booking.seats.filter(x => x !== s);
        } else if (booking.seats.length < 10) {
          booking.seats.push(s);
        }
        modalBody.querySelectorAll('[data-seat]').forEach(b => b.classList.toggle('selected', booking.seats.includes(b.dataset.seat)));
        document.getElementById('seatSelectionTotal').textContent = `${booking.seats.length} seat(s) selected · ₹${booking.seats.length * 240}`;
        document.getElementById('nextStep').disabled = booking.seats.length === 0;
      };
    });

    renderFooter('Add Snacks', booking.seats.length === 0);
  } else if (step === 4) {
    modalTitle.textContent = 'Grab a bite!';
    modalBody.innerHTML = `
      <p class="step-note">Optional refreshments (visual add-on; database records the exact ticket total).</p>
      <div class="snack-grid">
        ${snackMenu.map((s, i) => `
          <div class="snack">
            <div class="food">${s.emoji}</div>
            <b>${s.name}</b>
            <small>₹${s.price}</small>
            <button type="button" data-snack="${i}">${booking.snacks.includes(i) ? 'Added ✓' : 'Add +'}</button>
          </div>
        `).join('')}
      </div>
    `;
    modalBody.querySelectorAll('[data-snack]').forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.snack);
        booking.snacks = booking.snacks.includes(idx) ? booking.snacks.filter(x => x !== idx) : [...booking.snacks, idx];
        renderStep();
      };
    });
    renderFooter('Proceed to Checkout');
  } else if (step === 5) {
    modalTitle.textContent = 'Booking Summary & Checkout';
    const ticketTotal = booking.seats.length * 240;
    const snackTotal = booking.snacks.reduce((sum, idx) => sum + snackMenu[idx].price, 0);
    modalBody.innerHTML = `
      <div class="checkout-grid">
        <div>
          <p class="step-note">Enter your name to issue your e-ticket.</p>
          <div class="field">
            <label for="custName">Full Name *</label>
            <input id="custName" type="text" autocomplete="name" placeholder="Enter your full name (alphabets only, e.g., Gayatri)" pattern="[A-Za-z]+(\s+[A-Za-z]+)*" title="Name can contain letters and spaces only" oninput="this.value = this.value.replace(/[^A-Za-z\s]/g, '').replace(/\s{2,}/g, ' ')" value="${escapeHtml(booking.name)}" required>
          </div>
          <div class="field">
            <label for="custEmail">Email Address</label>
            <input id="custEmail" type="email" placeholder="you@example.com" value="${escapeHtml(booking.email)}">
          </div>
          <div class="field">
            <label for="custPhone">Mobile Number *</label>
            <input id="custPhone" type="tel" inputmode="numeric" autocomplete="tel" minlength="10" maxlength="10" placeholder="Enter 10-digit mobile number" pattern="[0-9]{10}" title="Mobile number must contain exactly 10 digits" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 10)" onpaste="setTimeout(() => { this.value = this.value.replace(/[^0-9]/g, '').slice(0, 10); }, 0)" value="${escapeHtml(booking.phone)}" required>
          </div>
        </div>
        <div class="summary-box">
          <b>🎬 ${escapeHtml(booking.movie)}</b>
          <div class="summary-line"><span>City &amp; Theatre</span><span>${escapeHtml(selectedCity)} · ${escapeHtml(booking.theatre.split('·')[0])}</span></div>
          <div class="summary-line"><span>Date &amp; Time</span><span>${booking.date} · ${escapeHtml(booking.time)}</span></div>
          <div class="summary-line"><span>Language / Format</span><span>${escapeHtml(booking.language)} · ${escapeHtml(booking.format)}</span></div>
          <div class="summary-line"><span>Seats (${booking.seats.length})</span><span>${booking.seats.join(', ')}</span></div>
          <div class="summary-line"><span>Tickets</span><span>₹${ticketTotal}</span></div>
          <div class="summary-line"><span>Snacks (Optional)</span><span>₹${snackTotal}</span></div>
          <div class="summary-line total"><span>Total Payable</span><span>₹${ticketTotal}</span></div>
        </div>
      </div>
    `;
    renderFooter('Confirm & Book Ticket');
  }
}

function nextStep() {
  if (step === 5) {
    saveBooking();
    return;
  }
  if (step === 2) {
    booking.seats = [];
  }
  step++;
  renderStep();
}

async function saveBooking() {
  booking.name = document.getElementById('custName').value.trim();
  booking.email = document.getElementById('custEmail').value.trim();
  booking.phone = document.getElementById('custPhone').value.trim();
  if (!booking.name) {
    toast('Please enter your full name');
    document.getElementById('custName').focus();
    return;
  }
  if (!/^[A-Za-z]+(?:\s+[A-Za-z]+)*$/.test(booking.name)) {
    toast('Error: Full Name must contain only alphabets (e.g., Gayatri)');
    document.getElementById('custName').focus();
    return;
  }
  if (!/^\d{10}$/.test(booking.phone)) {
    toast('Error: Please enter exactly 10 digits for the mobile number');
    document.getElementById('custPhone').focus();
    return;
  }

  const payload = {
    customerName: booking.name,
    movieName: booking.movie,
    showDate: booking.date,
    showTime: booking.time,
    seatsBooked: booking.seats.length,
    unitPrice: 240,
    selectedSeats: booking.seats.join(', '),
    theatreName: booking.theatre,
    cityName: selectedCity,
    bookingStatus: 'CONFIRMED'
  };

  const nextBtn = document.getElementById('nextStep');
  nextBtn.disabled = true;
  nextBtn.textContent = 'Saving…';

  try {
    const response = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!response.ok) {
      let errMsg = 'Could not save booking';
      try { errMsg = (await response.json()).error || errMsg; } catch {}
      throw new Error(errMsg);
    }
    const saved = await response.json();
    document.querySelector('#bookingModal .modal-footer')?.remove();
    modalTitle.textContent = 'Booking Confirmed';
    modalBody.innerHTML = `
      <div class="confirmation">
        <div class="check">✓</div>
        <h3>You're all set, ${escapeHtml(booking.name)}!</h3>
        <p>Your ticket has been saved to the database.</p>
        <div class="ticket-mini">
          <b>🎟 LUMALANE · E-TICKET</b>
          <small>BOOKING ID · #${saved.bookingId} · STATUS: ${escapeHtml(saved.bookingStatus || 'CONFIRMED')}</small>
          <hr>
          <b>${escapeHtml(booking.movie)}</b>
          <small>${escapeHtml(selectedCity)} · ${escapeHtml(booking.theatre)}</small>
          <small>${booking.date} · ${escapeHtml(booking.time)} · ${escapeHtml(booking.language)} (${escapeHtml(booking.format)})</small>
          <small>Seats: ${booking.seats.join(', ')}</small>
          <small>Amount Paid: ₹${saved.totalAmount}</small>
        </div>
        <button type="button" class="modal-next" id="doneBookingBtn">View My Bookings</button>
      </div>
    `;
    document.getElementById('doneBookingBtn').onclick = () => {
      bookingModal.hide();
      document.getElementById('mybookings')?.scrollIntoView({ behavior: 'smooth' });
      loadBookings();
    };
    loadBookings();
  } catch (err) {
    toast(`${err.message} · Ensure Spring Boot & MySQL are running`);
    nextBtn.disabled = false;
    nextBtn.textContent = 'Confirm & Book Ticket →';
  }
}

async function openTicketPopup(bookingId) {
  try {
    const res = await fetch(`${API}/${bookingId}`);
    if (!res.ok) throw new Error('Could not load ticket details');
    const b = await res.json();
    const statusBadge = b.bookingStatus === 'COLLECTED'
      ? '<span class="badge bg-success">COLLECTED (Checked In ✓)</span>'
      : b.bookingStatus === 'CANCELLED'
        ? '<span class="badge bg-secondary">CANCELLED</span>'
        : '<span class="badge bg-info text-dark">CONFIRMED</span>';

    document.getElementById('ticketDetailBody').innerHTML = `
      <div class="ticket-pass-card">
        <div class="d-flex justify-content-between align-items-start flex-wrap gap-2">
          <div>
            <span class="eyebrow">BOOKING ID #${b.bookingId}</span>
            <h4 class="mb-1 mt-1">${escapeHtml(b.movieName)}</h4>
            <small class="text-muted">${escapeHtml(b.cityName || selectedCity)} · ${escapeHtml(b.theatreName || 'LumaLane Multiplex')}</small>
          </div>
          <div>${statusBadge}</div>
        </div>
        <hr>
        <div class="ticket-pass-grid">
          <div class="ticket-pass-item">
            <small>Customer Name</small>
            <strong>${escapeHtml(b.customerName)}</strong>
          </div>
          <div class="ticket-pass-item">
            <small>Show Date &amp; Time</small>
            <strong>${b.showDate} · ${escapeHtml(b.showTime)}</strong>
          </div>
          <div class="ticket-pass-item">
            <small>Seat Numbers (${b.seatsBooked})</small>
            <strong class="text-success">${escapeHtml(b.selectedSeats || (b.seatsBooked + ' General Seat(s)'))}</strong>
          </div>
          <div class="ticket-pass-item">
            <small>Total Paid</small>
            <strong>₹${b.totalAmount}</strong>
          </div>
        </div>
        <div class="ticket-barcode">
          |||| ||| || |||| | ||| |||| · LUMALANE-#${b.bookingId}
        </div>
      </div>
      <div class="d-flex justify-content-end gap-2 mt-3">
        <button type="button" class="btn-light" data-bs-dismiss="modal">Close Ticket</button>
      </div>
    `;
    ticketDetailModal.show();
  } catch {
    toast('Unable to fetch ticket details from server.');
  }
}

async function loadBookings() {
  const list = document.getElementById('bookingList');
  if (!list) return;
  try {
    const r = await fetch(API);
    if (!r.ok) throw new Error();
    const data = await r.json();
    if (!data.length) {
      list.innerHTML = '<div class="empty-state">🎬<b>No bookings yet</b><span>Your movie tickets will appear here after booking.</span></div>';
      return;
    }
    list.innerHTML = data.map(b => `
      <div class="booking-row">
        <div>
          <b>${escapeHtml(b.movieName)}</b>
          <span class="badge ms-2 ${b.bookingStatus === 'COLLECTED' ? 'bg-success' : b.bookingStatus === 'CANCELLED' ? 'bg-secondary' : 'bg-info text-dark'}">${escapeHtml(b.bookingStatus || 'CONFIRMED')}</span>
          <small>Booking #${b.bookingId} · ${escapeHtml(b.customerName)} · ${b.showDate} · ${escapeHtml(b.showTime)} · Seats: <b>${escapeHtml(b.selectedSeats || (b.seatsBooked + ' seat(s)'))}</b></small>
        </div>
        <div class="text-end">
          <b class="d-block mb-2">₹${b.totalAmount}</b>
          <div>
            <button type="button" class="view-ticket-btn" data-view-ticket="${b.bookingId}">🎟 View Ticket</button>
            <button type="button" data-cancel-id="${b.bookingId}">Cancel</button>
          </div>
        </div>
      </div>
    `).join('');

    list.querySelectorAll('[data-view-ticket]').forEach(btn => {
      btn.onclick = () => openTicketPopup(btn.dataset.viewTicket);
    });

    list.querySelectorAll('[data-cancel-id]').forEach(btn => {
      btn.onclick = async () => {
        if (!confirm('Cancel this booking?')) return;
        const del = await fetch(`${API}/${btn.dataset.cancelId}`, { method: 'DELETE' });
        if (del.ok) {
          toast('Booking cancelled');
          loadBookings();
        } else {
          toast('Could not cancel booking');
        }
      };
    });
  } catch {
    list.innerHTML = '<div class="empty-state">Start Spring Boot &amp; MySQL to view saved bookings.</div>';
  }
}

document.getElementById('refreshBookings')?.addEventListener('click', loadBookings);

document.getElementById('clearAllBookingsBtn')?.addEventListener('click', async () => {
  if (!confirm('Delete all previous bookings and reset Booking ID counter back to #1?')) return;
  try {
    const r = await fetch(`${API}/reset-all`, { method: 'DELETE' });
    if (!r.ok) throw new Error();
    toast('All previous bookings cleared. Next booking will start at #1!');
    loadBookings();
    if (!document.getElementById('adminPanel').hidden) loadAdminDashboard();
  } catch {
    toast('Could not reset bookings. Ensure Spring Boot server is running.');
  }
});

document.getElementById('copyOffer')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('WAVEFIRST');
    toast('Offer code copied: WAVEFIRST');
  } catch {
    toast('Offer code: WAVEFIRST');
  }
});

const adminDialog = document.getElementById('adminModalDialog');

function lockAdminPanel() {
  document.getElementById('adminPanel').hidden = true;
  document.getElementById('adminLogin').hidden = false;
  document.getElementById('adminPassword').value = '';
  document.getElementById('adminLoginError').textContent = '';
  document.getElementById('adminModalHeading').textContent = 'Administrator Verification';
  adminDialog?.classList.remove('modal-xl');
}

document.getElementById('adminOpenButton')?.addEventListener('click', e => {
  e.preventDefault();
  lockAdminPanel();
  adminModal.show();
});

document.getElementById('adminLoginForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const entered = document.getElementById('adminPassword').value;
  if (entered !== ADMIN_PASSWORD) {
    document.getElementById('adminLoginError').textContent = 'Invalid admin password. Please try again.';
    return;
  }
  document.getElementById('adminLoginError').textContent = '';
  document.getElementById('adminLogin').hidden = true;
  document.getElementById('adminPanel').hidden = false;
  document.getElementById('adminModalHeading').textContent = 'LumaLane Admin Control Panel';
  adminDialog?.classList.add('modal-xl');
  loadAdminDashboard();
  renderAdminMovies();
});

document.getElementById('adminLogout')?.addEventListener('click', () => {
  lockAdminPanel();
  adminModal.hide();
  toast('Admin session locked');
});

async function loadAdminDashboard(customUrl = API) {
  const rows = document.getElementById('adminBookingRows');
  if (!rows || document.getElementById('adminPanel').hidden) return;
  try {
    const r = await fetch(customUrl);
    if (!r.ok) throw new Error();
    const data = await r.json();

    const tickets = data.reduce((sum, b) => sum + (Number(b.seatsBooked) || 0), 0);
    const revenue = data.reduce((sum, b) => sum + (Number(b.totalAmount) || 0), 0);
    document.getElementById('adminBookings').textContent = data.length;
    document.getElementById('adminTickets').textContent = tickets;
    document.getElementById('adminRevenue').textContent = '₹' + revenue.toLocaleString('en-IN');

    if (!data.length) {
      rows.innerHTML = '<tr><td colspan="8" class="text-center text-muted py-3">No bookings found.</td></tr>';
      return;
    }

    rows.innerHTML = data.map(b => `
      <tr>
        <td><b>#${b.bookingId}</b></td>
        <td>${escapeHtml(b.customerName)}</td>
        <td>${escapeHtml(b.movieName)}</td>
        <td>${b.showDate}<br><small class="text-muted">${escapeHtml(b.showTime)}</small></td>
        <td>${b.seatsBooked}${b.selectedSeats ? ' · ' + escapeHtml(b.selectedSeats) : ''}</td>
        <td><b>₹${b.totalAmount}</b></td>
        <td>
          <select class="status-select" data-status-id="${b.bookingId}" title="Confirm ticket arrival">
            <option value="CONFIRMED" ${b.bookingStatus === 'CONFIRMED' ? 'selected' : ''}>CONFIRMED (Booked)</option>
            <option value="COLLECTED" ${b.bookingStatus === 'COLLECTED' ? 'selected' : ''}>COLLECTED (Arrived ✓)</option>
            <option value="CANCELLED" ${b.bookingStatus === 'CANCELLED' ? 'selected' : ''}>CANCELLED</option>
          </select>
        </td>
        <td class="text-nowrap">
          <button type="button" class="admin-edit-btn" data-edit-id="${b.bookingId}">Edit</button>
          <button type="button" class="admin-delete" data-del-id="${b.bookingId}">Delete</button>
        </td>
      </tr>
    `).join('');

    rows.querySelectorAll('[data-status-id]').forEach(sel => {
      sel.onchange = async () => {
        const res = await fetch(`${API}/${sel.dataset.statusId}/status?status=${encodeURIComponent(sel.value)}`, { method: 'PATCH' });
        if (res.ok) {
          toast(`Ticket #${sel.dataset.statusId} marked as ${sel.value}`);
          loadBookings();
        } else {
          toast('Failed to update status');
        }
      };
    });

    rows.querySelectorAll('[data-edit-id]').forEach(btn => {
      btn.onclick = () => {
        const item = data.find(x => String(x.bookingId) === btn.dataset.editId);
        if (!item) return;
        document.getElementById('editBookingId').value = item.bookingId;
        document.getElementById('editBookingIdLabel').textContent = item.bookingId;
        document.getElementById('editCustomerName').value = item.customerName;
        document.getElementById('editMovieName').value = item.movieName;
        document.getElementById('editShowDate').value = item.showDate;
        document.getElementById('editShowTime').value = item.showTime;
        document.getElementById('editSeatsBooked').value = item.seatsBooked;
        document.getElementById('adminEditBox').hidden = false;
      };
    });

    rows.querySelectorAll('[data-del-id]').forEach(btn => {
      btn.onclick = async () => {
        if (!confirm(`Delete booking #${btn.dataset.delId}?`)) return;
        const res = await fetch(`${API}/${btn.dataset.delId}`, { method: 'DELETE' });
        if (res.ok) {
          toast(`Booking #${btn.dataset.delId} deleted`);
          loadAdminDashboard();
          loadBookings();
        } else {
          toast('Could not delete booking');
        }
      };
    });
  } catch {
    rows.innerHTML = '<tr><td colspan="8" class="text-danger">Unable to connect to Spring Boot API.</td></tr>';
  }
}

document.getElementById('cancelEditBtn')?.addEventListener('click', () => {
  document.getElementById('adminEditBox').hidden = true;
});

document.getElementById('adminEditForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  const id = document.getElementById('editBookingId').value;
  const editedName = document.getElementById('editCustomerName').value.trim();
  if (!/^[A-Za-z]+(?:\s+[A-Za-z]+)*$/.test(editedName)) {
    toast('Error: Customer Name must contain only alphabets (e.g., Gayatri)');
    document.getElementById('editCustomerName').focus();
    return;
  }
  const payload = {
    customerName: editedName,
    movieName: document.getElementById('editMovieName').value.trim(),
    showDate: document.getElementById('editShowDate').value,
    showTime: document.getElementById('editShowTime').value.trim(),
    seatsBooked: Number(document.getElementById('editSeatsBooked').value),
    unitPrice: 240
  };
  const res = await fetch(`${API}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (res.ok) {
    toast(`Booking #${id} updated!`);
    document.getElementById('adminEditBox').hidden = true;
    loadAdminDashboard();
    loadBookings();
  } else {
    toast('Failed to update booking');
  }
});

document.getElementById('adminApplyFilter')?.addEventListener('click', () => {
  const cust = document.getElementById('adminFilterCustomer').value.trim();
  const mov = document.getElementById('adminFilterMovie').value.trim();
  const dt = document.getElementById('adminFilterDate').value;

  if (cust) {
    loadAdminDashboard(`${API}/reports/customer?${new URLSearchParams({ customerName: cust })}`);
  } else if (mov) {
    loadAdminDashboard(`${API}/reports/movie?${new URLSearchParams({ movieName: mov })}`);
  } else if (dt) {
    loadAdminDashboard(`${API}/reports/date?${new URLSearchParams({ showDate: dt })}`);
  } else {
    loadAdminDashboard(API);
  }
});

document.getElementById('adminResetFilter')?.addEventListener('click', () => {
  document.getElementById('adminFilterCustomer').value = '';
  document.getElementById('adminFilterMovie').value = '';
  document.getElementById('adminFilterDate').value = '';
  loadAdminDashboard(API);
});

document.getElementById('refreshAdmin')?.addEventListener('click', () => loadAdminDashboard(API));

function renderAdminMovies() {
  const box = document.getElementById('adminMovieList');
  if (!box) return;
  const list = getCustomMovies();
  box.innerHTML = list.length ? list.map((m, i) => `
    <div class="admin-movie-row">
      <b>${escapeHtml(m.title)}</b>
      <span>${escapeHtml(m.language)} · ${escapeHtml(m.genre)}</span>
      <button type="button" class="admin-delete" data-remove-movie="${i}">Remove</button>
    </div>
  `).join('') : '<p class="text-muted small mb-0">No custom movies added yet.</p>';

  box.querySelectorAll('[data-remove-movie]').forEach(btn => {
    btn.onclick = () => {
      const updated = getCustomMovies();
      updated.splice(Number(btn.dataset.removeMovie), 1);
      localStorage.setItem('lumaCustomMovies', JSON.stringify(updated));
      renderAdminMovies();
      renderMovieCatalogue();
    };
  });
}

document.getElementById('addMovieForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const title = document.getElementById('newMovieName').value.trim();
  const language = document.getElementById('newMovieLanguage').value;
  const genre = document.getElementById('newMovieGenre').value.trim();
  const list = getCustomMovies();
  list.push({
    title,
    language,
    genre,
    rating: '8.2',
    duration: '2h 20m',
    certificate: 'UA',
    cast: 'Featured Cast',
    desc: `${title} — newly added theatrical release in ${language}.`,
    demoScene: `Opening preview for ${title}.`,
    poster: '/images/posters/coming-interstellar.jpg'
  });
  localStorage.setItem('lumaCustomMovies', JSON.stringify(list));
  e.target.reset();
  renderAdminMovies();
  renderMovieCatalogue();
  toast(`${title} added to ${language} movies!`);
});

renderMovieCatalogue();
loadBookings();
// LumaLane latest validation deployment
