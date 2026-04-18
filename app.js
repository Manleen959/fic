/* ============================================================
   FixIt Ludhiana — app.js
   Full application: data, 3D orbit, particles, filters, modals
   ============================================================ */

// ===== DATA =====
const CATEGORIES = [
  { id:'all',       icon:'🏠', name:'All Services',     count:24, color:'#6366f1', glow:'rgba(99,102,241,0.3)' },
  { id:'electrical',icon:'⚡', name:'Electrician',      count:6,  color:'#eab308', glow:'rgba(234,179,8,0.3)'  },
  { id:'plumbing',  icon:'🔧', name:'Plumber',          count:5,  color:'#06b6d4', glow:'rgba(6,182,212,0.3)'  },
  { id:'carpentry', icon:'🪚', name:'Carpenter',        count:4,  color:'#f97316', glow:'rgba(249,115,22,0.3)' },
  { id:'painting',  icon:'🎨', name:'Painter',          count:3,  color:'#ec4899', glow:'rgba(236,72,153,0.3)' },
  { id:'ac',        icon:'❄️', name:'AC Repair',        count:4,  color:'#38bdf8', glow:'rgba(56,189,248,0.3)' },
  { id:'appliance', icon:'🔌', name:'Appliance Repair', count:3,  color:'#a78bfa', glow:'rgba(167,139,250,0.3)'},
  { id:'cctv',      icon:'📷', name:'CCTV / Security',  count:2,  color:'#34d399', glow:'rgba(52,211,153,0.3)' },
  { id:'pest',      icon:'🐛', name:'Pest Control',     count:2,  color:'#fb7185', glow:'rgba(251,113,133,0.3)'},
];

const PROVIDERS = [
  // ELECTRICIANS
  { id:1,  name:'Sharma Electricals',       cat:'electrical', catLabel:'Electrician',       icon:'⚡', bg:'rgba(234,179,8,0.12)',   border:'rgba(234,179,8,0.25)',   rating:4.9, reviews:214, loc:'Model Town',     phone:'+91 98150 12345', exp:'12 yrs', verified:true,
    desc:'Expert in home wiring, switchboard repairs, inverter installation, and emergency electrical work. Available 24/7.',
    tags:['Wiring','Inverter','Switchboard','Emergency 24/7'],
    price:'₹200/hr', since:'2012' },
  { id:2,  name:'Arora Electric Hub',       cat:'electrical', catLabel:'Electrician',       icon:'⚡', bg:'rgba(234,179,8,0.12)',   border:'rgba(234,179,8,0.25)',   rating:4.6, reviews:143, loc:'Shimlapuri',     phone:'+91 93160 90123', exp:'14 yrs', verified:true,
    desc:'Home automation, smart switches, CCTV wiring, DB board installation, solar panel wiring and power backup systems.',
    tags:['Home Automation','Smart Switches','Solar Wiring','Power Backup'],
    price:'₹250/hr', since:'2010' },
  { id:3,  name:'Gupta Power Solutions',    cat:'electrical', catLabel:'Electrician',       icon:'⚡', bg:'rgba(234,179,8,0.12)',   border:'rgba(234,179,8,0.25)',   rating:4.7, reviews:98,  loc:'Sarabha Nagar',  phone:'+91 94172 11234', exp:'8 yrs',  verified:true,
    desc:'Residential and commercial electrical fitting, meter installation, short-circuit diagnosis and load balancing.',
    tags:['Commercial','Meter Fix','Load Balancing','Short Circuit'],
    price:'₹180/hr', since:'2016' },
  { id:4,  name:'Singh Electric Works',     cat:'electrical', catLabel:'Electrician',       icon:'⚡', bg:'rgba(234,179,8,0.12)',   border:'rgba(234,179,8,0.25)',   rating:4.5, reviews:76,  loc:'Dugri',          phone:'+91 88726 22345', exp:'6 yrs',  verified:false,
    desc:'Fan installation, light fitting, extension boards, plug point repairs and basic home electrical maintenance.',
    tags:['Fan Installation','Light Fitting','Plug Points'],
    price:'₹150/hr', since:'2018' },
  // PLUMBERS
  { id:5,  name:'Gill Plumbing Works',      cat:'plumbing',   catLabel:'Plumber',           icon:'🔧', bg:'rgba(6,182,212,0.12)',   border:'rgba(6,182,212,0.25)',   rating:4.7, reviews:187, loc:'BRS Nagar',      phone:'+91 98765 23456', exp:'9 yrs',  verified:true,
    desc:'Pipe fitting, bathroom renovation, water tank cleaning, leak repairs, and new bathroom fitting specialists.',
    tags:['Pipe Fitting','Leakage Fix','Tank Cleaning','Bathroom Reno'],
    price:'₹200/hr', since:'2015' },
  { id:6,  name:'Dev Plumbing Solutions',   cat:'plumbing',   catLabel:'Plumber',           icon:'🔧', bg:'rgba(6,182,212,0.12)',   border:'rgba(6,182,212,0.25)',   rating:4.6, reviews:134, loc:'Rishi Nagar',    phone:'+91 94170 23401', exp:'7 yrs',  verified:true,
    desc:'Flush tank repair, motor pump installation, underground pipeline, concealed piping and water pressure issues.',
    tags:['Flush Tank','Motor Pump','Pipeline','Concealed Piping'],
    price:'₹180/hr', since:'2017' },
  { id:7,  name:'Yadav Sanitary Works',     cat:'plumbing',   catLabel:'Plumber',           icon:'🔧', bg:'rgba(6,182,212,0.12)',   border:'rgba(6,182,212,0.25)',   rating:4.4, reviews:89,  loc:'Haibowal',       phone:'+91 97803 34512', exp:'5 yrs',  verified:false,
    desc:'Geyser installation, tap fitting, basin & commode fixing, water purifier fitting and minor drain cleaning.',
    tags:['Geyser Fit','Tap Repair','Commode Fix','Drain Clean'],
    price:'₹160/hr', since:'2019' },
  // CARPENTERS
  { id:8,  name:'Singh Carpentry Studio',   cat:'carpentry',  catLabel:'Carpenter',         icon:'🪚', bg:'rgba(249,115,22,0.12)',  border:'rgba(249,115,22,0.25)',  rating:4.8, reviews:156, loc:'Dugri',          phone:'+91 97800 34567', exp:'15 yrs', verified:true,
    desc:'Custom furniture, door & window repair, modular kitchens, wardrobes and false ceiling work. Specialised in teak wood.',
    tags:['Modular Kitchen','Custom Furniture','False Ceiling','Teak Wood'],
    price:'₹300/hr', since:'2009' },
  { id:9,  name:'Bhatia Wood Works',        cat:'carpentry',  catLabel:'Carpenter',         icon:'🪚', bg:'rgba(249,115,22,0.12)',  border:'rgba(249,115,22,0.25)',  rating:4.7, reviews:89,  loc:'Focal Point',    phone:'+91 98141 01234', exp:'18 yrs', verified:true,
    desc:'Almirahs, beds, sofa repair, wooden flooring, office partitions and commercial interior woodwork.',
    tags:['Wooden Flooring','Almirahs','Sofa Repair','Office Partition'],
    price:'₹280/hr', since:'2006' },
  { id:10, name:'Kapoor Interior Designs',  cat:'carpentry',  catLabel:'Carpenter',         icon:'🪚', bg:'rgba(249,115,22,0.12)',  border:'rgba(249,115,22,0.25)',  rating:4.5, reviews:62,  loc:'Civil Lines',    phone:'+91 95013 45678', exp:'10 yrs', verified:false,
    desc:'Interior woodwork, POP false ceilings, plywood partitions, door polishing and modular furniture assembly.',
    tags:['POP Ceiling','Plywood Work','Door Polish','Modular Assembly'],
    price:'₹250/hr', since:'2014' },
  // PAINTERS
  { id:11, name:'Verma Painters',           cat:'painting',   catLabel:'Painter',           icon:'🎨', bg:'rgba(236,72,153,0.12)',  border:'rgba(236,72,153,0.25)',  rating:4.6, reviews:98,  loc:'Civil Lines',    phone:'+91 95010 56789', exp:'6 yrs',  verified:true,
    desc:'Interior & exterior wall painting, texture painting, waterproofing coatings and wood polish for doors and windows.',
    tags:['Texture Painting','Waterproofing','Wood Polish','Exterior'],
    price:'₹150/hr', since:'2018' },
  { id:12, name:'Malhotra Colour Studio',   cat:'painting',   catLabel:'Painter',           icon:'🎨', bg:'rgba(236,72,153,0.12)',  border:'rgba(236,72,153,0.25)',  rating:4.8, reviews:114, loc:'Pakhowal Road',  phone:'+91 99142 67890', exp:'11 yrs', verified:true,
    desc:'Asian Paints, Nerolac & Dulux specialist. Stencil designs, ombre walls, epoxy flooring and full home repaints.',
    tags:['Asian Paints','Stencil Design','Epoxy Floor','Ombre Walls'],
    price:'₹180/hr', since:'2013' },
  { id:13, name:'Patel Brush Works',        cat:'painting',   catLabel:'Painter',           icon:'🎨', bg:'rgba(236,72,153,0.12)',  border:'rgba(236,72,153,0.25)',  rating:4.4, reviews:51,  loc:'Gurdev Nagar',   phone:'+91 85580 78901', exp:'4 yrs',  verified:false,
    desc:'Budget-friendly interior painting, colour consultation and single room makeovers. Fast turnaround.',
    tags:['Budget Friendly','Fast Turnaround','Colour Consult'],
    price:'₹120/hr', since:'2020' },
  // AC REPAIR
  { id:14, name:'Cool Air AC Services',     cat:'ac',         catLabel:'AC Repair',         icon:'❄️', bg:'rgba(56,189,248,0.12)',  border:'rgba(56,189,248,0.25)',  rating:4.9, reviews:302, loc:'Sarabha Nagar',  phone:'+91 99140 45678', exp:'8 yrs',  verified:true,
    desc:'AC installation, gas refilling, deep servicing, compressor repair for all brands — Daikin, LG, Voltas, Blue Star.',
    tags:['Gas Refill','Deep Service','All Brands','Installation'],
    price:'₹400/visit', since:'2016' },
  { id:15, name:'IceBreaker AC & Fridge',   cat:'ac',         catLabel:'AC Repair',         icon:'❄️', bg:'rgba(56,189,248,0.12)',  border:'rgba(56,189,248,0.25)',  rating:4.8, reviews:177, loc:'Haibowal',       phone:'+91 85580 12340', exp:'5 yrs',  verified:true,
    desc:'Window & split AC repair, fridge compressor change, deep cleaning and annual AMC packages at best rates.',
    tags:['Split AC','Window AC','Fridge Repair','AMC Packages'],
    price:'₹350/visit', since:'2019' },
  // APPLIANCE REPAIR
  { id:16, name:'QuickFix Appliances',      cat:'appliance',  catLabel:'Appliance Repair',  icon:'🔌', bg:'rgba(167,139,250,0.12)', border:'rgba(167,139,250,0.25)', rating:4.7, reviews:231, loc:'Gurdev Nagar',   phone:'+91 88720 67890', exp:'10 yrs', verified:true,
    desc:'Same-day repair for washing machines, refrigerators, microwaves and dishwashers. All brands, doorstep service.',
    tags:['Washing Machine','Fridge','Microwave','Same Day'],
    price:'₹299/visit', since:'2014' },
  { id:17, name:'Ludhiana Home Appliances', cat:'appliance',  catLabel:'Appliance Repair',  icon:'🔌', bg:'rgba(167,139,250,0.12)', border:'rgba(167,139,250,0.25)', rating:4.6, reviews:88,  loc:'Model Town',     phone:'+91 76962 89012', exp:'7 yrs',  verified:true,
    desc:'Geysers, water heaters, chimneys, ovens and all kitchen appliance repairs. Genuine spare parts used.',
    tags:['Geyser Repair','Chimney','Kitchen Appliances','Genuine Parts'],
    price:'₹250/visit', since:'2017' },
  // CCTV
  { id:18, name:'SecureHome CCTV',          cat:'cctv',       catLabel:'CCTV / Security',   icon:'📷', bg:'rgba(52,211,153,0.12)',  border:'rgba(52,211,153,0.25)',  rating:4.8, reviews:74,  loc:'Pakhowal Road',  phone:'+91 98550 78901', exp:'7 yrs',  verified:true,
    desc:'CCTV installation, DVR/NVR setup, video door phones, smart locks and complete home & office security solutions.',
    tags:['CCTV Install','DVR Setup','Smart Lock','Video Door Phone'],
    price:'₹500/visit', since:'2017' },
  { id:19, name:'SafeGuard Security',       cat:'cctv',       catLabel:'CCTV / Security',   icon:'📷', bg:'rgba(52,211,153,0.12)',  border:'rgba(52,211,153,0.25)',  rating:4.6, reviews:49,  loc:'BRS Nagar',      phone:'+91 93162 90123', exp:'5 yrs',  verified:false,
    desc:'IP camera installation, motion sensors, alarm systems and 24x7 remote monitoring setup for homes and shops.',
    tags:['IP Camera','Motion Sensor','Alarm System','Remote Monitoring'],
    price:'₹450/visit', since:'2019' },
  // PEST CONTROL
  { id:20, name:'Ludhiana Pest Control',    cat:'pest',       catLabel:'Pest Control',      icon:'🐛', bg:'rgba(251,113,133,0.12)', border:'rgba(251,113,133,0.25)', rating:4.5, reviews:112, loc:'Shastri Nagar',  phone:'+91 76960 89012', exp:'11 yrs', verified:true,
    desc:'Annual pest contracts, cockroach & termite treatment, mosquito fogging. Herbal & chemical options available.',
    tags:['Termite Treatment','Cockroach','Annual Contract','Herbal Option'],
    price:'₹800/session', since:'2013' },
  { id:21, name:'CleanSweep Pest Experts',  cat:'pest',       catLabel:'Pest Control',      icon:'🐛', bg:'rgba(251,113,133,0.12)', border:'rgba(251,113,133,0.25)', rating:4.4, reviews:67,  loc:'Haibowal',       phone:'+91 88722 01234', exp:'6 yrs',  verified:true,
    desc:'Rat extermination, bedbug removal, ant control and pre-construction anti-termite treatment.',
    tags:['Rat Removal','Bedbug','Ant Control','Pre-Construction'],
    price:'₹700/session', since:'2018' },
];

const REVIEWS = [
  { name:'Rajiv Sharma',    initials:'RS', service:'Electrician',    rating:5, text:'Sharma Electricals came within 40 minutes of booking! Fixed my short circuit perfectly. Super professional and clean work. Highly recommend to everyone in Model Town.' },
  { name:'Priya Mehta',     initials:'PM', service:'AC Repair',      rating:5, text:'Cool Air guys are the best in Ludhiana. My AC was leaking and making noise. They serviced it, refilled the gas and now it cools like brand new. Price was totally reasonable.' },
  { name:'Harpreet Singh',  initials:'HS', service:'Plumber',        rating:5, text:'Gill Plumbing fixed my bathroom pipe burst at 10 PM! Emergency service is real. The plumber was courteous, cleaned up after work too. Will definitely use again.' },
  { name:'Anita Bhatia',    initials:'AB', service:'Painter',        rating:4, text:'Malhotra Colour Studio did a phenomenal job on my living room. The ombre wall looks absolutely stunning. They finished 2 rooms in 3 days, no mess, great finishing.' },
  { name:'Vikram Arora',    initials:'VA', service:'Carpenter',      rating:5, text:'Singh Carpentry built my entire modular kitchen in 5 days. The quality of wood and finishing is top-notch. Very happy with the result. Already recommended to 3 friends!' },
  { name:'Simran Kaur',     initials:'SK', service:'Pest Control',   rating:4, text:'After the monsoon we had a major cockroach problem. Ludhiana Pest Control came same day, did thorough treatment. Zero cockroaches for 3 months now. Great service!' },
  { name:'Deepak Gupta',    initials:'DG', service:'CCTV',           rating:5, text:'SecureHome installed 6 cameras in my shop professionally. DVR is working great, remote access on phone works perfectly. Competitive pricing and honest service.' },
  { name:'Ritu Verma',      initials:'RV', service:'Appliance Repair',rating:5, text:'QuickFix repaired my Samsung washing machine in 2 hours. The technician explained exactly what was wrong, showed me the damaged part and charged a fair price. 10/10!' },
  { name:'Manpreet Singh',  initials:'MS', service:'Electrician',    rating:5, text:'Arora Electric Hub did complete home automation for us — smart lights, smart switches, automated curtains. The work took 4 days and the result is absolutely brilliant!' },
];

// ===== STATE =====
let activeFilter = 'all';
let searchQuery = '';
let visibleCount = 8;
const PAGE_SIZE = 4;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initParticles();
  initNav();
  buildOrbitCards();
  renderServices();
  renderFilterPills();
  renderProviders();
  renderReviews();
  initScrollReveal();
});

// ===== CURSOR =====
function initCursor() {
  const cursor = document.getElementById('cursor');
  if (!cursor) return;
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });
  document.querySelectorAll('a,button,.prov-card,.svc-card').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('big'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('big'));
  });
}

// ===== PARTICLES =====
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = window.innerWidth, H = window.innerHeight;
  canvas.width = W; canvas.height = H;
  window.addEventListener('resize', () => {
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W; canvas.height = H;
  });
  const particles = Array.from({length: 60}, () => ({
    x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
    r: Math.random() * 1.5 + 0.5,
    alpha: Math.random() * 0.4 + 0.1
  }));
  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(99,102,241,${p.alpha})`;
      ctx.fill();
    });
    // draw faint connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(99,102,241,${0.06 * (1 - dist/100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

// ===== NAV =====
function initNav() {
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  });
}
function toggleMobileMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}
function closeMobileMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
}

// ===== 3D ORBIT =====
function buildOrbitCards() {
  const container = document.getElementById('orbitCards');
  if (!container) return;
  const icons = ['⚡','🔧','🪚','🎨','❄️','🔌','📷','🐛'];
  const radius = 180;
  icons.forEach((icon, i) => {
    const angle = (i / icons.length) * 360;
    const delay = -(i / icons.length) * 20;
    const card = document.createElement('div');
    card.className = 'orbit-card';
    card.textContent = icon;
    card.title = CATEGORIES[i+1]?.name || icon;
    // Position on circle
    const rad = (angle * Math.PI) / 180;
    const x = Math.cos(rad) * radius;
    const y = Math.sin(rad) * radius;
    card.style.cssText = `
      margin-left: ${x}px;
      margin-top: ${y}px;
      transform: translate(-50%, -50%);
      animation: orbitSpin ${18 + i*1.5}s linear ${delay}s infinite;
      animation-play-state: running;
    `;
    container.appendChild(card);
  });
  // Custom orbit keyframes injected
  if (!document.getElementById('orbitStyle')) {
    const style = document.createElement('style');
    style.id = 'orbitStyle';
    style.textContent = icons.map((_, i) => {
      const r = 180;
      const dur = 18 + i * 1.5;
      const startAngle = (i / icons.length) * 360;
      return `
        .orbit-card:nth-child(${i+1}) {
          animation: orbit${i} ${dur}s linear infinite;
        }
        @keyframes orbit${i} {
          from { transform: translate(-50%,-50%) rotate(${startAngle}deg) translateX(${r}px) rotate(-${startAngle}deg); }
          to   { transform: translate(-50%,-50%) rotate(${startAngle+360}deg) translateX(${r}px) rotate(-${startAngle+360}deg); }
        }
      `;
    }).join('');
    document.head.appendChild(style);
  }
  // Reposition all cards to orbit center
  container.querySelectorAll('.orbit-card').forEach((card, i) => {
    card.style.position = 'absolute';
    card.style.top = '50%';
    card.style.left = '50%';
    card.style.marginLeft = '0';
    card.style.marginTop = '0';
  });
}

// ===== SERVICES =====
function renderServices() {
  const grid = document.getElementById('servicesGrid');
  if (!grid) return;
  grid.innerHTML = CATEGORIES.map(cat => `
    <div class="svc-card ${activeFilter === cat.id ? 'active' : ''}"
         style="--card-color:${cat.color}22;--card-color-border:${cat.color}66;--card-glow:${cat.glow};--card-icon-bg:${cat.color}1a;--card-icon-border:${cat.color}33"
         onclick="setCategoryFilter('${cat.id}')">
      <div class="svc-shimmer"></div>
      <div class="svc-3d-icon">${cat.icon}</div>
      <div class="svc-name">${cat.name}</div>
      <div class="svc-count">${cat.count} providers</div>
    </div>
  `).join('');
}

// ===== FILTER PILLS =====
function renderFilterPills() {
  const bar = document.getElementById('filterPills');
  if (!bar) return;
  bar.innerHTML = CATEGORIES.map(cat => `
    <button class="pill ${activeFilter === cat.id ? 'active' : ''}"
            onclick="setCategoryFilter('${cat.id}')">
      ${cat.icon} ${cat.name}
    </button>
  `).join('');
}

// ===== PROVIDERS =====
function getFiltered() {
  return PROVIDERS.filter(p => {
    const matchCat = activeFilter === 'all' || p.cat === activeFilter;
    const q = searchQuery.toLowerCase().trim();
    const matchQ = !q ||
      p.name.toLowerCase().includes(q) ||
      p.catLabel.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q)) ||
      p.loc.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q);
    return matchCat && matchQ;
  });
}

function renderProviders() {
  const grid = document.getElementById('providersGrid');
  const noRes = document.getElementById('noResults');
  const lmBtn = document.getElementById('loadMoreBtn');
  if (!grid) return;

  const filtered = getFiltered();
  const shown = filtered.slice(0, visibleCount);

  if (filtered.length === 0) {
    grid.innerHTML = '';
    noRes.classList.remove('hidden');
  } else {
    noRes.classList.add('hidden');
    grid.innerHTML = shown.map(p => providerCard(p)).join('');
    // re-init cursor on new cards
    document.querySelectorAll('.prov-card').forEach(el => {
      const cursor = document.getElementById('cursor');
      if (cursor) {
        el.addEventListener('mouseenter', () => cursor.classList.add('big'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('big'));
      }
    });
  }

  if (lmBtn) {
    if (visibleCount >= filtered.length) {
      lmBtn.classList.add('hidden');
    } else {
      lmBtn.classList.remove('hidden');
      lmBtn.textContent = `Load More Providers (${filtered.length - visibleCount} more) ↓`;
    }
  }
}

function providerCard(p) {
  const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? '½' : '');
  return `
    <div class="prov-card" onclick="openProviderModal(${p.id})">
      <div class="prov-header">
        <div class="prov-avatar ${p.verified ? '' : 'unverified'}" style="background:${p.bg};border:1px solid ${p.border}">${p.icon}</div>
        <div class="prov-info">
          <div class="prov-name">${p.name}</div>
          <div class="prov-cat">${p.catLabel}</div>
          <div class="prov-exp">${p.exp} experience · Since ${p.since}</div>
          <div class="prov-rating">
            <span class="stars">${stars}</span>
            <span class="r-val">${p.rating}</span>
            <span class="r-count">(${p.reviews} reviews)</span>
          </div>
        </div>
        ${p.verified ? '<span class="prov-badge">✓ VERIFIED</span>' : ''}
      </div>
      <div class="prov-body">
        <p class="prov-desc">${p.desc}</p>
        <div class="prov-tags">${p.tags.map(t => `<span class="ptag">${t}</span>`).join('')}</div>
      </div>
      <div class="prov-footer">
        <div class="prov-loc">📍 ${p.loc}, Ludhiana</div>
        <div class="prov-actions">
          <button class="btn-call-sm" onclick="event.stopPropagation();callPro('${p.phone}','${p.name}')">📞 Call</button>
          <button class="btn-book-sm" onclick="event.stopPropagation();openBookingModal('${p.name}','${p.catLabel}')">Book</button>
        </div>
      </div>
    </div>
  `;
}

function loadMore() {
  visibleCount += PAGE_SIZE;
  renderProviders();
}

// ===== FILTER ACTIONS =====
function setCategoryFilter(id) {
  activeFilter = id;
  visibleCount = 8;
  renderServices();
  renderFilterPills();
  renderProviders();
  document.getElementById('providers').scrollIntoView({ behavior:'smooth', block:'start' });
}

function filterProviders() {
  searchQuery = document.getElementById('providerSearch').value;
  visibleCount = 8;
  renderProviders();
}

function liveSearch() {
  searchQuery = document.getElementById('heroSearch').value;
  renderProviders();
}

function doSearch() {
  searchQuery = document.getElementById('heroSearch').value;
  visibleCount = 8;
  activeFilter = 'all';
  renderServices();
  renderFilterPills();
  renderProviders();
  document.getElementById('providers').scrollIntoView({ behavior:'smooth', block:'start' });
}

function quickSearch(term) {
  document.getElementById('heroSearch').value = term;
  searchQuery = term;
  activeFilter = 'all';
  visibleCount = 8;
  renderServices();
  renderFilterPills();
  renderProviders();
  document.getElementById('providers').scrollIntoView({ behavior:'smooth', block:'start' });
}

// ===== REVIEWS =====
function renderReviews() {
  const grid = document.getElementById('reviewsGrid');
  if (!grid) return;
  grid.innerHTML = REVIEWS.map(r => `
    <div class="rev-card">
      <div class="rev-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div>
      <p class="rev-text">"${r.text}"</p>
      <div class="rev-author">
        <div class="rev-avatar">${r.initials}</div>
        <div>
          <div class="rev-name">${r.name}</div>
          <div class="rev-service">${r.service}</div>
        </div>
      </div>
    </div>
  `).join('');
}

// ===== PROVIDER MODAL =====
function openProviderModal(id) {
  const p = PROVIDERS.find(x => x.id === id);
  if (!p) return;
  const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? '½' : '');
  document.getElementById('modalContent').innerHTML = `
    <div style="display:flex;align-items:center;gap:16px;margin-bottom:20px">
      <div style="width:64px;height:64px;border-radius:16px;background:${p.bg};border:1px solid ${p.border};display:flex;align-items:center;justify-content:center;font-size:30px;flex-shrink:0;box-shadow:0 8px 24px rgba(0,0,0,0.4)">${p.icon}</div>
      <div>
        <div class="modal-title" style="margin-bottom:2px">${p.name}</div>
        <div style="font-size:13px;color:var(--accent2);font-weight:600">${p.catLabel} · ${p.exp} experience</div>
        <div style="font-size:12px;color:var(--text3)">Operating since ${p.since}</div>
      </div>
      ${p.verified ? `<span class="prov-badge" style="margin-left:auto">✓ VERIFIED</span>` : ''}
    </div>
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px">
      <span style="color:#eab308;font-size:16px">${stars}</span>
      <strong style="color:var(--text)">${p.rating}</strong>
      <span style="color:var(--text3);font-size:13px">(${p.reviews} verified reviews)</span>
    </div>
    <p style="font-size:14px;color:var(--text2);line-height:1.75;margin-bottom:16px">${p.desc}</p>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:20px">
      ${p.tags.map(t => `<span class="ptag">${t}</span>`).join('')}
    </div>
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:16px;font-size:13px;color:var(--text2);margin-bottom:20px;display:grid;grid-template-columns:1fr 1fr;gap:10px">
      <div>📍 <strong style="color:var(--text)">${p.loc}, Ludhiana</strong></div>
      <div>💰 <strong style="color:var(--text)">${p.price}</strong></div>
      <div>📞 <strong style="color:var(--text)">${p.phone}</strong></div>
      <div>🎖️ <strong style="color:var(--text)">${p.exp} experience</strong></div>
    </div>
    <div style="display:flex;gap:10px">
      <button class="btn-call-sm" style="flex:1;padding:12px;font-size:14px;border-radius:12px" onclick="callPro('${p.phone}','${p.name}')">📞 Call Now</button>
      <button class="btn-neon" style="flex:1;padding:12px;font-size:14px;border-radius:12px" onclick="closeModal();openBookingModal('${p.name}','${p.catLabel}')">📅 Book Service</button>
    </div>
  `;
  openModal();
}

// ===== BOOKING MODAL =====
function openBookingModal(providerName = '', service = '') {
  document.getElementById('modalContent').innerHTML = `
    <div class="modal-title">📅 Book a Service</div>
    <p class="modal-sub">${providerName ? `Booking with <strong>${providerName}</strong> — ${service}` : "Fill in your details. We'll connect you with the best local pro within 30 minutes."}</p>
    <div class="m-form">
      <input type="text" id="f_name" placeholder="Your Full Name" required/>
      <input type="tel" id="f_phone" placeholder="Phone Number (+91...)" required/>
      <input type="text" id="f_area" placeholder="Your Area / Locality in Ludhiana" required/>
      <select id="f_service">
        <option value="">Select Service Type</option>
        ${CATEGORIES.filter(c => c.id !== 'all').map(c => `<option value="${c.name}" ${c.name === service ? 'selected' : ''}>${c.icon} ${c.name}</option>`).join('')}
      </select>
      <input type="text" id="f_date" placeholder="Preferred Date (e.g. 15 April 2026)" />
      <textarea id="f_desc" rows="3" placeholder="Describe the issue briefly…"></textarea>
      <div class="m-divider">Secure Booking</div>
      <button class="btn-neon" onclick="submitBooking('${providerName}')">Confirm Booking ✓</button>
    </div>
  `;
  openModal();
}

// ===== LISTING MODAL =====
function openListingModal() {
  document.getElementById('modalContent').innerHTML = `
    <div class="modal-title">🚀 List Your Business</div>
    <p class="modal-sub">Join 500+ local professionals on FixIt Ludhiana. Free forever. Get direct leads daily.</p>
    <div class="m-form">
      <input type="text" id="f_biz" placeholder="Business / Your Name"/>
      <input type="text" id="f_owner" placeholder="Owner Name"/>
      <input type="tel" id="f_phone" placeholder="Phone Number (+91...)"/>
      <select id="f_cat">
        <option value="">Select Your Service Category</option>
        ${CATEGORIES.filter(c => c.id !== 'all').map(c => `<option>${c.icon} ${c.name}</option>`).join('')}
      </select>
      <input type="text" id="f_area" placeholder="Your Area / Locality in Ludhiana"/>
      <input type="text" id="f_exp" placeholder="Years of Experience"/>
      <textarea id="f_about" rows="3" placeholder="Brief description of your services…"></textarea>
      <button class="btn-neon" onclick="submitListing()">Submit Free Listing →</button>
    </div>
  `;
  openModal();
}

// ===== MODAL HELPERS =====
function openModal() {
  document.getElementById('mainModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('mainModal').classList.add('hidden');
  document.body.style.overflow = '';
}
document.getElementById('mainModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

// ===== FORM SUBMIT =====
function submitBooking(providerName) {
  const name = document.getElementById('f_name')?.value?.trim();
  const phone = document.getElementById('f_phone')?.value?.trim();
  const area = document.getElementById('f_area')?.value?.trim();
  if (!name) { showToast('⚠️ Please enter your name.'); return; }
  if (!phone || phone.length < 8) { showToast('⚠️ Please enter a valid phone number.'); return; }
  if (!area) { showToast('⚠️ Please enter your area in Ludhiana.'); return; }
  closeModal();
  showToast(`🎉 Booking confirmed${providerName ? ` with ${providerName}` : ''}! You'll receive a call at ${phone} within 30 minutes.`);
}

function submitListing() {
  const biz = document.getElementById('f_biz')?.value?.trim();
  const phone = document.getElementById('f_phone')?.value?.trim();
  if (!biz) { showToast('⚠️ Please enter your business name.'); return; }
  if (!phone || phone.length < 8) { showToast('⚠️ Please enter a valid phone number.'); return; }
  closeModal();
  showToast('✅ Listing submitted! Our team will review and go live within 24 hours.');
}

function callPro(phone, name) {
  showToast(`📞 Calling ${name} at ${phone}…`);
}

// ===== TOAST =====
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.add('hidden'), 4000);
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.svc-card, .prov-card, .rev-card, .how-card').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.5s ${i * 0.04}s ease, transform 0.5s ${i * 0.04}s ease, border-color 0.3s, box-shadow 0.3s`;
    observer.observe(el);
  });
}

// ===== KEYBOARD SHORTCUT =====
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
  if (e.key === '/' && !['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) {
    e.preventDefault();
    document.getElementById('providerSearch')?.focus();
  }
});
