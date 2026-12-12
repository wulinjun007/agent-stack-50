(() => {
  'use strict';
  const data = window.FOCUS_DATA;
  if (!data || !Array.isArray(data.projects) || !Array.isArray(data.globalSources)) {
    const message = document.createElement('p');
    message.className = 'noscript-message';
    message.textContent = '研究数据未能加载。请刷新页面，或下载下方的公开研究数据。';
    document.querySelector('main').prepend(message);
    return;
  }
  const $ = (selector) => document.querySelector(selector);
  const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const href = (value) => { try { const url = new URL(value); return url.protocol === 'https:' ? escape(url.href) : '#sources'; } catch { return '#sources'; } };
  const projectById = new Map(data.projects.map((project) => [project.id, project]));
  const selected = new Set();
  const capabilityNames = {provided:'已有机制',configure:'需要配置',build:'需要开发'};
  const visual = {
    paperclip:{accent:'#6264bb',bg:'#eeedff',shadow:'#b4b0db40',symbol:'⌘',labels:['目标与任务','审批与预算','产物与记录'],group:'product',short:'Paperclip'},
    openclaw:{accent:'#c7684b',bg:'#fff0e8',shadow:'#d9b2a340',symbol:'✳',labels:['后台子任务','定时与渠道','工具与记忆'],group:'product',short:'OpenClaw'},
    openhands:{accent:'#3d7e9a',bg:'#e7f4f8',shadow:'#a0c5d440',symbol:'⌨',labels:['编程助手','独立工作区','运行与检查'],group:'factory',short:'OpenHands'},
    chatdev:{accent:'#7e66b1',bg:'#f0eafb',shadow:'#b8a8d440',symbol:'◇',labels:['角色与工具','流程画布','交接与产物'],group:'factory',short:'ChatDev 2.0'},
    langgraph:{accent:'#4c8066',bg:'#e9f3ed',shadow:'#9fc1ad40',symbol:'⌥',labels:['任务状态','持久检查点','等待与恢复'],group:'framework',short:'LangGraph'}
  };
  const external = (url, text, className = 'text-link') => `<a class="${className}" href="${href(url)}" target="_blank" rel="noopener noreferrer">${escape(text)}</a>`;
  let toastTimer;
  function toast(message) {
    clearTimeout(toastTimer);
    $('#toast').textContent = message;
    $('#toast').hidden = false;
    toastTimer = setTimeout(() => { $('#toast').hidden = true; }, 3200);
  }

  function renderProjects(group = 'all') {
    $('#project-grid').innerHTML = data.projects.filter((project) => group === 'all' || visual[project.id].group === group).map((project) => {
      const art = visual[project.id];
      return `<article class="project-card ${project.id === 'paperclip' ? 'featured' : ''}" style="--accent:${art.accent};--art-bg:${art.bg};--art-shadow:${art.shadow}" data-project-card="${project.id}"><div class="project-copy"><p class="project-direction">${escape(project.direction)}</p><h3>${escape(art.short)}</h3><p class="project-tagline">${escape(project.tagline)}</p><p class="project-summary">${escape(project.summary)}</p><div class="project-actions"><button class="button primary" data-project-detail="${project.id}">了解 ${escape(art.short)}</button>${external(project.url,'查看 GitHub')}</div><p class="project-meta">${escape(project.form)} · ${escape(project.license)} · ${project.setup === 'high' ? '需要开发集成' : '需要部署配置'}</p></div><div class="project-art" aria-hidden="true"><span class="art-line"></span><span class="art-hub">${art.symbol}</span>${art.labels.map((label) => `<span class="art-satellite">${label}</span>`).join('')}</div></article>`;
    }).join('');
  }
  document.querySelectorAll('[data-project-filter]').forEach((button) => button.addEventListener('click', () => {
    document.querySelectorAll('[data-project-filter]').forEach((item) => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
    renderProjects(button.dataset.projectFilter);
  }));

  const dialog = $('#project-dialog');
  function showProject(id) {
    const project = projectById.get(id);
    if (!project) return;
    $('#dialog-content').innerHTML = `<div class="dialog-body"><p class="project-direction">${escape(project.direction)}</p><h2 id="dialog-title">${escape(visual[id].short)}</h2><p class="dialog-summary">${escape(project.summary)}</p><div class="dialog-facts"><span>${escape(project.form)}</span><span>${escape(project.license)}</span><span>核查 ${escape(project.checkedAt)}</span></div><h3>适合什么工作</h3><p>${escape(project.bestFor)}</p><h3>值得关注的优势</h3><ul>${project.advantages.map((item) => `<li>${escape(item)}</li>`).join('')}</ul><h3>接入与模型条件</h3><p>${escape(project.modelAccess)}</p><h3>需要保留的边界</h3><ul>${project.limitations.map((item) => `<li>${escape(item)}</li>`).join('')}</ul><h3>回到一手来源</h3>${project.sources.map((source) => external(source.url,source.title,'dialog-source')).join('')}<p class="section-note">本网站核对公开资料与部分源码，未部署这些项目或验证账号、交付质量、容量和净省时。</p>${external(project.url,'在 GitHub 查看项目','button primary')}</div>`;
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-project-detail]');
    if (target) showProject(target.dataset.projectDetail);
  });
  $('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    const box = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
  });

  const capabilityRows = [['dashboard','管理界面'],['delegation','任务委派'],['automation','周期与事件触发'],['recovery','状态与恢复'],['createAgent','创建可复用助手']];
  function renderComparison() {
    const projects = selected.size ? data.projects.filter((project) => selected.has(project.id)) : data.projects;
    $('#comparison-table').innerHTML = `<caption class="visually-hidden">五个开源项目的机制与接入条件比较</caption><thead><tr><th scope="col">比较维度</th>${projects.map((project) => `<th scope="col">${escape(visual[project.id].short)}</th>`).join('')}</tr></thead><tbody><tr><th scope="row">主要用途</th>${projects.map((project) => `<td>${escape(project.direction)}</td>`).join('')}</tr>${capabilityRows.map(([key,label]) => `<tr><th scope="row">${label}</th>${projects.map((project) => `<td><i class="cap ${project.capabilities[key]}" aria-hidden="true"></i>${capabilityNames[project.capabilities[key]]}</td>`).join('')}</tr>`).join('')}<tr><th scope="row">使用形态</th>${projects.map((project) => `<td>${escape(project.form)}</td>`).join('')}</tr><tr><th scope="row">源码许可</th>${projects.map((project) => `<td class="small-cell">${escape(project.license)}</td>`).join('')}</tr></tbody>`;
    $('#compare-clear').textContent = selected.size ? `清除选择（${selected.size}/3）` : '当前显示全部';
    $('#compare-clear').disabled = selected.size === 0;
  }
  $('#compare-choices').innerHTML = data.projects.map((project) => `<label class="compare-choice"><input type="checkbox" value="${project.id}" aria-label="比较 ${escape(visual[project.id].short)}">${escape(visual[project.id].short)}</label>`).join('');
  $('#compare-choices').addEventListener('change', (event) => {
    const input = event.target;
    if (input.tagName !== 'INPUT') return;
    if (input.checked && selected.size >= 3) { input.checked = false; toast('最多选择三个项目。取消一个选择后可以继续添加。'); return; }
    input.checked ? selected.add(input.value) : selected.delete(input.value);
    renderComparison();
  });
  $('#compare-clear').addEventListener('click', () => { selected.clear(); $('#compare-choices').querySelectorAll('input').forEach((input) => { input.checked = false; }); renderComparison(); });

  const worldTitles = {
    'global-anthropic-effective-agents':'先把工作流做简单，再增加自治。',
    'global-anthropic-research-system':'把研究拆开，让子任务独立探索。',
    'global-deepmind-alphaevolve':'让程序候选，在验证中进化。',
    'global-microsoft-checkpoints':'任务中断后，仍然找得到状态。',
    'global-langgraph-interrupts':'需要你时暂停，得到决定后继续。',
    'global-dspy-gepa':'让 AI 改进助手，也保留独立测试。',
    'global-aws-strands-factory':'有规格、有测试的 AI 软件工厂。',
    'global-openai-eval-practices':'完成得怎样，需要真实任务来回答。'
  };
  const worldGroup = (source) => /AlphaEvolve|GEPA|Factory/.test(source.title) ? 'creation' : /Anthropic/.test(source.organization) ? 'delegation' : 'reliability';
  const shortOrg = (source) => source.organization.includes('DSPy') ? 'DSPy / Stanford NLP' : source.organization.includes('Strands') ? 'AWS / Strands' : source.organization;
  function renderWorld(filter = 'all') {
    const sources = data.globalSources.filter((source) => filter === 'all' || worldGroup(source) === filter);
    $('#world-count').textContent = `${sources.length} 份一手资料 · 核查 2026.12.13`;
    $('#world-grid').innerHTML = sources.map((source) => `<article class="world-card"><div class="world-org"><span class="org-symbol" aria-hidden="true">${source.organization === 'Anthropic' ? 'A' : source.organization.includes('DeepMind') ? 'G' : source.organization.includes('Microsoft') ? '⊞' : source.organization.includes('LangChain') ? 'L' : source.organization.includes('DSPy') ? 'D' : source.organization.includes('AWS') ? 'S' : 'O'}</span><span>${escape(shortOrg(source))}</span><span class="world-type">${escape(source.type)}</span></div><h3>${escape(worldTitles[source.id] || source.title)}</h3><p>${escape(source.summary)}</p><div class="takeaway"><strong>可借鉴：</strong>${escape(source.takeaway)}</div><details><summary>适用边界</summary><p>${escape(source.limitation)}</p></details>${external(source.url,'阅读一手原文')}<span class="world-date">${source.publishedAt ? `原文发布 ${escape(source.publishedAt)} · ` : ''}${escape(source.region)}</span></article>`).join('');
  }
  $('#world-filter').addEventListener('change', (event) => renderWorld(event.target.value));

  const starters = {
    paperclip:{why:'先验证一个统一管理入口。让目标、执行者、产物和待你决定的事项落在同一处。',test:'选一项公开研究任务，分给两个执行角色，检查你能否只看交付与例外，不再手工传材料。'},
    openclaw:{why:'先把日常任务集中到一个会话。配置需要的工具与回报渠道，再逐步引入后台子任务。',test:'用一项重复的公开资料整理任务，核对计划触发、子任务回报、产物和中断后的实际状态。'},
    openhands:{why:'先围绕一个小工具验收。将代码、执行环境与检查放在同一个开发工作入口。',test:'制作一个范围明确的小脚本或网页，核对代码、真实运行结果、必要检查和修改范围。'},
    chatdev:{why:'先把已有步骤变成可复用配置。让下一次相似工作可以复用角色、工具和交接方式。',test:'选择一个研究或报告流程，连续处理两组不同输入，检查配置复用、人工输入和产物质量。'},
    langgraph:{why:'先解决已有系统的一处控制或恢复缺口。按真实需要增加状态和检查点。',test:'中断一项任务，恢复后核对已完成步骤、等待决定的状态和外部写入是否重复。'}
  };
  function renderStarter(id) {
    const project = projectById.get(id);
    if (!project) return;
    $('#starter-result').innerHTML = `<p class="result-eyebrow">建议优先评估</p><h3>${escape(visual[id].short)}</h3><p>${starters[id].why}</p><div class="result-test"><strong>用这个任务验证</strong><p>${starters[id].test}</p></div><button class="button primary" data-project-detail="${id}">查看接入条件与来源</button><p class="section-note">研究建议，不是已运行的效果结论。</p>`;
  }
  document.querySelectorAll('[data-start]').forEach((button) => button.addEventListener('click', () => {
    document.querySelectorAll('[data-start]').forEach((item) => { const active = item === button; item.classList.toggle('active',active); item.setAttribute('aria-pressed',String(active)); });
    renderStarter(button.dataset.start);
  }));

  function renderRepos(query = '') {
    const needle = query.trim().toLocaleLowerCase();
    const repos = data.benchmark.repositories.filter((repo) => `${repo.full_name} ${repo.description} ${repo.applicability}`.toLocaleLowerCase().includes(needle));
    $('#repo-count').textContent = `显示 ${repos.length} / ${data.benchmark.repositories.length} 个候选`;
    $('#repo-list').innerHTML = repos.length ? repos.map((repo) => `<article class="repo-row"><span class="repo-rank">${repo.rank}</span><div>${external(repo.url,repo.full_name,'repo-name')}<p>${escape(repo.applicability)}</p></div><div class="repo-stats">${Number(repo.stars).toLocaleString('en-US')} ★<span class="repo-license">${escape(repo.license?.spdx_id && repo.license.spdx_id !== 'NOASSERTION' ? repo.license.spdx_id : '许可需核对')}</span></div></article>`).join('') : '<p class="empty-state">没有匹配的候选。试试项目名称，或输入“研究”“编程”等方向。</p>';
  }
  $('#library-method').innerHTML = `<p>本轮查询 ${escape(data.benchmark.user_date)}，按 Star 降序取前 20，排除归档仓库。</p><code>${escape(data.benchmark.query)}</code><p>${external(data.benchmark.search_url,'查看原始查询')} · 匹配 ${Number(data.benchmark.total_count).toLocaleString('en-US')} 个仓库。限定名称与描述的查询会遗漏其他相关工具，五个精选项目另行直接核查。此表不是全领域的质量前 20。</p>`;
  $('#repo-search').addEventListener('input', (event) => renderRepos(event.target.value));

  const demoPanels = {
    decisions:'<div class="demo-item"><span class="demo-item-icon" aria-hidden="true">◇</span><div><h3>一个关键结论，缺少可定位的原始材料。</h3><p>核验助手已标出缺口。建议保留为待证，其余内容继续完成。</p><span class="demo-mini-tag">需要你决定：保留待证，或补充原件</span></div></div>',
    deliveries:'<div class="demo-item"><span class="demo-item-icon done" aria-hidden="true">✓</span><div><h3>开源项目比较稿</h3><p>已附项目来源、适用条件和未验证项，等待关键结论验收。</p></div></div><div class="demo-item"><span class="demo-item-icon done" aria-hidden="true">✓</span><div><h3>研究证据索引</h3><p>每条主张可回到原文，材料版本与核查范围已记录。</p></div></div>',
    exceptions:'<div class="demo-item"><span class="demo-item-icon error" aria-hidden="true">!</span><div><h3>一条来源链接暂时无法访问。</h3><p>研究助手已寻找替代一手来源。其余任务继续，关键证据仍缺失时再升级。</p><span class="demo-mini-tag">当前无需你处理</span></div></div>'
  };
  function selectDemo(key) {
    document.querySelectorAll('[data-demo]').forEach((button) => { const active = button.dataset.demo === key; button.setAttribute('aria-selected',String(active)); button.tabIndex = active ? 0 : -1; });
    $('#demo-panel').innerHTML = demoPanels[key];
    $('#demo-panel').setAttribute('aria-labelledby',`demo-tab-${key}`);
  }
  document.querySelectorAll('[data-demo]').forEach((button) => {
    button.addEventListener('click', () => selectDemo(button.dataset.demo));
    button.addEventListener('keydown', (event) => {
      const tabs = [...document.querySelectorAll('[data-demo]')];
      let index = tabs.indexOf(button);
      if (event.key === 'ArrowRight') index = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') index = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') index = 0;
      else if (event.key === 'End') index = tabs.length - 1;
      else return;
      event.preventDefault(); selectDemo(tabs[index].dataset.demo); tabs[index].focus();
    });
  });
  $('.menu-toggle').addEventListener('click', () => {
    const expanded = $('.menu-toggle').getAttribute('aria-expanded') !== 'true';
    $('.menu-toggle').setAttribute('aria-expanded',String(expanded));
    $('.menu-toggle').setAttribute('aria-label',expanded ? '关闭导航' : '打开导航');
    $('#nav-links').classList.toggle('open',expanded);
  });
  $('#nav-links').addEventListener('click', (event) => {
    if (event.target.closest('a')) { $('#nav-links').classList.remove('open'); $('.menu-toggle').setAttribute('aria-expanded','false'); $('.menu-toggle').setAttribute('aria-label','打开导航'); }
  });

  renderProjects(); renderComparison(); renderWorld(); renderStarter('paperclip'); renderRepos(); selectDemo('decisions');
})();
