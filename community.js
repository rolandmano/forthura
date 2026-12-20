'use strict';
(()=>{
  const endpoint=new URL($('meta[name="forthura-api"]').content.replace(/\/$/, '')+'/',location.href);
  const projectUrl=$('meta[name="forthura-supabase-url"]').content.trim();
  const publishableKey=$('meta[name="forthura-supabase-key"]').content.trim();
  const supabase=location.protocol==='https:'&&projectUrl&&publishableKey ? new URL('/rest/v1/rpc/',projectUrl) : null;
  const counter=$('#online-count'), dialog=$('#comments-dialog'), form=$('#comments-form');
  const comics=$('#comics'), readerCount=$('#issue-readers');
  const name=$('#comment-name'), message=$('#comment-message'), send=$('#comment-send');
  const feedback=$('#comment-feedback'), status=$('#comments-status');
  const list=$('#comment-list'), more=$('#comments-more');
  const dateFormat=new Intl.DateTimeFormat('hu-HU',{dateStyle:'medium',timeStyle:'short'});
  const numberFormat=new Intl.NumberFormat('hu-HU');
  const storageKey='forthura.visitor';
  const pendingPrefix='forthura.pending-read.';
  const pendingReads=new Set(), reportingReads=new Set(), reportedReads=new Set();
  const id=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),byte=>byte.toString(16).padStart(2,'0')).join('');
  let visitor=id(), heartbeatPending=false, thread, submission, sending=false;

  function visitorId(){
    try{
      const saved=localStorage.getItem(storageKey);
      if(/^[a-f0-9]{32}$/.test(saved))visitor=saved;
      else localStorage.setItem(storageKey,visitor);
    }catch{}
    return visitor;
  }

  const localRoutes={
    presence:data=>['presence',data],
    comments:({issue,before})=>[`comments/${issue}`+(before?`?before=${before}`:'')],
    add_comment:({issue,...data})=>[`comments/${issue}`,data],
    readers:({issue})=>[`readers/${issue}`],
    mark_read:({issue,...data})=>[`readers/${issue}`,data]
  };

  async function api(resource, data){
    const options={signal:AbortSignal.timeout(10000)};
    let url, body;
    if(supabase){
      url=new URL(`forthura_${resource}`,supabase);
      body=Object.fromEntries(Object.entries(data).map(([key,value])=>[`p_${key}`,value]));
      options.headers={apikey:publishableKey};
    }else{
      const [path,payload]=localRoutes[resource](data);
      url=new URL(path,endpoint);
      body=payload;
    }
    if(!['http:','https:'].includes(url.protocol))throw new Error('API unavailable');
    if(body){
      options.method='POST';
      options.headers={...options.headers,'Content-Type':'application/json'};
      options.body=JSON.stringify(body);
    }
    const response=await fetch(url,options);
    if(!response.ok)throw Object.assign(new Error('API request failed'),{status:response.status});
    return response.json();
  }

  async function heartbeat(){
    if(document.hidden||heartbeatPending)return;
    heartbeatPending=true;
    try{
      const {count}=await api('presence',{visitor:visitorId()});
      counter.textContent=`Online: ${numberFormat.format(count)}`;
      counter.dataset.online='';
      pendingReads.forEach(reportRead);
    }catch{
      counter.textContent='Online: –';
      delete counter.dataset.online;
    }finally{
      heartbeatPending=false;
    }
  }
  document.addEventListener('visibilitychange',heartbeat);
  window.addEventListener('online',heartbeat);
  setInterval(heartbeat,30000);
  heartbeat();

  let countRequest=0;
  const showReaderCount=count=>{
    readerCount.textContent=`Elolvasták: ${count===null?'–':numberFormat.format(count)}`;
  };
  async function loadReaderCount(){
    const issue=comics.dataset.issue, request=++countRequest;
    showReaderCount(null);
    if(!issue||issue==='shelf')return;
    try{
      const {count}=await api('readers',{issue});
      if(request===countRequest)showReaderCount(count);
    }catch{}
  }

  async function reportRead(issue){
    if(reportingReads.has(issue)||reportedReads.has(issue))return;
    reportingReads.add(issue);
    try{
      const {count}=await api('mark_read',{issue,visitor:visitorId()});
      pendingReads.delete(issue);
      reportedReads.add(issue);
      try{localStorage.removeItem(pendingPrefix+issue)}catch{}
      if(comics.dataset.issue===issue){
        countRequest++;
        showReaderCount(count);
      }
    }catch{
      // Egy sikertelen kérés a következő online jelzésnél újrapróbálható.
    }finally{
      reportingReads.delete(issue);
    }
  }

  try{
    for(const link of all('.issues a')){
      const issue=link.hash.split('/')[1];
      if(localStorage.getItem(pendingPrefix+issue))pendingReads.add(issue);
    }
  }catch{}
  document.addEventListener('forthura:issue-completed',event=>{
    const issue=event.detail;
    if(reportedReads.has(issue))return;
    pendingReads.add(issue);
    try{localStorage.setItem(pendingPrefix+issue,'1')}catch{}
    reportRead(issue);
  });
  window.addEventListener('hashchange',loadReaderCount);
  loadReaderCount();

  function addComment(comment, first=false){
    if(!Number.isSafeInteger(comment.id)||list.querySelector(`[data-comment="${comment.id}"]`))return;
    const item=document.createElement('li'), byline=document.createElement('div');
    const author=document.createElement('strong'), time=document.createElement('time'), text=document.createElement('p');
    item.dataset.comment=comment.id;
    byline.className='comment-byline';
    author.textContent=comment.name;
    time.dateTime=new Date(comment.createdAt).toISOString();
    time.textContent=dateFormat.format(comment.createdAt);
    text.textContent=comment.message;
    byline.append(author,time);
    item.append(byline,text);
    if(first)list.prepend(item);
    else list.append(item);
  }

  async function loadComments(current){
    more.disabled=true;
    status.textContent='Hozzászólások betöltése…';
    try{
      const {comments,before}=await api('comments',{issue:current.issue,before:current.before});
      if(current!==thread||!dialog.open)return;
      comments.forEach(comment=>addComment(comment));
      current.before=before;
      status.textContent=list.childElementCount?'':'Még nincs hozzászólás.';
      more.textContent='Régebbi hozzászólások';
      more.hidden=before===null;
    }catch{
      if(current!==thread||!dialog.open)return;
      status.textContent='A hozzászólások most nem tölthetők be.';
      more.textContent='Újrapróbálás';
      more.hidden=false;
    }finally{
      if(current===thread)more.disabled=false;
    }
  }

  all('[data-open-comments]').forEach(button=>button.onclick=()=>{
    const issue=comics.dataset.issue;
    if(!issue||issue==='shelf'||dialog.open)return;
    if(thread?.issue!==issue){
      form.reset();
      submission=null;
    }
    thread={issue,before:null};
    $('#comments-issue').textContent=$('.comic-bar h2').textContent;
    list.replaceChildren();
    more.hidden=feedback.hidden=true;
    dialog.showModal();
    dialog.scrollTop=0;
    loadComments(thread);
  });
  $('#comments-close').onclick=()=>dialog.close();
  dialog.addEventListener('keydown',event=>event.stopPropagation());
  window.addEventListener('hashchange',()=>{if(dialog.open)dialog.close()});
  more.onclick=()=>loadComments(thread);

  form.onsubmit=async event=>{
    event.preventDefault();
    if(sending)return;
    const author=name.value.trim(), text=message.value.trim(), issue=thread.issue;
    const emptyField=!author?name:!text?message:null;
    if(emptyField){
      feedback.textContent='Add meg a neved és az üzeneted.';
      feedback.hidden=false;
      emptyField.focus();
      return;
    }
    if(!submission||submission.issue!==issue||submission.name!==author||submission.message!==text){
      submission={token:id(),visitor:visitorId(),issue,name:author,message:text};
    }
    sending=send.disabled=true;
    feedback.hidden=false;
    feedback.textContent='Küldés…';
    try{
      const {comment}=await api('add_comment',submission);
      if(thread.issue!==issue)return;
      if(name.value.trim()===author&&message.value.trim()===text)message.value='';
      submission=null;
      addComment(comment,true);
      if(status.textContent==='Még nincs hozzászólás.')status.textContent='';
      feedback.textContent='A hozzászólásod megjelent.';
      feedback.hidden=false;
    }catch(error){
      if(thread.issue===issue){
        feedback.textContent=error.status===429?'Várj egy kicsit, mielőtt újra küldesz.':'Az üzenetet nem sikerült elküldeni. Próbáld újra.';
        feedback.hidden=false;
      }
    }finally{
      sending=send.disabled=false;
    }
  };
})();
