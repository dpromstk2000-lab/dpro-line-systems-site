/* DPRO navigation R5 | dedicated green DEMO portal; legacy introduction URL compatibility */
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
  const pin = item.pin ? `<span class="code">DEMOコード <strong>${esc(item.pin)}</strong></span>` : `<span class="auth-label">${esc(item.authLabel || 'ログイン方法：既存の案内を確認')}</span>`;
  const cta = link(item.primary.url, admin ? '管理DEMOを開く' : '公開DEMO案内を開く','primary',true);
  const cards = (item.cards || []).filter(c=>valid(c.url));
  const task = c=>`<a class="task" href="${esc(c.url)}"${attr}><strong>${esc(c.label)}</strong>${c.description?`<span class="detail">${esc(c.description)}</span>`:''}<span class="go">${c.kind==='description'?'説明を見る':'この画面を開く'} ↗</span></a>`;
  const business = cards.filter(c=>c.kind!=='role');
  const roles = cards.filter(c=>c.kind==='role');
  const steps = (item.steps || []).map(c=>`<div class="task same-screen"><strong>${esc(c.label)}</strong><span class="detail">${esc(c.description)}</span><span class="detail">同じDEMO内の操作案内</span></div>`).join('');
  const group = (title,items)=>items.length?`<h3 class="subhead">${title}</h3><div class="grid">${items.map(task).join('')}</div>`:'';
  const guide = item.guide && item.guide !== item.primary.url && !(item.support || []).some(c=>c.url===item.guide) ? resource(item.guide,'既存の操作・ログイン案内','従来のDEMO入口・認証案内',true) : '';
  const supportItems = (item.support || []).filter(c=>valid(c.url));
  const guideLinks = supportItems.filter(c=>c.kind!=='check');
  const checkLinks = supportItems.filter(c=>c.kind==='check');
  const support = guideLinks.map(c=>resource(c.url,c.label,c.description,true)).join('');
  const checks = checkLinks.map(c=>resource(c.url,'SYSTEM CHECK',c.description || '既存の確認画面',true)).join('');
  const check = item.checkNote?`<p class="note">${esc(item.checkNote)}</p>`:'';
  const actualTasks = [...cards.filter(c=>c.kind!=='description').map(c=>c.label), ...(item.steps||[]).map(c=>c.label)].slice(0,5);
  const practice = actualTasks.length ? `<li>次の業務から確認する：${actualTasks.map(esc).join('、')}。画面内の案内に従ってください。</li>` : '<li>既存の公開DEMO案内に沿って、確認できる業務を選んでください。</li>';
  const guideStatus = item.guideStatus?`<p class="note">${esc(item.guideStatus)}</p>`:'';
  const checkBlock = checks ? `<div class="resources">${checks}</div><p class="note">既存のDEMO確認画面です。表示・接続状況を確認するための入口であり、本番の稼働・安全性の合格を示すものではありません。更新・初期化・外部送信テストは行わないでください。</p>` : item.checkPath ? `<p class="guide-note">${esc(item.checkPath)}</p>` : `<p class="guide-note">${esc(item.checkStatus || '専用SYSTEM CHECKの公開入口は未確認です。架空データの範囲で画面を確認してください。稼働判定や本番テストは別途必要です。')}</p>`;
  const supportSection = `<section class="section support-section" id="operation-guide" data-print-title="${esc(item.name)} ｜ 無料操作体験ガイド" aria-labelledby="support-title"><h2 id="support-title">操作ガイド・確認</h2><h3 class="subhead">初めての方：体験の進め方</h3><ol class="quick-steps"><li>上の管理DEMOまたは役割別の入口を開きます。</li><li>${esc(auth)}</li>${practice}<li>架空情報のみ使用し、実際のLINE送信・本番操作は行わず、このページへ戻ります。</li></ol><h3 class="subhead">操作ガイド・マニュアル</h3>${guide||support?`<div class="resources">${guide}${support}</div><p class="note">既存製品紹介・公開案内に掲載されたリンクです。実際の表示と接続は別途ご確認ください。</p>`:'<p class="guide-note">既存の画面内案内と上の体験手順を利用してください。別冊の操作資料は未確認です。</p>'}${guideStatus}<h3 class="subhead">SYSTEM CHECK</h3>${checkBlock}${check}<button type="button" class="button small print-guide" id="print-guide">体験手順を印刷・PDF保存</button></section>`;
  root.innerHTML=`<div class="breadcrumb"><a href="${list}">無料操作体験一覧に戻る</a><span aria-hidden="true">›</span><span>${esc(item.name)}</span></div><section class="hero" aria-labelledby="title"><p class="demo-mode-label">無料操作体験 ／ LIVE DEMO</p><p class="eyebrow">DPRO ${esc(code)} ／ ${esc(item.category)}</p><h1 id="title">${esc(item.name)}</h1><p class="tagline">体験する画面を選んでください。操作画面は別タブで開きます。</p>${item.preparing?'<p class="status">公開DEMO・商用本番準備中</p>':''}<p class="demo-safety">公開DEMO：架空情報のみ使用してください。実在する顧客情報の入力・本番業務・実際のLINE送信は行わないでください。</p></section><section class="section" id="experience" aria-label="操作する画面"><div class="management"><div><h2>${heading}</h2><p>${intro}</p>${pin}<p class="note">${esc(auth)}</p>${item.modeNote?`<p class="mode-note">${esc(item.modeNote)}</p>`:''}</div>${cta}</div><h3 class="subhead">体験したい業務・画面を選ぶ</h3>${business.length?`<div class="grid">${business.map(task).join('')}</div>`:''}${steps?`<p class="guide-note">以下は個別の遷移リンクではありません。上のDEMOを開き、同じ画面内で選択してください。</p><div class="grid">${steps}</div>`:''}${!business.length&&!steps&&roles.length?'<p class="guide-note">下の役割別入口から体験し、画面内で業務を選択してください。</p>':''}${!cards.length&&!steps?'<p class="guide-note">既存の公開DEMO案内からご確認ください。個別の直接入口は確認中です。</p>':''}${group('役割別に体験する',roles)}</section>${supportSection}${["MAINTENANCE","ORDER","CONSTRUCTION"].includes(code)?`<section class="section" aria-label="導入資料"><h2>導入資料・A4チラシ</h2><div class="resources">${resource(item.lp,"導入資料を見る","業種別の機能・導入メリット・料金条件",true)}${resource(item.flyer,"A4チラシを見る","既存の印刷資料",true)}</div></section>`:""}<div class="demo-bottom">${link(list,'体験一覧に戻る','small')}${link(item.detail,'製品紹介を見る','red small')}${link(item.official,'料金・導入相談','blue small',true)}</div>`;
  document.getElementById('print-guide')?.addEventListener?.('click',()=>window.print());
  const bar = document.getElementById('mobilebar');
  bar.innerHTML=link(list,'体験一覧','small')+link('#experience','操作体験','primary small')+link(item.detail,'製品紹介','red small');bar.hidden=false;
})();
