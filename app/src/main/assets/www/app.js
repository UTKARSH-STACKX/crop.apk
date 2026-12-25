(() => {
  const resources = [
    { id: 'lab3', name: 'Computer Lab 3', type: 'Computer Lab', location: 'Academic Block · Room 204', capacity: '48 / 60 seats', available: 'Available now', glyph: '▦', status: 'Available', description: 'High-performance desktops, programming tools and network access.', time: '2:00 PM – 4:00 PM' },
    { id: 'seminar', name: 'Seminar Hall A', type: 'Seminar Hall', location: 'Main Building · Ground Floor', capacity: '120 seats', available: 'Available today', glyph: '▤', status: 'Available', description: 'Projector-enabled hall for presentations, talks and student events.', time: '3:00 PM – 5:00 PM' },
    { id: 'gpu', name: 'GPU Workstation 1', type: 'GPU Workstation', location: 'Computer Centre · Lab 1', capacity: '4 workstations', available: '2 available', glyph: '◈', status: 'Limited', description: 'Dedicated workstation for graphics, simulation and compute-heavy tasks.', time: '4:00 PM – 6:00 PM' },
    { id: 'study', name: 'Central Study Room', type: 'Study Room', location: 'Library · Second Floor', capacity: '18 / 24 seats', available: '6 seats open', glyph: '▧', status: 'Available', description: 'Quiet collaborative space with whiteboards and charging points.', time: 'Open until 8:00 PM' },
    { id: 'projector', name: 'Portable Projector 02', type: 'Projector', location: 'AV Desk · Main Building', capacity: '1 unit', available: 'Available today', glyph: '▣', status: 'Available', description: 'Portable HD projector with HDMI and wireless presentation support.', time: '12:00 PM – 2:00 PM' },
    { id: 'sports', name: 'Indoor Sports Court', type: 'Sports Facility', location: 'Sports Complex', capacity: '20 players', available: 'Available evening', glyph: '◎', status: 'Limited', description: 'Indoor court for badminton and recreational activities.', time: '5:00 PM – 7:00 PM' },
  ];
  let role = 'STUDENT';
  let page = 'overview';
  let filter = 'All';
  let search = '';
  let toastTimer;
  const $ = (id) => document.getElementById(id);
  const titleMap = { overview: 'Overview', resources: 'Discover resources', bookings: 'My bookings', waitlist: 'My waitlist', notifications: 'Notifications', admin: 'Admin preview' };
  const bookings = [
    { name: 'Computer Lab 3', place: 'Academic Block · Room 204', date: '26', month: 'DEC', day: 'Saturday', time: '10:00 AM – 12:00 PM', status: 'Confirmed', tone: 'confirmed' },
    { name: 'Seminar Hall A', place: 'Main Building · Ground Floor', date: '28', month: 'DEC', day: 'Monday', time: '2:00 PM – 4:00 PM', status: 'Pending approval', tone: 'pending' },
    { name: 'GPU Workstation 1', place: 'Computer Centre · Lab 1', date: '19', month: 'DEC', day: 'Saturday', time: '11:00 AM – 1:00 PM', status: 'Completed', tone: 'confirmed' },
  ];

  function pageHead(kicker, title, desc, action = '') {
    return `<div class="page-heading"><div><div class="eyebrow">${kicker}</div><h1>${title}</h1><p>${desc}</p></div>${action ? `<div class="heading-actions">${action}</div>` : ''}</div>`;
  }
  function stat(label, value, foot, icon) {
    return `<article class="stat-card"><div class="stat-top"><span>${label}</span><span class="stat-icon">${icon}</span></div><div class="stat-value">${value}</div><div class="stat-foot">${foot}</div></article>`;
  }
  function resourceMini(r) { return `<div class="resource-mini"><div class="resource-glyph">${r.glyph}</div><div style="min-width:0"><strong>${r.name}</strong><small>${r.location}</small></div><span class="capacity-pill">${r.status === 'Limited' ? 'Limited' : 'Open'}</span></div>`; }
  function bookingHighlight() { return `<div class="booking-highlight"><div class="date-tile"><strong>26</strong><small>DEC</small></div><div class="booking-highlight-content"><strong>Computer Lab 3</strong><p>Saturday · 10:00 AM – 12:00 PM</p><span class="status">● Confirmed</span></div></div>`; }
  function dashboard() {
    const admin = role === 'ADMIN';
    const faculty = role === 'FACULTY';
    const first = admin ? 'Campus overview' : faculty ? 'Faculty workspace' : 'Good morning, Utkarsh';
    const subtitle = admin ? 'A snapshot of campus resource activity.' : faculty ? 'Review resource activity and pending requests.' : 'Here is what is happening across your campus today.';
    const stats = admin ? [stat('TOTAL RESOURCES','42','Across 8 categories','▤'),stat('ACTIVE BOOKINGS','128','<span class="trend">↑ 8.2%</span> this week','▣'),stat('PENDING APPROVALS','07','Needs your attention','◷'),stat('UTILIZATION','76.4%','<span class="trend">↑ 4.6%</span> this month','▥')] : [stat('UPCOMING BOOKINGS','03','Across 2 resources','▣'),stat('AVAILABLE RESOURCES','24','Ready to reserve','▤'),stat('WAITLIST POSITION','02','GPU Workstation 1','◷'),stat('HOURS THIS MONTH','12.5h','<span class="trend">↑ 2.4h</span> vs last month','◷')];
    return `${pageHead('YOUR CAMPUS, CONNECTED', first, subtitle, '<button class="primary-btn" data-goto="resources">＋ Find a resource <span>→</span></button>')}
      <div class="stats-grid">${stats.join('')}</div>
      <div class="dashboard-grid">
        <section class="panel"><div class="panel-heading"><div><h2>Popular resources</h2><p>Spaces students are booking around campus</p></div><button class="text-link" data-goto="resources">View all →</button></div><div class="resource-mini-list">${resources.slice(0,4).map(resourceMini).join('')}</div></section>
        <section class="panel"><div class="panel-heading"><div><h2>${admin ? 'Campus utilization' : faculty ? 'Pending requests' : 'Your next booking'}</h2><p>${admin ? 'Average resource usage' : faculty ? 'Requests awaiting review' : 'Keep your schedule close'}</p></div><span class="status">${admin ? 'Live preview' : faculty ? '4 new' : 'Upcoming'}</span></div>${admin ? '<div class="stat-value">76.4%</div><div class="progress"><i style="width:76%"></i></div><div class="chart-legend"><span>Overall utilization</span><strong>+4.6%</strong></div>' : faculty ? '<div class="metric-row"><strong>Computer Lab 3</strong><span>2 requests</span></div><div class="metric-row"><strong>Seminar Hall A</strong><span>1 request</span></div><div class="metric-row"><strong>Projector 02</strong><span>1 request</span></div><button class="text-link" data-goto="admin">Review requests →</button>' : bookingHighlight()}</section>
      </div>
      <div class="dashboard-grid">
        <section class="panel"><div class="panel-heading"><div><h2>Resource activity</h2><p>Reservations made over the last 7 days</p></div><span class="status">This week</span></div><div class="chart-wrap">${[45,62,50,78,58,92,69].map((v,i)=>`<div class="chart-col"><div class="chart-bar" style="height:${v}%"></div><small>${['M','T','W','T','F','S','S'][i]}</small></div>`).join('')}</div><div class="chart-legend"><span>Weekly booking activity</span><strong>+12.8%</strong></div></section>
        <section class="panel"><div class="panel-heading"><div><h2>Quick insights</h2><p>A little snapshot for you</p></div><span class="stat-icon">✦</span></div><div class="metric-row"><span>Most used resource</span><strong>Computer Lab 3</strong></div><div class="metric-row"><span>Peak booking hours</span><strong>10 AM – 1 PM</strong></div><div class="metric-row"><span>Open resources now</span><strong>24 / 42</strong></div></section>
      </div>
      <section class="panel wide-panel"><div class="panel-heading"><div><h2>Recent activity</h2><p>Your latest campus resource updates</p></div><button class="text-link" data-goto="bookings">All bookings →</button></div><div class="table-wrap"><table><thead><tr><th>RESOURCE</th><th>DATE & TIME</th><th>STATUS</th></tr></thead><tbody><tr><td><span class="table-primary">Computer Lab 3</span><span class="table-muted">Academic Block</span></td><td>26 Dec · 10:00 AM</td><td><span class="status">Confirmed</span></td></tr><tr><td><span class="table-primary">Seminar Hall A</span><span class="table-muted">Main Building</span></td><td>28 Dec · 2:00 PM</td><td><span class="status pending">Pending approval</span></td></tr><tr><td><span class="table-primary">GPU Workstation 1</span><span class="table-muted">Computer Centre</span></td><td>19 Dec · 11:00 AM</td><td><span class="status">Completed</span></td></tr></tbody></table></div></section>`;
  }
  function resourceCard(r) {
    return `<article class="resource-card"><div class="resource-card-top"><div class="resource-glyph">${r.glyph}</div><span class="status ${r.status === 'Limited' ? 'pending' : ''}">${r.status}</span></div><h3>${r.name}</h3><p>${r.description}</p><div class="resource-card-meta"><span>⌖ ${r.location}</span><strong>${r.capacity}</strong></div><div class="resource-card-meta"><span>◷ ${r.available}</span><strong>${r.time}</strong></div><div class="resource-card-actions"><button class="secondary-btn" data-info="${r.id}">Details</button><button class="primary-btn" data-book="${r.id}">Book resource →</button></div></article>`;
  }
  function resourcesPage() {
    const kinds = ['All','Computer Lab','Seminar Hall','GPU Workstation','Study Room','Projector','Sports Facility'];
    const items = resources.filter(r => (filter === 'All' || r.type === filter) && (r.name.toLowerCase().includes(search) || r.type.toLowerCase().includes(search) || r.location.toLowerCase().includes(search)));
    return `${pageHead('EXPLORE YOUR CAMPUS','Discover resources','Find the right space or equipment for your next activity.','<span class="status">42 resources listed</span>')}<div class="page-toolbar"><input id="resourceSearch" placeholder="Search by resource name, type or location..." value="${search}"/><span class="status">⌕ Smart search</span></div><div class="filter-row">${kinds.map(k=>`<button class="filter-chip ${filter===k?'active':''}" data-filter="${k}">${k}</button>`).join('')}</div><div class="resource-grid">${items.length ? items.map(resourceCard).join('') : '<div class="panel empty-note">No demo resources match your search.</div>'}</div>`;
  }
  function bookingsPage() {
    return `${pageHead('YOUR ACTIVITY','My bookings','Keep track of your campus reservations and their status.','<button class="primary-btn" data-goto="resources">＋ New booking</button>')}<div class="filter-row"><button class="filter-chip active">All bookings · 03</button><button class="filter-chip">Upcoming · 02</button><button class="filter-chip">Past · 01</button></div><div class="booking-list">${bookings.map(b=>`<article class="booking-card"><div class="date-tile"><strong>${b.date}</strong><small>${b.month}</small></div><div class="booking-card-main"><h3>${b.name}</h3><p>${b.place} · ${b.day}, ${b.time}</p></div><div class="booking-card-side"><span class="status ${b.tone==='pending'?'pending':''}">${b.status}</span><strong style="margin-top:8px">${b.time}</strong></div></article>`).join('')}</div>`;
  }
  function waitlistPage() {
    return `${pageHead('YOUR QUEUE','My waitlist','See where you stand when a resource is currently occupied.')}<section class="panel"><div class="panel-heading"><div><h2>Active waitlist requests</h2><p>Sample queue positions for demonstration</p></div><span class="status pending">1 active</span></div><div class="booking-card"><div class="resource-glyph">◈</div><div class="booking-card-main"><h3>GPU Workstation 1</h3><p>Computer Centre · 27 Dec, 4:00 PM – 6:00 PM</p><div class="progress"><i style="width:68%"></i></div></div><div class="booking-card-side"><span class="status pending">Position #2</span><strong>2 people ahead</strong></div></div><div class="empty-note">You will see an offer here when a slot becomes available. This is sample data.</div></section>`;
  }
  function notificationsPage() {
    const items=[['Booking confirmed','Your reservation for Computer Lab 3 on 26 Dec has been confirmed.','10 minutes ago','✓'],['Waitlist update','You are now #2 in the queue for GPU Workstation 1.','2 hours ago','◷'],['Resource notice','Seminar Hall A will be unavailable on 29 Dec for maintenance.','Yesterday','!']];
    return `${pageHead('STAY IN THE LOOP','Notifications','Updates about your reservations and campus resources.','<button class="secondary-btn" id="markRead">Mark all as read</button>')}<div class="notification-list">${items.map(x=>`<article class="notification-item"><div class="notification-icon">${x[3]}</div><div><strong>${x[0]}</strong><p>${x[1]}</p><small>${x[2]}</small></div></article>`).join('')}</div>`;
  }
  function adminPage() {
    const admin = role === 'ADMIN';
    const title = admin ? 'Administration overview' : 'Faculty approvals';
    return `${pageHead('CAMPUS OPERATIONS',title,admin?'Monitor resources, bookings and usage across the campus.':'Review requests for resources assigned to your faculty account.','<span class="status">Demo admin data</span>')}<div class="stats-grid">${stat('TOTAL RESOURCES','42','Across campus','▤')}${stat('ACTIVE BOOKINGS','128','Current reservations','▣')}${stat('PENDING REQUESTS','07','Require review','◷')}${stat('UTILIZATION','76.4%','This month','▥')}</div><div class="admin-grid"><section class="panel"><div class="panel-heading"><div><h2>${admin?'Resource utilization':'Requests awaiting review'}</h2><p>${admin?'Usage by resource category':'Sample faculty approval queue'}</p></div></div>${(admin?[['Computer Labs',88],['Seminar Halls',74],['Study Rooms',62],['GPU Workstations',81]]:[['Computer Lab 3 · Project work',88],['Seminar Hall A · Club event',74],['Projector 02 · Presentation',62]]).map((x)=>`<div class="metric-row"><div style="flex:1"><strong>${x[0]}</strong><div class="progress"><i style="width:${x[1]}%"></i></div></div><strong>${admin?x[1]+'%':'Review'}</strong></div>`).join('')}</section><section class="panel"><div class="panel-heading"><div><h2>Recent reservations</h2><p>Latest activity across resources</p></div></div><div class="metric-row"><strong>Computer Lab 3</strong><span>Today · 10:00 AM</span></div><div class="metric-row"><strong>Seminar Hall A</strong><span>Today · 2:00 PM</span></div><div class="metric-row"><strong>GPU Workstation 1</strong><span>Yesterday · 4:00 PM</span></div><button class="text-link" data-goto="bookings">View reservation list →</button></section></div><section class="panel wide-panel"><div class="panel-heading"><div><h2>Management actions</h2><p>Interactive preview controls, using sample data only</p></div></div><div class="resource-card-actions"><button class="secondary-btn" data-demo-action="Resource management preview opened">Manage resources</button><button class="secondary-btn" data-demo-action="User approval preview opened">Review users</button><button class="secondary-btn" data-demo-action="Analytics report preview opened">View analytics</button></div></section>`;
  }
  function render() {
    $('crumbTitle').textContent = titleMap[page] || 'Campus workspace';
    document.querySelectorAll('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
    document.querySelectorAll('.mobile-nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
    $('roleLabel').textContent = role[0]+role.slice(1).toLowerCase();
    const views={overview:dashboard,resources:resourcesPage,bookings:bookingsPage,waitlist:waitlistPage,notifications:notificationsPage,admin:adminPage};
    $('pageContent').innerHTML=(views[page]||dashboard)();
    bindPageActions();
  }
  function go(next) { page=next; search=''; render(); $('sidebar').classList.remove('open'); window.scrollTo(0,0); }
  function toast(message) { const el=$('toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2400); }
  function openModal(title,text) { $('modalTitle').textContent=title;$('modalText').textContent=text;$('modalBackdrop').hidden=false; }
  function bindPageActions() {
    document.querySelectorAll('[data-goto]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.goto)));
    document.querySelectorAll('[data-book]').forEach(b=>b.addEventListener('click',()=>{const r=resources.find(x=>x.id===b.dataset.book);openModal('Demo booking preview',`${r.name} has been selected. In the live website, this action connects to the booking system. This APK uses sample data only.`);}));
    document.querySelectorAll('[data-info]').forEach(b=>b.addEventListener('click',()=>{const r=resources.find(x=>x.id===b.dataset.info);openModal(r.name,`${r.description} Location: ${r.location}. ${r.capacity}. ${r.available}.`);}));
    document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;render();}));
    const input=$('resourceSearch');if(input)input.addEventListener('input',e=>{const pos=e.target.selectionStart;search=e.target.value.toLowerCase();const scroll=window.scrollY;render();const next=$('resourceSearch');next.focus();next.setSelectionRange(pos,pos);window.scrollTo(0,scroll);});
    const mark=$('markRead');if(mark)mark.addEventListener('click',()=>toast('All demo notifications marked as read.'));
    document.querySelectorAll('[data-demo-action]').forEach(b=>b.addEventListener('click',()=>openModal('Preview action',`${b.dataset.demoAction}. This is a UI-only demonstration.`)));
  }
  document.addEventListener('click',e=>{
    const pageBtn=e.target.closest('[data-page]');if(pageBtn)go(pageBtn.dataset.page);
    const roleBtn=e.target.closest('[data-role]');if(roleBtn){role=roleBtn.dataset.role;$('profilePopover').classList.remove('open');toast(`Switched to ${role.toLowerCase()} demo workspace.`);render();}
  });
  $('themeBtn').addEventListener('click',()=>{const next=document.body.dataset.theme==='dark'?'light':'dark';document.body.dataset.theme=next;localStorage.setItem('campus-atlas-theme',next);document.querySelector('meta[name="theme-color"]').content=next==='dark'?'#101b16':'#f4f7f5';$('themeBtn').textContent=next==='dark'?'☼':'☾';});
  $('profileBtn').addEventListener('click',()=>$('profilePopover').classList.toggle('open'));
  $('menuBtn').addEventListener('click',()=>$('sidebar').classList.toggle('open'));
  $('globalSearch').addEventListener('input',e=>{search=e.target.value.toLowerCase();if(page!=='resources')page='resources';render();const i=$('resourceSearch');if(i){i.value=e.target.value;i.focus();}});
  $('demoInfo').addEventListener('click',()=>openModal('About this demo','Campus Atlas APK is a visual demonstration for project presentation. It works offline with sample resources, bookings and notifications. Use the live website to demonstrate real authentication and booking functionality.'));
  const close=()=>{$('modalBackdrop').hidden=true;};$('modalClose').addEventListener('click',close);$('modalDone').addEventListener('click',close);$('modalBackdrop').addEventListener('click',e=>{if(e.target===$('modalBackdrop'))close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();$('sidebar').classList.remove('open');$('profilePopover').classList.remove('open');}});
  const theme=localStorage.getItem('campus-atlas-theme');if(theme==='light'){$('themeBtn').click();}
  const mobileNav=document.createElement('nav');mobileNav.className='mobile-nav';mobileNav.innerHTML='<button class="active" data-page="overview"><span>▦</span>Home</button><button data-page="resources"><span>▤</span>Resources</button><button data-page="bookings"><span>▣</span>Bookings</button><button data-page="notifications"><span>♧</span>Alerts</button><button data-page="admin"><span>◫</span>More</button>';document.querySelector('.main-column').appendChild(mobileNav);
  render();
})();
