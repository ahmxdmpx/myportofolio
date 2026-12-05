'use strict';

// ========== PLACEHOLDER IMAGE ==========
// Pengganti via.placeholder.com (sudah tidak andal). Gambar dibuat inline (SVG),
// jadi tidak butuh internet. Ganti dengan path gambar asli, misal "img/sertifikat-1.jpg".
function placeholderImg(text, w = 800, h = 500) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
    `<rect width="100%" height="100%" fill="#157668"/>` +
    `<text x="50%" y="50%" fill="#ffffff" font-family="Arial, sans-serif" font-size="${Math.round(w / 16)}" ` +
    `text-anchor="middle" dominant-baseline="middle">${text}</text></svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

// ========== DATA ==========
const projectsData = [
  {
    id: 3,
    title: "Desain UI/UX Website",
    category: "design",
    description: "Mendesain antarmuka website menggunakan Figma dengan pendekatan user-centered.",
    fullDescription: "Proyek desain UI/UX untuk aplikasi mobile dengan fokus pada user experience. Menggunakan metode design thinking dan user research untuk menciptakan interface yang intuitif, menarik, dan memenuhi kebutuhan pengguna. Termasuk wireframing, prototyping, dan user testing.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=500&fit=crop",
    tags: ["UI/UX", "Web Design", "Prototyping"],
    technologies: ["Figma", "Adobe XD", "Miro", "Maze"],
    features: ["User research dan persona development", "Wireframing dan low-fidelity prototyping", "High-fidelity mockups dengan design system", "Usability testing dan iterasi design"],
    demoLink: "#",
    githubLink: "#",
    featured: true
  },
  {
    id: 1,
    title: "Sistem Informasi Komdigi",
    category: "web",
    description: "Merancang SOP dan desain modul keamanan digital saat magang di Komdigi.",
    fullDescription: "Proyek ini merupakan hasil dari magang di Kementerian Komunikasi. Saya bertanggung jawab dalam merancang Standard Operating Procedure (SOP) untuk keamanan digital dan mendesain modul pembelajaran interaktif untuk meningkatkan awareness masyarakat tentang keamanan siber.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    tags: ["UI/UX", "SOP Design", "Government"],
    technologies: ["Figma", "Adobe Illustrator", "Microsoft Office"],
    features: ["Desain SOP keamanan digital yang komprehensif", "Modul pembelajaran interaktif", "Dokumentasi sistem yang terstruktur", "Wireframe dan prototyping untuk sistem informasi"],
    demoLink: "#",
    githubLink: "#",
    featured: true
  },
  {
    id: 4,
    title: "Landing Page Portfolio",
    category: "web",
    description: "Membuat landing page responsif menggunakan HTML, CSS, dan JavaScript modern.",
    fullDescription: "Landing page portfolio modern dengan animasi smooth, responsive design, dan performance optimization. Menggunakan vanilla JavaScript untuk interaktivitas tanpa dependency framework berat. Dioptimasi untuk SEO dan kecepatan loading dengan Lighthouse score 90+.",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=500&fit=crop",
    tags: ["Web Development", "Frontend", "Responsive"],
    technologies: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
    features: ["Fully responsive design (mobile-first)", "Smooth scroll animations dan transitions", "SEO optimized dengan semantic HTML", "Fast loading speed dengan lazy loading"],
    demoLink: "#",
    githubLink: "#",
    featured: true
  },
  {
    id: 5,
    title: "Dashboard Admin Panel",
    category: "web",
    description: "Membangun dashboard admin dengan data visualization dan responsive design.",
    fullDescription: "Dashboard admin yang powerful dengan data visualization menggunakan Chart.js. Interface yang clean dan intuitif untuk management system dengan role-based access control. Dilengkapi dengan real-time data updates dan export functionality.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    tags: ["Dashboard", "Data Visualization", "Admin Panel"],
    technologies: ["React", "Chart.js", "Tailwind CSS", "Node.js"],
    features: ["Real-time data visualization dengan Chart.js", "Role-based authentication system", "Responsive table design dengan sorting", "Export data to CSV/PDF format"],
    demoLink: "#",
    githubLink: "#",
    featured: false
  },
  {
    id: 2,
    title: "Konfigurasi Jaringan Skyline",
    category: "network",
    description: "Membangun koneksi point-to-point dan membantu tim IT dalam konfigurasi jaringan.",
    fullDescription: "Selama bekerja di PT Skyline Semesta, saya membantu tim IT dalam konfigurasi jaringan point-to-point menggunakan Mikrotik dan Ubiquiti. Proyek ini mencakup instalasi, konfigurasi, troubleshooting, dan dokumentasi lengkap sistem jaringan perusahaan.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop",
    tags: ["Networking", "IT Support", "Infrastructure"],
    technologies: ["Mikrotik", "Ubiquiti", "Cisco", "Network Tools"],
    features: ["Konfigurasi point-to-point connection", "Network troubleshooting dan optimization", "Dokumentasi network topology", "Performance monitoring dan reporting"],
    demoLink: "#",
    githubLink: "#",
    featured: false
  }
];

const certificatesData = [
  {
    id: 1,
    title: "Sertifikat Keamanan Digital",
    issuer: "Kementerian Kominfo",
    date: "2024",
    description: "Sertifikat keamanan digital yang mencakup best practices dalam mengamankan sistem informasi, awareness terhadap ancaman siber, dan implementasi security protocols.",
    image: placeholderImg("Keamanan Digital", 400, 250),
    featured: true
  },
  {
    id: 2,
    title: "UI/UX Design Fundamentals",
    issuer: "Dicoding Academy",
    date: "2023",
    description: "Pelatihan komprehensif tentang dasar-dasar UI/UX design, mencakup user research, wireframing, prototyping, dan usability testing menggunakan tools modern seperti Figma.",
    image: placeholderImg("UI/UX Design", 400, 250),
    featured: true
  },
  {
    id: 3,
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    date: "2023",
    description: "Sertifikasi fundamental networking yang mencakup OSI model, TCP/IP, routing, switching, dan network troubleshooting. Persiapan untuk sertifikasi CCNA.",
    image: placeholderImg("Networking Basics", 400, 250),
    featured: true
  },
  {
    id: 4,
    title: "Cloud Computing Essentials",
    issuer: "Google Cloud",
    date: "2024",
    description: "Pengenalan cloud computing menggunakan Google Cloud Platform, termasuk compute engine, storage, networking, dan best practices dalam cloud architecture.",
    image: placeholderImg("Cloud Computing", 400, 250),
    featured: false
  },
  {
    id: 5,
    title: "Front-End Development",
    issuer: "FreeCodeCamp",
    date: "2024",
    description: "Sertifikasi front-end development yang mencakup HTML5, CSS3, JavaScript ES6+, responsive design, dan modern web development practices.",
    image: placeholderImg("Frontend Dev", 400, 250),
    featured: false
  }
];

const experienceData = [
  {
    id: 1,
    title: "Magang di Komidigi",
    company: "Kementerian Komunikasi dan Digital",
    description: "Membuat SOP, modul, dan desain grafis untuk keamanan digital.",
    fullDescription: "Melakukan magang selama 3 bulan di Dinas Komunikasi dan Informatika Kabupaten Garut. Fokus pada pengembangan sistem keamanan digital dan edukasi masyarakat tentang cyber security.",
    date: "2024",
    image: "img/kominfo.jpg",
    tags: ["Internship", "Government", "Digital Security"],
    responsibilities: ["Merancang Standard Operating Procedure (SOP) keamanan digital", "Membuat modul pembelajaran interaktif untuk awareness keamanan siber", "Mendesain infografis dan konten edukasi digital", "Membantu dokumentasi sistem informasi pemerintah"],
    certificateLink: "#",
    featured: true
  },
  {
    id: 2,
    title: "IT Support di PT Skyline Semesta",
    company: "PT Skyline Semesta",
    description: "Konfigurasi jaringan point-to-point dan dokumentasi sistem IT.",
    fullDescription: "Bekerja sebagai IT Support dengan fokus pada networking dan infrastructure. Bertanggung jawab dalam instalasi, konfigurasi, dan maintenance sistem jaringan perusahaan.",
    date: "2023",
    image: "img/skyline.jpg",
    tags: ["IT Support", "Networking", "Infrastructure"],
    responsibilities: ["Konfigurasi dan instalasi jaringan point-to-point", "Troubleshooting masalah jaringan dan hardware", "Dokumentasi network topology dan system configuration", "Maintenance dan monitoring performa jaringan"],
    certificateLink: "#",
    featured: true
  },
  {
    id: 3,
    title: "Freelance Web Developer",
    company: "Freelance",
    description: "Mengerjakan berbagai proyek website untuk klien lokal dan UMKM.",
    fullDescription: "Mengerjakan proyek web development secara freelance untuk berbagai klien, mulai dari landing page, company profile, hingga e-commerce sederhana. Fokus pada responsive design dan user experience.",
    date: "2022 - 2024",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=500&fit=crop",
    tags: ["Freelance", "Web Development", "UI/UX"],
    responsibilities: ["Mengembangkan website responsif dengan HTML, CSS, JavaScript", "Konsultasi dengan klien untuk requirement gathering", "Implementasi design system dan branding", "Maintenance dan update website klien"],
    certificateLink: "#",
    featured: false
  },
  {
    id: 4,
    title: "Asisten Lab Komputer",
    company: "Universitas Garut",
    description: "Membantu dosen dalam praktikum pemrograman dan jaringan komputer.",
    fullDescription: "Menjadi asisten laboratorium untuk mata kuliah pemrograman dan jaringan komputer. Membantu mahasiswa dalam memahami konsep programming dan troubleshooting masalah teknis.",
    date: "2022 - 2023",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop",
    tags: ["Teaching", "Programming", "Networking"],
    responsibilities: ["Membantu dosen dalam praktikum pemrograman", "Memberikan tutorial dan guidance ke mahasiswa", "Troubleshooting masalah teknis di lab", "Membuat modul praktikum dan exercise"],
    certificateLink: "#",
    featured: false
  },
  {
    id: 5,
    title: "Volunteer IT Event Organizer",
    company: "Tech Community Garut",
    description: "Mengorganisir workshop dan seminar teknologi untuk komunitas lokal.",
    fullDescription: "Aktif sebagai volunteer dalam mengorganisir berbagai event teknologi seperti workshop, seminar, dan hackathon. Fokus pada community building dan knowledge sharing.",
    date: "2021 - 2023",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=500&fit=crop",
    tags: ["Volunteer", "Community", "Event Management"],
    responsibilities: ["Koordinasi dengan speaker dan sponsor", "Mengelola registrasi dan dokumentasi event", "Promosi event melalui social media", "Membantu setup teknis saat event berlangsung"],
    certificateLink: "#",
    featured: false
  }
];

const educationData = [
  {
    id: 1,
    title: "Universitas Garut",
    major: "S1 Teknologi Informasi",
    date: "2021 - Sekarang",
    description: "Menempuh pendidikan sarjana di bidang Teknologi Informasi dengan fokus pada software engineering, web development, dan UI/UX design. Aktif dalam organisasi kampus dan berbagai project pembelajaran.",
    image: placeholderImg("Universitas Garut", 800, 500),
    featured: true
  },
  {
    id: 2,
    title: "SMK Negeri 9 Garut",
    major: "Teknik Komputer dan Jaringan",
    date: "2018 - 2021",
    description: "Menyelesaikan pendidikan kejuruan dengan jurusan Teknik Komputer dan Jaringan. Mempelajari dasar-dasar networking, hardware, dan sistem operasi. Mengikuti berbagai lomba dan sertifikasi kompetensi.",
    image: placeholderImg("SMK Negeri 9 Garut", 800, 500),
    featured: true
  }
];

// ========== NAVIGASI PIL (indikator bergeser + scrollspy) ==========
function initNav() {
  const nav = document.getElementById('nav-pill');
  const indicator = document.getElementById('nav-indicator');
  if (!nav || !indicator) return;

  const items = Array.from(nav.querySelectorAll('.nav-item'));
  let current = null;
  let locked = false;      // true saat scroll otomatis akibat klik menu
  let lockTimer = null;
  let ticking = false;

  function moveIndicator(item, animate) {
    if (!animate) indicator.classList.add('no-anim');
    // Posisi dihitung relatif terhadap pil (bukan offsetParent) agar presisi
    const navRect = nav.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    indicator.style.setProperty('--x', (itemRect.left - navRect.left - nav.clientLeft) + 'px');
    indicator.style.setProperty('--w', itemRect.width + 'px');
    indicator.style.opacity = '1';
    if (!animate) {
      void indicator.offsetWidth;            // paksa reflow agar posisi langsung berlaku
      indicator.classList.remove('no-anim');
    }
  }

  function setActive(item, animate = true) {
    if (!item) return;
    if (item !== current) {
      items.forEach(i => {
        i.classList.remove('active', 'pop');
        i.removeAttribute('aria-current');
      });
      item.classList.add('active');
      item.setAttribute('aria-current', 'location');
      if (animate) {
        void item.offsetWidth;
        item.classList.add('pop');
      }
      current = item;
    }
    moveIndicator(item, animate);
  }

  function sectionOf(item) {
    return document.getElementById(item.dataset.section);
  }

  function detectCurrent() {
    const y = window.scrollY + window.innerHeight * 0.35;
    let found = items[0];
    items.forEach(item => {
      const sec = sectionOf(item);
      if (sec && sec.offsetTop <= y) found = item;
    });
    // Di dasar halaman, bagian terakhir (Kontak) selalu aktif
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      found = items[items.length - 1];
    }
    return found;
  }

  function onScroll() {
    if (locked) {
      clearTimeout(lockTimer);
      lockTimer = setTimeout(() => { locked = false; }, 150);
      return;
    }
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      setActive(detectCurrent());
      ticking = false;
    });
  }

  // Klik: indikator langsung bergeser ke item yang dipilih
  items.forEach(item => {
    item.addEventListener('click', () => {
      setActive(item);
      locked = true;
      clearTimeout(lockTimer);
      lockTimer = setTimeout(() => { locked = false; }, 1000);
    });
  });

  // Efek tekan (indikator membesar sedikit)
  const press = () => nav.classList.add('pressing');
  const release = () => nav.classList.remove('pressing');
  nav.addEventListener('pointerdown', press);
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => nav.addEventListener(ev, release));

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => setActive(current || items[0], false));
  window.addEventListener('load', () => setActive(current || detectCurrent(), false));

  // Font web (Inter) bisa mengubah lebar menu setelah dimuat -> hitung ulang posisi indikator
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => setActive(current || items[0], false));
  }

  setActive(detectCurrent(), false);
}

// ========== SEGMENTED CONTROL (filter proyek, indikator bergeser) ==========
function initSegmented() {
  const seg = document.getElementById('project-filter');
  if (!seg) return;
  const indicator = seg.querySelector('.seg-indicator');
  const items = Array.from(seg.querySelectorAll('.seg-item'));
  if (!indicator || !items.length) return;
  let current = items.find(i => i.classList.contains('active')) || items[0];

  function place(item, animate) {
    if (!animate) indicator.classList.add('no-anim');
    const segRect = seg.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    // scrollLeft: di layar sempit kontrol ini bisa digeser horizontal
    indicator.style.setProperty('--x', (itemRect.left - segRect.left - seg.clientLeft + seg.scrollLeft) + 'px');
    indicator.style.setProperty('--w', itemRect.width + 'px');
    indicator.style.opacity = '1';
    if (!animate) {
      void indicator.offsetWidth;
      indicator.classList.remove('no-anim');
    }
  }

  function select(item, animate = true) {
    items.forEach(i => i.setAttribute('aria-pressed', String(i === item)));
    current = item;
    place(item, animate);
    if (animate && seg.scrollWidth > seg.clientWidth) {
      item.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    }
  }

  items.forEach(item => item.addEventListener('click', () => select(item)));

  const press = () => seg.classList.add('pressing');
  const release = () => seg.classList.remove('pressing');
  seg.addEventListener('pointerdown', press);
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => seg.addEventListener(ev, release));

  window.addEventListener('resize', () => place(current, false));
  window.addEventListener('load', () => place(current, false));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => place(current, false));
  }
  place(current, false);
}

// ========== TYPING EFFECT ==========
function initTypingEffect() {
  const texts = ["Ahmad", "UI/UX Designer", "Web Developer", "Front-end Developer"];
  let textIndex = 0, charIndex = 0, isDeleting = false;
  const element = document.getElementById('typing-text');
  if (!element) return

  function type() {
    const currentText = texts[textIndex];
    element.textContent = isDeleting ? currentText.substring(0, charIndex - 1) : currentText.substring(0, charIndex + 1);
    charIndex += isDeleting ? -1 : 1;

    if (!isDeleting && charIndex === currentText.length) {
      isDeleting = true;
      setTimeout(type, 2000);
      return;
    }
    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
    }
    setTimeout(type, isDeleting ? 50 : 100);
  }
  type();
}

// ========== SMOOTH SCROLL ==========
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
      const href = this.getAttribute("href");
      if (href === "#" || !href) return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 80, behavior: "smooth" });
      }
    });
  });
}

// ========== PANAH TOMBOL "LIHAT LEBIH BANYAK" ==========
// Lucide membuat ulang ikon setiap createIcons(), jadi elemen panah harus dicari ulang
// setiap kali dipakai (referensi yang disimpan di awal menjadi usang).
function setArrow(id, rotated) {
  const el = document.getElementById(id);
  if (el) el.classList.toggle('rotated', rotated);
}

// ========== PROJECTS ==========
function initProjects() {
  const container = document.getElementById('projects-container');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const viewMoreBtn = document.getElementById('view-more-projects-btn');
  const btnText = document.getElementById('projects-btn-text');
  let currentFilter = 'all', showingAll = false;

  function createProjectCard(project) {
    const tagsHTML = project.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
    return `
      <article class="card overflow-hidden cursor-pointer card-hover" data-id="${project.id}">
        <div class="overflow-hidden h-56"><img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover"></div>
        <div class="p-6">
          <div class="mb-3">${tagsHTML}</div>
          <h3 class="text-xl font-semibold text-gray-800 mb-2">${project.title}</h3>
          <p class="text-gray-600 text-sm mb-4 line-clamp-2">${project.description}</p>
          <div class="flex items-center text-primary font-medium group">
            <span>Lihat detail</span>
            <i data-lucide="arrow-right" class="w-4 h-4 ml-1"></i>
          </div>
        </div>
      </article>
    `;
  }

  function renderProjects(projects) {
    container.innerHTML = projects.map(createProjectCard).join('');
    if (typeof lucide !== 'undefined') lucide.createIcons();
    container.querySelectorAll('article').forEach(card => {
      card.addEventListener('click', () => {
        const project = projectsData.find(p => p.id === parseInt(card.dataset.id));
        if (project) openProjectModal(project);
      });
    });
  }

  function filterProjects(category) {
    currentFilter = category;
    const isAll = category === 'all';
    let filtered = isAll ? projectsData : projectsData.filter(p => p.category === category);
    // Batas "unggulan" hanya berlaku di tab Semua; kategori tertentu menampilkan seluruh isinya
    if (isAll && !showingAll) filtered = filtered.filter(p => p.featured);
    if (viewMoreBtn) viewMoreBtn.style.display = isAll ? 'flex' : 'none';
    renderProjects(filtered);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      showingAll = false;
      setArrow('projects-arrow-icon', false);
      if (btnText) btnText.textContent = 'Lihat Lebih Banyak';
      filterProjects(btn.dataset.filter);
    });
  });

  if (viewMoreBtn) {
    viewMoreBtn.addEventListener('click', () => {
      showingAll = !showingAll;
      setArrow('projects-arrow-icon', showingAll);
      btnText.textContent = showingAll ? 'Lihat Lebih Sedikit' : 'Lihat Lebih Banyak';
      filterProjects(currentFilter);
    });
  }

  renderProjects(projectsData.filter(p => p.featured));
}

function openProjectModal(project) {
  const modal = document.getElementById('project-modal');
  document.getElementById('modal-title').textContent = project.title;
  document.getElementById('modal-image').src = project.image;
  document.getElementById('modal-description').textContent = project.fullDescription;
  document.getElementById('modal-tags').innerHTML = project.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
  document.getElementById('modal-tech').innerHTML = project.technologies.map(tech => `<span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">${tech}</span>`).join('');
  document.getElementById('modal-features').innerHTML = project.features.map(f => `<li>${f}</li>`).join('');
  document.getElementById('modal-demo-link').href = project.demoLink;
  document.getElementById('modal-github-link').href = project.githubLink;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

// ========== CERTIFICATES ==========
function initCertificates() {
  const container = document.getElementById('certificates-container');
  const viewMoreBtn = document.getElementById('view-more-certificates-btn');
  const btnText = document.getElementById('certificates-btn-text');
  let showingAll = false;

  function createCertCard(cert) {
    return `
      <article class="card overflow-hidden cursor-pointer card-hover" data-id="${cert.id}">
        <div class="overflow-hidden h-56"><img src="${cert.image}" alt="${cert.title}" class="w-full h-full object-cover"></div>
        <div class="p-6">
          <h3 class="font-semibold text-lg mb-1">${cert.title}</h3>
          <p class="text-gray-600 text-sm">${cert.issuer}</p>
          <p class="text-gray-500 text-xs mt-1">${cert.date}</p>
        </div>
      </article>
    `;
  }

  function renderCerts(certs) {
    container.innerHTML = certs.map(createCertCard).join('');
    container.querySelectorAll('article').forEach(card => {
      card.addEventListener('click', () => {
        const cert = certificatesData.find(c => c.id === parseInt(card.dataset.id));
        if (cert) openCertModal(cert);
      });
    });
  }

  if (viewMoreBtn) {
    viewMoreBtn.addEventListener('click', () => {
      showingAll = !showingAll;
      setArrow('certificates-arrow-icon', showingAll);
      btnText.textContent = showingAll ? 'Lihat Lebih Sedikit' : 'Lihat Lebih Banyak';
      renderCerts(showingAll ? certificatesData : certificatesData.filter(c => c.featured));
    });
  }

  renderCerts(certificatesData.filter(c => c.featured));
}

function openCertModal(cert) {
  const modal = document.getElementById('certificate-modal');
  document.getElementById('cert-modal-title').textContent = cert.title;
  document.getElementById('cert-modal-image').src = cert.image;
  document.getElementById('cert-modal-issuer').textContent = `Penerbit: ${cert.issuer}`;
  document.getElementById('cert-modal-date').textContent = `Tahun: ${cert.date}`;
  document.getElementById('cert-modal-description').textContent = cert.description;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

// ========== EXPERIENCE ==========
function initExperience() {
  const container = document.getElementById('experience-container');
  const viewMoreBtn = document.getElementById('view-more-experience-btn');
  const btnText = document.getElementById('experience-btn-text');
  let showingAll = false;

  function createExpCard(exp) {
  const tagsHTML = exp.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
  return `
    <article class="card overflow-hidden cursor-pointer card-hover" data-id="${exp.id}">
      <div class="overflow-hidden h-56"><img src="${exp.image}" alt="${exp.title}" class="w-full h-full object-cover"></div>
      <div class="p-6">
        <div class="mb-4">${tagsHTML}</div>
        <h3 class="font-semibold text-lg mb-2">${exp.title}</h3>
        <p class="text-gray-600 text-sm line-clamp-2 leading-relaxed mb-3">${exp.description}</p>
        <p class="text-gray-500 text-xs mb-4">${exp.date}</p>
        <div class="flex items-center text-primary font-medium group">
          <span>Lihat detail</span>
          <i data-lucide="arrow-right" class="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1"></i>
        </div>
      </div>
    </article>
  `;
}

  function renderExp(exps) {
    container.innerHTML = exps.map(createExpCard).join('');
    if (typeof lucide !== 'undefined') lucide.createIcons();
    container.querySelectorAll('article').forEach(card => {
      card.addEventListener('click', () => {
        const exp = experienceData.find(e => e.id === parseInt(card.dataset.id));
        if (exp) openExpModal(exp);
      });
    });
  }

  function openExpModal(exp) {
  const modal = document.getElementById('experience-modal');
  if (!modal) return;
  
  document.getElementById('exp-modal-title').textContent = exp.title;
  document.getElementById('exp-modal-image').src = exp.image;
  document.getElementById('exp-modal-image').alt = exp.title;
  document.getElementById('exp-modal-date').textContent = exp.date;
  document.getElementById('exp-modal-description').textContent = exp.fullDescription;
  document.getElementById('exp-modal-tags').innerHTML = exp.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
  document.getElementById('exp-modal-responsibilities').innerHTML = exp.responsibilities.map(r => `<li>${r}</li>`).join('');

  // Tombol sertifikat: hanya tampil kalau pengalaman ini punya certificateLink
  const certWrap = document.getElementById('exp-modal-cert-wrap');
  const hasCert = Boolean(exp.certificateLink);
  if (hasCert) document.getElementById('exp-modal-cert-link').href = exp.certificateLink;
  certWrap.classList.toggle('hidden', !hasCert);
  certWrap.classList.toggle('flex', hasCert);

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
  
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

  // Show button only if there are non-featured items
  const hasMoreItems = experienceData.filter(e => !e.featured).length > 0;
  
  if (viewMoreBtn && hasMoreItems) {
    viewMoreBtn.style.display = 'flex';
    viewMoreBtn.addEventListener('click', () => {
      showingAll = !showingAll;
      setArrow('experience-arrow-icon', showingAll);
      btnText.textContent = showingAll ? 'Lihat Lebih Sedikit' : 'Lihat Lebih Banyak';
      renderExp(showingAll ? experienceData : experienceData.filter(e => e.featured));
    });
  }

  renderExp(experienceData.filter(e => e.featured));
}

// ========== EDUCATION ==========
function initEducation() {
  const container = document.getElementById('education-container');
  const viewMoreBtn = document.getElementById('view-more-education-btn');
  let showingAll = false;

  function createEduCard(edu) {
    return `
      <article class="card overflow-hidden cursor-pointer card-hover" data-id="${edu.id}">
        <div class="overflow-hidden h-56"><img src="${edu.image}" alt="${edu.title}" class="w-full h-full object-cover"></div>
        <div class="p-6">
          <h3 class="font-semibold text-lg mb-1">${edu.title}</h3>
          <p class="text-gray-600 text-sm">${edu.major}</p>
          <p class="text-gray-500 text-xs mt-1">${edu.date}</p>
        </div>
      </article>
    `;
  }

  function renderEdu(edus) {
    container.innerHTML = edus.map(createEduCard).join('');
    container.querySelectorAll('article').forEach(card => {
      card.addEventListener('click', () => {
        const edu = educationData.find(e => e.id === parseInt(card.dataset.id));
        if (edu) openEduModal(edu);
      });
    });
  }

  if (viewMoreBtn && educationData.filter(e => !e.featured).length > 0) {
    viewMoreBtn.style.display = 'flex';
    viewMoreBtn.addEventListener('click', () => {
      showingAll = !showingAll;
      setArrow('education-arrow-icon', showingAll);
      document.getElementById('education-btn-text').textContent = showingAll ? 'Lihat Lebih Sedikit' : 'Lihat Lebih Banyak';
      renderEdu(showingAll ? educationData : educationData.filter(e => e.featured));
    });
  }

  renderEdu(educationData.filter(e => e.featured));
}

function openEduModal(edu) {
  const modal = document.getElementById('education-modal');
  document.getElementById('edu-modal-title').textContent = edu.title;
  document.getElementById('edu-modal-image').src = edu.image;
  document.getElementById('edu-modal-major').textContent = edu.major;
  document.getElementById('edu-modal-date').textContent = edu.date;
  document.getElementById('edu-modal-description').textContent = edu.description;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

// ========== MODALS ==========
function initModals() {
  const modals = ['project-modal', 'certificate-modal', 'experience-modal', 'education-modal'];
  const closeButtons = ['close-modal', 'close-cert-modal', 'close-exp-modal', 'close-edu-modal'];

  closeButtons.forEach((btnId, index) => {
    const btn = document.getElementById(btnId);
    const modalId = modals[index];
    if (btn) {
      btn.addEventListener('click', () => closeModal(modalId));
    }
  });

  modals.forEach(modalId => {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal(modalId);
      });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      modals.forEach(modalId => closeModal(modalId));
    }
  });
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal && !modal.classList.contains('hidden')) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = 'auto';
  }
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', function() {
  if (typeof lucide !== 'undefined') lucide.createIcons();
  initNav();
  initSegmented();
  initTypingEffect();
  initProjects();
  initCertificates();
  initExperience();
  initEducation();
  initSmoothScroll();
  initModals();
});