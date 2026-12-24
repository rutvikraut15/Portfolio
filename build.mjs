import { writeFile } from 'node:fs/promises';

const paths = {
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  external: '<path d="M7 17 17 7M8 7h9v9"/>',
  pin: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"/>',
  terminal: '<path d="m4 7 5 5-5 5m8 0h8"/>',
  file: '<path d="M6 3h8l5 5v13H6zM14 3v6h5M9 13h7m-7 4h7"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  github: '<path d="M9 19c-4 1-4-2-6-3m12 6v-4c0-1-.3-2-1-2 4-.5 6-2 6-6 0-1-.4-3-1.5-4 .3-1 .3-2-.2-3-1.6 0-3 1-4 2a14 14 0 0 0-5 0C8 4 6.5 3 5 3c-.5 1-.5 2 0 3-1 1-1.5 3-1.5 4 0 4 2 5.5 6 6-1 1-1 2-1 3v3"/>',
  menu: '<path d="M3 7h18M3 12h18M3 17h18"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/>'
};
const icon = (name, size = 18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
const projects = [
  {name:'SmartFlow', repo:'Smartflow', type:'Inventory & order management', category:'Featured system', color:'blue', icon:'layers',
   description:'An enterprise inventory and order platform connecting product catalogs, warehouse stock and fulfillment in one workspace.',
   stack:['Java','Spring Boot','React','TypeScript','Spring Data JPA'], extra:['H2','MySQL','Oracle','Tailwind CSS'],
   problem:'Disconnected stock records can lead to overselling and make fulfillment difficult to track.',
   features:['Transactional order creation and stock restoration on cancellation','Stock threshold alerts and inventory adjustments','Executive dashboards and PDF / Excel reporting','Role-based administration and audit logs'],
   highlight:'A layered Spring backend coordinates inventory changes with order transactions. The React interface exposes stock health, order workflows and reporting.', preview:'inventory'},
  {name:'Expense Tracker', repo:'Expense-Tracker-Application', type:'Personal finance management', category:'Full-stack application', color:'violet', icon:'database',
   description:'A personal finance dashboard for recording income and expenses, exploring spending trends and exporting reports.',
   stack:['Java','Spring Boot','Thymeleaf','MySQL','Chart.js'], extra:[],
   problem:'Manual expense records make it hard to understand spending patterns over time.',
   features:['Create, edit, search and filter transactions','Visualize category spending and monthly trends','Export filtered reports as PDF or Excel','Manage profile and category summaries'],
   highlight:'Server-rendered Thymeleaf views combine with Chart.js visualizations and Spring Data JPA persistence.', preview:'expense'},
  {name:'PeopleSphere', repo:'PeopleSphere', type:'People management system', category:'Full-stack application', color:'teal', icon:'cpu',
   description:'An HR management application for employee records, departments, attendance, leave and internal payroll workflows.',
   stack:['Java','Spring Boot','React','TypeScript','Oracle'], extra:[],
   problem:'HR teams need a consistent view of workforce records and approval workflows.',
   features:['Search and filter employee profiles','Manage departments and attendance records','Review leave requests and balances','Generate internal payroll records and payslips'],
   highlight:'The React application connects to a Spring REST API with JPA persistence and role-specific workflows.', preview:'people'},
  {name:'BookMyDOC', repo:'BookMyDOC', type:'Doctor appointment booking API', category:'Featured backend', color:'blue', icon:'globe',
   description:'A Spring Boot REST API for doctor discovery, patient records and appointment booking with conflict prevention.',
   stack:['Java','Spring Boot','PostgreSQL','Spring Data JPA','Flyway'], extra:['JUnit 5','Docker'],
   problem:'Concurrent booking requests can reserve the same doctor and time slot twice.',
   features:['Browse doctors and filter by specialty','Book future appointments and list patient bookings','Cancel appointments while retaining their records','Prevent duplicate active slots with a PostgreSQL unique index'],
   highlight:'Transactional booking checks availability and flushes the insert. A partial unique index handles simultaneous requests, with API errors mapped to a conflict response.', preview:'booking'},
  {name:'GroupSync', repo:'GroupSync', type:'Academic group collaboration', category:'Full-stack application', color:'amber', icon:'layers',
   description:'A role-based academic platform for forming groups, managing assignments and tracking submissions.',
   stack:['React','Node.js','Express','PostgreSQL','Prisma'], extra:[],
   problem:'Assignment coordination across scattered messages makes group progress hard to follow.',
   features:['Create and manage student groups with a single leader','Target assignments to all or selected groups','Confirm submissions through a two-step workflow','Monitor group completion in admin dashboards'],
   highlight:'A React frontend communicates with an Express API and Prisma-backed PostgreSQL models for group and assignment workflows.', preview:'groups'}
];
const skills = [
  ['code','Languages',['Java','SQL','JavaScript','Python']],
  ['layers','Backend',['Core Java','OOP','Spring Boot','Spring MVC','Spring Data JPA','Hibernate','Spring Security','REST APIs','JWT']],
  ['globe','Frontend',['HTML5','CSS3','React','Responsive design']],
  ['database','Databases',['MySQL','Oracle','PostgreSQL']],
  ['terminal','Tools',['Git','GitHub','Maven','Postman','IntelliJ IDEA','VS Code']]
];
const nav = [['work','Work'],['about','About'],['skills','Skills'],['journey','Journey']];
const preview = p => p.preview === 'expense'
  ? `<div class="preview-window screenshot"><div class="window-bar"><i></i><i></i><i></i><span>Expense Tracker / Dashboard</span></div><img src="./assets/expense-dashboard.png" alt="Actual Expense Tracker dashboard showing financial summaries and charts" loading="lazy"></div>`
  : `<div class="preview-window"><div class="window-bar"><i></i><i></i><i></i><span>${p.name} / architecture</span></div><div class="mini-diagram"><div>${icon(p.icon,24)}<b>${({inventory:'Order service',people:'HR workflows',booking:'Booking API',groups:'Group workflows'})[p.preview]}</b></div><span class="connector">→</span><div>${icon('database',24)}<b>${p.preview==='people'?'Oracle':p.preview==='inventory'?'Inventory data':'PostgreSQL'}</b></div></div><small class="preview-caption">Implementation diagram</small></div>`;
const card = (p,i) => `<article class="project ${p.color} ${i===0||i===3?'featured':''}">
  <div class="project-content"><div class="eyebrow"><span class="index">0${i+1}</span><span class="rule"></span>${p.category}</div>
  <h3>${p.name}</h3><p class="project-type">${p.type}</p><p>${p.description}</p>
  <div class="tags">${p.stack.map(s=>`<span>${s}</span>`).join('')}</div>
  <div class="project-actions"><a class="text-link" href="https://github.com/rutvikraut15/${p.repo}" target="_blank" rel="noopener noreferrer">${icon('github')} Repository ${icon('external',15)}</a><span class="unavailable">Live Demo Unavailable</span></div></div>
  <div class="project-visual">${preview(p)}</div>
  <details><summary>Implementation details <span aria-hidden="true">+</span></summary><div class="details-body"><div><h4>Problem solved</h4><p>${p.problem}</p><h4>Implementation</h4><p>${p.highlight}</p></div><div><h4>Key features</h4><ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul>${p.extra.length?`<div class="tags">${p.extra.map(s=>`<span>${s}</span>`).join('')}</div>`:''}</div></div></details>
  </article>`;
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Rutvik Raut | Java Full Stack Developer</title>
<meta name="description" content="Rutvik Raut is a Java Full Stack Developer and 2025 B.Tech graduate. Explore backend systems, full-stack projects and contact information.">
<meta property="og:title" content="Rutvik Raut | Software Engineer"><meta property="og:description" content="Java full-stack development, backend systems and practical software projects."><meta property="og:type" content="website"><meta property="og:url" content="https://rutvikraut15.github.io/Portfolio/">
<meta name="theme-color" content="#0b0d12"><link rel="icon" href="./assets/mark.svg" type="image/svg+xml"><link rel="stylesheet" href="./style.css"><script src="./script.js" defer></script></head>
<body><a class="skip" href="#main">Skip to content</a>
<header class="header"><div class="nav-shell"><a href="#top" class="brand" aria-label="Rutvik Raut, home"><span class="brand-mark">R<span>.</span></span><span>Rutvik Raut<small>Software Engineer</small></span></a>
<button class="menu-toggle" aria-expanded="false" aria-controls="navigation" aria-label="Open navigation">${icon('menu',22)}</button>
<nav id="navigation" aria-label="Main navigation">${nav.map(([id,label])=>`<a href="#${id}">${label}</a>`).join('')}<a class="nav-contact" href="#contact">Contact ${icon('external',15)}</a></nav></div></header>
<main id="main"><section class="hero wrap" id="top"><div class="hero-copy"><div class="availability"><span class="status-dot"></span> Available for software development opportunities</div>
<h1>Building reliable software.<br><span>Engineering better experiences.</span></h1>
<p class="hero-description">I’m Rutvik, a Java Full Stack Developer focused on building scalable backend systems, practical web applications, and reliable software solutions using Java and modern web technologies.</p>
<div class="hero-actions"><a class="button primary" href="#work">Explore My Work ${icon('arrow')}</a><a class="button secondary" href="#contact">Get In Touch ${icon('external')}</a></div>
<div class="quick-links"><a href="./assets/Rutvik_Raut_Resume.pdf" download>${icon('file',16)} Download Resume</a><a href="https://github.com/rutvikraut15" target="_blank" rel="noopener noreferrer">${icon('github',16)} View GitHub ${icon('external',13)}</a></div></div>
<div class="system-panel"><div class="panel-header"><span class="panel-dots"><i></i><i></i><i></i></span><span>system.workspace</span><span class="panel-symbol">${icon('terminal',17)}</span></div>
<div class="system-canvas"><div class="canvas-label">SYSTEM DESIGN <span>/ 01</span></div>
<div class="system-map"><svg class="map-lines" viewBox="0 0 420 210" preserveAspectRatio="none" aria-hidden="true"><path d="M84 105 H130 Q145 105 145 90 V58 Q145 43 160 43 H180 M222 74 V134 M264 165 H300 Q315 165 315 150 V120 Q315 105 330 105 H336"/></svg>
<div class="map-node client">${icon('globe',23)}<b>Client</b></div><div class="map-node api active-node">${icon('layers',25)}<b>API</b></div><div class="map-node service">${icon('terminal',23)}<b>Service</b></div><div class="map-node data">${icon('database',23)}<b>Data</b></div></div>
<div class="canvas-caption"><span class="pulse"></span><span id="system-caption">A layered application architecture</span></div></div>
<div class="panel-tabs" aria-label="Explore architecture layers"><button type="button" data-layer="0" aria-pressed="true">Overview</button><button type="button" data-layer="1" aria-pressed="false">Request</button><button type="button" data-layer="2" aria-pressed="false">Storage</button></div></div>
</section>
<div class="meta-band"><div class="wrap meta-inner"><span>${icon('pin')} Hyderabad, India</span><span>${icon('code')} Java Full Stack Developer</span><span>${icon('file')} 2025 B.Tech Graduate</span><span><i class="status-dot"></i> Open to Opportunities</span></div></div>
<section class="section wrap" id="work"><div class="section-heading"><div><div class="eyebrow"><span class="rule"></span> Selected work</div><h2>Projects in focus<span class="accent">.</span></h2></div><p>Five applications spanning backend systems, data workflows and full-stack interfaces.</p></div>
<div class="project-grid">${projects.map(card).join('')}</div>
<a class="text-link more-link" href="https://github.com/rutvikraut15" target="_blank" rel="noopener noreferrer">Visit GitHub profile ${icon('external')}</a></section>
<section class="section alternate" id="about"><div class="wrap editorial"><div><div class="eyebrow"><span class="rule"></span> Professional overview</div><h2>About me<span class="accent">.</span></h2></div>
<div class="prose"><p class="lead">I build applications around clear workflows, maintainable code and dependable data handling.</p><p>I’m a 2025 B.Tech graduate in Artificial Intelligence and Data Science. My development work focuses on Java, Spring Boot, REST APIs and relational databases, with React and server-rendered interfaces where the application calls for them.</p><p>I’m interested in backend design, authentication and authorization, and the connection between API contracts and usable interfaces. I’m seeking Java backend, full-stack and software engineering opportunities.</p></div></div></section>
<section class="section wrap" id="skills"><div class="eyebrow"><span class="rule"></span> Technical toolkit</div><h2>Skills & technologies<span class="accent">.</span></h2><div class="skill-grid">${skills.map(([symbol,title,items])=>`<article class="skill-card"><div class="skill-icon">${icon(symbol,22)}</div><h3>${title}</h3><div class="tags">${items.map(s=>`<span>${s}</span>`).join('')}</div></article>`).join('')}</div></section>
<section class="section alternate" id="journey"><div class="wrap editorial"><div><div class="eyebrow"><span class="rule"></span> Background</div><h2>Education &<br>development journey<span class="accent">.</span></h2></div>
<div class="timeline"><article><span class="date">2025 · Education</span><h3>Bachelor of Technology</h3><p>Specialization in Artificial Intelligence and Data Science.</p></article><article><span class="date">Project practice</span><h3>Backend & full-stack development</h3><p>Built projects covering REST APIs, relational data models, transactional workflows and responsive interfaces, including SmartFlow and BookMyDOC.</p></article></div></div></section>
<section class="section wrap" id="contact"><div class="contact-panel"><div><div class="eyebrow"><span class="rule"></span> Contact</div><h2>Have an opportunity or an interesting problem to solve?</h2><p>I’m open to discussing Java development opportunities, software engineering roles, and interesting projects.</p><div class="hero-actions"><a class="button primary" href="mailto:rutvikraut15@gmail.com">${icon('mail')} Email me</a><a class="button secondary" href="https://www.linkedin.com/in/rutvik-raut-r1" target="_blank" rel="noopener noreferrer">LinkedIn ${icon('external')}</a></div></div><div class="contact-links"><a href="mailto:rutvikraut15@gmail.com">rutvikraut15@gmail.com</a><a href="https://github.com/rutvikraut15" target="_blank" rel="noopener noreferrer">GitHub profile ${icon('external',15)}</a><span>${icon('pin',16)} Hyderabad, India</span></div></div></section>
</main><footer><div class="wrap footer-inner"><span>© Rutvik Raut</span><span>Java Full Stack Developer · Software Engineer</span><a href="#top">Back to top ↑</a></div></footer></body></html>`;
await writeFile(new URL('./index.html', import.meta.url), html);
