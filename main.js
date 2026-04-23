/* ─── MODAL DATA ─── */
const projects = {
  homeserver: {
    title: "Home Server Lab",
    tags: ["ZimaOS","Nginx","Docker","Networking"],
    body: `A full home server built on ZimaOS running on dedicated hardware. The stack includes Nginx reverse proxy, multiple Docker containers, Portainer for management, and a local DNS resolver. Everything is networked via a managed switch with VLAN separation between IoT and trusted devices. This project taught me real-world infrastructure skills that map directly to production environments.`,
  },
  nginx: {
    title: "Reverse Proxy Setup",
    tags: ["Nginx","SSL/TLS","Let's Encrypt","DNS"],
    body: `Nginx configured to route traffic across all home services using server blocks and upstream definitions. Automated SSL certificate provisioning via Certbot with Let's Encrypt. Custom rate limiting, header hardening (HSTS, X-Frame-Options), and access logs piped into Grafana for analysis.`,
  },
  monitor: {
    title: "Network Monitoring Stack",
    tags: ["Uptime Kuma","Grafana","Prometheus","Telegram"],
    body: `Uptime Kuma monitors all internal and external services with sub-minute checks. Prometheus scrapes container metrics and node stats, feeding Grafana dashboards for CPU, RAM, disk I/O, and network throughput. A Telegram bot sends instant alerts for any downtime or threshold breaches.`,
  },
  automation: {
    title: "Server Automation Scripts",
    tags: ["Python","Bash","Cron","Email"],
    body: `A growing collection of automation scripts: nightly encrypted backups to a secondary drive, automatic container restart on failure, log rotation and archival, and a daily digest email summarising system health, disk usage trends, and recent errors from service logs.`,
  },
  nas: {
    title: "Personal Cloud Storage",
    tags: ["Nextcloud","RAID","Self-hosted","Privacy"],
    body: `Nextcloud deployed on top of a software RAID-1 array for redundancy. Full file sync across devices, calendar and contacts via CalDAV/CardDAV, and collaborative document editing via Nextcloud Office — all without any data leaving the home network. Backups are tested weekly.`,
  },
};

/* ─── MODAL LOGIC ─── */
const overlay    = document.getElementById('modal-overlay');
const modalTitle = document.getElementById('modal-title');
const modalTags  = document.getElementById('modal-tags');
const modalBody  = document.getElementById('modal-body');

document.querySelectorAll('[data-modal]').forEach(card => {
  card.addEventListener('click', () => {
    const p = projects[card.dataset.modal];
    if (!p) return;
    modalTitle.textContent = p.title;
    modalTags.innerHTML = p.tags.map(t => `<span class="tag">${t}</span>`).join('');
    modalBody.textContent = p.body;
    overlay.classList.add('open');
  });
});

document.getElementById('modal-close').addEventListener('click', () => overlay.classList.remove('open'));
overlay.addEventListener('click', e => { if (e.target === overlay) overlay.classList.remove('open'); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') overlay.classList.remove('open'); });

/* ─── SCROLL REVEAL ─── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ─── TYPEWRITER TERMINAL ─── */
const lines = [
  { type: 'cmd', text: 'whoami' },
  { type: 'out', text: 'MaybeMotion', hi: true },
  { type: 'cmd', text: 'uname -a' },
  { type: 'out', text: 'Linux zimaos 6.1.0 #1 SMP x86_64 GNU/Linux' },
  { type: 'cmd', text: 'docker stats --no-stream | wc -l' },
  { type: 'out', text: '6', hi: true },
  { type: 'cmd', text: 'uptime -p' },
  { type: 'out', text: 'up 18 days, 4 hours, 22 minutes', hi: true },
  { type: 'cmd', text: 'cd /Documents//Website/motd' },
  { type: 'out', text: '// welcome to the lab.' },
];

const tb = document.getElementById('terminal-body');
let li = 0, ci = 0;
let typing = false;

function typeNext() {
  if (li >= lines.length) {
    const cur = document.createElement('div');
    cur.className = 't-line';
    cur.innerHTML = `<span class="t-prompt">$</span><span class="t-cursor"></span>`;
    tb.appendChild(cur);
    return;
  }
  const l = lines[li];
  if (!typing) {
    typing = true;
    const div = document.createElement('div');
    div.className = 't-line';
    if (l.type === 'cmd') {
      div.innerHTML = `<span class="t-prompt">$</span><span class="t-cmd" id="tl-${li}"></span>`;
    } else {
      div.innerHTML = `<span class="t-out${l.hi ? ' hi' : ''}" id="tl-${li}"></span>`;
    }
    tb.appendChild(div);
  }
  const el = document.getElementById(`tl-${li}`);
  if (ci < l.text.length) {
    el.textContent += l.text[ci];
    ci++;
    setTimeout(typeNext, l.type === 'cmd' ? 45 : 12);
  } else {
    li++; ci = 0; typing = false;
    setTimeout(typeNext, l.type === 'cmd' ? 180 : 400);
  }
}

const termObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) { typeNext(); termObs.disconnect(); }
}, { threshold: 0.3 });
termObs.observe(document.querySelector('.terminal-wrap'));

/* ─── CURSOR GLOW ─── */
const glow = document.createElement('div');
Object.assign(glow.style, {
  position: 'fixed', pointerEvents: 'none', zIndex: '50',
  width: '320px', height: '320px', borderRadius: '50%',
  background: 'radial-gradient(circle, rgba(168,85,247,0.07) 0%, transparent 70%)',
  transform: 'translate(-50%, -50%)',
  transition: 'left 0.08s, top 0.08s',
  top: '-999px', left: '-999px',
});
document.body.appendChild(glow);
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top  = e.clientY + 'px';
});
