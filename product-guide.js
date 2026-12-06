/* DPRO navigation R3 | dedicated green DEMO portal; legacy introduction URL compatibility */
(() => {
  'use strict';
  const root = document.getElementById('product-content');
  const params = new URLSearchParams(location.search);
  const code = (params.get('code') || '').trim().toUpperCase();
  const demo = params.get('view') === 'demo';
  const records = window.DPROProductGuide || {};
  const item = Object.prototype.hasOwnProperty.call(records, code) ? records[code] : null;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const local = (isDemo = false) => 'product-guide.html?code=' + encodeURIComponent(code) + (isDemo ? '&view=demo' : '');
  const list = 'systems.html?view=demo#browse';
  const attr = ' target="_blank" rel="noopener noreferrer"';
  function valid(url) {
    if (typeof url !== 'string' || !url) return false;
    try { const u = new URL(url, 'https://dpromstk2000-lab.github.io/dpro-line-systems-site/'); return u.protocol === 'https:' && !u.username && !u.password; } catch (_) { return false; }
  }
  const link = (url,label,kind='',external=false) => valid(url) ? `<a class="button ${kind}" href="${esc(url)}"${external?attr:''}>${esc(label)}${external?' ↗':''}</a>` : '';
  const resource = (url,label,description='',external=false) => valid(url) ? `<a class="resource" href="${esc(url)}"${external?attr:''}><span>${esc(label)}${description?`<br><small>${esc(description)}</small>`:''}</span><span aria-hidden="true">${external?'↗':'›'}</span></a>` : '';
  if (!item) { root.innerHTML='<div class="error"><h1>業種別システムを選択してください</h1><p>製品が見つからない場合は、一覧から選び直してください。</p>'+link('systems.html#browse','業種別システム一覧','primary')+'</div>';return; }
  // Only same-site product paths from the fixed data set may redirect.
  const detail = new URL(item.detail, location.href);
  if (!demo) {
    if (detail.origin === location.origin && detail.pathname !== location.pathname && /\.html$/.test(detail.pathname)) {
      root.innerHTML = '<p>製品紹介へ移動します。</p>'+link(item.detail,'製品紹介を開く','red');
      location.replace(detail.href); return;
    }
    root.innerHTML='<div class="error"><h1>製品紹介を開けませんでした</h1>'+link('systems.html#browse','製品一覧へ戻る','red')+'</div>';return;
  }
  document.title = item.name + '｜無料操作体験｜DPRO';
  document.getElementById('nav-demo').setAttribute('aria-current','page');
  const admin = item.primary.owner;
  const heading = admin ? '管理者・オーナー画面' : '公開DEMOを開始';
  const intro = admin ? '管理業務を体験する方はこちら。' : '公開DEMOを開き、画面内で業務を選んでください。';
  const auth = item.authNote || (item.pin ? '管理コードの入力を求められた場合に使用してください。' : 'ログイン方法は各DEMOの案内をご確認ください。');
  const pin = item.pin ? `<span class="code">DEMOコード <strong>${esc(item.pin)}</strong></span>` : '';
  const cta = link(item.primary.url, admin ? '管理DEMOを開く' : '操作体験を開始する','primary',true);
  const tasks = item.cards.filter(c=>valid(c.url)).map(c=>`<a class="task" href="${esc(c.url)}"${attr}><strong>${esc(c.label)}</strong>${c.description?`<span class="detail">${esc(c.description)}</span>`:''}<span class="go">この画面を体験する ↗</span></a>`).join('');
  const steps = (item.steps || []).map(c=>`<div class="task"><strong>${esc(c.label)}</strong><span class="detail">${esc(c.description)}</span><span class="detail">上のDEMO内で選択</span></div>`).join('');
  const guide = item.guide && item.guide !== item.primary.url ? `<p class="guide-action">${resource(item.guide,'操作方法・ログイン案内','',true)}</p>` : '';
  root.innerHTML=`<div class="breadcrumb"><a href="${list}">無料操作体験一覧に戻る</a><span aria-hidden="true">›</span><span>${esc(item.name)}</span></div><section class="hero" aria-labelledby="title"><p class="demo-mode-label">無料操作体験 ／ LIVE DEMO</p><p class="eyebrow">DPRO ${esc(code)} ／ ${esc(item.category)}</p><h1 id="title">${esc(item.name)}</h1><p class="tagline">体験する画面を選んでください。操作画面は別タブで開きます。</p>${item.preparing?'<p class="status">公開DEMO・商用本番準備中</p>':''}<p class="demo-safety">公開DEMO：架空情報のみ使用してください。実在する顧客情報の入力・本番業務・実際のLINE送信は行わないでください。</p></section><section class="section" id="experience" aria-label="操作する画面"><div class="management"><div><h2>${heading}</h2><p>${intro}</p>${pin}<p class="note">${esc(auth)}</p></div>${cta}</div>${tasks?`<h3 class="subhead">体験したい業務・画面を選ぶ</h3><div class="grid">${tasks}</div>`:steps?`<h3 class="subhead">DEMO内で選べる役割</h3><div class="grid">${steps}</div>`:`<p class="guide-note">上の公開DEMO内のメニューから業務を選んでください。</p>`}${guide}</section><div class="demo-bottom">${link(list,'体験一覧に戻る','small')}${link(item.detail,'製品紹介を見る','red small')}${link(item.official,'料金・導入相談','blue small',true)}</div>`;
  const bar = document.getElementById('mobilebar');
  bar.innerHTML=link(list,'体験一覧','small')+link('#experience','操作体験','primary small')+link(item.detail,'製品紹介','red small');bar.hidden=false;
})();
