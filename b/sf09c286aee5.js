/* Построители экранов Kolmogorov.AI Chat для роликов. Подписи только из T (ключи стенда), разметка по
   ref/UI-REFERENCE.md и эталонным скринам (AGENTS.md). Содержимое (реплики, имена) передаёт ролик. */
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24">${ICONS[n]||''}</svg>`;
const NB=s=>s.replace(/(^|[\s(«])([вкосиуаВКОСИУА]|на|по|за|из|от|до|не|но|со|ко|об|во|для|без|при)\s/g,'$1$2 ').replace(/\s-\s/g,' - ');
const openai=(c='')=>`<svg class="${c}" viewBox="0 0 24 24" fill-rule="evenodd"><path d="${LOGOS.openai}"/></svg>`;
const pj=(c,l)=>`<span class="pj" style="background:${c}">${l}</span>`;
const PROFILES={
  pa:{logo:openai(),name:'GPT-6 Sol · агент',reas:'Высокий'},
};
/* аватары агентов: ролик заполняет AV {'Имя': {img: 'assets/…', ini, tone}}; без картинки продукт рисует инициалы */
const AV={};
const agentAv=(name,cls='',{img=true}={})=>{const a=AV[name]||{};
  return a.img&&img?`<span class="agav ${cls}"><img src="${a.img}" alt=""></span>`:`<span class="agav ini ${a.tone||'tone3'} ${cls}">${a.ini||name.split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase()}</span>`;};

/* ── оболочка ── */
/* раздел «Код» на рейке (стенд с e8a84f9e9a): ролик включает его через RAIL.code = true, прежние ролики рисуют рейку без него;
   RAIL.me - аватар другого сотрудника внизу рейки {ini, cls}, по умолчанию Павел */
const RAIL={code:false,me:null};
function rail(active){
  const top=[['chats','message-circle',T.railChats],['projects','folder-closed',T.railProjects],['tasks','calendar-clock',T.railTasks],['boards','square-kanban',T.railBoards]];
  if(RAIL.code||active==='code')top.splice(2,0,['code','square-terminal',T.railCode]);
  const mid=[['library','library',T.railLibrary],['sites','globe',T.railSites],['agents','bot',T.railAgents],['skills','puzzle',T.railSkills]];
  const item=([k,i,l])=>`<div class="ri ${k===active?'on':''}" data-k="${k}"><div class="pill">${ic(i)}</div><span>${l}</span></div>`;
  return `<div class="rail"><div class="logo"><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEcAAABHCAYAAABVsFofAAAWfmNhQlgAABZ+anVtYgAAAB5qdW1kYzJwYQARABCAAACqADibcQNjMnBhAAAAFlhqdW1iAAAAR2p1bWRjMm1hABEAEIAAAKoAOJtxA3VybjpjMnBhOjFjZTIwZWYzLTgxYmQtNDIwNi1iZjI1LTA0Y2UyOTcxNzIzNwAAAAOTanVtYgAAAClqdW1kYzJhcwARABCAAACqADibcQNjMnBhLmFzc2VydGlvbnMAAAAAuGp1bWIAAABEanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5pbmdyZWRpZW50LnYzAAAAABhjMnNov+nW8KNFmzG4m9OUsokRxgAAAGxjYm9yo2lkYzpmb3JtYXRpaW1hZ2UvcG5namluc3RhbmNlSUR4LHhtcDppaWQ6Y2Y4NTFjNmQtN2ZiMC00M2JiLWE1NDUtNzM0ZWQzZDBhN2FkbHJlbGF0aW9uc2hpcGhwYXJlbnRPZgAAAeJqdW1iAAAAQWp1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuYWN0aW9ucy52MgAAAAAYYzJzaAfrWSK75spt5rk9IkmbDBEAAAGZY2JvcqJnYWN0aW9uc4KiZmFjdGlvbmtjMnBhLm9wZW5lZGpwYXJhbWV0ZXJzoWtpbmdyZWRpZW50c4GiY3VybHgtc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzZGhhc2hYINBL0jZ/EPhSTAPRc2LVXH8LnVVChc3CT4nDkN1OVxx2pGZhY3Rpb254HWNvbS5hbnRocm9waWMuY2xhdWRlLnByb3ZpZGVkanBhcmFtZXRlcnOheB9jb20uYW50aHJvcGljLm9yaWdpbi1jb25maWRlbmNlZ3Vua25vd25rZGVzY3JpcHRpb254ZkNsYXVkZSBwcm92aWRlZCB0aGlzIGZpbGUgYXQgdGhlIHJlcXVlc3Qgb2YgYSB1c2VyIGFuZCBtYXkgaGF2ZSBjcmVhdGVkIG9yIG1vZGlmaWVkIHRoZSBmaWxlIGNvbnRlbnRzLm1zb2Z0d2FyZUFnZW50oWRuYW1lZkNsYXVkZXJhbGxBY3Rpb25zSW5jbHVkZWT1AAAAyGp1bWIAAABAanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5oYXNoLmRhdGEAAAAAGGMyc2hlOm7fpdj6D79+TLC2/3NaAAAAgGNib3KlY2FsZ2ZzaGEyNTZjcGFkTQAAAAAAAAAAAAAAAABkaGFzaFggcOlWVxQc8KdGn+hVTrSy0oGVG+1cL/+F1vl9e4I8PvRkbmFtZW5qdW1iZiBtYW5pZmVzdGpleGNsdXNpb25zgaJlc3RhcnQYIWZsZW5ndGgZFooAAAI+anVtYgAAACdqdW1kYzJjbAARABCAAACqADibcQNjMnBhLmNsYWltLnYyAAAAAg9jYm9ypWNhbGdmc2hhMjU2aXNpZ25hdHVyZXhNc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYToxY2UyMGVmMy04MWJkLTQyMDYtYmYyNS0wNGNlMjk3MTcyMzcvYzJwYS5zaWduYXR1cmVqaW5zdGFuY2VJRHgseG1wOmlpZDphYWJkZjg5OC00ZTgxLTQzOTItYTg0Yi1lMmFhM2Q4Y2QyNWJyY3JlYXRlZF9hc3NlcnRpb25zg6JjdXJseC1zZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNkaGFzaFgg0EvSNn8Q+FJMA9FzYtVcfwudVUKFzcJPicOQ3U5XHHaiY3VybHgqc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5hY3Rpb25zLnYyZGhhc2hYIBfuLZD11Iqq5q9A5vD4uPNICaqLl8KdhxCNeA2zc0YsomN1cmx4KXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaGFzaC5kYXRhZGhhc2hYIK+YamT8FS0uTzURRAO1hSy8iyPwUIZFiNlaO3lVtpb7dGNsYWltX2dlbmVyYXRvcl9pbmZvo2RuYW1lb0FudGhyb3BpYyBGaWxlc2d2ZXJzaW9uZTEuMC4wa3NwZWNWZXJzaW9uZTIuNC4wAAAQOGp1bWIAAAAoanVtZGMyY3MAEQAQgAAAqgA4m3EDYzJwYS5zaWduYXR1cmUAAAAQCGNib3LShFkCEqIBJhghWQIKMIICBjCCAY2gAwIBAgIUQOWgCu7COdC+uIP6BkIFPWdVEwAwCgYIKoZIzj0EAwMwSTEXMBUGA1UEChMOQW50aHJvcGljLCBQQkMxLjAsBgNVBAMTJUFudGhyb3BpYyBDb250ZW50IENyZWRlbnRpYWxzIFJvb3QgQ0EwHhcNMjYwODA3MTg0MzU2WhcNMjgwODA2MTk0MzU2WjBEMRcwFQYDVQQKEw5BbnRocm9waWMsIFBCQzEpMCcGA1UEAxMgQW50aHJvcGljIENsYXVkZSBDb250ZW50IFNpZ25pbmcwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAASYegpry1AYBRTVNL1CpTlbROnY3dey+UrsF9C3phYrATN3ZHf93Mo8RQN0KOUuOn19P4oWNFWe5n2/She9N7eTo1gwVjAOBgNVHQ8BAf8EBAMCB4AwFQYDVR0lBA4wDAYKKwYBBAGD6F4CATAMBgNVHRMBAf8EAjAAMB8GA1UdIwQYMBaAFM5R4gSBTmRbI/jjxM+aPpzB11zCMAoGCCqGSM49BAMDA2cAMGQCMDFzHRSeAXrSy1WOzkbhPZ6Km2wGTmZ/2gK18k8BQGXyqz88Rdrz6CTX9flAnYNVxgIwcF9c3fVhqmJKpi+UhasNUMko69cyX6STPfta3Q8EjyzDjzoyrol46FP6VFHhvUcJoWNwYWRZDZ4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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" alt=""></div><div class="sep"></div>
   ${top.map(item).join('')}<div class="sep"></div>${mid.map(item).join('')}<div class="grow"></div>
   ${item(['bell','bell',T.railBell])}${item(['settings','settings',T.railSettings])}<div class="av ${RAIL.me?RAIL.me.cls:'pg'}" style="margin-top:6px">${RAIL.me?RAIL.me.ini:'ПГ'}</div></div>`;
}
const row=(t,{on=false,un=false,r=''}={})=>`<div class="row1 ${on?'on':''}"><span class="st"><i class="${un?'un':''}"></i></span><span class="t">${t}</span>${r?`<span class="r">${r}</span>`:''}</div>`;
function chatsPanel(cur,{today=[],yday=[],week=[]}={}){
  return `<div class="side"><div class="sh"><b>${T.railChats}</b><span class="ib">${ic('inbox')}</span><span class="ib">${ic('list-checks')}</span><span class="ib">${ic('search')}</span></div>
   <div class="btn-pri">${T.newChat}</div>
   <div class="grp">${T.today}</div>${row(cur,{on:true})}${today.map(([t,u])=>row(t,{un:u})).join('')}
   <div class="grp">${T.yesterday}</div>${yday.map(t=>row(t)).join('')}
   <div class="grp">${T.prev7}</div>${week.map(t=>row(t)).join('')}</div>`;
}
function projectsPanel(project,threads,cur,others=[]){
  return `<div class="side"><div class="sh"><b>${T.railProjects}</b><span class="ib">${ic('search')}</span></div>
   <div class="btn-pri">${T.newProject}</div>
   <div class="row1" style="color:var(--fg)">${ic('chevron-down','s14')}${pj(project[1],project[2])}<span class="t">${project[0]}</span></div>
   ${threads.map(([t,k])=>`<div class="row1 sub ${k===cur?'on':''}"><span class="st"><i></i></span><span class="t">${t}</span></div>`).join('')}
   ${others.map(([n,c,l])=>`<div class="row1">${ic('chevron-right','s14')}${pj(c,l)}<span class="t">${n}</span></div>`).join('')}</div>`;
}
function agentsPanel(counts=[11,9,2,9,0]){
  const r=(i,l,n)=>`<div class="row1">${ic(i)}<span class="t">${l}</span><span class="r">${n}</span></div>`;
  return `<div class="side"><div class="sh"><b>${T.railAgents}</b></div><div class="btn-pri">${T.newAgent}</div>
   ${r('layout-grid',T.viewsAll,counts[0])}${r('user-cog',T.viewsManaged,counts[1])}${r('users',T.viewsShared,counts[2])}<div style="height:10px"></div>
   ${r('bookmark',T.viewsMy,counts[3])}${r('eye-off',T.viewsHidden,counts[4])}</div>`;
}
function settingsPanel(active){
  const g=(t)=>`<div class="grp">${t}</div>`;const r=(k,i,l)=>`<div class="row1 ${k===active?'on':''}">${ic(i)}<span class="t">${l}</span></div>`;
  return `<div class="side"><div class="sh"><b>${T.setTitle}</b><span class="ib">${ic('search')}</span></div>
   ${r('general','settings',T.setGeneral)}
   ${g(T.setGAssistant)}${r('models','cpu',T.setModels)}${r('prompts','file-text',T.setPrompts)}${r('archive','inbox',T.setArchive)}${r('channels','message-square',T.setChannels)}${r('memories','brain',T.setMemories)}
   ${r('usage','key-round',T.setUsage)}${r('storage','hard-drive',T.setStorage)}
   ${g(T.setGHelp)}${r('docs','info',T.setDocs)}</div>`;
}
const bars=`<span class="bars"><i style="height:6px"></i><i style="height:12px"></i><i style="height:9px"></i><i style="height:5px"></i></span>`;
function composer(p,att=''){const m=PROFILES[p];
  return `<div class="composer">${att}<div class="cmp-text"><span class="ph">${T.placeholder}</span><span class="typed"></span></div>
   <div class="cmp-bar"><div class="l">${ic('paperclip','s18')}${ic('folder-open','s18')}${ic('hammer','s18')}</div>
   <div class="r"><div class="mchip"><span class="lgm">${m.logo}</span>${m.name}${ic('chevron-down','s14')}</div>${m.reas?`<div class="reas">${m.reas} ${ic('chevron-down','s14')}</div>`:''}${bars}<div class="send off">${ic('arrow-up','s18')}</div></div></div></div>`;
}
function chatScreen(id,{panel,railKey='chats',crumb='',msgs='',model='pa',extra='',att=''}){
  return `<div class="scr" id="${id}"><div class="row">${rail(railKey)}${panel}
   <div class="main"><div class="topbar"><div class="crumb">${crumb}</div><div class="tbi">${ic('ellipsis','s18')}</div></div>
   <div class="thread"><div class="msgs">${msgs}</div></div>${composer(model,att?fileChip(`${id}-att`,att):'')}${extra}</div></div></div>`;
}
const crumb=(name,c,l,thread)=>`${pj(c,l)}<b>${name}</b><span>/</span><span>${thread}</span>`;

/* ── сообщения ── */
const fileChip=(id,name)=>`<span class="fchip2" ${id?`id="${id}"`:''}><span class="fx doc">${name.split('.').pop().toUpperCase()}</span><span>${name}</span></span>`;
const user=(id,html,{av=false,file='',me={name:'Павел Греблов',ini:'ПГ',cls:'pg'}}={})=>`<div class="um" id="${id}">${av?`<div class="who"><span>${me.name}</span><span class="av ${me.cls} sm">${me.ini}</span></div>`:''}${file?fileChip('',file):''}<div class="bub">${html}</div></div>`;
const mention=n=>`<span class="mbadge">@${n}</span>`;
/* tools: [[текст, статус, плохой?]] или {html} для вложенного хода другого агента; агентский ответ: who={agent:'Имя'} */
function asst(id,{who='pa',time='',tools=[],after='',cost='',rsn=true,run=false}){
  const hdr=who==='pa'?`<span class="lg">${openai()}</span><b>${PROFILES.pa.name}</b>`:who.label?`<span class="lg">${openai()}</span><b>${who.label}</b>`:`${agentAv(who.agent,'hd',{img:who.img!==false})}<b>${who.agent}</b>`;
  return `<div class="am" id="${id}"><div class="ahdr">${hdr}<small>${time}</small>${run?ic('play','s14 runmk'):''}</div><div class="col">
   ${rsn?`<div class="rsn">${T.reasoning} ${ic('chevron-right','s14')}</div>`:''}
   <div class="tg" id="${id}-tg">${ic('wrench','s14 wr')}<span class="tgt"></span>${ic('chevron-right','s14 chv')}</div>
   <div class="tl" id="${id}-tl">${tools.map((it,i)=>it.html?`<div class="r sub" id="${id}-s${i+1}">${it.html}</div>`:`<div class="r ${it[2]?'bad':''}" id="${id}-s${i+1}"><span class="x">${it[0]}</span>${it[1]?`<span class="st">${it[1]}</span>`:''}${ic('chevron-right','s14')}</div>`).join('')}</div>
   <div class="body" id="${id}-b"></div>${after}${cost?`<div class="cost" id="${id}-c">${cost}</div>`:''}</div></div>`;
}
const ws=(act,st=T.stepDone,bad=false)=>[`${T.stepWsInvoke}: ${act}`,st,bad];
function siteCard(id,host,img,title){
  return `<div class="scard" id="${id}"><div class="ub">${ic('globe-lock','s12')}<span>${host}</span>${ic('external-link','s12')}${ic('copy','s12')}</div>
   <div class="th" style="background-image:url(${img})"></div><div class="tt">${title}</div>
   <div class="ln"><span class="badge ol">${ic('users','s12')}${T.visPlatform}</span><span class="hn">${host}</span></div>
   <div class="ft"><span class="btn sm" id="${id}-prev">${ic('panel-right-open','s14')}${T.sitePreview}</span>${ic('chevron-right','s14')}</div></div>`;
}
/* карточка задания личного ассистента: предложение и созданное */
function jobCard(id,{title,instr,sched,profile,dest}){
  return `<div class="jc" id="${id}"><div class="hd">${ic('clock','s14')}${T.jobEyebrow}<span class="pill" id="${id}-st">${T.jobNotCreated}</span></div>
   <div class="tt">${title}<span id="${id}-pen">${ic('pencil','s14')}</span></div>
   <div id="${id}-a"><div class="ins"><span>${instr}</span>${ic('pencil','s14')}</div>
    <div class="chips"><span class="chip">${ic('clock','s14')}${sched}${ic('chevron-down','s14')}</span></div>
    <div class="chips"><span class="chip">${ic('user','s14')}${profile}${ic('chevron-down','s14')}</span><span class="chip">${ic('corner-down-right','s14')}${dest}${ic('chevron-down','s14')}</span></div>
    <div class="ft"><span class="btn ghost">${T.dismiss}</span><span class="btn pri" id="${id}-ok">${ic('check','s14')}${T.jobCreate}</span></div></div>
   <div id="${id}-b" style="display:none"><div class="ins"><span>${instr}</span></div>
    <div class="fact">${ic('clock','s14')}${sched}</div><div class="fact">${ic('user','s14')}${T.runsOn(profile)}</div><div class="fact">${ic('corner-down-right','s14')}${dest}</div>
    <div class="ft"><span class="btn ghost" style="color:var(--pri);padding:0">${T.openJob}</span></div></div></div>`;
}

/* ── страница агента ── */
function agentPage(id,{name,ini,tone,ver,date,cards,nav='general',secs,img=false}){
  secs=secs||[['general',T.navGeneral],['tools',T.navTools],['connections',T.navConnections],['collections',T.navCollections],['channels',T.navChannels],['tasks',T.navTasks],['budget',T.navBudget],['access',T.navAccess],['places',T.navPlaces]];
  return `<div class="scr" id="${id}"><div class="row">${rail('agents')}${agentsPanel()}<div class="main"><div class="apage">
   <div class="lcol"><div class="aav ${tone} ${img&&AV[name]?.img?'img':''}" id="${id}-av">${img&&AV[name]?.img?`<img src="${AV[name].img}" alt="">`:''}<span class="ini">${ini}</span></div><div class="secnav">${secs.map(([k,l])=>`<div class="${k===nav?'on':''}" data-sec="${k}">${l}</div>`).join('')}</div></div>
   <div style="min-width:0"><div class="ahead"><div><h1>${name}<span class="badge">${ic('play','s12')}${T.active}</span></h1>
     <div class="meta"><span class="ver" id="${id}-ver">${T.version(ver)} · ${date}</span></div>
     <div class="auth"><span class="badge ol">${ic('shield-check','s12')}${T.authInvoke}</span><span class="badge ol">${ic('shield-check','s12')}${T.authTrain}</span><span class="badge ol">${ic('shield-check','s12')}${T.authManage}</span></div></div>
     <div class="btns"><span class="btn sm" id="${id}-nc">${ic('message-square-plus','s14')}${T.newChatWith(name)}</span>
      <div id="${id}-draft" style="display:none"><span class="btn sm">${T.saveDraft}</span> <span class="btn sm pri" id="${id}-pub">${T.publish}</span></div>
      <span class="btn sm">${ic('ellipsis','s14')}</span></div></div>
    <div class="tabs"><span class="on">${ic('sliders-horizontal','s14')}${T.navSettings}</span><span>${ic('activity','s14')}${T.navActivity}</span><span>${ic('square-kanban','s14')}${T.navBoard}</span><span>${ic('flask-conical','s14')}${T.navWorkbench}</span><span>${ic('history','s14')}${T.navVersions}</span></div>
    <div class="aview" style="position:relative;overflow:hidden;height:560px"><div class="acards" id="${id}-cards">${cards}</div></div></div></div>
    <div class="toast" id="${id}-toast" style="display:none">${ic('circle-check','s14')}${T.publishOk}</div></div></div></div>`;
}
const fr=(l,v,id='')=>`<div class="frow" ${id?`id="${id}"`:''}><div>${l}</div><div class="v">${v}</div></div>`;
function generalCard(id,{what,model,line,logo,logoCls='',internet,owner='Павел Греблов'}){
  return `<div class="acard" id="${id}"><h3>${T.navGeneral}</h3>
   ${fr(T.whatItDoes,what,id+'-what')}
   ${fr(T.model,`<span class="lg ${logoCls}">${logo}</span><div class="grow"><b style="font-weight:500">${model}</b><small>${line}</small></div><span class="btn sm">${T.edit}</span>`,id+'-model')}
   ${fr(T.state,`<span class="seg"><span class="on">${ic('play','s14')}${T.active}</span><span>${ic('pause','s14')}${T.paused}</span></span>`)}
   ${fr(T.whereAnswers,`<span class="sel">${T.answersEverywhere}${ic('chevron-down','s14')}</span>`)}
   ${fr(`${T.internet} ${ic('info','s14')}`,`<span class="tog ${internet?'on':''}" id="${id}-net"><i></i></span>`,id+'-inet')}
   ${fr(T.owner,`<span class="av sm" style="background:#2a2f36">ПГ</span><b style="font-weight:500">${owner}</b>`)}</div>`;
}
function toolsCard(id,{tools,skills=[]}){
  return `<div class="acard" id="${id}"><h3>${T.navTools}</h3><div class="ilist">
   ${tools.map(([n,d,on,rid])=>`<div class="it" ${rid?`id="${rid}"`:''}><div class="gx"><b>${n}</b>${d?`<small>${d}</small>`:''}</div><span class="tog ${on?'on':''}"><i></i></span></div>`).join('')}</div>
   <div class="legend">${T.agentSkills}</div>
   ${skills.map(s=>`<div class="skrow" id="${s.id}">${ic('sparkles','s14')}<div class="gx"><b>${s.name} <span>/${s.slug}</span></b><small>${s.desc} · ${T.skillOwned}</small></div><span class="btn ghost sm">${T.skillPreview}</span>${ic('x','s14')}</div>`).join('')}
   <span class="btn sm" style="margin-top:10px">${ic('plus','s14')}${T.addSkills}</span></div>`;
}
function connectionsCard(id,{agent,rows=[],accts=''}){
  return `<div class="acard" id="${id}"><div style="display:flex;justify-content:space-between;gap:16px"><div><h3>${T.navConnections}</h3><div class="d">${T.connDesc(agent)}</div></div><span class="btn sm">${ic('plus','s14')}${T.connAdd}</span></div>
   <div class="cnrow"><div class="top">${ic('chart-column')}<div class="gx"><b>${T.ctAnalyticsConn}</b></div><span class="btn ghost sm">${T.manageAccess}</span><span class="tog"><i></i></span></div></div>
   <div class="srch">${ic('search','s14')}${T.connSearch}</div>${accts}
   ${rows.map(r=>`<div class="cnrow" id="${r.id}"><div class="top">${ic('server')}<div class="gx"><b>${r.name}</b> <span class="badge" style="margin-left:6px">${T.ownerIs(r.owner)}</span><small>${T.mcpServer} · ${T.keySaved}</small></div>${ic('ellipsis','s14')}<span class="tog" id="${r.id}-tog"><i></i></span></div>
     <div class="acc" id="${r.id}-acc" style="display:none"><span style="color:var(--mut);min-width:170px">${T.connectedAccount}</span><span class="sel">${r.account}${ic('chevron-down','s14')}</span></div></div>`).join('')}</div>`;
}
/* аккаунт агента в «Подключениях»: SSH, GitHub (провайдер, имя, адрес, права, переключатели Git и API) */
function acctRow({id,icon,provider,name,target,chips=[],subs=[],tog=null}){
  return `<div class="cnrow acct" id="${id}"><div class="top"><span class="aic">${icon}</span><div class="gx"><b>${provider}</b><small>${name}</small>${target?`<small class="mono">${target}</small>`:''}
   ${chips.length?`<div class="chips2">${chips.map(c=>`<span>${c}</span>`).join('')}</div>`:''}</div>${ic('ellipsis','s14')}${tog!==null?`<span class="tog ${tog?'on':''}" id="${id}-tog"><i></i></span>`:''}</div>
   ${subs.map(([l,on,sid])=>`<div class="sub"><span>${l}</span><span class="tog ${on?'on':''}" ${sid?`id="${sid}"`:''}><i></i></span></div>`).join('')}</div>`;
}
/* окна «Добавить подключение» и «Подключить SSH-сервер» поверх страницы агента; поля заполняет ролик */
function connChooser(id,tiles){
  return `<div class="mbk" id="${id}"><div class="modal" style="width:520px;top:96px"><div class="mh"><b>${T.connAdd}</b>${ic('x','s14')}</div><div class="md">${T.chooserDesc}</div>
   <div class="minp on" id="${id}-q">${ic('search','s14')}<span class="ph">${T.chooserSearch}</span><span class="typed"></span></div>
   <div class="tiles">${tiles.map(t=>`<div class="tile" id="${t.id}"><span class="aic">${t.icon}</span><div><b>${t.name}</b><small>${t.desc}</small></div></div>`).join('')}</div></div></div>`;
}
function sshDialog(id,{key}){
  const f=(k,l,ph,w)=>`<div class="fld" style="${w}"><label>${l}</label><div class="minp" id="${id}-${k}"><span class="ph">${ph}</span><span class="typed"></span></div></div>`;
  return `<div class="mbk" id="${id}"><div class="modal" style="width:500px;top:130px"><div class="mh"><b>${T.sshTitle}</b>${ic('x','s14')}</div><div class="md">${T.sshSetup}</div>
   ${f('name',T.sshName,'','')}
   <div class="frow3">${f('user',T.sshUser,T.sshUserPh,'flex:1')}<span class="at">@</span>${f('host',T.sshHost,T.sshHostPh,'flex:1.4')}<span class="at">:</span>${f('port',T.sshPort,'22','width:56px')}</div>
   <div class="md" style="margin-top:12px">${T.sshAuthorize}</div><div class="kbox" id="${id}-key"><span>${key}</span>${ic('copy','s14')}</div>
   <div class="kfoot"><small>${T.sshKeyShared}</small><span class="lnk">${T.sshRotate}</span></div>
   <div class="kbox fp" id="${id}-fp" style="display:none"></div>
   <div class="mf"><span class="btn sm" id="${id}-scan">${T.sshScan}</span><span class="grow"></span><span class="btn sm">${T.cancel}</span><span class="btn sm pri" id="${id}-save">${T.sshSave}</span></div></div></div>`;
}
/* библиотека: коллекция с файлами и окно истории версий файла */
function libraryPanel(cur,colls){
  return `<div class="side"><div class="sh"><b>${T.railLibrary}</b><span class="ib">${ic('search')}</span></div>
   <div class="row1">${ic('brain')}<span class="t">${T.libMemory}</span>${ic('plus','s14')}</div><div class="row1">${ic('layers')}<span class="t">${T.libCollections}</span>${ic('plus','s14')}</div>
   ${colls.map(c=>`<div class="row1 sub ${c===cur?'on':''}"><span class="t">${c}</span></div>`).join('')}<div style="height:14px"></div><div class="row1">${ic('copy')}<span class="t">${T.libFiles}</span></div></div>`;
}
function collectionPage(id,{name,desc,files,colls}){
  return `<div class="scr" id="${id}"><div class="row">${rail('library')}${libraryPanel(name,colls)}<div class="main"><div class="tpage"><div class="in" style="max-width:740px">
   <div class="thd nb"><div><h1>${name} <span class="badge ol">${T.collOwner}</span></h1><div class="d">${desc}</div></div><div class="btns"><span class="btn sm">${ic('download','s14')}</span><span class="btn sm">${ic('share-2','s14')}</span></div></div><div class="hr"></div>
   <div class="cfh"><span>${T.collFiles}</span><span class="btn sm" id="${id}-up">${ic('upload','s14')}</span></div>
   <table class="ttbl cft"><tr><th>${T.collFile}</th><th>${T.collComment}</th><th>${T.collAccess}</th></tr>
   ${files.map(f=>`<tr id="${f.id||''}"><td><span class="fx doc">${f.name.split('.').pop().toUpperCase()}</span><b>${f.name}</b><span class="hist" ${f.id?`id="${f.id}-h"`:''}>${ic('history','s14')}</span></td><td class="m">${f.comment||''}</td><td><span class="badge">${ic('search','s12')}${T.collSearchable}</span></td></tr>`).join('')}</table></div></div></div></div>
   <div class="mbk" id="${id}-vh" style="display:none"></div></div>`;
}
function versionsDialog(id,{file,rows}){
  return `<div class="modal" style="width:560px;top:170px"><div class="mh"><span><b>${T.verHistory}</b> <span style="color:var(--mut)">${file}</span></span>${ic('x','s14')}</div>
   <div class="vh-top"><span class="sel" style="min-width:170px">${T.verAll}${ic('chevron-down','s14')}</span><span class="grow"></span><span class="btn sm" id="${id}-up">${ic('upload','s14')}${T.verUpload}</span>${ic('ellipsis-vertical','s14')}</div>
   <div class="md" style="margin:12px 0 4px">${T.last30}</div>
   ${rows.map(r=>`<div class="vrow ${r.cur?'cur':''}" id="${r.id||''}"><span class="av sm pg">ПГ</span><div class="gx"><b>${r.date}</b>${r.cur?` <span class="badge ok">${T.verCurrent}</span>`:''}<small>${r.who}</small></div>${ic('ellipsis-vertical','s14')}</div>`).join('')}</div>`;
}
/* коллекции агента: свои и предоставленные владельцем */
function agentCollections(id,{own=[],shared=[]}){
  return `<div class="acard" id="${id}"><div style="display:flex;justify-content:space-between;gap:16px"><div><h3>${T.navCollections}</h3><div class="d">${T.collHelp}</div></div><span class="btn sm">${ic('plus','s14')}${T.collCreate}</span></div>
   ${own.map(c=>`<div class="cnrow" id="${c.id}"><div class="top"><div class="gx"><b>${c.name}</b><small>${c.files}</small></div><span class="sel" style="min-width:150px">${c.access}${ic('chevron-down','s14')}</span>${ic('chevron-right','s14')}</div></div>`).join('')}
   ${shared.length?`<div class="legend" style="margin-top:14px">${T.sharedTitle}</div>`+shared.map(c=>`<div class="cnrow" id="${c.id}"><div class="top"><div class="gx"><b>${c.name}</b><small>${T.sharedByRO(c.by)}</small></div><span class="sel" style="min-width:150px">${c.access}${ic('chevron-down','s14')}</span></div></div>`).join(''):''}</div>`;
}
const listCard=(id,title,items)=>`<div class="acard" id="${id}"><h3>${title}</h3><div class="ilist">${items}</div></div>`;

/* ── настройки: каналы и согласие на сообщения агента по расписанию ── */
function channelsSettings(id,{agent,ini}){
  return `<div class="scr" id="${id}"><div class="row">${rail('settings')}${settingsPanel('channels')}<div class="main"><div class="spage"><div class="in">
   <h1>${T.setChannels}</h1><h2>${T.chTitle}</h2><div class="d">${T.chDesc}</div><hr>
   <div class="srow"><span class="tgl">${ic('send','s14')}</span><div class="gx"><b>Telegram</b><small>${T.chTgHelp}</small></div><span class="badge ok">${T.chActive}</span></div>
   <h2 id="${id}-h">${T.dmTitle}</h2><div class="d">${T.dmDesc}</div><hr>
   <div class="srow" id="${id}-row">${AV[agent]?.img?agentAv(agent,'ctv'):`<span class="av sm tone1" style="width:34px;height:34px">${ini}</span>`}<div class="gx"><b>${agent}</b><small>Telegram</small></div>
    <span class="btn" id="${id}-allow">${T.dmAllow}</span><span class="btn" id="${id}-withdraw" style="display:none">${T.dmWithdraw}</span></div>
   </div></div></div></div></div>`;
}

/* ── браузер с сайтом агента и ControlTower ── */
function browser(id,host,layers){
  return `<div class="scr" id="${id}"><div class="bwin"><div class="bbar"><div class="dots"><i></i><i></i><i></i></div>${ic('arrow-left','s18')}${ic('rotate-cw','s18')}
   <div class="url">${ic('lock','s14')}${host}</div>${ic('ellipsis','s18')}</div><div class="vp">${layers}</div></div></div>`;
}
function ctAgents(id,rows){
  const r=([ini,tone,name,owner,budget,last,hl])=>`<tr class="${hl?'hl':''}" ${hl?`id="${hl}"`:''}><td>${AV[name]?.img?agentAv(name,'ctv'):`<span class="agv ${tone}">${ini}</span>`}<b style="font-weight:500">${name}</b><span class="cb ok" style="margin-left:8px">${T.ctActive}</span></td>
   <td>${owner}<small>Служба развития</small></td><td>${budget}</td><td>${last}</td></tr>`;
  return `<div class="scr" id="${id}"><div class="ct"><div class="cside"><div class="ttl"><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEcAAABHCAYAAABVsFofAAAWfmNhQlgAABZ+anVtYgAAAB5qdW1kYzJwYQARABCAAACqADibcQNjMnBhAAAAFlhqdW1iAAAAR2p1bWRjMm1hABEAEIAAAKoAOJtxA3VybjpjMnBhOjFjZTIwZWYzLTgxYmQtNDIwNi1iZjI1LTA0Y2UyOTcxNzIzNwAAAAOTanVtYgAAAClqdW1kYzJhcwARABCAAACqADibcQNjMnBhLmFzc2VydGlvbnMAAAAAuGp1bWIAAABEanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5pbmdyZWRpZW50LnYzAAAAABhjMnNov+nW8KNFmzG4m9OUsokRxgAAAGxjYm9yo2lkYzpmb3JtYXRpaW1hZ2UvcG5namluc3RhbmNlSUR4LHhtcDppaWQ6Y2Y4NTFjNmQtN2ZiMC00M2JiLWE1NDUtNzM0ZWQzZDBhN2FkbHJlbGF0aW9uc2hpcGhwYXJlbnRPZgAAAeJqdW1iAAAAQWp1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuYWN0aW9ucy52MgAAAAAYYzJzaAfrWSK75spt5rk9IkmbDBEAAAGZY2JvcqJnYWN0aW9uc4KiZmFjdGlvbmtjMnBhLm9wZW5lZGpwYXJhbWV0ZXJzoWtpbmdyZWRpZW50c4GiY3VybHgtc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzZGhhc2hYINBL0jZ/EPhSTAPRc2LVXH8LnVVChc3CT4nDkN1OVxx2pGZhY3Rpb254HWNvbS5hbnRocm9waWMuY2xhdWRlLnByb3ZpZGVkanBhcmFtZXRlcnOheB9jb20uYW50aHJvcGljLm9yaWdpbi1jb25maWRlbmNlZ3Vua25vd25rZGVzY3JpcHRpb254ZkNsYXVkZSBwcm92aWRlZCB0aGlzIGZpbGUgYXQgdGhlIHJlcXVlc3Qgb2YgYSB1c2VyIGFuZCBtYXkgaGF2ZSBjcmVhdGVkIG9yIG1vZGlmaWVkIHRoZSBmaWxlIGNvbnRlbnRzLm1zb2Z0d2FyZUFnZW50oWRuYW1lZkNsYXVkZXJhbGxBY3Rpb25zSW5jbHVkZWT1AAAAyGp1bWIAAABAanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5oYXNoLmRhdGEAAAAAGGMyc2hlOm7fpdj6D79+TLC2/3NaAAAAgGNib3KlY2FsZ2ZzaGEyNTZjcGFkTQAAAAAAAAAAAAAAAABkaGFzaFggcOlWVxQc8KdGn+hVTrSy0oGVG+1cL/+F1vl9e4I8PvRkbmFtZW5qdW1iZiBtYW5pZmVzdGpleGNsdXNpb25zgaJlc3RhcnQYIWZsZW5ndGgZFooAAAI+anVtYgAAACdqdW1kYzJjbAARABCAAACqADibcQNjMnBhLmNsYWltLnYyAAAAAg9jYm9ypWNhbGdmc2hhMjU2aXNpZ25hdHVyZXhNc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYToxY2UyMGVmMy04MWJkLTQyMDYtYmYyNS0wNGNlMjk3MTcyMzcvYzJwYS5zaWduYXR1cmVqaW5zdGFuY2VJRHgseG1wOmlpZDphYWJkZjg5OC00ZTgxLTQzOTItYTg0Yi1lMmFhM2Q4Y2QyNWJyY3JlYXRlZF9hc3NlcnRpb25zg6JjdXJseC1zZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNkaGFzaFgg0EvSNn8Q+FJMA9FzYtVcfwudVUKFzcJPicOQ3U5XHHaiY3VybHgqc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5hY3Rpb25zLnYyZGhhc2hYIBfuLZD11Iqq5q9A5vD4uPNICaqLl8KdhxCNeA2zc0YsomN1cmx4KXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaGFzaC5kYXRhZGhhc2hYIK+YamT8FS0uTzURRAO1hSy8iyPwUIZFiNlaO3lVtpb7dGNsYWltX2dlbmVyYXRvcl9pbmZvo2RuYW1lb0FudGhyb3BpYyBGaWxlc2d2ZXJzaW9uZTEuMC4wa3NwZWNWZXJzaW9uZTIuNC4wAAAQOGp1bWIAAAAoanVtZGMyY3MAEQAQgAAAqgA4m3EDYzJwYS5zaWduYXR1cmUAAAAQCGNib3LShFkCEqIBJhghWQIKMIICBjCCAY2gAwIBAgIUQOWgCu7COdC+uIP6BkIFPWdVEwAwCgYIKoZIzj0EAwMwSTEXMBUGA1UEChMOQW50aHJvcGljLCBQQkMxLjAsBgNVBAMTJUFudGhyb3BpYyBDb250ZW50IENyZWRlbnRpYWxzIFJvb3QgQ0EwHhcNMjYwODA3MTg0MzU2WhcNMjgwODA2MTk0MzU2WjBEMRcwFQYDVQQKEw5BbnRocm9waWMsIFBCQzEpMCcGA1UEAxMgQW50aHJvcGljIENsYXVkZSBDb250ZW50IFNpZ25pbmcwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAASYegpry1AYBRTVNL1CpTlbROnY3dey+UrsF9C3phYrATN3ZHf93Mo8RQN0KOUuOn19P4oWNFWe5n2/She9N7eTo1gwVjAOBgNVHQ8BAf8EBAMCB4AwFQYDVR0lBA4wDAYKKwYBBAGD6F4CATAMBgNVHRMBAf8EAjAAMB8GA1UdIwQYMBaAFM5R4gSBTmRbI/jjxM+aPpzB11zCMAoGCCqGSM49BAMDA2cAMGQCMDFzHRSeAXrSy1WOzkbhPZ6Km2wGTmZ/2gK18k8BQGXyqz88Rdrz6CTX9flAnYNVxgIwcF9c3fVhqmJKpi+UhasNUMko69cyX6STPfta3Q8EjyzDjzoyrol46FP6VFHhvUcJoWNwYWRZDZ4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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" alt="">${T.ctApp}</div>
   <div class="cg">${T.ctGroupUsers}</div><div class="ci">${ic('users')}${T.ctUsers}</div><div class="ci">${ic('building-2')}${T.ctTeams}</div><div class="ci">${ic('bot')}${T.ctAppsAgents}</div>
   <div class="cg">${T.ctGroupMon}</div><div class="ci on">${ic('radio-tower')}${T.ctTitle}</div><div class="ci">${ic('chart-column')}${T.ctAnalytics}</div>
   <div class="cg" style="margin-top:8px">${T.ctGroupLlm}</div><div class="ci">${ic('cpu')}${T.ctModels}</div><div class="ci">${ic('shield-check')}${T.ctGuardrails}</div></div>
   <div class="cmain"><div class="ctop"><div class="ctabs"><span class="on">${T.ctAdmin}</span><span>${T.ctUserDash}</span></div><span class="av sm pg">ПГ</span></div>
   <div class="cbody"><h2>${T.ctTitle}</h2><div class="sub">${T.ctSubtitle}</div>
    <div class="cf"><span class="chip on">${T.ctAll} · ${rows.length}</span><span class="chip">${T.ctActive} · ${rows.length}</span><span class="chip">${T.ctAttention} · 0</span><span class="srch">${ic('search','s14')}${T.ctSearch}</span></div>
    <table><tr><th>${T.ctAgent}</th><th>${T.ctOwner}</th><th>${T.ctBudget}</th><th>${T.ctLastRun}</th></tr>${rows.map(r).join('')}</table></div></div></div></div>`;
}

/* ── iPhone с Telegram (поверх рамки, не внутри окна) ── */
function phone({title,ini,tone,msgs,time='09:00'}){
  return `<div id="phone"><div class="scrn"><div class="isl"></div><div class="sbar"><span>${time}</span><span>5G</span></div>
   <div class="gl back">‹<i>4</i></div><div class="gl ttl"><b>${title}</b><small>бот</small></div><div class="ava ${tone}">${ini}</div>
   <div class="tbody">${msgs}</div>
   <div class="tin"><span class="menu">☰ Меню</span><span class="c">${ic('paperclip')}</span><span class="f">Сообщение</span><span class="c">${ic('mic')}</span></div></div></div>`;
}

/* ── задания: список и карточка задания ── */
function tasksPanel(jobs,cur){
  return `<div class="side"><div class="sh"><b>${T.tasksTitle}</b></div><div class="btn-pri">${T.taskNew}</div>
   <div class="grp">${T.taskGroupUpcoming}</div>${jobs.map(j=>`<div class="row1 ${j.id===cur?'on':''}"><span class="st"><i></i></span><span class="t">${j.name}</span><span class="r">${j.next}</span></div>`).join('')}</div>`;
}
function tasksList(id,jobs,hl){
  return `<div class="scr" id="${id}"><div class="row">${rail('tasks')}${tasksPanel(jobs)}<div class="main"><div class="tpage"><div class="in">
   <div class="thd nb"><div><h1>${T.tasksTitle}</h1><div class="d">${T.tasksDescription}</div></div><span class="btn pri">${ic('plus','s14')}${T.taskNew}</span></div><div class="hr"></div>
   <div class="tflt"><span class="on">${T.taskAll} <span class="badge">${jobs.length}</span></span><span>${T.taskGroupUpcoming} <span class="badge">${jobs.length}</span></span></div>
   <div class="tsrch"><span class="srch">${ic('search','s14')}${T.taskSearch}</span><span class="sel">${T.taskAllAgents}${ic('chevron-down','s14')}</span><span class="sel">${T.taskAnyCadence}${ic('chevron-down','s14')}</span></div>
   <div class="tgrp">${ic('calendar-clock')}<b>${T.taskGroupUpcoming}</b><span class="badge">${jobs.length}</span></div>
   <table class="ttbl"><tr><th>${T.taskColJob}</th><th>${T.taskColRuns}</th></tr>
   ${jobs.map(j=>`<tr id="${j.id===hl?`${id}-hl`:''}"><td><b>${j.name}</b><small>${j.agent} · ${j.sched}</small></td><td><b>${j.next}</b><small>${j.last?`<i class="dot"></i>${j.last}`:T.taskNotRunYet}</small></td></tr>`).join('')}</table></div></div></div></div></div>`;
}
/* карточка задания: status active|paused, last - строка последнего запуска (html) */
function taskDetail(id,{name,agent,sched,next,instr,jobs,cur,status='active',fresh=true,last}){
  const st=status==='paused'?`<span class="badge warn">${T.taskPaused}</span>`:`<span class="badge ok">${T.taskActive}</span>`;
  return `<div class="scr" id="${id}"><div class="row">${rail('tasks')}${tasksPanel(jobs,cur)}<div class="main"><div class="tpage"><div class="in">
   <span class="back">${ic('arrow-left','s14')}${T.tasksBack}</span>
   <div class="thd nb"><h1 class="one">${name}</h1>
    <div class="btns"><span class="btn sm" id="${id}-run">${ic('play','s14')}${T.runNow}</span><span class="btn sm">${ic('pencil','s14')}${T.edit}</span><span class="btn sm">${ic(status==='paused'?'play':'pause','s14')}</span><span class="btn sm">${ic('ellipsis','s14')}</span></div></div>
   <div class="tbadges"><span class="badge">${T.taskTypeRoutine}</span>${st}</div>
   <div class="tagent">${ic('bot','s14')}${agent}</div>
   <div class="d" style="margin-top:14px">${T.taskRunNowHelp}</div>
   <dl class="tfacts" id="${id}-facts"><dt>${T.taskNextRun}</dt><dd><b>${status==='paused'?T.taskPaused:next}</b> <span>Europe/Moscow</span></dd><dt>${T.taskRepeats}</dt><dd>${sched}</dd>
    ${fresh?`<dt>${T.taskEachRun}</dt><dd>${T.taskFresh}</dd>`:''}<dt>${T.taskSafeguards}</dt><dd>${T.taskSafeguardsSummary}</dd><dt>${T.taskLatestRun}</dt><dd id="${id}-last">${last||T.taskNoRuns}</dd></dl>
   <h2 class="th2">${T.taskInstructions}</h2><div class="tinstr" id="${id}-instr">${instr}</div></div></div></div></div></div>`;
}

/* ── Код: список сессий, сессия, карточка подтверждения записи, рабочая панель (эталоны: ref/stand/code-*.png и
   notes/code-demo-20261116/shots, стенд e8a84f9e9a). Содержимое передаёт ролик; длительности форматирует Intl, как продукт. ── */
const secs=s=>{const f=(u,v,d)=>new Intl.NumberFormat('ru-RU',{style:'unit',unit:u,maximumFractionDigits:d,minimumFractionDigits:d}).format(v);return s>=60?`${f('minute',Math.floor(s/60),0)} ${f('second',s%60,1)}`:f('second',s,1);};
/* groups: [[подпись, [{t, id, on, dot:'warn'|'un', pr:true}], id группы?]] */
function codeSidebar(groups,{head=''}={}){
  const r=s=>`<div class="crow ${s.on?'on':''}" ${s.id?`id="${s.id}"`:''}><span class="t">${s.t}</span><span class="rr">${s.pr?ic('git-pull-request','s14 prg'):''}${s.dot?`<i class="cdot ${s.dot}"></i>`:''}</span></div>`;
  return `<div class="side cside2"><div class="sh"><b>${T.railCode}</b><span class="ib">${ic('search')}</span></div>
   <div class="cnew">${ic('plus','s14')}${T.codeNewSession}</div>
   <div class="csrch"><span class="in">${ic('search','s14')}${T.codeSearch}</span>${ic('list-filter','s14')}${ic('arrow-up-down','s14')}</div>${head}
   ${groups.map(([g,rows,gid])=>`<div class="cgw" ${gid?`id="${gid}"`:''}><div class="cgrp">${g}</div>${rows.map(r).join('')}</div>`).join('')}</div>`;
}
/* фильтр списка по проекту: строка проекта, управляющая беседа ассистента проекта, «Новая беседа» */
const codeProjectHead=({name,color,conv,id='',on=true})=>`<div class="cprj"><span style="color:${color}">${ic('briefcase','s14')}</span><span class="t">${name}</span>${ic('settings','s14')}${ic('x','s14')}</div>
   <div class="crow ${on?'on':''} cconv" ${id?`id="${id}"`:''}>${ic('bot','s14')}<span class="t">${conv}</span></div><div class="cnewc">${ic('bot','s14')}${T.codeNewConv}</div>`;
/* сообщения сессии: ответ агента, строка активности, сообщение человека */
const cAsst=(id,html,logo=openai())=>`<div class="ca" id="${id}"><span class="lg">${logo}</span><div class="tx" id="${id}-b">${html}</div></div>`;
const cAct=(id,{icon='check',label,sum='',s=0,err=''})=>`<div class="cact" id="${id}">${ic(icon,'s14')}<span class="lb">${label}</span><span class="sm">${sum}</span>${err?`<span class="er">${err}</span>`:''}<span class="du">${secs(s)}</span>${ic('chevron-right','s14')}</div>`;
/* сообщение человека: att - html вложений над пузырём (картинка, цитата строк изменений) */
const cUser=(id,html,{att='',av={ini:'ПГ',cls:'pg'}}={})=>`<div class="cu" id="${id}"><div class="cuc">${att}<div class="bub">${html}</div></div><span class="av sm ${av.cls}">${av.ini}</span></div>`;
const cImg=(img)=>`<div class="cimg" style="background-image:url(${img})"></div>`;
/* цитата строк из «Изменений» в запросе: источник, файл:строки, блок diff */
const cQuote=({src,loc,line})=>`<div class="cq"><div>${src}</div><div>${loc}</div><div class="cqd"><div class="h">diff</div><div class="l"><span>+</span>${line}</div></div></div>`;
/* вложение в поле ввода: миниатюра, имя, тип и размер */
const cAttach=(id,{name,meta,img})=>`<div class="catt" id="${id}"><span class="th" style="background-image:url(${img})"></span><div><b>${name}</b><small>${ic('shield','s12')}${meta}</small></div>${ic('x','s14')}</div>`;
/* карточка «Вызов …»: запись во внешнюю систему ждёт решения человека; args - [[ключ, значение]], once - есть кнопка «Разрешить» */
function codeApproval(id,{op,conn,desc,args=null,once=false}){
  return `<div class="capr" id="${id}"><div class="hd">${ic('shield','s14')}<b>${T.apCall(op)}</b><span class="eff">${T.apWrite}</span></div>
   <div class="ln">${conn}</div><div class="ln">${desc}</div>${args?`<div class="kv">${args.map(([k,v])=>`<span>${k}</span><span>${v}</span>`).join('')}</div>`:`<div class="ln sm">${T.apNoArgs}</div>`}
   <div class="det">${T.apDetails}${ic('chevron-down','s14')}</div>
   <div class="bt" id="${id}-bt">${once?`<span class="ok">${ic('check','s14')}${T.apApprove}</span><span class="ol" id="${id}-ok">${ic('check-check','s14')}${T.apAllowChat}</span>`:`<span class="ok" id="${id}-ok">${ic('check-check','s14')}${T.apAllowChat}</span>`}<span class="no">${ic('x','s14')}${T.apDeny}</span></div>
   <div class="st" id="${id}-st" style="display:none"><span class="badge ok">${ic('check-check','s12')}${T.apAllowedChat}</span></div></div>`;
}
/* подвал сессии: среда, ветка, PR, расход, заполнение контекста, разрешения, наблюдение за PR, предпросмотр */
function codeFooter(id,{branch,bill,ctx,grants=0,pr=0}){
  return `<div class="cfoot" id="${id}-foot"><span>${ic('cloud','s14')}${T.codeCloud}</span><span class="mono">${ic('git-branch','s14')}${branch}</span>${pr?`<span class="prc" id="${id}-pr">${ic('git-pull-request','s12')}${T.codePrNum(pr)}</span>`:''}${bill?`<span id="${id}-bill">${bill}</span>`:''}
   <span class="ctx"><i><b style="width:${ctx}%"></b></i>${T.codeCtx(ctx)}</span><span id="${id}-grants" ${grants?'':'style="display:none"'}>${ic('shield-check','s14')}${T.codeGrants(Math.max(grants,1))}</span>
   <span id="${id}-watch">${ic('eye','s14')}${T.codePrWatch}</span><span id="${id}-prev">${ic('external-link','s14')}${T.codePreview}</span></div>`;
}
/* сессия Code: project [имя, цвет значка], model [логотип, название], status 'waiting'|'working', att - вложение в поле ввода,
   panel - html рабочей панели справа */
function codeScreen(id,{groups,head='',project,title,msgs,model,branch,bill,ctx,grants=0,pr=0,waiting=false,status=null,att='',panel=''}){
  if(waiting)status='waiting';
  return `<div class="scr cscr ${panel?'wp':''}" id="${id}"><div class="row">${rail('code')}${codeSidebar(groups,{head})}
   <div class="main"><div class="ctop"><div class="crumb2"><span style="color:${project[1]}">${ic('briefcase','s14')}</span><span>${project[0]}</span><span>/</span><b>${title}</b></div>
    <div class="rt"><span class="wchip" id="${id}-wait" ${status==='waiting'?'':'style="display:none"'}>${T.codeWaiting}</span><span class="wchip run" id="${id}-run" ${status==='working'?'':'style="display:none"'}>${T.codeWorkingNow}</span>${ic('panel-right','s18')}${ic('ellipsis','s18')}</div></div>
   <div class="cth"><div class="cmsgs" id="${id}-msgs">${msgs}</div></div>
   <div class="ccmp composer">${att}<div class="cmp-text"><span class="ph">${T.codePlaceholder}</span><span class="typed"></span></div>
    <div class="cbar">${ic('paperclip','s18')}<span class="mchip"><span class="lgm">${model[0]}</span>${model[1]} · ${T.codeEffortAuto}${ic('chevron-down','s14')}</span>
     <span class="acc">${ic('shield','s14')}${T.codeFullAccess}</span>${ic('chevron-down','s14')}<span class="grow"></span><span class="send">${ic('arrow-up','s14')}</span></div></div>
   ${codeFooter(id,{branch,bill,ctx,grants,pr})}</div>${panel}</div></div>`;
}
/* страница проекта в «Коде» (эталон notes/code-demo-20261116/shots/team/t01, t06): шапка с репозиторием, веткой и доступом,
   список сессий проекта. rows: [{t, sub (ветка), logo (html), ago, pr, done, dot, you, id}]; первая строка без sub - беседа ассистента */
function codeProjectPage(id,{groups,head='',name,color,repo,branch,shared=false,rows}){
  const r=s=>`<div class="cpr" ${s.id?`id="${s.id}"`:''}><span class="lg">${s.logo}</span><div class="tt"><div class="t">${s.t}</div>${s.sub?`<small>${s.you?`<span>${ic('user','s12')}${T.codeYou}</span>`:''}<span>${ic('git-branch','s12')}${s.sub}</span></small>`:''}</div>
   <div class="mt">${s.ago?`<small>${s.ago}</small>`:''}${s.pr||s.done?`<div>${s.pr?`<span class="pr">${ic('git-pull-request','s12')}${T.codePrNum(s.pr)}</span>`:''}${s.done?`<span class="dn">${T.codeRowDone}</span>`:''}</div>`:''}</div><span class="dt">${s.dot?'<i class="cdot un"></i>':''}</span></div>`;
  return `<div class="scr cscr" id="${id}"><div class="row">${rail('code')}${codeSidebar(groups,{head})}
   <div class="main"><div class="cpp"><div class="cph"><div class="nm"><span style="color:${color}">${ic('briefcase','s20')}</span><b>${name}</b></div>
    <div class="meta"><span class="repo">${ic('folder-git-2','s14')}${repo}</span><span class="mono">${ic('git-branch','s14')}${branch}</span>${shared?`<span class="sh" id="${id}-shared">${ic('users','s14')}${T.codeProjShared}</span>`:''}</div>
    <div class="ico">${['square-kanban','library','calendar-clock','archive','settings'].map(i=>ic(i,'s16')).join('')}</div></div>
   <div class="cps"><span>${T.codeProjSessions}</span><span class="nc">${ic('bot','s14')}${T.codeNewConv}</span></div><div class="cprs" id="${id}-rows">${rows.map(r).join('')}</div></div></div></div></div>`;
}
/* рабочая панель сессии: вкладки и тело выбранной вкладки (codeBrowserBody, codeChangesBody, codeDesktopBody) */
function codePanel(id,{tab='browser',body}){
  const tabs=[['files','folder',T.codeTabFiles],['browser','globe',T.codeTabBrowser],['desktop','monitor',T.codeTabDesktop],['changes','git-compare',T.codeTabChanges],['terminal','square-terminal',T.codeTabTerminal],['services','server',T.codeTabServices]];
  return `<div class="wpanel" id="${id}"><div class="wtop">${ic('crosshair','s14')}${ic('maximize-2','s14')}${ic('ellipsis','s14')}${ic('x','s14')}</div>
   <div class="wtabs">${tabs.map(([k,i,l])=>`<span class="${k===tab?'on':''}" id="${id}-t-${k}">${ic(i,'s14')}${l}</span>`).join('')}</div>${body}</div>`;
}
/* браузер облачной среды; page - картинка страницы, снятая со стенда; shot=false прячет «Прикрепить снимок» */
const codeBrowserBody=(id,{title,url,page,shot=true})=>`<div class="wbody" id="${id}-browser"><div class="btab"><span class="pt">${ic('globe','s12')}<span>${title}</span>${ic('x','s12')}</span>${ic('plus','s14')}</div>
    <div class="burl">${ic('arrow-left','s14')}${ic('arrow-right','s14')}${ic('rotate-cw','s14')}<span class="u">${ic('globe','s14')}${url}</span><span class="op">${ic('play','s12')}${T.codeOpenUrl}</span></div>
    <div class="bact"><span class="take" id="${id}-take">${T.codeTake}</span><span class="give" id="${id}-give" style="display:none">${T.codeGiveBack}</span>${shot?`<span class="shot">${ic('camera','s14')}${T.codeAttachShot}</span>`:''}<span class="ann" id="${id}-ann">${T.codeAnnotate}</span></div>
    <div class="bvp" id="${id}-vp"><img src="${page}" alt="" id="${id}-img"></div></div>`;
/* «Изменения»: режимы, заметки к изменениям, дерево файлов, построчный diff [[номер, слева, справа, изменена?]] (выбор строки - класс sel), комментарий к строке */
function codeChangesBody(id,{file,folder,rows,note}){
  return `<div class="wbody cchg" id="${id}-changes"><div class="cmodes"><span class="seg2"><span class="on">${T.codeGitWorking}</span><span>${T.codeGitCompare}</span><span>${T.codeReviewCommit}</span><span>${T.codeReviewAfterTurn}</span></span><span class="rf">${ic('refresh-cw','s14')}${T.codeGitRefresh}</span></div>
   <div class="cnotes" id="${id}-notes" style="display:none"><div class="nh">${T.codeReviewNotes} <span class="badge">1</span>${ic('chevron-down','s14')}</div><div class="nf">${folder}/${file}${ic('x','s14')}</div><div class="ns">${T.codeGitWorking}</div><div class="nt">${note}</div><span class="ap" id="${id}-ap">${T.codeReviewAdd(1)}</span></div>
   <div class="nh">${T.codeGitFile} <span class="badge">1</span></div><div class="ftree"><div>${ic('folder','s14')}${folder}</div><div class="f">${ic('file-code','s14')}${file}<span>M</span></div></div>
   <div class="cdiff">${rows.map(([n,a,b,ch],i)=>`<div class="dr ${ch?'ch':''}" id="${id}-r${i}"><span class="n">${n}</span><code>${a}</code><span class="n">${n}</span><code>${b}</code></div>`).join('')}</div>
   <div class="crev" id="${id}-rev"><div class="qq"><span class="btn sm">${T.codeGitQuote}</span></div><label>${T.codeReviewComment}</label><div class="ta" id="${id}-ta"><span class="typed"></span></div><div class="an" id="${id}-an">${T.codeReviewAddNote(0,20)}</div></div></div>`;
}
/* «Рабочий стол»: кнопка управления, «Вписать / Реальный размер», трансляция экрана облачной среды (кадр со стенда);
   patch - участки кадра [x, y, w, h, цвет] в долях, закрывающие служебные окна браузера трансляции; anchors - [id, x, y, w, h] для курсора и подсветки */
function codeDesktopBody(id,{frames,patch=[],anchors=[]}){
  return `<div class="wbody cdsk" id="${id}-desktop"><div class="dbar"><span class="dbtn" id="${id}-stop">${T.codeDeskStop}</span><span class="dbtn" id="${id}-take" style="display:none">${T.codeDeskTake}</span><span class="dbtn ol" id="${id}-rel" style="display:none">${T.codeDeskRelease}</span>
   <span class="seg2"><span class="on">${T.codeDeskFit}</span><span>${T.codeDeskActual}</span></span></div>
   <div class="dview">${frames.map(([fid,src])=>`<div class="dfr" id="${fid}"><img src="${src}" alt="">${patch.map(([x,y,w,h,c])=>`<i style="left:${x*100}%;top:${y*100}%;width:${w*100}%;height:${h*100}%;background:${c}"></i>`).join('')}</div>`).join('')}
   ${anchors.map(([aid,x,y,w,h])=>`<b class="danc" id="${aid}" style="left:${x*100}%;top:${y*100}%;width:${w*100}%;height:${h*100}%"></b>`).join('')}</div></div>`;
}
