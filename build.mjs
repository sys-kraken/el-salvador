// Static site generator for the Elsalvador Beach Resort redesign.
// Run: node build.mjs   → writes each page as <folder>/index.html (clean URLs).
import { writeFileSync, mkdirSync } from 'node:fs';

const SITE = {
  name: 'Elsalvador Beach Resort',
  phones: ['+63 923 145 5613', '+63 916 605 8070'],
  landline: '(032) 516 2252',
  coco: '0966 201 4740',
  email: 'sales@elsalvadorresort.com',
  address: 'km 30, Barangay Sabang, Danao City, Cebu 6004, Philippines',
  facebook: 'https://www.facebook.com/elsalvadorbeachresortofficial',
  instagram: 'https://www.instagram.com/elsalvadorbeachresortofficial/',
};
const tel = n => 'tel:' + n.replace(/[^\d+]/g, '').replace(/^0/, '+63');

const STD = [
  'Buffet breakfast included',
  'Children 10 and below (max. 2) stay free when sharing a bed with adults, without extra bed',
  'Free use of swimming pool (proper swimming attire required)',
  '20% off selected Elsa Spa services (except room service)',
  "20% off at Buddy's KTV",
  'Free access to the gym',
];
const EXTRAS = [
  ['Extra person', '₱400'],
  ['Extra person with bed (without breakfast)', '₱700'],
  ['Extra breakfast · adult', '₱435'],
  ['Extra breakfast · kid', '₱350'],
];

const ROOMS = [
  { slug: 'garden-view-economy', name: 'Garden View Economy', pax: 2, price: 3488,
    beds: 'Two single beds',
    amen: ['Two single beds', 'Shower', '24" LED TV with cable', 'WiFi internet access', 'Complimentary mineral water'],
    imgs: ['rooms/garden-view-economy-2.jpg', 'rooms/garden-view-economy-3.jpg', 'rooms/garden-view-economy-1.jpg', 'rooms/garden-view-economy-4.jpg'] },
  { slug: 'poolside-superior', name: 'Poolside Superior', pax: 2, price: 4200,
    beds: 'One queen bed · terrace',
    amen: ['One queen-sized bed', 'Terrace', 'Mini refrigerator', 'Safety deposit box', 'Hot and cold shower', '32" LED TV with cable', 'WiFi internet access', 'Complimentary coffee and mineral water'],
    imgs: ['rooms/poolside-superior-2.jpg', 'rooms/poolside-superior-1.jpg', 'rooms/poolside-superior-3.jpg'] },
  { slug: 'elsalvador-deluxe-front-wing', name: 'Elsalvador Deluxe (Front Wing)', short: 'Deluxe · Front Wing', pax: 2, price: 4275,
    beds: 'Deluxe room for two',
    amen: [],
    imgs: ['rooms/deluxe-front-wing-1.jpg', 'rooms/deluxe-front-wing-3.jpg', 'rooms/deluxe-front-wing-4.jpg'] },
  { slug: 'deluxe-garden-wing', name: 'Elsalvador Deluxe (Garden Wing)', short: 'Deluxe · Garden Wing', pax: 2, price: 4475,
    beds: 'One queen bed · bath tub',
    amen: ['One queen-sized bed', 'Terrace', 'Mini refrigerator', 'Safety deposit box', 'Hot and cold shower with bath tub', 'Split-type aircon', '32" LED TV with cable', 'WiFi internet access', 'Complimentary coffee and mineral water'],
    imgs: ['rooms/deluxe-garden-wing-3.jpg', 'rooms/deluxe-garden-wing-2.jpg', 'rooms/deluxe-garden-wing-1.jpg', 'rooms/deluxe-garden-wing-4.jpg'] },
  { slug: 'poolside-family-superior', name: 'Poolside Family Superior', pax: 4, price: 6200,
    beds: 'Two double beds',
    amen: ['Two double-sized beds', 'Mini refrigerator', 'Safety deposit box', 'Hot and cold shower', 'Window AC', '32" LED TV with cable', 'WiFi internet access', 'Complimentary coffee and mineral water'],
    imgs: ['poolside-family.jpg', 'pool-lagoon.jpg'] },
  { slug: 'poolside-family-premier', name: 'Poolside Family Premier', pax: 4, price: 6500,
    beds: 'Two double beds · terrace',
    amen: ['Two double-sized beds', 'Terrace', 'Mini refrigerator', 'Safety deposit box', 'Hot and cold shower', 'Window AC', '32" LED TV with cable', 'WiFi internet access', 'Complimentary coffee and mineral water'],
    imgs: ['rooms/poolside-family-premier-2.jpg', 'rooms/poolside-family-premier-3.jpg', 'rooms/poolside-family-premier-1.jpg', 'rooms/poolside-family-premier-4.jpg'] },
  { slug: 'deluxe-family', name: 'Elsalvador Deluxe Family', short: 'Deluxe Family', pax: 4, price: 6575,
    beds: 'Two double beds · terrace',
    amen: ['Two double-sized beds', 'Terrace', 'Mini refrigerator', 'Complimentary slippers', 'Safety deposit box', 'Hot and cold shower', 'Split-type aircon', '32" LED TV with cable', 'WiFi internet access', 'Complimentary coffee and mineral water'],
    imgs: ['rooms/deluxe-family-1.jpg', 'rooms/deluxe-family-3.jpg', 'rooms/deluxe-family-2.jpg', 'rooms/deluxe-family-4.jpg'] },
  { slug: 'garden-view-family', name: 'Garden View Family with Mini Kitchen', short: 'Garden View Family', pax: 4, price: 6888,
    beds: 'Two double beds · mini kitchen',
    amen: ['Two double-sized beds', 'Mini kitchen with free use of cooking utensils', 'Safety deposit box', 'Hot and cold shower with bath tub', 'Window AC', '32" LED TV with cable', 'WiFi internet access', 'Complimentary coffee and mineral water'],
    imgs: ['rooms/garden-view-family-2.jpg', 'rooms/garden-view-family-4.jpg', 'rooms/garden-view-family-3.jpg', 'rooms/garden-view-family-1.jpg'] },
];
const peso = n => '₱' + n.toLocaleString('en-US');

const NAV = [
  ['index.html', 'Home'], ['rooms.html', 'Accommodation'], ['facilities.html', 'Facilities'],
  ['tariff.html', 'Day Use'], ['events.html', 'Events'], ['coco-restaurant.html', 'Coco Restaurant'], ['contact.html', 'Contact'],
];

const ARROW = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

const roomCard = r => `
      <a class="room reveal" href="room-${r.slug}.html">
        <div class="ph"><img src="img/${r.imgs[0]}" alt="${r.name}" loading="lazy"></div>
        <div class="body">
          <h3>${r.short || r.name}</h3>
          <div class="meta">${r.pax} guests · ${r.beds}</div>
          <div class="foot">
            <div class="price"><small>From</small><b>${peso(r.price)}</b> <span>/night</span></div>
            <span class="arrow">${ARROW}</span>
          </div>
        </div>
      </a>`;

const rateRows = (link = true) => ROOMS.map(r => `
          <tr><td>${link ? `<a href="room-${r.slug}.html">${r.name}</a>` : r.name}</td><td class="c">${r.pax} pax</td><td class="r">${peso(r.price)}</td></tr>`).join('');

const popup = `
<div class="modal" id="rates-modal" role="dialog" aria-modal="true" aria-labelledby="rates-title">
  <div class="poster">
    <button class="x" data-close aria-label="Close">&times;</button>
    <div class="poster-top">
      <span class="lg"><img src="img/logo.png" alt=""></span>
      <h2 id="rates-title">ROOM RATES</h2>
      <span class="date">June – December 2026</span>
    </div>
    <div class="poster-body">
      <div class="when"><b>June to December rates</b><small>Excluding peak periods (Dec 24–26, 30–31 and Jan 1)</small></div>
      <table>
        <thead><tr><th>Room type</th><th>Rate</th></tr></thead>
        <tbody>${ROOMS.map(r => `
          <tr><td>${r.name}<span class="pax">· ${r.pax} pax</span></td><td>PHP ${r.price.toLocaleString('en-US')}</td></tr>`).join('')}
        </tbody>
      </table>
      <div class="poster-cols">
        <div><h5>Extras</h5><ul>${EXTRAS.map(([a, b]) => `<li>${a}: ${b}</li>`).join('')}</ul></div>
        <div><h5>Standard inclusions</h5><ul><li>Access to swimming pool and beach</li><li>Complimentary breakfast buffet</li><li>In-house guests get 20% off at Elsa Spa &amp; Buddy's KTV (selected services)</li></ul></div>
      </div>
      <p class="small">For everyone's comfort, heavy meals are not allowed inside the rooms (except Garden View Family rooms with a mini kitchen). Snacks are welcome. If you'd like to bring food, you can rent a beachfront cottage or trellis, available until 5:00 PM.</p>
      <div class="actions">
        <a href="contact.html" class="btn btn-sun">Book now</a>
        <a href="rooms.html" class="btn btn-line" data-close>View rooms</a>
      </div>
    </div>
  </div>
</div>`;

const layout = ({ file, title, desc, body, popupAuto = false }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="icon" href="img/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;1,9..144,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
</head>
<body${popupAuto ? ' data-popup="auto"' : ''}>

<header class="nav">
  <div class="wrap">
    <a href="index.html" class="brand"><img src="img/logo.png" alt="Elsalvador Beach Resort"></a>
    <button class="burger" id="burger" aria-label="Menu" aria-expanded="false" aria-controls="links"><span></span><span></span></button>
    <nav class="links" id="links">
${NAV.slice(1).map(([h, t]) => `      <a href="${h}"${(file === h || (h === 'rooms.html' && file.startsWith('room-'))) ? ' class="active"' : ''}>${t}</a>`).join('\n')}
      <a href="#" class="btn btn-sun" data-rates>Room rates</a>
    </nav>
  </div>
</header>

<main>
${body}
</main>

<footer>
  <div class="wrap">
    <div class="f-grid">
      <div>
        <img class="logo" src="img/logo.png" alt="Elsalvador Beach Resort">
        <p style="color:rgba(255,255,255,.65);max-width:34ch">A family beach resort on the eastern coast of Cebu, 30 km north of Cebu City.</p>
      </div>
      <div><h4>Explore</h4><ul>${NAV.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
      <div><h4>Reservations</h4><ul>${SITE.phones.map(p => `<li><a href="${tel(p)}">${p}</a></li>`).join('')}<li><a href="${tel('+63325162252')}">${SITE.landline}</a></li><li><a href="mailto:${SITE.email}">${SITE.email}</a></li></ul></div>
      <div><h4>Visit</h4><ul><li>${SITE.address}</li><li><a href="${SITE.facebook}" target="_blank" rel="noopener">Facebook</a> · <a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a></li></ul></div>
    </div>
    <div class="f-bottom"><span>© 2026 Elsalvador Beach Resort. All rights reserved.</span><span>Rates may change without notice. Please confirm with reception.</span></div>
  </div>
</footer>
${popup}
<script src="script.js"></script>
</body>
</html>
`;

const phead = (bg, crumb, h1, p) => `
<section class="phead" style="--bg:url(img/${bg})">
  <div class="wrap">
    <div class="crumbs"><a href="index.html">Home</a> / ${crumb}</div>
    <h1>${h1}</h1>
    ${p ? `<p>${p}</p>` : ''}
  </div>
</section>`;

const band = (h, btn = '<a href="contact.html" class="btn btn-dark">Book your stay</a>') => `
<section style="padding-top:0">
  <div class="wrap"><div class="band reveal"><h2>${h}</h2><div class="cta">${btn}<a href="${tel(SITE.phones[0])}" class="btn btn-line">Call ${SITE.phones[0]}</a></div></div></div>
</section>`;

const HERO_SLIDES = [
  ['pool-lagoon.jpg', 'Lagoon swimming pool surrounded by palms'],
  ['exterior-garden.jpg', 'Garden wing rooms in the tropical garden'],
  ['jacuzzi.jpg', 'Outdoor jacuzzi pool'],
  ['pool-palms.jpg', 'Swimming pool under the palms'],
  ['resort-grounds.jpg', 'Resort grounds with red-roof buildings'],
  ['spa-entrance.jpg', 'Elsa Spa reception'],
  ['deluxe-family-balcony.jpg', 'Deluxe Family room opening onto a garden balcony'],
  ['coco-restaurant.jpg', 'Coco Restaurant dining area'],
];

const pages = {};

/* ---------------- HOME ---------------- */
pages['index.html'] = layout({
  file: 'index.html', popupAuto: true,
  title: 'Elsalvador Beach Resort | Your Home in Danao City, Cebu',
  desc: 'Family beach resort in Sabang, Danao City, Cebu. 39 rooms, lagoon pools, day-use cottages, Coco Restaurant, Elsa Spa, Buddy\'s KTV and a function hall.',
  body: `
<section class="hero" style="padding:0" aria-roledescription="carousel" aria-label="Resort photos">
  <div class="hero-slides">${HERO_SLIDES.map(([f, a], i) => `
    <div class="hero-slide${i === 0 ? ' active' : ''}" style="--bg:url(img/${f})" role="img" aria-label="${a}"></div>`).join('')}
  </div>
  <div class="hero-dots">${HERO_SLIDES.map((_, i) => `<button${i === 0 ? ' class="active"' : ''} aria-label="Show slide ${i + 1}"></button>`).join('')}</div>
  <div class="wrap">
    <span class="tag">Sabang · Danao City · Cebu</span>
    <h1>Your home in <em>Danao City</em></h1>
    <p>Step away from the city's hustle. Slow down by the sea with your family, swim in tropical pools, and make memories that last a lifetime.</p>
    <div class="cta">
      <a href="rooms.html" class="btn btn-sun">Explore rooms</a>
      <a href="#" class="btn btn-ghost" data-rates>See 2026 room rates</a>
    </div>
  </div>
</section>

<div class="wrap quick reveal">
  <div class="quick-card">
    <div><small>Accommodations</small><strong>39 rooms</strong></div>
    <div><small>Rooms from</small><strong>₱3,488 / night</strong></div>
    <div><small>Day-use entrance</small><strong>from ₱220</strong></div>
    <div><small>Guest rating</small><strong>8.2 on Agoda</strong></div>
  </div>
</div>

<section>
  <div class="wrap split">
    <div class="split-img reveal">
      <img class="main arch" src="img/garden-terrace.jpg" alt="Garden terrace at Elsalvador Beach Resort">
      <img class="badge" src="img/agoda-2023.jpg" alt="Agoda 2023 Customer Review Award, score 8.2">
    </div>
    <div class="reveal">
      <div class="eyebrow">Welcome</div>
      <h2>A peaceful seaside escape for families</h2>
      <p>Nestled along the scenic coastline of Danao City, Elsalvador Beach Resort offers the perfect setting for relaxing getaways, joyful celebrations and unforgettable family vacations.</p>
      <p>The resort has 39 guest rooms, a tropical garden and open spaces for outdoor receptions, a lagoon swimming pool with waterfalls, and a pool with an outdoor jacuzzi. Experience the charm of Sidlak Danao, and discover why families come here to relax and create memories that last.</p>
      <div class="stats">
        <div><b>39</b><span>guest rooms</span></div>
        <div><b>30 km</b><span>north of Cebu City</span></div>
        <div><b>8.2</b><span>Agoda Customer<br>Review Award 2023</span></div>
      </div>
    </div>
  </div>
</section>

<section class="alt">
  <div class="wrap">
    <div class="head row reveal">
      <div><div class="eyebrow">Accommodation</div><h2>Rest easy, wake up to garden and sea</h2><p>Every room includes buffet breakfast, free use of the pool and beach, WiFi, free gym access, and 20% off at Elsa Spa and Buddy's KTV.</p></div>
      <a href="rooms.html" class="btn btn-line">All 8 room types</a>
    </div>
    <div class="room-grid">${[ROOMS[0], ROOMS[3], ROOMS[5], ROOMS[6]].map(roomCard).join('')}
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="head row reveal">
      <div><div class="eyebrow">Facilities</div><h2>Everything for a slow, happy day</h2></div>
      <a href="facilities.html" class="btn btn-line">View facilities</a>
    </div>
    <div class="fac-grid">
      <a href="facilities.html#pool" class="fac reveal"><img src="img/pool-guests.jpg" alt="Lagoon swimming pool" loading="lazy"><div><h3>Swimming pool</h3><p>Lagoon pool with waterfalls and jacuzzi</p></div></a>
      <a href="facilities.html#cottages" class="fac reveal"><img src="img/cottage-3.jpg" alt="Day-use cottages on the beach" loading="lazy"><div><h3>Day-use cottages</h3><p>Thatched cottages and trellis by the beach</p></div></a>
      <a href="facilities.html#ktv" class="fac reveal"><img src="img/ktv-room.jpg" alt="Buddy's KTV room" loading="lazy"><div><h3>Buddy's KTV</h3><p>Private karaoke rooms</p></div></a>
      <a href="facilities.html#spa" class="fac reveal"><img src="img/spa-interior.jpg" alt="Elsa Spa" loading="lazy"><div><h3>Elsa Spa</h3><p>Massage and relaxation</p></div></a>
      <a href="facilities.html#gym" class="fac reveal"><img src="img/gym.jpg" alt="Gym" loading="lazy"><div><h3>Gym</h3><p>Free for in-house guests</p></div></a>
      <a href="facilities.html#hall" class="fac reveal"><img src="img/function-hall.jpg" alt="Function hall" loading="lazy"><div><h3>Function hall</h3><p>For celebrations and gatherings</p></div></a>
    </div>
  </div>
</section>

<section class="coco-band" style="--bg:url(img/coco-restaurant.jpg)">
  <div class="wrap reveal">
    <div class="eyebrow">Dining</div>
    <h2><em>Coco</em> Restaurant</h2>
    <p>Indulge in delicious food from breakfast to dinner and enjoy al fresco dining by the beach.</p>
    <div class="hours">
      <div><small>Open daily</small><b>6:30 AM – 10:00 PM</b></div>
      <div><small>Table reservations</small><b>${SITE.coco}</b></div>
    </div>
    <a href="coco-restaurant.html" class="btn btn-sun">Visit Coco Restaurant</a>
  </div>
</section>

<section>
  <div class="wrap split">
    <div class="reveal">
      <div class="eyebrow">Day use</div>
      <h2>Just here for the day?</h2>
      <p>Rent a beachfront cottage or trellis, swim in the pool and the sea, and bring your own food. Grilling is free in the area outside the resort.</p>
      <div class="tariff" style="margin:26px 0 30px">
        <div class="trow"><div><h4>Cottage</h4><small>8 AM – 5 PM · 10–12 pax</small></div><b>₱650</b></div>
        <div class="trow"><div><h4>Entrance fee</h4><small>Adult 11+ / Kids 4–10 · regular rate</small></div><div class="two"><b>₱250</b> / <b>₱220</b></div></div>
      </div>
      <a href="tariff.html" class="btn btn-dark">Full day-use tariff</a>
    </div>
    <div class="split-img reveal"><img class="main" src="img/cottage-exterior.jpg" alt="Guests in a thatched day-use cottage" loading="lazy"></div>
  </div>
</section>

<section class="dark">
  <div class="wrap split">
    <div class="split-img reveal"><img class="main" src="img/events/event-3.jpg" alt="Evening beachfront event setup" loading="lazy"></div>
    <div class="reveal">
      <div class="eyebrow">Functions &amp; events</div>
      <h2>Celebrate by the sea</h2>
      <p>Weddings, birthdays, reunions and company gatherings. Choose the function hall, the tropical garden, or a beachfront setup under string lights.</p>
      <div class="cta" style="margin-top:28px"><a href="events.html" class="btn btn-sun">See past events</a><a href="contact.html" class="btn btn-ghost">Inquire</a></div>
    </div>
  </div>
</section>
${band('Plan your family getaway to Danao City')}
`});

/* ---------------- ROOMS ---------------- */
pages['rooms.html'] = layout({
  file: 'rooms.html',
  title: 'Accommodation & Room Rates | Elsalvador Beach Resort',
  desc: 'Eight room types from ₱3,488 per night, with buffet breakfast, pool and beach access at Elsalvador Beach Resort, Danao City.',
  body: `${phead('exterior-garden.jpg', 'Accommodation', 'Accommodation', '39 comfortable rooms set in a tropical garden, a few steps from the pool and the beach.')}
<section>
  <div class="wrap">
    <div class="head reveal"><div class="eyebrow">Room types</div><h2>Find your room</h2><p>All rates are per room per night and include buffet breakfast.</p></div>
    <div class="room-grid">${ROOMS.map(roomCard).join('')}
    </div>
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <div class="rates reveal">
      <div class="side">
        <div class="eyebrow">June – December 2026</div>
        <h3>Room rates</h3>
        <p>Excluding peak periods (Dec 24–26, Dec 30–31 and Jan 1).</p>
        <ul class="ticks">${STD.map(s => `<li>${s}</li>`).join('')}</ul>
      </div>
      <div class="main">
        <table class="rt">
          <thead><tr><th>Room type</th><th class="c">Guests</th><th class="r">Per night</th></tr></thead>
          <tbody>${rateRows()}
          </tbody>
        </table>
        <p class="fine">Extra person ₱400 · Extra person with bed (without breakfast) ₱700 · Extra breakfast ₱435 adult / ₱350 kid.</p>
      </div>
    </div>
  </div>
</section>
${band('Ready to book? Send us your dates.')}
`});

/* ---------------- ROOM DETAIL ---------------- */
ROOMS.forEach((r, i) => {
  const g = r.imgs.length >= 4 ? '' : r.imgs.length === 3 ? ' g3' : r.imgs.length === 2 ? ' g2' : ' g1';
  const others = ROOMS.filter(x => x !== r).sort((a, b) => Math.abs(a.price - r.price) - Math.abs(b.price - r.price)).slice(0, 4);
  pages[`room-${r.slug}.html`] = layout({
    file: `room-${r.slug}.html`,
    title: `${r.name} | Elsalvador Beach Resort`,
    desc: `${r.name}: good for ${r.pax} persons with buffet breakfast, from ${peso(r.price)} per night at Elsalvador Beach Resort, Danao City.`,
    body: `
<section style="padding-top:50px">
  <div class="wrap">
    <div class="crumbs" style="color:var(--muted);margin-bottom:14px"><a href="index.html">Home</a> / <a href="rooms.html">Accommodation</a> / ${r.short || r.name}</div>
    <div class="head row" style="margin-bottom:30px">
      <div><h1 style="font-size:clamp(2.2rem,4.6vw,3.8rem)">${r.name}</h1><p>Good for ${r.pax} persons with buffet breakfast · ${r.beds}</p></div>
      <div class="price" style="text-align:right"><small>From</small><b style="font-size:2.2rem">${peso(r.price)}</b> <span>/night</span></div>
    </div>
    <div class="gallery${g}" data-zoom>${r.imgs.slice(0, 5).map((s, k) => `<img src="img/${s}" alt="${r.name} photo ${k + 1}">`).join('')}</div>
    <div class="rd">
      <div>
        ${r.amen.length ? `<h2>In the room</h2><div class="amen">${r.amen.map(a => `<span>${a}</span>`).join('')}</div>` : ''}
        <h2>Included with your stay</h2>
        <ul class="ticks">${STD.map(s => `<li>${s}</li>`).join('')}</ul>
        <h2>Good to know</h2>
        <p>Rates shown are for June to December 2026, excluding peak periods (Dec 24–26, Dec 30–31 and Jan 1). Heavy meals are not allowed inside the rooms${r.slug === 'garden-view-family' ? ', except in this room with its mini kitchen' : ''}. Snacks are welcome.</p>
      </div>
      <aside class="book">
        <div class="price"><small>From</small><b>${peso(r.price)}</b> <span>/night</span></div>
        <hr>
        <dl>
          <dt>Guests</dt><dd>${r.pax} persons</dd>
          ${EXTRAS.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}
        </dl>
        <hr>
        <a href="contact.html?room=${encodeURIComponent(r.name)}" class="btn btn-sun">Check availability</a>
        <a href="${tel(SITE.phones[0])}" class="btn btn-line">Call ${SITE.phones[0]}</a>
      </aside>
    </div>
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <div class="head row reveal"><div><div class="eyebrow">More rooms</div><h2>You might also like</h2></div><a href="rooms.html" class="btn btn-line">All rooms</a></div>
    <div class="room-grid">${others.map(roomCard).join('')}</div>
  </div>
</section>
`});
});

/* ---------------- FACILITIES ---------------- */
const frow = (id, imgs, eyebrow, h, p, pill) => {
  const cls = imgs.length === 1 ? ' one' : '';
  const media = imgs.length >= 3
    ? `<img src="img/${imgs[0]}" alt="${h}" loading="lazy"><div class="stack">${imgs.slice(1, 3).map(s => `<img src="img/${s}" alt="${h}" loading="lazy">`).join('')}</div>`
    : imgs.map(s => `<img src="img/${s}" alt="${h}" loading="lazy">`).join('');
  return `
    <div class="frow" id="${id}">
      <div class="fimgs${cls}${imgs.length === 2 ? ' two' : ''} reveal" data-zoom>${media}</div>
      <div class="reveal"><div class="eyebrow">${eyebrow}</div><h2>${h}</h2><p>${p}</p>${pill ? `<span class="pill">${pill}</span>` : ''}</div>
    </div>`;
};
pages['facilities.html'] = layout({
  file: 'facilities.html',
  title: 'Facilities | Elsalvador Beach Resort',
  desc: 'Lagoon pool with waterfalls, outdoor jacuzzi, day-use cottages, Buddy\'s KTV, Elsa Spa, gym and function hall at Elsalvador Beach Resort.',
  body: `${phead('jacuzzi.jpg', 'Facilities', 'Facilities', 'A tropical garden, open spaces for outdoor receptions, a lagoon pool with waterfalls, and a pool with an outdoor jacuzzi.')}
<section style="padding-top:40px">
  <div class="wrap">
${frow('pool', ['pool-guests.jpg', 'jacuzzi.jpg', 'pool-lagoon.jpg'], 'Swim', 'Swimming pool', 'A lagoon swimming pool with waterfalls, plus a pool with an outdoor jacuzzi, all surrounded by palms. Open 8:00 AM to 5:00 PM for day guests. Proper swimwear is required.', 'Free for in-house and day-use guests')}
${frow('cottages', ['cottage-3.jpg', 'cottage-exterior.jpg', 'cottage-day-use.jpg'], 'Day use', 'Day-use cottages', 'Thatched cottages for 10–12 people and trellis for 10–15 people, steps from the sand. Bring your own food and enjoy the sea breeze from 8:00 AM to 5:00 PM.', 'Cottage ₱650 · Trellis ₱500')}
${frow('reception', ['lobby.jpg', 'reception.jpg'], 'Welcome', 'Reception', 'Our friendly front desk is always open to help with bookings, directions and anything you need during your stay.', 'Open 24 hours')}
${frow('ktv', ['ktv-room.jpg', 'ktv-lobby.jpg', 'ktv-room-2.jpg'], 'Sing', "Buddy's KTV", 'Private karaoke rooms with comfortable lounge seating, perfect for family bonding and barkada nights.', '20% off for in-house guests (selected services)')}
${frow('gym', ['gym.jpg'], 'Move', 'Gym', 'Keep up your routine with treadmills and a view of the palms.', 'Free access for in-house guests')}
${frow('spa', ['spa-interior.jpg', 'spa-entrance.jpg', 'elsa-spa.jpg'], 'Unwind', 'Elsa Spa', 'Relax with massage and spa treatments in a calm, relaxing setting.', '20% off selected services and packages for in-house guests')}
${frow('hall', ['function-hall.jpg', 'walkway.jpg'], 'Gather', 'Function hall', 'A function hall for weddings, birthdays, reunions and company events, with outdoor garden and beachfront options too.', '')}
  </div>
</section>
${band('Spend the day with us, or stay the night.', '<a href="tariff.html" class="btn btn-dark">Day-use tariff</a>')}
`});

/* ---------------- TARIFF ---------------- */
const POLICIES = [
  'Proper swimwear is strictly observed in the swimming pool.',
  'The swimming pool is open from 8:00 AM to 5:00 PM only.',
  'Children under seven (7) years of age must be supervised by an adult in and around the pool area at all times.',
  'Cottages, trellis and tables are available until 5:00 PM only.',
  'The beach area is open for swimming from 6:00 AM to 5:00 PM only.',
  'Please use the resort equipment and facilities with proper care. Any damage caused by the fault or negligence of guests will be charged to their account.',
  'Help keep the surroundings clean. Please use the trash bins located around the resort.',
  'All pets must be on a hand-held leash and under the complete control of a responsible guest at all times. Aggressive or unruly dogs are not allowed, for the safety of other guests and children.',
  'Persons under the influence of alcohol or drugs are not permitted in the pool area.',
  'Parents, guardians or supervisors (at least 18 years old) must actively supervise their children and keep young non-swimmers within arm’s reach.',
  'Loitering is not permitted on the pool grounds or in any of its facilities.',
  'Sound systems, appliances that need outlets, and butane or other cooking materials are not allowed inside the resort.',
  'A grilling area is available free of charge outside the resort.',
];
pages['tariff.html'] = layout({
  file: 'tariff.html',
  title: 'Day-Use Tariff & Policies | Elsalvador Beach Resort',
  desc: 'Day-use cottages, trellis, entrance fees, corkage and resort policies at Elsalvador Beach Resort, Danao City.',
  body: `${phead('pool-lagoon.jpg', 'Day use', 'Day-use tariff', 'Cottages, trellis and entrance fees for guests spending the day at the resort.')}
<section>
  <div class="wrap split" style="align-items:start">
    <div class="reveal">
      <div class="eyebrow">Day use · 8 AM – 5 PM</div>
      <h2>Cottages &amp; trellis</h2>
      <div class="tariff">
        <div class="trow"><div><h4>Cottage</h4><small>Capacity 10–12 pax · 8 AM to 5 PM only</small></div><b>₱650</b></div>
        <div class="trow"><div><h4>Trellis</h4><small>Capacity 10–15 pax · first come, first served · free 2 tables with chairs</small></div><b>₱500</b></div>
      </div>
      <h2 style="margin-top:50px">Entrance fee</h2>
      <div class="tariff">
        <div class="trow"><div><h4>Regular rate</h4><small>Adult (11 yrs &amp; above) / Kids (4–10 yrs)</small></div><div class="two"><b>₱250</b> / <b>₱220</b></div></div>
        <div class="trow"><div><h4>Holiday rate</h4><small>Adult (11 yrs &amp; above) / Kids (4–10 yrs)</small></div><div class="two"><b>₱275</b> / <b>₱245</b></div></div>
      </div>
      <p class="note" style="margin-top:20px">The entrance fee includes pool and beach use for swimming. It still applies to guests who will not use the pool.</p>
    </div>
    <div class="reveal">
      <div class="split-img"><img class="main" src="img/cottage-exterior.jpg" alt="Day-use cottage" loading="lazy"></div>
      <div class="card" style="margin-top:24px">
        <h3>Corkage fees</h3>
        <ul>
          <li>No corkage for food brought in. Outside catering services are not allowed.</li>
          <li>Softdrinks: 1st case free, excess ₱150 per case</li>
          <li>Beer: 1st case free, excess ₱350 per case</li>
          <li>Hard liquor or wine: 2 bottles free, excess ₱100 per bottle</li>
          <li>Grilling area available free of charge, located outside the resort</li>
        </ul>
      </div>
    </div>
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <div class="head reveal"><div class="eyebrow">Please read</div><h2>Resort policies for day-use guests</h2></div>
    <ol class="policies reveal">${POLICIES.map(p => `<li>${p}</li>`).join('')}</ol>
  </div>
</section>
${band('Planning a day trip with the family?')}
`});

/* ---------------- EVENTS ---------------- */
const EV = ['beach-banquet.jpg', 'beach-wedding-aisle.jpg', 'garden-banquet.jpg', 'event-3.jpg', 'beach-table.jpg', 'garden-banquet-2.jpg', 'birthday-setup.jpg', 'event-8.jpg', 'event-9.jpg'];
pages['events.html'] = layout({
  file: 'events.html',
  title: 'Functions & Events | Elsalvador Beach Resort',
  desc: 'Weddings, birthdays, reunions and company events by the beach at Elsalvador Beach Resort, Danao City.',
  body: `${phead('events/garden-banquet.jpg', 'Events', 'Functions &amp; events', 'Celebrate by the sea, in the garden, or in our function hall.')}
<section>
  <div class="wrap">
    <div class="cards3" style="margin-bottom:70px">
      <div class="card reveal"><h3>Beachfront</h3><p>Long tables on the sand with the sea as your backdrop, from lunch receptions to evenings under string lights.</p></div>
      <div class="card reveal"><h3>Tropical garden</h3><p>Open spaces for outdoor receptions, surrounded by palms and flowers.</p></div>
      <div class="card reveal"><h3>Function hall</h3><p>An indoor option for any weather and any size of celebration.</p></div>
    </div>
    <div class="head reveal"><div class="eyebrow">Gallery</div><h2>Moments we've hosted</h2></div>
    <div class="masonry" data-zoom>${EV.map((s, k) => `<img class="reveal" src="img/events/${s}" alt="Event at Elsalvador Beach Resort ${k + 1}" loading="lazy">`).join('')}<img class="reveal" src="img/function-hall.jpg" alt="Function hall set for an event" loading="lazy"></div>
  </div>
</section>
${band('Tell us about your celebration', '<a href="contact.html?type=event" class="btn btn-dark">Inquire about an event</a>')}
`});

/* ---------------- COCO ---------------- */
pages['coco-restaurant.html'] = layout({
  file: 'coco-restaurant.html',
  title: 'Coco Restaurant | Elsalvador Beach Resort',
  desc: 'Beachside al fresco dining at Coco Restaurant, Elsalvador Beach Resort, Danao City. Open 6:30 AM to 10:00 PM. Reservations 0966 201 4740.',
  body: `${phead('coco-restaurant.jpg', 'Coco Restaurant', '<em style="color:var(--sun-2)">Coco</em> Restaurant', 'Delicious food from breakfast to dinner, with al fresco dining by the beach.')}
<section>
  <div class="wrap split">
    <div class="reveal">
      <img class="coco-logo" src="img/coco/coco-logo.jpg" alt="Coco Restaurant logo" width="710" height="320">
      <div class="eyebrow">Dine by the beach</div>
      <h2>From morning coffee to sunset dinners</h2>
      <p>Indulge in Coco Restaurant's delicious food from breakfast to dinner and enjoy the al fresco dining by the beach. Guests often mention the chicken cordon bleu and the relaxing sea view.</p>
      <div class="hours" style="margin-top:30px">
        <div><small style="color:var(--muted)">Open daily</small><b style="color:var(--forest)">6:30 AM – 10:00 PM</b></div>
        <div><small style="color:var(--muted)">Reservations</small><b style="color:var(--forest)">${SITE.coco}</b></div>
      </div>
      <div class="cta"><a href="${tel(SITE.coco)}" class="btn btn-sun">Call to reserve</a><a href="#reserve" class="btn btn-line">Send a message</a></div>
    </div>
    <div class="split-img reveal" data-zoom><img class="main arch" src="img/coco/coco-dishes.jpg" alt="Coco Restaurant dishes: baby back ribs, tempura, seafood pasta and chicken" loading="lazy"></div>
  </div>
</section>
<section class="coco-inside">
  <div class="wrap">
    <div class="head reveal" style="text-align:center;max-width:640px;margin:0 auto 40px">
      <div class="eyebrow">Inside Coco</div>
      <h2 style="font-size:clamp(2rem,3.6vw,3rem)">Open-air dining under the palms</h2>
    </div>
    <div class="coco-gal" data-zoom>${[
      ['interior-1', 'Coco Restaurant dining room with the Coco sign'],
      ['interior-2', 'Open-air tables beside the garden'],
      ['interior-3', 'The bar with pendant lights'],
      ['interior-4', 'Dining area and buffet counter'],
      ['interior-5', 'Tables under the high timber roof'],
      ['interior-6', 'Coco Restaurant seating'],
    ].map(([f, a]) => `<img class="reveal" src="img/coco/${f}.jpg" alt="${a}" loading="lazy">`).join('')}</div>
  </div>
</section>
<section class="alt" id="reserve">
  <div class="wrap c-grid">
    <div class="reveal">
      <div class="eyebrow">Table reservations &amp; inquiries</div>
      <h2 style="font-size:clamp(2rem,3.6vw,3rem)">Reserve your table</h2>
      <div class="c-list">
        <div><small>Phone</small><a href="${tel(SITE.coco)}">${SITE.coco}</a></div>
        <div><small>Location</small>Coco Restaurant, Elsalvador Beach Resort<br>Sabang, Danao City, Cebu, Philippines</div>
        <div><small>Hours</small>Daily, 6:30 AM – 10:00 PM</div>
      </div>
    </div>
    <form class="inq reveal" data-subject="Coco Restaurant table reservation">
      <h3>Send us a message</h3>
      <p>We'll confirm your table by phone or email.</p>
      <label>Name<input name="Name" required></label>
      <label>Phone<input name="Phone" type="tel" required></label>
      <label>Date<input name="Date" type="date" required></label>
      <label>Time<input name="Time" type="time" required></label>
      <label>Guests<input name="Guests" type="number" min="1" value="2"></label>
      <label>Occasion<input name="Occasion" placeholder="Optional"></label>
      <label class="full">Message<textarea name="msg" rows="3"></textarea></label>
      <button class="btn btn-dark" type="submit">Send reservation request</button>
    </form>
  </div>
</section>
`});

/* ---------------- CONTACT ---------------- */
pages['contact.html'] = layout({
  file: 'contact.html',
  title: 'Contact & Reservations | Elsalvador Beach Resort',
  desc: 'Book your stay at Elsalvador Beach Resort, km 30 Barangay Sabang, Danao City, Cebu. Call +63 923 145 5613 or email sales@elsalvadorresort.com.',
  body: `${phead('resort-grounds.jpg', 'Contact', 'Come and visit us', 'Drop us your reservations through the form or give us a call. Reception is always open.')}
<section>
  <div class="wrap c-grid">
    <div class="reveal">
      <div class="eyebrow">Get in touch</div>
      <h2 style="font-size:clamp(2rem,3.6vw,3rem)">Reservations &amp; inquiries</h2>
      <div class="c-list">
        <div><small>Address</small>Elsalvador Beach Resort, ${SITE.address}<br><span style="color:var(--muted)">Right across Sabang Elementary School, 30 km north of Cebu City.</span></div>
        <div><small>Resort mobile</small>${SITE.phones.map(p => `<a href="${tel(p)}">${p}</a>`).join(' · ')}</div>
        <div><small>Resort landline</small><a href="${tel('+63325162252')}">${SITE.landline}</a></div>
        <div><small>Coco Restaurant</small><a href="${tel(SITE.coco)}">${SITE.coco}</a></div>
        <div><small>Email</small><a href="mailto:${SITE.email}">${SITE.email}</a></div>
      </div>
      <div class="soc"><a class="btn btn-line" href="${SITE.facebook}" target="_blank" rel="noopener">Facebook</a><a class="btn btn-line" href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a></div>
    </div>
    <form class="inq reveal" id="inquiry" data-subject="Room inquiry">
      <h3>Check room availability</h3>
      <p>Send us your dates and we'll get back to you.</p>
      <label>Name<input name="Name" required></label>
      <label>Phone<input name="Phone" type="tel"></label>
      <label>Check-in<input name="Check-in" type="date" required></label>
      <label>Check-out<input name="Check-out" type="date" required></label>
      <label>Guests<input name="Guests" type="number" min="1" value="2"></label>
      <label>Room<select name="Room" id="room-select"><option>Event / function inquiry</option>${ROOMS.map(r => `<option>${r.name}</option>`).join('')}</select></label>
      <label class="full">Message<textarea name="msg" rows="4"></textarea></label>
      <button class="btn btn-dark" type="submit">Send inquiry</button>
    </form>
  </div>
</section>
<section style="padding-top:0">
  <div class="wrap reveal">
    <iframe class="map" title="Map to Elsalvador Beach Resort" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Elsalvador+Beach+Resort,+Sabang,+Danao+City,+Cebu&output=embed"></iframe>
  </div>
</section>
<script>
  const q = new URLSearchParams(location.search), sel = document.getElementById('room-select');
  if (q.get('room')) sel.value = q.get('room'); else if (q.get('type') !== 'event') sel.selectedIndex = 1;
</script>
`});

// Clean URLs: each page is written as <folder>/index.html, and links point at folders.
// Paths stay relative so the site works under a sub-path (GitHub Pages project site).
const ROUTE = { 'index.html': '', 'rooms.html': 'rooms/', 'facilities.html': 'facilities/', 'tariff.html': 'day-use/',
  'events.html': 'events/', 'coco-restaurant.html': 'coco-restaurant/', 'contact.html': 'contact/' };
ROOMS.forEach(r => { ROUTE[`room-${r.slug}.html`] = `rooms/${r.slug}/`; });
const COCO_SHADE = 'linear-gradient(110deg,rgba(0,0,0,.92),rgba(0,0,0,.5))';
const relink = (html, dir) => {
  const R = '../'.repeat(dir.split('/').filter(Boolean).length);
  return html
    .replace(/href="([a-z0-9-]+\.html)([?#][^"]*)?"/g, (m, f, rest = '') => {
      if (!(f in ROUTE)) throw new Error('Unknown link ' + f);
      return `href="${R + ROUTE[f] || './'}${rest}"`;
    })
    .replace(/class="coco-band" style="--bg:url\(img\/([^)]+)\)"/g, (m, f) => `class="coco-band" style="background-image:${COCO_SHADE},url(${R}img/${f})"`)
    .replace(/style="--bg:url\(img\/([^)]+)\)"/g, (m, f) => `style="background-image:url(${R}img/${f})"`)
    .replace(/(src|href)="(img\/|styles\.css|script\.js)/g, (m, a, f) => `${a}="${R}${f}`);
};
for (const [file, html] of Object.entries(pages)) {
  const dir = ROUTE[file];
  if (dir) mkdirSync(new URL(dir, import.meta.url), { recursive: true });
  writeFileSync(new URL(dir + 'index.html', import.meta.url), relink(html, dir));
}
console.log('Built', Object.keys(pages).length, 'pages:', Object.values(ROUTE).map(d => '/' + d).join(', '));
