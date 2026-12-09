// Deterministic documentation fixtures for H2 batch 1 (participant accounts, directory, self-service entries,
// My competitions and check-in, inbox). No API, storage or live clock.
(() => {
'use strict';
const groups={
  Header:['header-signed-out','header-signed-in'],
  Account:['account-first-alias','account-alias','account-alias-invalid','account-save-failed'],
  Directory:['directory-results','directory-filtered','directory-no-matches','directory-loading','directory-failed','directory-narrow-filters'],
  'Tournament page':['detail-anonymous','detail-team','detail-apply','detail-applying','detail-admitted','detail-check-in','detail-waiting-capacity','detail-waiting-approval','detail-last-slot-taken','detail-rejected','detail-cancel-confirm','detail-locked','detail-closed','detail-apply-failed'],
  'My competitions':['mine-empty','mine-list','mine-checked-in','mine-undo','mine-locked','mine-check-in-failed','mine-loading'],
  Notices:['notices-empty','notices-unread','notices-all-read','notices-loading','notices-failed','notices-unavailable-target'],
  'Admin application':['admin-participant-denied','admin-participant-entry','admin-reject'],
};
const states=Object.values(groups).flat();
const query=new URLSearchParams(location.search);
const state=states.includes(query.get('state'))?query.get('state'):'directory-results';
const group=Object.keys(groups).find(key=>groups[key].includes(state));
document.body.dataset.state=state;
const zone='Europe/Madrid';
const is=(...keys)=>keys.includes(state);
const svg=p=>`<svg class="fl-icon" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const icons={info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>',error:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 3v1"/>',ok:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',down:'<path d="m7 10 5 5 5-5"/>',bell:'<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',filter:'<path d="M4 5h16l-6 8v6l-4-2v-4z"/>'};
const icon=t=>svg(icons[t]);
const button=(label,action='',cls='',attrs='')=>`<button type="button" class="${cls}" ${action?`data-action="${action}"`:''} ${attrs}>${label}</button>`;
const link=(label,target,cls='button')=>`<a class="${cls}" href="?state=${target}">${label}</a>`;
const notice=(heading,text,tone='info',extra='')=>`<section class="fl-notice ${tone}" role="${tone==='danger'?'alert':'status'}">${icon(tone==='danger'?'error':'info')}<div><strong>${heading}</strong><p>${text}</p>${extra}</div></section>`;
const badge=(text,tone='neutral')=>`<span class="sp-badge ${tone}">${svg({success:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',danger:'<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6m0-6-6 6"/>',pending:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',neutral:'<circle cx="12" cy="12" r="9"/>'}[tone])}${text}</span>`;
const when=(time,day=22)=>`${day} December 2026, ${time} · ${zone}`;

// Signed-in states: everything except the anonymous header, directory and detail-anonymous/team.
const signedIn=!is('header-signed-out','detail-anonymous','detail-team')&&group!=='Directory'||is('header-signed-in');
const unread=is('notices-all-read','notices-empty')?0:is('notices-unavailable-target')?1:2;
function header(current=''){
  const nav=`<nav aria-label="Main"><a href="?state=directory-results" ${current==='dir'?'aria-current="page"':''}>Tournaments</a>${signedIn?`<a class="wide" href="?state=mine-list" ${current==='mine'?'aria-current="page"':''}>My competitions</a>`:''}</nav>`;
  const end=signedIn?`<div class="end">${is('account-first-alias')?'':`<a href="?state=notices-unread" ${current==='notices'?'aria-current="page"':''} aria-label="Notices, ${unread} unread">${icon('bell')} Notices${unread?`<span class="pe-count" aria-hidden="true">${unread}</span>`:''}</a>`}<button type="button" data-action="menu" aria-expanded="${is('header-signed-in')}">${is('account-first-alias')?'Your account':'Robin Vale'} ${icon('down')}</button></div>`
    :`<div class="end"><a href="?state=admin-participant-denied">Organiser workspace</a><a class="button" href="?state=account-first-alias">Sign in</a></div>`;
  const menu=is('header-signed-in')?`<ul class="fl-account-panel" style="position:absolute;right:var(--space-6);margin-top:var(--space-2);list-style:none;padding:var(--space-3);background:var(--surface,#fff);border:1px solid var(--line);display:grid;gap:var(--space-2)"><li><a href="?state=mine-list">My competitions</a></li><li><a href="?state=account-alias">Account</a></li><li><a href="?state=header-signed-out">Sign out</a></li></ul>`:'';
  return `<header class="pe-head"><a class="brand" href="?state=directory-results">HERALD.</a>${nav}${end}</header>${menu}`;
}
const page=(content,current)=>`<div class="pe-public">${header(current)}<main id="main" tabindex="-1">${content}</main></div>`;

// Directory fixtures.
const T=[
  {t:'Saturday Open',g:'Generic card game · constructed',o:'Northside Gaming',u:'Individual',d:when('10:00',12),v:'Northside Hall',reg:'Registration open',a:'13 of 16 places taken'},
  {t:'Harbour Team League',g:'Generic card game · two-headed',o:'Harbour Club',u:'Teams of 2–3',d:when('17:00',13),v:'Online',reg:'Registration open',a:'Full · waiting list'},
  {t:'Winter Classic',g:'Abstract strategy',o:'Cedar Society',u:'Individual',d:when('09:30',19),v:'Cedar Library',reg:'Registration not open',a:''},
  {t:'Lantern Gate Cup',g:'Generic card game · draft',o:'Northside Gaming',u:'Individual',d:when('11:00',20),v:'Online',reg:'Registration closed',a:''},
];
const card=x=>`<li><article aria-labelledby="c-${x.t.replace(/\W/g,'')}"><div class="sp-title"><h2 id="c-${x.t.replace(/\W/g,'')}"><a href="?state=detail-anonymous">${x.t}</a></h2>${badge(x.reg,x.reg.endsWith('open')&&!x.reg.includes('not')?'success':'neutral')}</div><p>${x.g}</p><p class="meta">${x.o} · ${x.u}</p><p class="meta">${x.d}</p><p class="meta">${x.v}</p>${x.a?`<p class="pe-avail">${x.a}</p>`:''}</article></li>`;
function directory(){
  const filtered=is('directory-filtered','directory-no-matches');
  const f=(id,label,control)=>`<div class="fl-field"><label for="${id}">${label}</label>${control}</div>`;
  const sel=(id,opts,val='')=>`<select id="${id}">${opts.map(o=>`<option ${o===val?'selected':''}>${o}</option>`).join('')}</select>`;
  const form=`<form class="pe-filters ${is('directory-narrow-filters')?'':'wide-only'}" aria-label="Filters" onsubmit="return false">${f('game','Game or variant',`<input id="game" value="${filtered?(is('directory-no-matches')?'Lantern chess':'card'):''}">`)}${f('from','Planned from',`<input id="from" value="1 December 2026">`)}${f('to','Planned to','<input id="to">')}${f('mode','On-site or online',sel('mode',['Any','On-site','Online']))}${f('venue','Venue','<input id="venue">')}${f('reg','Registration',sel('reg',['Any','Not open','Open','Closed'],filtered?'Open':'Any'))}${f('entry','Entry',sel('entry',['Any','Individual','Team'],filtered?'Team':'Any'))}</form>`;
  const narrow=`<p class="pe-narrow-only">${link(`${icon('filter')} Filters${filtered?' (3)':' (1)'}`,'directory-narrow-filters','button')}</p>`;
  const chips=`<ul class="pe-chips" aria-label="Active filters"><li>${button('From 1 December 2026 ✕','explain')}</li>${filtered?`<li>${button(`Game: ${is('directory-no-matches')?'Lantern chess':'card'} ✕`,'explain')}</li><li>${button('Registration open ✕','explain')}</li><li>${button('Team ✕','explain')}</li>`:''}<li>${link('Reset filters','directory-results','link')}</li></ul>`;
  let results;
  if(is('directory-loading'))results=`<ul class="pe-cards pe-skeleton" aria-busy="true" aria-label="Loading tournaments"><li><article></article></li><li><article></article></li><li><article></article></li><li><article></article></li></ul><p role="status" class="help">Loading tournaments…</p>`;
  else if(is('directory-failed'))results=notice('The tournaments could not be loaded','Your filters are kept. Try again in a moment.','danger',`<div class="actions">${link('Try again','directory-results')}</div>`);
  else if(is('directory-no-matches'))results=`<div class="text"><h2>No tournament matches these filters</h2><p>Try another game, a wider date range or fewer filters.</p><p>${link('Reset filters','directory-results')}</p></div>`;
  else{const list=filtered?[T[1]]:T;results=`<p class="help" role="status">${list.length} tournament${list.length>1?'s':''}, by planned start</p><ul class="pe-cards">${list.map(card).join('')}</ul>${filtered?'':`<p>${button('Show more','explain')}</p>`}`;}
  return page(`<header class="fl-heading"><div class="title"><h1>Tournaments</h1></div><p class="help">Public tournaments you can follow or join. Availability is indicative: only admission secures a place.</p></header>${is('directory-narrow-filters')?'':narrow}${form}${chips}${results}`,'dir');
}

// Tournament page with the next-action area.
const team=is('detail-team');
function nextAction(){
  const area=(h,body,actions='',tone='')=>`<section class="pe-next" aria-labelledby="next-heading"><div class="sp-title"><h2 id="next-heading">${h}</h2>${tone}</div>${body}${actions?`<div class="actions">${actions}</div>`:''}</section>`;
  if(team)return area('Entries are open','<p>Teams are entered by the organiser. Contact Harbour Club to enter a team.</p>');
  if(is('detail-anonymous'))return area('Entries are open','<p>13 of 16 places taken · automatic admission. Sign in to apply; you will come back here.</p>',link('Sign in to apply','account-first-alias','button primary'));
  if(is('detail-apply'))return area('Entries are open','<p>13 of 16 places taken · automatic admission. Your entry uses your alias, Robin Vale.</p>',link('Apply','detail-admitted','button primary'));
  if(is('detail-applying'))return area('Entries are open','<p role="status">Applying… Your place is confirmed only when Herald answers.</p>',button('Applying…','','primary pe-busy','disabled aria-busy="true"'));
  if(is('detail-apply-failed'))return area('Entries are open',notice('We could not confirm your application','The answer was lost. Your application may or may not have been recorded; checking shows its actual state and never applies twice.','danger'),link('Check again','detail-admitted','button primary'));
  if(is('detail-admitted','detail-cancel-confirm'))return area("You're entered",`<p>Admitted ${when('18:42',2)}. Check-in is optional for this tournament.</p>`,`${link('Check in','detail-check-in','button')}${link('Cancel entry','detail-cancel-confirm','button')}`,badge('Admitted','success'));
  if(is('detail-check-in'))return area("You're entered and checked in",`<p>Checked in ${when('09:12',12)}. This tells the organiser you will take part.</p>`,`${link('Undo check-in','detail-admitted','link')}${link('Cancel entry','detail-cancel-confirm','button')}`,badge('Checked in','success'));
  if(is('detail-waiting-capacity','detail-last-slot-taken'))return area('On the waiting list',`<p>${is('detail-last-slot-taken')?'The last place was taken just before your application. ':''}The tournament is full. You have no place yet; if one becomes free, the first person waiting gets it and we tell you in Notices.</p>`,link('Cancel application','detail-cancel-confirm','button'),badge('Waiting · capacity full','pending'));
  if(is('detail-waiting-approval'))return area("Waiting for the organiser's approval",'<p>This tournament admits entries by hand. You have no place yet; we tell you in Notices when the organiser decides.</p>',link('Cancel application','detail-cancel-confirm','button'),badge('Waiting · approval','pending'));
  if(is('detail-rejected'))return area('Not admitted by the organiser','<p>The organiser did not admit your entry. You can apply again while entries are open.</p>',link('Apply again','detail-waiting-approval','button primary'),badge('Not admitted','danger'));
  if(is('detail-locked'))return area("You're entered",'<p>The schedule is published, so your entry cannot change here. To cancel, contact the organiser.</p>','',badge('Admitted','success'));
  if(is('detail-closed'))return area('Registration is closed','<p>This tournament takes no new entries.</p>');
  return '';
}
function detail(){
  const regOpen=!is('detail-closed','detail-locked');
  const facts=`<section class="fl-panel" aria-labelledby="overview"><h2 id="overview">Overview</h2><dl class="cco-facts"><dt>Organiser</dt><dd>${team?'Harbour Club':'Northside Gaming'}</dd><dt>Game</dt><dd>${team?'Generic card game · two-headed':'Generic card game · constructed'}</dd><dt>Venue</dt><dd>${team?'Online':'Northside Hall'}</dd><dt>Planned start</dt><dd>${when(team?'17:00':'10:00',team?13:12)}</dd><dt>Format</dt><dd>Single round-robin</dd></dl><h3>Entry</h3><dl class="cco-facts"><dt>Entry unit</dt><dd>${team?'Team':'Individual'}</dd><dt>Capacity</dt><dd>${team?'8 teams':'16 players'}</dd><dt>Admission</dt><dd>${is('detail-waiting-approval','detail-rejected')?'By the organiser':'Automatic, in order of application'}</dd><dt>Check-in</dt><dd>Optional, until the start</dd><dt>Registration</dt><dd>Opens ${when('09:00',1)}<br>Closes ${when('20:00',11)}</dd>${team?'<dt>Roster</dt><dd>2 to 3 players · 2 active per match</dd>':''}</dl></section>`;
  const labels=`<div class="labels" aria-label="Tournament lifecycle"><span>Registration ${regOpen?'open':'closed'}</span><span>Preparing</span></div>`;
  return page(`<header class="fl-heading"><a class="back" href="?state=directory-results">Back to tournaments</a><div class="title"><h1>${team?'Harbour Team League':'Saturday Open'}</h1>${labels}</div></header>${nextAction()}${facts}`,'dir');
}

// My competitions.
function mine(){
  if(is('mine-loading'))return page(`<header class="fl-heading"><div class="title"><h1>My competitions</h1></div></header><p role="status" class="help">Loading your entries…</p><ul class="pe-cards pe-skeleton" aria-busy="true"><li><article></article></li><li><article></article></li></ul>`,'mine');
  if(is('mine-empty'))return page(`<header class="fl-heading"><div class="title"><h1>My competitions</h1></div></header><div class="text"><h2>You have no entries yet</h2><p>Find a tournament and apply; your entries and what to do next appear here.</p><p>${link('Browse tournaments','directory-results')}</p></div>`,'mine');
  const checked=is('mine-checked-in');
  const row=(title,org,date,venue,badges,act,extra='')=>`<li><div class="what"><div class="title"><a href="?state=detail-admitted"><strong>${title}</strong></a>${badges}</div><p class="help">${org} · ${date} · ${venue}</p>${extra}</div><div class="act">${act}</div></li>`;
  const first=is('mine-locked')?row('Saturday Open','Northside Gaming',when('10:00',12),'Northside Hall',badge('Admitted','success')+badge('Check-in pending','pending'),'<p class="help">Schedule published · <a href="?state=detail-locked">see the tournament</a></p>')
    :row('Saturday Open','Northside Gaming',when('10:00',12),'Northside Hall',badge('Admitted','success')+(checked?badge('Checked in','success'):badge('Check-in pending','pending')),checked?link('Undo check-in','mine-undo','link'):is('mine-check-in-failed')?'':link('Check in','mine-checked-in','button'),is('mine-check-in-failed')?notice('Check-in could not be saved','Nothing changed. Try again.','danger',`<div class="actions">${link('Try again','mine-checked-in')}</div>`):'');
  const rows=first+row('Harbour Classic','Harbour Club',when('17:00',14),'Online',badge('Waiting · capacity full','pending'),'','<p class="help">No place yet. If one becomes free, we tell you in Notices.</p>')+row('Cedar Rapid','Cedar Society',when('09:30',19),'Cedar Library',badge('Waiting · approval','pending'),'');
  const ended=row('Lantern Gate Cup','Northside Gaming',when('11:00',1),'Online',badge('Not admitted','danger'),'')+row('Autumn Open','Northside Gaming','28 November 2026, 10:00 · '+zone,'Northside Hall',badge('Cancelled by you','neutral'),'');
  return page(`<header class="fl-heading"><div class="title"><h1>My competitions</h1></div></header><section aria-labelledby="active"><h2 id="active">Active entries</h2><ul class="pe-rows">${rows}</ul></section><section aria-labelledby="earlier"><h2 id="earlier">Earlier entries</h2><ul class="pe-rows">${ended}</ul></section>`,'mine');
}

// Notices.
function notices(){
  const head=(bulk)=>`<header class="fl-heading"><div class="title"><h1>Notices</h1>${bulk?link('Mark all as read','notices-all-read','link'):''}</div></header>`;
  if(is('notices-loading'))return page(head(false)+'<p role="status" class="help">Loading notices…</p>','notices');
  if(is('notices-failed'))return page(head(false)+notice('Notices could not be loaded','Nothing was marked as read. Try again in a moment.','danger',`<div class="actions">${link('Try again','notices-unread')}</div>`),'notices');
  if(is('notices-empty'))return page(head(false)+`<div class="text"><p>No notices yet. We'll tell you here when an organiser changes one of your entries.</p></div>`,'notices');
  const allRead=is('notices-all-read');
  const item=(read,text,time,target='detail-admitted')=>`<li class="${read?'':'unread'}"><span class="pe-dot ${read?'read':''}" aria-hidden="true"></span><a href="${target.includes('.html')?target:'?state='+target}"><p>${read?'':'<span class="visually-hidden">Unread: </span>'}${text}</p><p class="help">${time}</p></a></li>`;
  const list=is('notices-unavailable-target')?item(false,'You have a place in Winter Classic: a place became free',when('08:15',3),'correct-close-open-states.html?state=public-not-available')+item(true,'The organiser did not admit your entry in Lantern Gate Cup',when('19:02',1),'detail-rejected')
    :item(allRead,'You have a place in Saturday Open: a place became free',when('18:42',2))+item(allRead,'The organiser did not admit your entry in Lantern Gate Cup',when('19:02',1),'detail-rejected')+item(true,'Autumn Open was cancelled','27 November 2026, 12:30 · '+zone,'detail-closed');
  return page(head(!allRead)+`<ul class="pe-rows pe-notices">${list}</ul>`,'notices');
}

// Account.
function account(){
  const first=is('account-first-alias'),invalid=is('account-alias-invalid');
  return page(`<header class="fl-heading"><div class="title"><h1>${first?'Choose your alias':'Your account'}</h1></div></header><section class="fl-panel text" aria-labelledby="alias-h"><h2 id="alias-h" class="visually-hidden">Alias</h2>${first?'<p>Welcome to Herald. Choose the name organisers and other players will see. You return to Saturday Open afterwards.</p>':''}<div class="fl-field"><label for="alias">Alias</label><input id="alias" maxlength="80" value="${first?'':invalid?'   ':'Robin Vale'}" aria-describedby="alias-help${invalid?' alias-error':''}" ${invalid?'aria-invalid="true"':''}><p class="help" id="alias-help">Shown on your entries and public results. At most 80 characters. Entries keep the alias they were made with.</p>${invalid?'<p class="error" id="alias-error">Enter an alias.</p>':''}</div>${is('account-save-failed')?notice('Your alias could not be saved','Nothing changed and your input is kept. Try again.','danger'):''}<div class="actions">${link(first?'Save and continue':'Save alias',first?'detail-apply':'account-alias','button primary')}</div></section>`);
}

// Admin application: the existing access state, and participant entries on the entries page.
function admin(){
  if(is('admin-participant-denied'))return `<div class="pe-public"><main id="main" tabindex="-1"><div class="text"><h1>Herald access is by invitation</h1><p>Your account has not been granted access to Herald.</p><p>Contact the platform operator who invited you and ask them to check your application assignment.</p><p>Signing in with your account provider does not grant Herald access.</p><div class="actions">${button('Sign out','explain')}${button('Use another account','explain')}</div><p class="help">The existing H1 state (access-states.html?state=not-assigned), reached here by a participant: a participant account never opens administration.</p></div></main></div>`;
  const row=(name,acct,labels,acts)=>`<li class="ps-match" style="display:grid;grid-template-columns:1fr auto;gap:var(--space-3);align-items:center"><div class="sp-title"><strong>${name}</strong>${acct?`<span class="sp-badge neutral">${icon('user')}Account</span>`:''}${labels}</div><div class="actions">${acts}</div></li>`;
  const content=`<header class="fl-heading"><a class="back" href="#">Back to tournaments</a><div class="title"><h1>Entries · Saturday Open</h1><div class="labels"><span>Published</span><span>Registration open</span><span>Preparing</span></div></div></header><section class="fl-summary"><p><strong>16 of 16 admitted</strong> · 2 waiting · manual admission</p>${link('Add player','admin-participant-entry','button')}</section><section class="fl-panel" aria-labelledby="w"><h2 id="w">Waiting</h2><ul class="fl-rows">${row('Sam Reed',true,badge('Waiting · approval','pending'),`${button('Admit','explain')}${link('Reject','admin-reject','button')}${button('Cancel','explain')}`)}${row('Ellis Stone',false,badge('Waiting · approval','pending'),`${button('Admit','explain')}${button('Cancel','explain')}`)}</ul></section><section class="fl-panel" aria-labelledby="a"><h2 id="a">Admitted</h2><ul class="fl-rows">${row('Robin Vale',true,badge('Check-in pending','pending'),button('Check in','explain'))}${row('Jamie Brook',false,badge('Checked in','success'),button('Undo check-in','explain'))}</ul></section><section class="fl-panel" aria-labelledby="c"><h2 id="c">Cancelled</h2><ul class="fl-rows">${row('Taylor Finch',true,'<span class="help">Rejected · by Alex Morgan, '+when('19:02',1)+'</span>','')}${row('Morgan Lee',true,'<span class="help">Cancelled by the participant · '+when('11:20',2)+'</span>','')}</ul></section>`;
  return `<div class="fl-shell"><aside class="fl-rail"><a class="brand" href="#">HERALD<span>.</span></a><div class="fl-context"><strong>Northside Gaming</strong><small>Organisation · Owner</small></div><nav class="fl-nav" aria-label="Workspace"><a href="#">Overview</a><a href="#" aria-current="page">Tournaments</a><a href="#">Applications</a></nav></aside><main id="main" class="fl-page" tabindex="-1"><header class="fl-top"><span>Organiser workspace</span><div class="fl-account">${button('Alex Morgan'+icon('down'),'explain')}</div></header><div class="fl-content">${content}</div></main></div>`;
}

function render(){
  let html;
  if(group==='Directory'||is('header-signed-out','header-signed-in'))html=directory();
  else if(group==='Tournament page')html=detail();
  else if(group==='My competitions')html=mine();
  else if(group==='Notices')html=notices();
  else if(group==='Account')html=account();
  else html=admin();
  document.querySelector('#surface').innerHTML=html;
  if(is('detail-cancel-confirm'))modal(`<h2 id="dialog-heading" tabindex="-1">Cancel your entry in Saturday Open?</h2><p>You lose your place. If you apply again, you join the end of the queue.</p><div class="actions"><a class="button primary danger" href="?state=detail-apply">Cancel entry</a>${button('Keep my entry','close')}</div>`);
  if(is('admin-reject'))modal(`<h2 id="dialog-heading" tabindex="-1">Reject Sam Reed's entry?</h2><p>Sam Reed will see "Not admitted by the organiser", without your reason, and may apply again while entries are open.</p><div class="fl-field"><label for="reason">Reason (required)</label><textarea id="reason" maxlength="500" aria-describedby="reason-help"></textarea><p class="help" id="reason-help">Private to the organisation. At most 500 characters.</p></div><div class="actions"><a class="button primary danger" href="?state=admin-participant-entry">Reject entry</a>${button('Keep waiting','close')}</div>`);
  if(is('detail-admitted')&&query.get('from')!=='list')toastMsg("You're entered in Saturday Open.");
  if(is('mine-checked-in'))toastMsg('Checked in for Saturday Open.');
  if(is('mine-undo'))toastMsg('Check-in undone for Saturday Open.');
}
function modal(inner){const d=document.createElement('dialog');d.className='fl-modal';d.setAttribute('aria-labelledby','dialog-heading');d.innerHTML=inner;document.body.append(d);d.showModal();d.querySelector('h2').focus();}
function toastMsg(text){const t=document.createElement('section');t.className='check-toasts';t.setAttribute('aria-label','Notifications');t.innerHTML=`<div class="check-toast">${icon('ok')}<p role="status">${text}</p></div>`;document.body.append(t);}
document.querySelector('#state-links').innerHTML=Object.entries(groups).map(([g,keys])=>`<strong>${g}</strong>${keys.map(key=>`<a href="?state=${key}" ${key===state?'aria-current="page"':''}>${key.replaceAll('-',' ')}</a>`).join('')}`).join('');
render();
document.addEventListener('click',e=>{const c=e.target.closest('[data-action]');if(!c||c.disabled)return;const a=c.dataset.action;
  if(a==='close'){document.querySelector('dialog')?.remove();return;}
  if(a==='menu'){location.search=is('header-signed-in')?'?state=directory-results':'?state=header-signed-in';return;}
  const m=document.createElement('p');m.className='help';m.setAttribute('role','status');m.textContent='Review material: no request is sent.';c.parentElement.append(m);});
})();
