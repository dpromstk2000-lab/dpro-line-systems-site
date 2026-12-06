/* DPRO navigation R2 | common product information and public demo entrance */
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
  const list = 'systems.html' + (demo ? '?view=demo' : '') + '#browse';
  const attr = ' target="_blank" rel="noopener noreferrer"';
  function valid(url) {
    if (typeof url !== 'string' || !url) return false;
    try { const u = new URL(url, 'https://dpromstk2000-lab.github.io/dpro-line-systems-site/'); return u.protocol === 'https:' && !u.username && !u.password; } catch (_) { return false; }
  }
  const link = (url,label,kind='',external=false) => valid(url) ? `<a class="button ${kind}" href="${esc(url)}"${external?attr:''}>${esc(label)}${external?' ↗':''}</a>` : '';
  const resource = (url,label,description='',external=false) => valid(url) ? `<a class="resource" href="${esc(url)}"${external?attr:''}><span>${esc(label)}${description?`<br><small>${esc(description)}</small>`:''}</span><span aria-hidden="true">${external?'↗':'›'}</span></a>` : '';
  if (!item) { root.innerHTML='<div class="error"><h1>業種別システムを選択してください</h1><p>製品が見つからない場合は、一覧から選び直してください。</p>'+link('systems.html#browse','業種別システム一覧','primary')+'</div>';return; }
  document.title = item.name + (demo ? '｜無料操作体験' : '｜システムの詳しい紹介') + '｜DPRO';
  document.getElementById(demo ? 'nav-demo' : 'nav-product').setAttribute('aria-current','page');
  const admin = item.primary.owner;
  const heading = admin ? '管理者・オーナー画面' : '公開DEMOの入口';
  const intro = admin ? 'PC・iPadなどで、管理業務を確認できます。' : '公開体験画面を開き、画面内の案内に従って操作してください。';
  const auth = item.authNote || (item.pin ? '画面に管理コードの入力欄がある場合は、上のDEMOコードをご利用ください。' : '必要な認証情報は、既存のDEMO画面・操作案内をご確認ください。');
  const pin = item.pin ? `<span class="code">DEMOコード <strong>${esc(item.pin)}</strong></span>` : '';
  const cta = link(item.primary.url, admin ? '管理DEMOを開く' : '公開DEMOを開く','primary',true);
  const tasks = item.cards.filter(c=>valid(c.url)).map(c=>`<a class="task" href="${esc(c.url)}"${attr}><strong>${esc(c.label)}</strong>${c.description?`<span class="detail">${esc(c.description)}</span>`:''}<span class="go">体験する ↗</span></a>`).join('');
  const steps = (item.steps || []).map(c=>`<div class="task"><strong>${esc(c.label)}</strong><span class="detail">${esc(c.description)}</span><span class="detail">DEMO画面内でこの役割を選択</span></div>`).join('');
  const experience = `<section class="section" id="experience" aria-labelledby="experience-title"><h2 id="experience-title">${demo?'無料操作体験':'実際の画面を無料で体験'}</h2><p class="sub">体験画面は別タブで開きます。このページに戻って別の業務を選べます。</p><div class="management"><div><h3>${heading}</h3><p>${intro}</p>${pin}<p class="note">${esc(auth)}</p></div>${cta}</div>${tasks?`<h3 class="subhead">体験したい業務・画面を選ぶ</h3><div class="grid">${tasks}</div>`:steps?`<h3 class="subhead">同じDEMO内で体験できる役割</h3><div class="grid">${steps}</div>`:`<p class="guide-note">上の公開DEMOを開いて、画面内のメニューから業務を確認してください。</p>`}${item.guide?`<div class="actions">${link(item.guide,'従来の公開DEMO入口を見る','small',true)}</div>`:''}<p class="note">公開DEMOでは必ず架空情報を使用してください。実在する顧客情報や本番業務の入力、実際のLINE送信は行わないでください。操作可能な範囲は各DEMOの案内に従ってください。</p></section>`;
  const features = item.features.map((f,i)=>`<div class="task feature"><span class="number">${String(i+1).padStart(2,'0')}</span><strong>${esc(f)}</strong></div>`).join('');
  root.innerHTML=`<div class="breadcrumb"><a href="${list}">${demo?'無料操作体験一覧':'業種別システム一覧'}に戻る</a><span aria-hidden="true">›</span><span>${esc(item.name)}</span></div><section class="hero" aria-labelledby="title"><p class="eyebrow">DPRO ${esc(code)} ／ ${esc(item.category)}</p><h1 id="title">${esc(item.name)}${demo?'の無料操作体験':''}</h1><p class="tagline">${esc(item.tagline)}</p>${!demo&&item.summary!==item.tagline?`<p class="summary">${esc(item.summary)}</p>`:''}${item.preparing?'<p class="status">公開DEMO・商用本番準備中</p>':''}<div class="hero-actions">${demo?link(local(false),'システムの詳しい紹介','small'):link('#experience','無料操作体験へ','green')}${link(item.official,'料金・導入相談','blue',true)}</div></section>${experience}${!demo?`<section class="section" id="features" aria-labelledby="features-title"><h2 id="features-title">主な機能</h2><p class="sub">${esc(item.name)}向けの業務機能です。体験できる範囲は公開DEMOでご確認ください。</p><div class="grid">${features}</div></section>`:''}<section class="section" id="resources" aria-labelledby="resources-title"><h2 id="resources-title">紹介資料・料金・導入相談</h2><div class="resources">${resource(item.detail,'詳しい製品説明','従来の製品ページ・実画面紹介')}${resource(item.lp,'導入資料を見る','業種別の説明・導入イメージ',true)}${resource(item.flyer,'A4チラシを見る','印刷・PDF保存',true)}${resource(item.official,'料金・導入相談','DPRO SHOP 公式案内',true)}</div></section><div class="actions">${link(list,demo?'無料操作体験一覧に戻る':'業種別システム一覧に戻る','small')}${link(local(!demo),demo?'システムの詳しい紹介':'無料操作体験だけを見る','small')}</div>`;
  const bar = document.getElementById('mobilebar');
  bar.innerHTML=link(list,'一覧に戻る','small')+link(demo?local(false):'#experience',demo?'製品紹介':'無料操作体験','primary small')+link(item.official,'料金・相談','blue small',true);bar.hidden=false;
})();
