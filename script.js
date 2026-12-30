const PROJECTS = [
  {
    index: '01',
    group: 'bedroom',
    title: 'SHYON CREATION',
    category: 'CONTEMPORARY BEDROOM SUITE',
    image: 'assets/projects/shyon-bedroom-3.jpg',
    description:
      'A refined bedroom suite combining rich walnut cabinetry, linen-textured wall paneling with slim dark bronze inlays, sculpted pendant lighting, and an integrated media wall.',
    specs: ['WALNUT & LINEN', 'CUSTOM MILLWORK', 'AMBIENT COVE LIGHTING', 'BEDROOM 03']
  },
  {
    index: '02',
    group: 'bedroom',
    title: 'IYAPPEN RESIDENCE',
    category: 'FIRST FLOOR BEDROOM 02',
    image: 'assets/projects/iyappen-bedroom.jpg',
    description:
      'A serene luxury master suite featuring curved brass-inlaid wardrobe doors, floor-to-ceiling light oak paneling, minimalist cylinder pendants, and a recessed halo ceiling.',
    specs: ['LIGHT OAK & BRASS', 'CURVED WARDROBE', 'HALO CEILING', 'FIRST FLOOR']
  },
  {
    index: '03',
    group: 'bedroom',
    title: 'SERENE RESIDENCE',
    category: 'BEDROOM & WINDOW NOOK',
    image: 'assets/projects/bedroom-2.jpg',
    description:
      'Warm timber and matte-white wardrobe elevations paired with an arched daylight window seat, framed ink landscape artwork, and recessed tray-ceiling illumination.',
    specs: ['TIMBER & MATTE WHITE', 'ARCHED WINDOW NOOK', 'TRAY CEILING', 'BEDROOM 02']
  },
  {
    index: '04',
    group: 'bedroom',
    title: 'BUTTERFLY SUITE',
    category: 'GROUND FLOOR BEDROOM 01',
    image: 'assets/projects/gf-bedroom-1.jpg',
    description:
      'A bespoke pastel-blush kids bedroom anchored by an arched backlit butterfly feature wall, fluted glass wardrobe doors, and a custom study and lounge corner.',
    specs: ['BACKLIT FEATURE WALL', 'FLUTED GLASS', 'CUSTOM MILLWORK', 'GROUND FLOOR']
  },
  {
    index: '05',
    group: 'bedroom',
    title: 'THE READING POD',
    category: 'MASTER BEDROOM CONCEPT',
    image: 'assets/projects/master-bedroom.jpg',
    description:
      'A playful yet architectural suite featuring a custom circular built-in reading nook, vertical timber slat paneling, and soft diffused perimeter lighting.',
    specs: ['CIRCULAR NOOK', 'TIMBER SLAT WALL', 'SOFT COVE LIGHT', 'MASTER SUITE']
  },
  {
    index: '06',
    group: 'bathroom',
    title: 'TERRAZZO SPA BATH',
    category: 'BATHROOM INTERIOR',
    image: 'assets/projects/scene-1.jpg',
    description:
      'A contemporary spa bathroom pairing speckled terrazzo surfaces and scalloped warm tiles with an organic backlit mirror, glass enclosure, and matte black fixtures.',
    specs: ['TERRAZZO & STONE', 'BACKLIT MIRROR', 'MATTE BLACK FIXTURES', 'SCENE 01']
  },
  {
    index: '07',
    group: 'bathroom',
    title: 'SPA SUITE ANGLE II',
    category: 'BATHROOM DETAILING',
    image: 'assets/projects/scene-2.jpg',
    description:
      'Detailed architectural view of the custom floating vanity, recessed shower niche lighting, and natural stone-textured wet-zone cladding.',
    specs: ['FLOATING VANITY', 'RECESSED NICHE', 'WARM STONE', 'SCENE 02']
  },
  {
    index: '08',
    group: 'pooja',
    title: 'POOJA ROOM',
    category: 'TRADITIONAL TEAKWOOD MANDIR',
    image: 'assets/meru/pooja-v1.jpg',
    description:
      'Hand-crafted teakwood pooja mandir with brass bell doors and carved temple shikara, paired with an adjacent bay window seat and warm daylighting.',
    specs: ['CARVED TEAKWOOD', 'BRASS BELL DOORS', 'BAY WINDOW', 'POOJA ROOM']
  },
  {
    index: '09',
    group: 'exterior',
    title: 'CONTEMPORARY VILLA',
    category: 'EXTERIOR & FACADE DESIGN',
    image: 'assets/projects/ps-living.jpg',
    description:
      'A modern two-story residence featuring natural stone boundary walls, cantilevered roof slabs, planter balconies, and layered architectural landscape lighting.',
    specs: ['STONE CLADDING', 'CANTILEVERED ROOF', 'LANDSCAPE LIGHTING', 'EXTERIOR']
  },
  {
    index: '10',
    group: 'exterior',
    title: 'LAKESIDE CHALET',
    category: 'RESIDENTIAL COTTAGE EXTERIOR',
    image: 'assets/exterior/ext-01.jpg',
    description:
      'A pitched-roof mountain chalet combining rustic stone masonry, wrap-around timber-railed veranda, and wildflower lakeside landscaping.',
    specs: ['PITCHED ROOF', 'STONE MASONRY', 'TIMBER VERANDA', 'EXTERIOR']
  },
  {
    index: '11',
    group: 'exterior',
    title: 'NEXUS COMMERCIAL HUB',
    category: 'URBAN MIXED-USE COMPLEX',
    image: 'assets/exterior/ext-02.jpg',
    description:
      'A bold urban commercial complex uniting textured bush-hammered concrete colonnades with a cantilevered structural glass volume.',
    specs: ['STRUCTURAL GLASS', 'TEXTURED CONCRETE', 'URBAN FACADE', 'COMMERCIAL']
  },
  {
    index: '12',
    group: 'exterior',
    title: 'CANTILEVER PAVILION',
    category: 'COMMERCIAL FACADE',
    image: 'assets/exterior/ext-03.jpg',
    description:
      'Dramatic cantilevered glass office volume suspended above a rhythmic grid of linear LED soffit lighting and stone-clad colonnades.',
    specs: ['CANTILEVERED GLASS', 'LINEAR SOFFIT LIGHT', 'COLONNADE', 'EXTERIOR']
  },
  {
    index: '13',
    group: 'exterior',
    title: 'ATRIUM PLAZA',
    category: 'ARCHITECTURAL ENTRANCE',
    image: 'assets/exterior/ext-04.jpg',
    description:
      'Symmetrical civic-scale entry plaza framed by reflective curtain-wall glazing, warm recessed soffit strips, and outdoor café seating.',
    specs: ['CURTAIN WALL', 'PLAZA SEATING', 'RECESSED LIGHTING', 'COMMERCIAL']
  },
  {
    index: '14',
    group: 'exterior',
    title: 'NEOCLASSICAL VILLA',
    category: 'RESIDENTIAL FACADE DESIGN',
    image: 'assets/exterior/ext-05.jpg',
    description:
      'A crisp white neoclassical residence featuring arched timber-framed windows, sculpted ornamental cornices, and a geometric relief focal wall.',
    specs: ['NEOCLASSICAL', 'ARCHED WINDOWS', 'ORNAMENTAL RELIEF', 'RESIDENTIAL']
  },
  {
    index: '15',
    group: 'exterior',
    title: 'GRAND MANOR ESTATE',
    category: 'CLASSICAL VILLA & LANDSCAPE',
    image: 'assets/exterior/ext-06.jpg',
    description:
      'A symmetrical classical estate featuring dormer roof windows, fluted columns, wrought-iron balconies, and a circular fountain driveway.',
    specs: ['CLASSICAL PORTICO', 'CIRCULAR DRIVEWAY', 'DORMER ROOF', 'ESTATE']
  },
  {
    index: '16',
    group: 'meru',
    title: 'MERU LIVING ROOM',
    category: 'MERU RESIDENCE · SHYON CREATION',
    image: 'assets/meru/meru-living.jpg',
    description:
      'Transitional living room anchored by custom shaker media millwork, warm oak display niches, crown molding, and a brushed brass globe chandelier.',
    specs: ['SHAKER MILLWORK', 'WARM OAK NICHES', 'BRASS CHANDELIER', 'MERU']
  },
  {
    index: '17',
    group: 'meru',
    title: 'MERU DINING & STAIR',
    category: 'MERU RESIDENCE · SHYON CREATION',
    image: 'assets/meru/meru-dining.jpg',
    description:
      'Open-plan dining nook framed by a solid oak portal, dark marble dining table, sculptural linear-ring pendant, and floating timber-tread staircase.',
    specs: ['OAK PORTAL', 'MARBLE DINING', 'SCULPTURAL PENDANT', 'MERU']
  },
  {
    index: '18',
    group: 'meru',
    title: 'MERU KITCHEN',
    category: 'MERU RESIDENCE · SHYON CREATION',
    image: 'assets/meru/meru-kitchen.jpg',
    description:
      'Bespoke L-shaped transitional kitchen pairing natural white oak lower drawers, woven pull-out baskets, cream shaker uppers, and handmade zellige backsplash.',
    specs: ['WHITE OAK & CREAM', 'ZELLIGE TILE', 'BRASS POT FILLER', 'MERU']
  },
  {
    index: '19',
    group: 'meru',
    groups: ['meru', 'pooja'],
    title: 'MERU POOJA SANCTUM',
    category: 'MERU RESIDENCE · SHYON CREATION',
    image: 'assets/meru/meru-pooja.jpg',
    description:
      'Hand-crafted teakwood pooja unit featuring traditional temple shikara detailing, carved panels, and recessed brass bell doors bathed in natural daylight.',
    specs: ['CARVED TEAKWOOD', 'BRASS BELL DOORS', 'TEMPLE SHIKARA', 'MERU']
  },
  {
    index: '20',
    group: 'meru',
    title: 'MERU BAY WINDOW',
    category: 'MERU RESIDENCE · SHYON CREATION',
    image: 'assets/meru/meru-bay-window.jpg',
    description:
      'Sunlit ground-floor bay window lounge designed with built-in cushioned seating, custom side shelving, and warm timber framing.',
    specs: ['BUILT-IN SEATING', 'DAYLIGHT NOOK', 'CUSTOM SHELVING', 'MERU']
  },
  {
    index: '21',
    group: 'meru',
    title: 'MERU BEDROOM 02',
    category: 'MERU RESIDENCE · SHYON CREATION',
    image: 'assets/meru/meru-bedroom-2.jpg',
    description:
      'First-floor bedroom suite featuring balanced warm wood paneling, bespoke wardrobe elevations, and layered ambient cove lighting.',
    specs: ['FIRST FLOOR', 'BESPOKE WARDROBE', 'COVE LIGHTING', 'MERU']
  },
  {
    index: '22',
    group: 'meru',
    title: 'MERU BEDROOM 03',
    category: 'MERU RESIDENCE · SHYON CREATION',
    image: 'assets/meru/meru-bedroom-3.jpg',
    description:
      'First-floor secondary suite with tailored headboard wall detailing, soft neutral textiles, and integrated study storage.',
    specs: ['FIRST FLOOR', 'TAILORED HEADBOARD', 'NEUTRAL PALETTE', 'MERU']
  },
  {
    index: '23',
    group: 'meru',
    title: 'MERU FOYER VIEW',
    category: 'MERU RESIDENCE · SHYON CREATION',
    image: 'assets/meru/meru-foyer.jpg',
    description:
      'Wide-angle architectural perspective connecting the Meru entry foyer, staircase, and main living spaces in cohesive warm oak and cream tones.',
    specs: ['WIDE PERSPECTIVE', 'OAK & CREAM', 'ENTRY FOYER', 'MERU']
  },
  {
    index: '24',
    group: 'bedroom',
    title: 'MASTER SUITE 03',
    category: 'FIRST FLOOR BEDROOM & STUDY',
    image: 'assets/shyon-suite/master-3.jpg',
    description:
      'Minimalist master suite featuring micro-cement and oak media wall paneling, fluted timber door, sliding matte wardrobe, and integrated study desk.',
    specs: ['MICRO-CEMENT & OAK', 'FLUTED DOOR', 'INTEGRATED STUDY', 'FIRST FLOOR']
  },
  {
    index: '25',
    group: 'bedroom',
    title: 'BOTANICAL SUITE',
    category: 'DAUGHTER BEDROOM 03',
    image: 'assets/shyon-suite/daughter-bedroom.jpg',
    description:
      'Dreamy sanctuary wrapped in a seamless botanical wall-to-ceiling mural, upholstered headboard, tufted bench, and a suspended rattan swing chair.',
    specs: ['BOTANICAL MURAL', 'SWING CHAIR', 'BOUCLÉ BENCH', 'FIRST FLOOR']
  },
  {
    index: '26',
    group: 'bedroom',
    title: 'YOGESH MASTER SUITE',
    category: 'FIRST FLOOR BEDROOM',
    image: 'assets/shyon-suite/yogesh-bedroom.jpg',
    description:
      'Sophisticated bedroom pairing beige upholstered wall panels, textured limewash plaster, teal velvet drapery, and backlit monochrome artwork.',
    specs: ['UPHOLSTERED PANELS', 'TEAL VELVET', 'BACKLIT ART', 'FIRST FLOOR']
  },
  {
    index: '27',
    group: 'bedroom',
    title: 'YOGESH WARDROBE',
    category: 'CUSTOM WARDROBE ELEVATION',
    image: 'assets/shyon-suite/yogesh-wardrobe.jpg',
    description:
      'Full-height custom wardrobe design balancing sleek fluted glass, warm wood-grain interiors, and refined brass hardware.',
    specs: ['FLUTED GLASS', 'FULL-HEIGHT', 'BRASS HARDWARE', 'WARDROBE']
  },
  {
    index: '28',
    group: 'bedroom',
    title: 'SUBHASHINI SUITE',
    category: 'GROUND FLOOR BEDROOM',
    image: 'assets/shyon-suite/subhashini-bedroom.jpg',
    description:
      'Contemporary ground-floor master bedroom featuring a tall abstract triptych under linear gallery lighting, fluted charcoal door, and leather lounge chair.',
    specs: ['TRIPTYCH ART', 'FLUTED DOOR', 'GALLERY LIGHTING', 'GROUND FLOOR']
  },
  {
    index: '29',
    group: 'bedroom',
    title: 'NAVY & CANE SUITE',
    category: 'CONTEMPORARY MASTER BEDROOM',
    image: 'assets/projects/navy-cane-suite.jpg',
    description:
      'Contemporary master suite anchored by backlit woven-cane wall frames over deep navy paneling, a navy velvet bed, floating study desk, and recessed track lighting.',
    specs: ['NAVY & WOVEN CANE', 'BACKLIT PANELS', 'FLOATING STUDY', 'MASTER SUITE']
  },
  {
    index: '30',
    group: 'bedroom',
    title: 'COPPER ARCH SUITE',
    category: 'LUXURY MASTER BEDROOM',
    image: 'assets/projects/copper-arch-suite.jpg',
    description:
      'Moody master bedroom featuring a backlit woven copper-mesh headboard arch, limewash plaster walls, curved halo ceiling track, and charcoal leather lounge seating.',
    specs: ['COPPER MESH ARCH', 'LIMEWASH PLASTER', 'HALO TRACK', 'MASTER SUITE']
  },
  {
    index: '31',
    group: 'bedroom',
    title: 'OAK NICHE LOUNGE',
    category: 'MINIMALIST INTERIOR WALL',
    image: 'assets/projects/oak-niche-lounge.jpg',
    description:
      'Serene minimalist interior pairing a curved bouclé sofa with backlit floating oak display boxes, perforated geometric relief paneling, and a fluted timber door.',
    specs: ['BACKLIT OAK NICHES', 'BOUCLÉ SOFA', 'FLUTED DOOR', 'MINIMALIST']
  },
  {
    index: '32',
    group: 'bedroom',
    title: 'SLATE & STONE SUITE',
    category: 'BESPOKE BEDROOM SANCTUARY',
    image: 'assets/projects/slate-stone-suite.jpg',
    description:
      'Architectural bedroom uniting a curved brass-inlaid slate-blue canopy wall, sculpted raw stone flanking panels, globe pendants, and a suspended rattan swing chair.',
    specs: ['RAW STONE WALL', 'SLATE & BRASS', 'SWING CHAIR', 'MASTER SUITE']
  },
  {
    index: '33',
    group: 'bedroom',
    title: 'TRAVERTINE MEDIA WALL',
    category: 'BEDROOM MEDIA & LATTICE',
    image: 'assets/projects/media-marble-wall.jpg',
    description:
      'Warm cove-lit travertine stone feature wall framed by timber lattice screens, sage-green floating console, and linear ceiling track lighting.',
    specs: ['TRAVERTINE & TIMBER', 'SAGE CONSOLE', 'COVE LIGHTING', 'MEDIA WALL']
  },
  {
    index: '34',
    group: 'bathroom',
    title: 'CARRARA SPA BATH I',
    category: 'LUXURY MARBLE BATHROOM',
    image: 'assets/projects/marble-bath-1.jpg',
    description:
      'Full-height Carrara marble bathroom featuring a black-framed glass walk-in shower, slatted stone wet deck, and dark-veined stone vanity.',
    specs: ['CARRARA MARBLE', 'BLACK GLAZING', 'BACKLIT MIRROR', 'BATHROOM']
  },
  {
    index: '35',
    group: 'bathroom',
    title: 'COPPER RAIN BATH II',
    category: 'SPA SHOWER & VANITY',
    image: 'assets/projects/marble-bath-2.jpg',
    description:
      'Contemporary marble bath with rose-copper rain shower fixtures, vertical illuminated bottle niches, and brass-hardware vanity cabinetry.',
    specs: ['COPPER FIXTURES', 'LIT NICHE', 'MARBLE CLADDING', 'BATHROOM']
  },
  {
    index: '36',
    group: 'living',
    title: 'CANTILEVER STAIR LOUNGE',
    category: 'LIVING & UNDER-STAIR MEDIA',
    image: 'assets/projects/stair-media-wood.jpg',
    description:
      'Floating timber-clad staircase paired with an illuminated diagonal under-stair media unit, floating rounded console, and marble flooring.',
    specs: ['WOOD STAIRCASE', 'UNDER-STAIR TV', 'MARBLE FLOOR', 'LIVING']
  },
  {
    index: '37',
    group: 'living',
    title: 'SCULPTED STAIR ATRIUM',
    category: 'MODERN LIVING & STAIRCASE',
    image: 'assets/projects/stair-media-stone.jpg',
    description:
      'Open-plan living hall featuring a crisp stepped stone staircase with vertical matte-black balusters, backlit under-stair display, and textured feature wall.',
    specs: ['STEPPED STAIR', 'BLACK BALUSTERS', 'BACKLIT MEDIA', 'LIVING']
  },
  {
    index: '38',
    group: 'living',
    title: 'CLASSICAL MEDIA SALON',
    category: 'NEOCLASSICAL LIVING WALL',
    image: 'assets/projects/classic-media-wall.jpg',
    description:
      'Elegant neoclassical living room featuring moulded wall wainscoting, sculpted floral relief, backlit TV frame, and a fluted marble-top console.',
    specs: ['WAINSCOTING', 'SCULPTED RELIEF', 'FLUTED CONSOLE', 'LIVING']
  },
  {
    index: '39',
    group: 'living',
    title: 'GRAND DINING HALL',
    category: 'LUXURY DINING & BAR',
    image: 'assets/projects/grand-dining-hall.jpg',
    description:
      'Formal 8-seater dining room anchored by a warm backlit oak display cabinet wall, architectural elevation artwork, and sculptural crystal pendant spheres.',
    specs: ['BACKLIT CABINETRY', '8-SEATER DINING', 'CRYSTAL PENDANTS', 'DINING']
  },
  {
    index: '40',
    group: 'living',
    title: 'EMERALD MARBLE LIVING',
    category: 'LUXURY LIVING ROOM',
    image: 'assets/projects/emerald-marble-living.jpg',
    description:
      'Statement living room showcasing bookmatched emerald-green marble media panels, matching organic marble coffee table, and backlit bronze display shelving.',
    specs: ['EMERALD MARBLE', 'BRONZE SHELVING', 'ORGANIC TABLE', 'LIVING']
  },
  {
    index: '41',
    group: 'living',
    title: 'SCULPTURAL DISPLAY WALL',
    category: 'BESPOKE GALLERY SHELVING',
    image: 'assets/projects/sculptural-display-wall.jpg',
    description:
      'Architectural floor-to-ceiling display unit crafted in warm oak backing and slender matte-black metal framing for curated art sculptures.',
    specs: ['OAK & BLACK METAL', 'ART DISPLAY', 'FULL-HEIGHT', 'LIVING']
  },
  {
    index: '42',
    group: 'living',
    title: 'BRASS SCULPTURE NOOK',
    category: 'ART & PLINTH DETAIL',
    image: 'assets/projects/brass-bust-plinth.jpg',
    description:
      'Gallery vignette pairing a polished brass classical bust and glowing orb sconce on a Calacatta marble plinth against curved timber paneling.',
    specs: ['BRASS SCULPTURE', 'MARBLE PLINTH', 'CURVED OAK', 'DETAIL']
  },
  {
    index: '43',
    group: 'bedroom',
    title: 'TERRACOTTA RELIEF SUITE',
    category: 'TEXTURED MASTER BEDROOM',
    image: 'assets/projects/terracotta-relief-suite.jpg',
    description:
      'Richly textured master suite combining carved walnut pill-pattern paneling, terracotta geometric lattice screens, and sculptural ribbon pendants.',
    specs: ['CARVED WALNUT', 'TERRACOTTA LATTICE', 'RIBBON PENDANTS', 'BEDROOM']
  },
  {
    index: '44',
    group: 'bedroom',
    title: 'SHYON RELIEF SUITE',
    category: 'CONTEMPORARY MASTER BEDROOM',
    image: 'assets/projects/shyon-suite-front.jpg',
    description:
      'Symmetrical master bedroom anchored by a sculpted 3D geometric center panel, curved walnut & copper inlays, upholstered wrap headboard, and four-seat bench.',
    specs: ['3D RELIEF PANEL', 'WALNUT & COPPER', 'WRAP HEADBOARD', 'BEDROOM']
  }
];

const modal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalImage = document.getElementById('modalImage');
const modalIndex = document.getElementById('modalIndex');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalSpecs = document.getElementById('modalSpecs');
const modalBody = modal.querySelector('.modal-body');
const modalImageWrap = modal.querySelector('.modal-image-wrap');

function openProject(idx) {
  const project = PROJECTS[idx];
  if (!project) return;

  modalImageWrap.style.display = 'block';
  modalImage.src = project.image;
  modalImage.alt = project.title;
  modalIndex.textContent = project.index;
  modalCategory.textContent = project.category;
  modalTitle.textContent = project.title;
  modalDesc.textContent = project.description;
  modalSpecs.innerHTML = project.specs
    .map((spec) => `<span class="modal-spec-tag">${spec}</span>`)
    .join('');

  const existingGallery = modalBody.querySelector('.modal-gallery-grid');
  if (existingGallery) existingGallery.remove();

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function openAllProjects() {
  modalImageWrap.style.display = 'none';
  modalIndex.textContent = '44';
  modalCategory.textContent = 'SUTHARSAN DESIGNER ARCHIVE';
  modalTitle.textContent = 'ALL INTERIOR PROJECTS';
  modalDesc.textContent = 'Select any project below to inspect the full-resolution render and material specifications.';
  modalSpecs.innerHTML = '';

  const existingGallery = modalBody.querySelector('.modal-gallery-grid');
  if (existingGallery) existingGallery.remove();

  const gallery = document.createElement('div');
  gallery.className = 'modal-gallery-grid';
  gallery.innerHTML = PROJECTS.map(
    (p, i) => `
      <button type="button" class="modal-gallery-item" data-idx="${i}">
        <img src="${p.image}" alt="${p.title}" loading="lazy" />
        <div class="modal-gallery-caption">
          <span>${p.index}</span>
          <strong>${p.title}</strong>
        </div>
      </button>
    `
  ).join('');

  gallery.querySelectorAll('.modal-gallery-item').forEach((btn) => {
    btn.addEventListener('click', () => openProject(Number(btn.dataset.idx)));
  });

  modalBody.appendChild(gallery);
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.project-card').forEach((card) => {
  card.addEventListener('click', () => {
    openProject(Number(card.dataset.project));
  });
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openProject(Number(card.dataset.project));
    }
  });
});

document.getElementById('viewAllBtn').addEventListener('click', openAllProjects);

// Topbar View Mode Tabs (Portfolio vs Projects Only)
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const isProjectsOnly = btn.dataset.view === 'projects';
    document.body.classList.toggle('projects-only', isProjectsOnly);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// Dedicated Project Showcase Grid + Category Filter Tabs
const showcaseGrid = document.getElementById('showcaseGrid');
const showcaseMoreWrap = document.getElementById('showcaseMoreWrap');
const showcaseMoreBtn = document.getElementById('showcaseMoreBtn');
const INITIAL_SHOWCASE_COUNT = 5;
let currentFilter = 'all';
let visibleLimit = INITIAL_SHOWCASE_COUNT;

function renderShowcase(filter = 'all', limit = INITIAL_SHOWCASE_COUNT) {
  currentFilter = filter;
  visibleLimit = limit;

  const filtered = PROJECTS.map((p, idx) => ({ ...p, idx })).filter(
    (p) => filter === 'all' || p.group === filter || (p.groups && p.groups.includes(filter))
  );

  const items = filtered.slice(0, limit);

  showcaseGrid.innerHTML = items
    .map(
      (p) => `
      <article class="showcase-card" data-idx="${p.idx}" tabindex="0" role="button" aria-label="Open ${p.title}">
        <div class="showcase-thumb">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
        </div>
        <div class="showcase-meta">
          <span class="project-index">${p.index}</span>
          <div class="project-info">
            <h3>${p.title}</h3>
            <p>${p.category}</p>
          </div>
          <span class="project-arrow" aria-hidden="true">&#8594;</span>
        </div>
      </article>
    `
    )
    .join('');

  if (filtered.length <= INITIAL_SHOWCASE_COUNT) {
    showcaseMoreWrap.style.display = 'none';
  } else {
    showcaseMoreWrap.style.display = 'flex';
    const remaining = filtered.length - items.length;
    showcaseMoreBtn.textContent =
      remaining > 0 ? `SHOW MORE PROJECTS (+${remaining})` : 'SHOW LESS';
  }

  showcaseGrid.querySelectorAll('.showcase-card').forEach((card) => {
    card.addEventListener('click', () => openProject(Number(card.dataset.idx)));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openProject(Number(card.dataset.idx));
      }
    });
  });
}

showcaseMoreBtn.addEventListener('click', () => {
  const filteredCount = PROJECTS.filter(
    (p) => currentFilter === 'all' || p.group === currentFilter || (p.groups && p.groups.includes(currentFilter))
  ).length;
  const nextLimit = visibleLimit < filteredCount ? filteredCount : INITIAL_SHOWCASE_COUNT;
  renderShowcase(currentFilter, nextLimit);
});

document.querySelectorAll('.filter-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    renderShowcase(tab.dataset.filter, INITIAL_SHOWCASE_COUNT);
  });
});

renderShowcase('all');

// =========================================================
// 3D Scroll Motion, Parallax & Interactive Card Tilt Engine
// =========================================================
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Inject crimson scroll progress bar
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
document.body.appendChild(progressBar);

// Attach 3D tilt on hover for cards
function attach3DTilt(selector) {
  if (prefersReducedMotion) return;
  document.querySelectorAll(selector).forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = '1';

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * 11;
      const rotateX = -(py - 0.5) * 11;
      card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      card.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(14px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// Observe elements for 3D scroll reveal
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

function observeReveals() {
  const targets = document.querySelectorAll(
    '.project-card, .showcase-card, .details-col, .process-step, .contact-left, .contact-info-list, .contact-visual'
  );
  targets.forEach((el, idx) => {
    if (!el.classList.contains('reveal-3d')) {
      el.classList.add('reveal-3d');
      el.style.transitionDelay = `${(idx % 3) * 70}ms`;
    }
    if (prefersReducedMotion) {
      el.classList.add('in-view');
    } else {
      revealObserver.observe(el);
    }
  });
}

// Re-bind 3D tilt & reveals whenever showcase filter changes
const origRenderShowcase = renderShowcase;
renderShowcase = function (filter = 'all', limit = INITIAL_SHOWCASE_COUNT) {
  origRenderShowcase(filter, limit);
  attach3DTilt('.showcase-card');
  observeReveals();
};

// Hero 3D parallax & scroll progress on animation frame
const heroBgWord = document.querySelector('.hero-bg-word');
const heroPortrait = document.querySelector('.hero-portrait-wrap');
const heroLeft = document.querySelector('.hero-left');
const heroRight = document.querySelector('.hero-right');

let ticking = false;
function updateScroll3D() {
  const scrollY = window.scrollY || window.pageYOffset;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
  progressBar.style.width = `${progress}%`;

  if (!prefersReducedMotion && window.innerWidth > 720 && scrollY < 850) {
    const t = scrollY;
    if (heroBgWord) {
      heroBgWord.style.transform = `translate3d(-50%, ${(t * 0.22).toFixed(1)}px, 0) scale(${(1 + t * 0.00025).toFixed(4)})`;
    }
    if (heroPortrait) {
      heroPortrait.style.transform = `translate3d(-50%, ${(-t * 0.14).toFixed(1)}px, 0)`;
    }
    if (heroLeft) {
      heroLeft.style.transform = `translate3d(0, ${(-t * 0.06).toFixed(1)}px, 0)`;
    }
    if (heroRight) {
      heroRight.style.transform = `translate3d(0, ${(-t * 0.1).toFixed(1)}px, 0)`;
    }
  } else if (window.innerWidth <= 720) {
    if (heroBgWord) heroBgWord.style.transform = '';
    if (heroPortrait) heroPortrait.style.transform = '';
    if (heroLeft) heroLeft.style.transform = '';
    if (heroRight) heroRight.style.transform = '';
  }
  ticking = false;
}

window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScroll3D);
      ticking = true;
    }
  },
  { passive: true }
);

// Hero 3D interactive mouse depth on desktop
const heroSection = document.querySelector('.hero');
if (heroSection && !prefersReducedMotion) {
  heroSection.addEventListener('mousemove', (e) => {
    if (window.innerWidth <= 720) return;
    const rect = heroSection.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    const scrollY = window.scrollY || 0;

    if (heroBgWord) {
      heroBgWord.style.transform = `translate3d(calc(-50% + ${(-nx * 24).toFixed(1)}px), ${(scrollY * 0.22 - ny * 14).toFixed(1)}px, 0) scale(${(1 + scrollY * 0.00025).toFixed(4)})`;
    }
    if (heroPortrait) {
      heroPortrait.style.transform = `translate3d(calc(-50% + ${(nx * 16).toFixed(1)}px), ${(-scrollY * 0.14 + ny * 10).toFixed(1)}px, 0) rotateY(${(nx * 4).toFixed(2)}deg)`;
    }
  });

  heroSection.addEventListener('mouseleave', () => {
    if (window.innerWidth > 720) updateScroll3D();
  });
}

attach3DTilt('.project-card');
attach3DTilt('.showcase-card');
observeReveals();
updateScroll3D();

// Liquid Cursor Glow Follower (desktop)
if (!prefersReducedMotion && window.innerWidth > 720) {
  const liquidCursor = document.createElement('div');
  liquidCursor.className = 'liquid-cursor';
  document.body.appendChild(liquidCursor);

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currX = targetX;
  let currY = targetY;

  window.addEventListener(
    'mousemove',
    (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      liquidCursor.style.opacity = '1';
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    liquidCursor.style.opacity = '0';
  });

  function animateLiquidCursor() {
    currX += (targetX - currX) * 0.12;
    currY += (targetY - currY) * 0.12;
    liquidCursor.style.left = `${currX.toFixed(1)}px`;
    liquidCursor.style.top = `${currY.toFixed(1)}px`;
    window.requestAnimationFrame(animateLiquidCursor);
  }
  animateLiquidCursor();
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('open')) {
    closeModal();
  }
});
