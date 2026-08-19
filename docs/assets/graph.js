(() => {
  const svg = document.querySelector('#graph');
  const details = document.querySelector('#details');
  const search = document.querySelector('#search');
  const NS = 'http://www.w3.org/2000/svg';
  let nodes = [], edges = [], nodeById = new Map(), selected = null;
  let width = 1000, height = 650, scale = 1, panX = 0, panY = 0;
  let dragging = null, panning = null, alpha = 1, frame;
  const inactiveTypes = new Set();

  const make = (tag, attrs = {}) => {
    const element = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([key, value]) => element.setAttribute(key, value));
    return element;
  };

  const resize = () => {
    const rect = svg.getBoundingClientRect();
    width = rect.width; height = rect.height;
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  };

  const graphPoint = event => {
    const rect = svg.getBoundingClientRect();
    return { x: (event.clientX - rect.left - panX) / scale, y: (event.clientY - rect.top - panY) / scale };
  };

  function render() {
    edges.forEach(edge => {
      edge.el.setAttribute('x1', edge.source.x); edge.el.setAttribute('y1', edge.source.y);
      edge.el.setAttribute('x2', edge.target.x); edge.el.setAttribute('y2', edge.target.y);
    });
    nodes.forEach(node => node.el.setAttribute('transform', `translate(${node.x} ${node.y})`));
    viewport.setAttribute('transform', `translate(${panX} ${panY}) scale(${scale})`);
  }

  function simulate() {
    if (alpha < .004) return;
    alpha *= .975;
    const visible = nodes.filter(n => !inactiveTypes.has(n.type));
    for (let i = 0; i < visible.length; i++) {
      const a = visible[i];
      for (let j = i + 1; j < visible.length; j++) {
        const b = visible[j], dx = b.x - a.x || .1, dy = b.y - a.y || .1;
        const d2 = Math.max(dx * dx + dy * dy, 90), force = (a.type === 'repository' || b.type === 'repository' ? 1800 : 750) / d2 * alpha;
        a.vx -= dx * force; a.vy -= dy * force; b.vx += dx * force; b.vy += dy * force;
      }
    }
    edges.forEach(edge => {
      if (inactiveTypes.has(edge.source.type) || inactiveTypes.has(edge.target.type)) return;
      const dx = edge.target.x - edge.source.x, dy = edge.target.y - edge.source.y;
      const distance = Math.sqrt(dx * dx + dy * dy) || 1;
      const ideal = edge.type === 'mentions' ? 115 : 85;
      const force = (distance - ideal) * .0028 * alpha;
      edge.source.vx += dx * force; edge.source.vy += dy * force;
      edge.target.vx -= dx * force; edge.target.vy -= dy * force;
    });
    visible.forEach(node => {
      node.vx += (width / 2 - node.x) * .0008 * alpha;
      node.vy += (height / 2 - node.y) * .0008 * alpha;
      if (!node.fixed) {
        node.vx *= .83; node.vy *= .83;
        node.x += node.vx; node.y += node.vy;
        node.x = Math.max(30, Math.min(width - 30, node.x));
        node.y = Math.max(30, Math.min(height - 30, node.y));
      }
    });
    render();
    frame = requestAnimationFrame(simulate);
  }

  function restart(value = .45) {
    alpha = Math.max(alpha, value); cancelAnimationFrame(frame); frame = requestAnimationFrame(simulate);
  }

  function focus(node) {
    selected = node;
    const neighbors = new Set([node.id]);
    edges.forEach(edge => {
      if (edge.source.id === node.id) neighbors.add(edge.target.id);
      if (edge.target.id === node.id) neighbors.add(edge.source.id);
    });
    nodes.forEach(n => n.el.classList.toggle('dimmed', !neighbors.has(n.id)));
    edges.forEach(e => e.el.classList.toggle('dimmed', e.source.id !== node.id && e.target.id !== node.id));
    document.querySelectorAll('.graph-node.selected').forEach(el => el.classList.remove('selected'));
    node.el.classList.add('selected');
    const connections = neighbors.size - 1;
    details.innerHTML = '';
    const close = document.createElement('button'); close.className = 'details-close'; close.setAttribute('aria-label', 'Close details'); close.textContent = '×'; close.onclick = clearFocus;
    const type = document.createElement('p'); type.className = 'details-type'; type.textContent = `${node.type} · ${connections} connection${connections === 1 ? '' : 's'}`;
    const title = document.createElement('h2'); title.textContent = node.label;
    const description = document.createElement('p'); description.textContent = node.description;
    details.append(close, type, title, description);
    if (node.href) {
      const link = document.createElement('a'); link.href = node.href; link.textContent = node.type === 'document' ? 'Open document →' : 'View on GitHub ↗';
      if (node.href.startsWith('http')) { link.target = '_blank'; link.rel = 'noopener'; }
      details.append(link);
    }
  }

  function clearFocus() {
    selected = null;
    nodes.forEach(n => n.el.classList.remove('dimmed', 'selected'));
    edges.forEach(e => e.el.classList.remove('dimmed'));
    details.innerHTML = '<button class="details-close" aria-label="Close details">×</button><p class="details-type">Explore the map</p><h2>The repository, connected</h2><p>Select a node to see its immediate neighborhood and follow its source.</p>';
    details.querySelector('button').onclick = () => details.hidden = true;
  }

  function applySearch() {
    const query = search.value.trim().toLowerCase();
    if (!query) { clearFocus(); return; }
    const matches = nodes.filter(node => node.label.toLowerCase().includes(query) || (node.path || '').toLowerCase().includes(query));
    const ids = new Set(matches.map(node => node.id));
    nodes.forEach(node => node.el.classList.toggle('dimmed', !ids.has(node.id)));
    edges.forEach(edge => edge.el.classList.add('dimmed'));
    if (matches.length === 1) focus(matches[0]);
  }

  resize();
  const viewport = make('g', { class: 'viewport' });
  const linkLayer = make('g'); const nodeLayer = make('g');
  viewport.append(linkLayer, nodeLayer); svg.append(viewport);

  fetch('graph.json').then(response => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  }).then(data => {
    document.querySelector('#node-count').textContent = data.meta.nodeCount;
    document.querySelector('#edge-count').textContent = data.meta.edgeCount;
    nodes = data.nodes.map((node, index) => ({
      ...node, x: width / 2 + Math.cos(index * 2.4) * (80 + index * 2), y: height / 2 + Math.sin(index * 2.4) * (80 + index * 2), vx: 0, vy: 0
    }));
    nodeById = new Map(nodes.map(node => [node.id, node]));
    edges = data.edges.map(edge => ({ ...edge, source: nodeById.get(edge.source), target: nodeById.get(edge.target) })).filter(edge => edge.source && edge.target);
    edges.forEach(edge => { edge.el = make('line', { class: `graph-link ${edge.type}` }); linkLayer.append(edge.el); });
    const radius = { repository: 15, context: 10, document: 6, concept: 8 };
    nodes.forEach(node => {
      node.el = make('g', { class: `graph-node ${node.type}`, tabindex: '0', role: 'button', 'aria-label': `${node.type}: ${node.label}` });
      node.el.append(make('circle', { r: radius[node.type] || 6 }));
      const label = make('text', { x: (radius[node.type] || 6) + 7, y: 4 }); label.textContent = node.label; node.el.append(label);
      node.el.addEventListener('click', event => { event.stopPropagation(); details.hidden = false; focus(node); });
      node.el.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); focus(node); } });
      node.el.addEventListener('pointerdown', event => { event.stopPropagation(); dragging = node; node.fixed = true; node.el.setPointerCapture(event.pointerId); });
      node.el.addEventListener('pointermove', event => { if (dragging === node) { const p = graphPoint(event); node.x = p.x; node.y = p.y; render(); } });
      node.el.addEventListener('pointerup', () => { node.fixed = false; dragging = null; restart(.25); });
      nodeLayer.append(node.el);
    });
    document.querySelector('#loading').remove(); restart(1);
  }).catch(error => {
    document.querySelector('#loading').innerHTML = `<span></span>Could not load graph data: ${error.message}`;
  });

  svg.addEventListener('click', clearFocus);
  svg.addEventListener('pointerdown', event => { if (event.target === svg) panning = { x: event.clientX - panX, y: event.clientY - panY }; });
  svg.addEventListener('pointermove', event => { if (panning) { panX = event.clientX - panning.x; panY = event.clientY - panning.y; render(); } });
  svg.addEventListener('pointerup', () => panning = null);
  svg.addEventListener('pointerleave', () => panning = null);
  svg.addEventListener('wheel', event => {
    event.preventDefault();
    const rect = svg.getBoundingClientRect(), old = scale;
    scale = Math.max(.35, Math.min(3, scale * (event.deltaY > 0 ? .9 : 1.1)));
    const mx = event.clientX - rect.left, my = event.clientY - rect.top;
    panX = mx - (mx - panX) * scale / old; panY = my - (my - panY) * scale / old; render();
  }, { passive: false });

  document.querySelectorAll('[data-zoom]').forEach(button => button.onclick = () => { scale = Math.max(.35, Math.min(3, scale * (button.dataset.zoom === 'in' ? 1.25 : .8))); render(); });
  document.querySelector('#reset').onclick = () => { scale = 1; panX = 0; panY = 0; clearFocus(); restart(.8); };
  document.querySelectorAll('[data-filter]').forEach(button => button.onclick = () => {
    const type = button.dataset.filter;
    inactiveTypes.has(type) ? inactiveTypes.delete(type) : inactiveTypes.add(type);
    button.classList.toggle('off', inactiveTypes.has(type));
    nodes.forEach(node => node.el.classList.toggle('hidden', inactiveTypes.has(node.type)));
    edges.forEach(edge => edge.el.classList.toggle('hidden', inactiveTypes.has(edge.source.type) || inactiveTypes.has(edge.target.type)));
    restart(.5);
  });
  search.addEventListener('input', applySearch);
  document.addEventListener('keydown', event => { if (event.key === '/' && document.activeElement !== search) { event.preventDefault(); search.focus(); } if (event.key === 'Escape') { search.value = ''; clearFocus(); } });
  document.querySelector('#close-details').onclick = () => details.hidden = true;
  document.querySelector('#year').textContent = new Date().getFullYear();
  window.addEventListener('resize', () => { resize(); restart(.3); });
})();
