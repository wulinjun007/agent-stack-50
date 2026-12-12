(() => {
  const root = document.documentElement;
  const grid = document.querySelector('#project-grid');
  const queryInput = document.querySelector('#project-search');
  const statusFilter = document.querySelector('#status-filter');
  const resultCount = document.querySelector('#project-result-count');
  const visibleTotal = document.querySelector('#visible-total');
  const stageLabels = {
    Discover: '发现', Collect: '收集', Prepare: '整理', Analyze: '分析',
    Create: '产出', Review: '复盘', Automate: '自动化'
  };
  const navNames = {
    overview: '总览', workflow: '研究流程', projects: '项目目录',
    world: '全球平台', benchmark: 'GitHub 榜单', method: '研究方法'
  };

  const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
  const fmtNumber = value => Number(value || 0).toLocaleString('en-US');
  const fmtDate = value => {
    if (!value) return '未知';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '未知';
    return new Intl.DateTimeFormat('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'UTC' }).format(date);
  };
  const projectStatus = p => {
    if (p.status === 'archived') return { label: '已归档', cls: 'is-archived' };
    if (p.status === 'unverified') return { label: '未能核实', cls: 'is-unverified' };
    return { label: '快照时未归档', cls: '' };
  };
  const noteTone = p => (p.status === 'archived' || p.freshly_added && p.notes) ? '' : ' neutral';
  const projectCard = p => {
    const status = projectStatus(p);
    const stars = p.stars == null ? '未取到' : fmtNumber(p.stars);
    const license = p.license && p.license !== 'NOASSERTION' ? p.license : 'API 未识别';
    const localNote = p.status === 'archived'
      ? `GitHub 在快照时标记为归档。${p.notes ? ` ${p.notes}` : ''}`
      : p.notes;
    const stage = stageLabels[p.stage] || '工具';
    return `<article class="project-card">
      <div class="project-card-top"><span class="project-category">${escapeHTML(stage)} · ${escapeHTML(p.category || '')}</span><span class="status-badge ${status.cls}">${status.label}</span></div>
      <div class="project-title-row"><h3>${escapeHTML(p.name)}</h3><a class="project-open" href="${escapeHTML(p.url)}" target="_blank" rel="noopener noreferrer" aria-label="打开 ${escapeHTML(p.name)} 的 GitHub 仓库">↗</a></div>
      <p class="project-description">${escapeHTML(p.description || '仓库未提供项目简介，请打开原始 README 核实。')}</p>
      ${localNote ? `<div class="project-note${noteTone(p)}"><span>ⓘ</span><span>${escapeHTML(localNote)}</span></div>` : ''}
      <div class="project-meta"><span>Stars <strong>${stars}</strong></span><span>License <strong>${escapeHTML(license)}</strong></span><span>最近推送 <strong>${fmtDate(p.pushed_at)}</strong></span></div>
      <div class="project-card-footer"><span>${p.freshly_added ? '本次调研新增' : '既有目录参考'}</span><span>打开原始仓库 ↗</span></div>
    </article>`;
  };

  let allProjects = [];
  let selectedStage = 'all';
  function renderProjects() {
    const term = (queryInput.value || '').trim().toLocaleLowerCase();
    const selectedStatus = statusFilter.value;
    const filtered = allProjects.filter(p => {
      const stageMatch = selectedStage === 'all' || p.stage === selectedStage;
      const statusMatch = selectedStatus === 'all' || p.status === selectedStatus;
      const haystack = [p.name, p.slug, p.category, p.description, p.notes, p.license, p.url].join(' ').toLocaleLowerCase();
      return stageMatch && statusMatch && (!term || haystack.includes(term));
    });
    grid.innerHTML = filtered.length
      ? filtered.map(projectCard).join('')
      : '<div class="empty-state">没有找到符合条件的项目。试试其他关键词或清除筛选。</div>';
    resultCount.textContent = `显示 ${filtered.length} 项 · 目录共 ${allProjects.length} 项`;
    visibleTotal.textContent = fmtNumber(filtered.length);
  }

  const rankRow = item => `<div class="rank-row">
    <span class="rank-no">${String(item.rank).padStart(2, '0')}</span>
    <div class="rank-main"><a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.repo)}</a><small>${escapeHTML(item.description || '仓库未提供简介')}</small></div>
    <div class="rank-meta"><strong>★ ${fmtNumber(item.stars)}</strong><span>${escapeHTML(item.license && item.license !== 'NOASSERTION' ? item.license : 'API 未识别')}</span></div>
  </div>`;
  const searchURL = query => `https://github.com/search?q=${encodeURIComponent(query)}&type=repositories&s=stars&o=desc`;
  const queryName = query => query.replace(/ in:name,description/g, '').replace(/ archived:false fork:false/g, '');

  async function loadData() {
    const dataBase = new URL('assets/data/', document.baseURI);
    try {
      const [projectsResponse, benchmarkResponse] = await Promise.all([
        fetch(new URL('projects.json', dataBase)), fetch(new URL('github-benchmarks.json', dataBase))
      ]);
      if (!projectsResponse.ok || !benchmarkResponse.ok) throw new Error('数据文件无法读取');
      const [projectData, benchmarkData] = await Promise.all([projectsResponse.json(), benchmarkResponse.json()]);
      allProjects = projectData.projects || [];
      document.querySelector('#stat-projects').textContent = fmtNumber(allProjects.length);
      renderProjects();
      const searches = benchmarkData.queries || [];
      const primary = searches.find(q => q.query.startsWith('social media research')) || searches[0];
      if (primary) {
        document.querySelector('#primary-search-link').href = searchURL(primary.query);
        document.querySelector('#primary-rank-list').innerHTML = (primary.results || []).map(rankRow).join('');
      }
      const others = searches.filter(q => q !== primary);
      document.querySelector('#other-rank-lists').innerHTML = others.map(q => `
        <section class="other-rank-group"><h4>${escapeHTML(queryName(q.query))} · 前 20 <a href="${searchURL(q.query)}" target="_blank" rel="noopener noreferrer">实时搜索 ↗</a></h4><div class="rank-list">${(q.results || []).map(rankRow).join('')}</div></section>`).join('');
    } catch (error) {
      grid.innerHTML = '<div class="empty-state">项目目录暂时无法读取。请尝试刷新页面。</div>';
      document.querySelector('#primary-rank-list').innerHTML = '<div class="empty-state">榜单快照暂时无法读取。</div>';
      resultCount.textContent = '数据读取失败';
    }
  }

  queryInput.addEventListener('input', renderProjects);
  statusFilter.addEventListener('change', renderProjects);
  document.querySelectorAll('.stage-chip').forEach(button => {
    button.addEventListener('click', () => {
      selectedStage = button.dataset.stage;
      document.querySelectorAll('.stage-chip').forEach(chip => chip.classList.toggle('is-selected', chip === button));
      renderProjects();
    });
  });
  document.addEventListener('keydown', event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      queryInput.focus();
    }
    if (event.key === 'Escape' && document.activeElement === queryInput) {
      queryInput.value = '';
      queryInput.blur();
      renderProjects();
    }
  });

  const storedTheme = localStorage.getItem('creator-fieldguide-theme');
  if (storedTheme === 'dark' || storedTheme === 'light') root.dataset.theme = storedTheme;
  document.querySelector('#theme-toggle').addEventListener('click', () => {
    const current = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = current === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem('creator-fieldguide-theme', next);
    document.querySelector('#theme-icon').textContent = next === 'dark' ? '☼' : '◐';
  });
  if (storedTheme === 'dark') document.querySelector('#theme-icon').textContent = '☼';

  const sections = Object.keys(navNames).map(id => document.getElementById(id)).filter(Boolean);
  const navLinks = [...document.querySelectorAll('.nav-link')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      const id = visible.target.id;
      navLinks.forEach(link => link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`));
      const crumb = document.querySelector('#crumb-name');
      if (crumb && navNames[id]) crumb.textContent = navNames[id];
    }, { rootMargin: '-20% 0px -66% 0px', threshold: [0,.15,.35,.7] });
    sections.forEach(section => observer.observe(section));
  }

  loadData();
})();
