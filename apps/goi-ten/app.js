import {
  STORAGE_VERSION,
  buildGroups,
  createHistoryEntry,
  makeStudents,
  parseSimpleCsv,
  pickStudent,
  restoreState,
  selectableStudents,
  wheelTargetAngle
} from './logic.mjs';

const CURRENT_KEY = 'vndoc-random-student-current-v1';
const CLASSES_KEY = 'vndoc-random-student-classes-v1';
const palette = ['#1669df','#ef5967','#20a56b','#f0a51a','#7856d9','#0f91a9','#db4e9c','#5a78d6','#d66b2c','#198d76'];
const challenges = [
  'Nêu một điều thú vị bạn vừa học.',
  'Đọc một câu tiếng Anh mà bạn nhớ.',
  'Đặt một câu với từ mới trong bài.',
  'Tóm tắt bài học bằng một câu.',
  'Chia sẻ một mẹo học tập của bạn.',
  'Đặt một câu hỏi cho cả lớp.',
  'Nêu một ví dụ liên quan đến bài học.'
];
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const canvas = $('#wheel');
const ctx = canvas.getContext('2d');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const freshState = () => ({version:STORAGE_VERSION,className:'',students:[],calledIds:[],skippedIds:[],history:[],noRepeat:true,soundOn:true,mode:'basic',question:'',groupCount:2,groupPick:'student'});
let state = loadCurrent() || freshState();
let savedClasses = loadClasses();
let rotation = 0;
let spinning = false;
let selectedStudent = null;
let lastSkippedId = null;
let audioContext = null;

function loadCurrent(){
  try{return restoreState(JSON.parse(localStorage.getItem(CURRENT_KEY)));}catch{return null;}
}
function loadClasses(){
  try{
    const value=JSON.parse(localStorage.getItem(CLASSES_KEY));
    if(!Array.isArray(value))return [];
    return value.map(item=>({id:String(item.id||''),name:String(item.name||'').slice(0,60),students:restoreState({students:item.students})?.students||[]})).filter(item=>item.id&&item.name&&item.students.length);
  }catch{return [];}
}
function persist(){
  try{localStorage.setItem(CURRENT_KEY,JSON.stringify(state));}catch{announce('Trình duyệt không thể tự lưu danh sách hiện tại.');}
}
function persistClasses(){
  try{localStorage.setItem(CLASSES_KEY,JSON.stringify(savedClasses));}catch{announce('Không thể lưu lớp trên thiết bị này.');}
}
function escapeHtml(value){return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
function announce(message){$('[data-live-status]').textContent='';requestAnimationFrame(()=>{$('[data-live-status]').textContent=message;});}

function fitText(text,maxWidth,startSize,minSize=18){
  let size=startSize;
  do{ctx.font=`800 ${size}px "Be Vietnam Pro",system-ui,sans-serif`;if(ctx.measureText(text).width<=maxWidth)return size;size-=2;}while(size>minSize);
  return minSize;
}
function shorten(text,limit){return text.length>limit?text.slice(0,Math.max(1,limit-1)).trim()+'…':text;}
function groups(){return buildGroups(state.students,state.groupCount);}
function currentItems(){return state.mode==='group'&&state.groupPick==='group'?groups():state.students;}
function groupOf(student){return groups().find(group=>group.members.some(member=>member.id===student.id));}
function drawWheel(angle=rotation){
  const width=canvas.width,height=canvas.height,cx=width/2,cy=height/2,radius=width*.49;
  ctx.clearRect(0,0,width,height);
  ctx.save();ctx.translate(cx,cy);ctx.rotate(angle);
  const items=currentItems();
  if(!items.length){
    const gradient=ctx.createRadialGradient(0,0,20,0,0,radius);gradient.addColorStop(0,'#f7fbff');gradient.addColorStop(1,'#dceeff');ctx.fillStyle=gradient;ctx.beginPath();ctx.arc(0,0,radius,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='#c5def4';ctx.lineWidth=8;ctx.setLineDash([18,15]);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#7790ad';ctx.textAlign='center';ctx.font='800 28px system-ui,sans-serif';ctx.fillText('DANH SÁCH LỚP',0,-38);ctx.font='600 22px system-ui,sans-serif';ctx.fillText('sẽ xuất hiện tại đây',0,-4);ctx.restore();return;
  }
  const count=items.length,sector=Math.PI*2/count,called=new Set(state.calledIds),skipped=new Set(state.skippedIds);
  items.forEach((item,index)=>{
    const center=-Math.PI/2+index*sector,start=center-sector/2,end=center+sector/2;
    ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,radius,start,end);ctx.closePath();
    const used=skipped.has(item.id)||(state.noRepeat&&called.has(item.id));ctx.fillStyle=used?'#b9c6d5':palette[index%palette.length];ctx.fill();ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=count>36?1.5:4;ctx.stroke();
    if(count<=32){
      ctx.save();ctx.rotate(center);ctx.translate(radius*.61,0);if(Math.cos(center)<0){ctx.rotate(Math.PI);ctx.textAlign='left';}else ctx.textAlign='right';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.shadowColor='rgba(0,0,0,.28)';ctx.shadowBlur=4;
      const limit=count<=8?24:count<=16?16:11;const label=shorten(item.name,limit);const size=fitText(label,radius*.46,Math.min(35,Math.max(18,250/count+13)),15);ctx.font=`800 ${size}px "Be Vietnam Pro",system-ui,sans-serif`;ctx.fillText(label,0,0);ctx.restore();
    }
  });
  ctx.beginPath();ctx.arc(0,0,radius,0,Math.PI*2);ctx.strokeStyle='#fff';ctx.lineWidth=10;ctx.stroke();ctx.restore();
}

function renderClassOptions(){
  const select=$('#class-select'),current=select.value;
  select.innerHTML='<option value="">Danh sách hiện tại</option>'+savedClasses.map(item=>`<option value="${escapeHtml(item.id)}">${escapeHtml(item.name)} · ${item.students.length} HS</option>`).join('');
  if(savedClasses.some(item=>item.id===current))select.value=current;
}
function renderHistory(){
  const list=$('#history-list');
  if(!state.history.length){list.innerHTML='<li class="empty-history"><span aria-hidden="true">✨</span><b>Chưa có lượt quay</b><small>Kết quả sẽ xuất hiện ở đây</small></li>';return;}
  list.innerHTML=[...state.history].reverse().map((entry,index)=>{
    const date=new Date(entry.timestamp),time=Number.isNaN(date.getTime())?'':date.toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'});
    return `<li class="${entry.status==='skipped'?'skipped':''}"><span class="number">${state.history.length-index}</span><span class="student"><b>${escapeHtml(entry.name)}</b><small>${entry.status==='skipped'?'Đã bỏ qua':'Đã gọi tên'}</small></span><span><span class="status">${entry.status==='skipped'?'Bỏ qua':'Đã gọi'}</span><time datetime="${escapeHtml(entry.timestamp)}">${time}</time></span></li>`;
  }).join('');
}
function render(){
  const items=currentItems(),studentTotal=state.students.length,total=items.length,called=new Set(state.calledIds).size,available=selectableStudents(items,state).length;
  $('[data-student-count]').textContent=studentTotal;$('[data-total-count]').textContent=total;$('[data-called-count]').textContent=Math.min(called,total);$('[data-progress-bar]').style.width=`${total?Math.min(100,called/total*100):0}%`;
  $('#student-input').value=state.students.map(student=>student.name).join('\n');$('#class-name').value=state.className;$('#mode-select').value=state.mode;$('#question-input').value=state.question;$('#question-field').hidden=state.mode!=='question';$('#group-field').hidden=state.mode!=='group';$('#group-count').value=String(state.groupCount);$('#group-pick').value=state.groupPick;
  const groupList=groups();$('[data-group-summary]').textContent=groupList.length?groupList.map(group=>`${group.name}: ${group.members.length}`).join(' · '):'Học sinh được chia đều theo thứ tự danh sách.';
  const repeatToggle=$('[data-action="toggle-repeat"]');repeatToggle.setAttribute('aria-checked',String(state.noRepeat));
  const soundButton=$('[data-action="sound"]');soundButton.setAttribute('aria-pressed',String(state.soundOn));soundButton.setAttribute('aria-label',state.soundOn?'Tắt âm thanh':'Bật âm thanh');$('[data-sound-icon]').textContent=state.soundOn?'🔊':'🔇';
  const spin=$('[data-action="spin"]');spin.disabled=spinning||!total||(state.noRepeat&&!available);spin.classList.toggle('spinning',spinning);
  $('[data-action="undo"]').disabled=spinning||!state.history.length;$('[data-action="reset-round"]').disabled=spinning||(!state.calledIds.length&&!state.skippedIds.length&&!state.history.length);
  let status='Thêm ít nhất một học sinh để bắt đầu.';
  const itemLabel=state.mode==='group'&&state.groupPick==='group'?'nhóm':'bạn';
  if(total&&state.noRepeat&&!available)status=`Tất cả ${itemLabel} đã được gọi! Hãy bắt đầu vòng mới.`;
  else if(total)status=`${available} ${itemLabel} sẵn sàng · ${state.noRepeat?'Không gọi trùng':'Có thể gọi lại'}`;
  $('[data-round-status]').textContent=status;
  const skippedNames=state.skippedIds.map(id=>items.find(item=>item.id===id)?.name).filter(Boolean);$('[data-skipped-box]').hidden=!skippedNames.length;$('[data-skipped-names]').textContent=skippedNames.join(', ');
  if(!spinning)$('[data-spin-ticker]').textContent=selectedStudent?.name||(total?`${available} ${itemLabel} sẵn sàng`:'Hãy nhập danh sách lớp');
  renderHistory();renderClassOptions();drawWheel();persist();
}

function updateStudents(names){
  state.students=makeStudents(names);state.calledIds=[];state.skippedIds=[];state.history=[];state.className='';selectedStudent=null;lastSkippedId=null;rotation=0;render();announce(`Đã thêm ${state.students.length} học sinh.`);
}
function applyList(){
  const names=$('#student-input').value.split(/\r?\n/).map(name=>name.trim().replace(/\s+/g,' ')).filter(Boolean);
  if(!names.length){announce('Danh sách chưa có tên học sinh.');$('#student-input').focus();return;}
  updateStudents(names);
}
function clearList(){
  if(state.students.length&&!confirm('Xóa danh sách và toàn bộ lịch sử lượt chơi hiện tại?'))return;
  state={...freshState(),soundOn:state.soundOn};rotation=0;selectedStudent=null;$('#class-select').value='';render();$('#student-input').focus();
}
function saveClass(){
  const name=$('#class-name').value.trim();if(!name){announce('Hãy nhập tên lớp trước khi lưu.');$('#class-name').focus();return;}if(!state.students.length){announce('Hãy thêm học sinh trước khi lưu lớp.');return;}
  const existing=savedClasses.find(item=>item.name.toLocaleLowerCase('vi')===name.toLocaleLowerCase('vi'));
  const record={id:existing?.id||crypto.randomUUID(),name,students:state.students.map(student=>({...student}))};
  savedClasses=existing?savedClasses.map(item=>item.id===existing.id?record:item):[...savedClasses,record];state.className=name;persistClasses();render();$('#class-select').value=record.id;announce(`Đã lưu ${name} trên thiết bị.`);
}
function loadClass(id){
  const item=savedClasses.find(entry=>entry.id===id);if(!item)return;
  state={...freshState(),soundOn:state.soundOn,noRepeat:state.noRepeat,className:item.name,students:item.students.map(student=>({...student}))};rotation=0;selectedStudent=null;render();$('#class-select').value=id;announce(`Đã mở ${item.name}.`);
}
function deleteClass(){
  const id=$('#class-select').value,item=savedClasses.find(entry=>entry.id===id);if(!item){announce('Hãy chọn một lớp đã lưu để xóa.');return;}if(!confirm(`Xóa lớp “${item.name}” khỏi thiết bị này?`))return;
  savedClasses=savedClasses.filter(entry=>entry.id!==id);persistClasses();$('#class-select').value='';if(state.className===item.name)state.className='';render();announce(`Đã xóa lớp ${item.name}.`);
}

function ensureAudio(){
  if(!state.soundOn)return null;audioContext ||= new (window.AudioContext||window.webkitAudioContext)();if(audioContext.state==='suspended')audioContext.resume();return audioContext;
}
function tone(frequency,duration=.08,type='sine',gain=.045,delay=0){
  const audio=ensureAudio();if(!audio)return;const osc=audio.createOscillator(),volume=audio.createGain(),start=audio.currentTime+delay;osc.type=type;osc.frequency.setValueAtTime(frequency,start);volume.gain.setValueAtTime(gain,start);volume.gain.exponentialRampToValueAtTime(.0001,start+duration);osc.connect(volume).connect(audio.destination);osc.start(start);osc.stop(start+duration);
}
function winSound(){[523,659,784,1046].forEach((value,index)=>tone(value,.35,'sine',.055,index*.1));}
function spinSound(){tone(180,.3,'sawtooth',.025);tone(260,.25,'triangle',.03,.18);}

function easeOutQuint(value){return 1-Math.pow(1-value,5);}
function animateSpin(item){
  return new Promise(resolve=>{
    const items=currentItems(),index=items.findIndex(candidate=>candidate.id===item.id),start=rotation,target=wheelTargetAngle(index,items.length,start,reducedMotion?1:6+Math.floor(Math.random()*2)),duration=reducedMotion?500:4200,startTime=performance.now();
    let lastTick=-1;
    function frame(now){
      const progress=Math.min(1,(now-startTime)/duration),eased=easeOutQuint(progress);rotation=start+(target-start)*eased;drawWheel(rotation);
      const tick=Math.floor(rotation/(Math.PI*2/items.length));if(tick!==lastTick&&progress<.9){lastTick=tick;if(state.soundOn&&items.length<40)tone(240+progress*280,.035,'square',.012);}
      const currentIndex=((Math.round(-rotation/(Math.PI*2/items.length))%items.length)+items.length)%items.length;$('[data-spin-ticker]').textContent=items[currentIndex]?.name||'Đang chọn…';
      if(progress<1)requestAnimationFrame(frame);else{rotation=target%(Math.PI*2);drawWheel(rotation);resolve();}
    }
    requestAnimationFrame(frame);
  });
}
function resultQuestion(item){
  if(state.mode==='question')return state.question.trim()||'Giáo viên sẽ đưa ra câu hỏi cho bạn.';
  if(state.mode==='challenge')return challenges[Math.floor(Math.random()*challenges.length)];
  if(state.mode==='group'&&state.groupPick==='group')return item.members.map(member=>member.name).join(' · ');
  if(state.mode==='group')return groupOf(item)?.name||'';
  return '';
}
function showConfetti(){
  if(reducedMotion)return;const box=$('#confetti'),colors=['#1669df','#ffd646','#e95a68','#20a56b','#7856d9'];box.innerHTML=Array.from({length:54},(_,index)=>`<i style="--x:${Math.random()*100}%;--c:${colors[index%colors.length]};--t:${2.2+Math.random()*1.7}s;--r:${Math.random()*180}deg;--drift:${-80+Math.random()*160}px"></i>`).join('');setTimeout(()=>{box.innerHTML='';},4200);
}
function showResult(item){
  const dialog=$('#result-dialog'),groupMode=state.mode==='group';$('[data-result-name]').textContent=item.name;$('[data-result-message]').textContent=groupMode?(state.groupPick==='group'?'Nhóm được chọn!':'Đại diện của nhóm đã sẵn sàng!'):['Bạn được chọn!','Xin chúc mừng!','Cả lớp đang cổ vũ bạn!'][Math.floor(Math.random()*3)];const detail=resultQuestion(item),box=$('[data-result-question]');box.hidden=!detail;box.textContent=detail;box.dataset.label=groupMode?(state.groupPick==='group'?'THÀNH VIÊN':'THUỘC NHÓM'):'CÂU HỎI';
  $('[data-action="skip-student"]').textContent=groupMode&&state.groupPick==='group'?'Bỏ qua nhóm này':'Bỏ qua bạn này';
  const items=currentItems();$('[data-action="spin-again"]').disabled=!selectableStudents(items,{...state,skippedIds:[...state.skippedIds,item.id]}).length;
  dialog.showModal();showConfetti();winSound();announce(`Kết quả: ${item.name}. ${detail}`);
}
async function spin({excludeCurrent=false}={}){
  if(spinning||!state.students.length)return;
  const items=currentItems(),options={...state,skippedIds:excludeCurrent&&selectedStudent?[...state.skippedIds,selectedStudent.id]:state.skippedIds};
  const picked=pickStudent(items,options);
  if(!picked){announce('Vòng hiện tại đã hoàn thành. Hãy bắt đầu vòng mới.');return;}
  ensureAudio();spinning=true;selectedStudent=picked;render();spinSound();$('[data-spin-ticker]').textContent=state.mode==='group'&&state.groupPick==='group'?'Đang chọn nhóm…':'Đang chọn học sinh…';
  await animateSpin(picked);
  if(!state.calledIds.includes(picked.id))state.calledIds.push(picked.id);state.history.push(createHistoryEntry(picked));state.history=state.history.slice(-300);spinning=false;$('[data-spin-ticker]').textContent=picked.name;render();showResult(picked);
}
function spinAgain(){
  $('#result-dialog').close();spin({excludeCurrent:true});
}
function skipStudent(){
  if(!selectedStudent)return;const entry=[...state.history].reverse().find(item=>item.studentId===selectedStudent.id&&item.status==='called');if(entry)entry.status='skipped';const hasEarlierCall=state.history.some(item=>item!==entry&&item.studentId===selectedStudent.id&&item.status==='called');if(!hasEarlierCall)state.calledIds=state.calledIds.filter(id=>id!==selectedStudent.id);if(!state.skippedIds.includes(selectedStudent.id))state.skippedIds.push(selectedStudent.id);lastSkippedId=selectedStudent.id;$('#result-dialog').close();render();announce(`${selectedStudent.name} đã được bỏ qua. Chọn quay để tiếp tục.`);
}
function undoSkip(){
  const id=lastSkippedId&&state.skippedIds.includes(lastSkippedId)?lastSkippedId:state.skippedIds.at(-1);if(!id)return;state.skippedIds=state.skippedIds.filter(value=>value!==id);if(!state.calledIds.includes(id))state.calledIds.push(id);const entry=[...state.history].reverse().find(item=>item.studentId===id&&item.status==='skipped');if(entry)entry.status='called';lastSkippedId=null;render();announce('Đã hoàn tác bỏ qua học sinh.');
}
function undoLast(){
  const entry=state.history.pop();if(!entry)return;const hasEarlierCall=state.history.some(item=>item.studentId===entry.studentId&&item.status==='called');if(!hasEarlierCall)state.calledIds=state.calledIds.filter(id=>id!==entry.studentId);state.skippedIds=state.skippedIds.filter(id=>id!==entry.studentId);selectedStudent=null;render();announce(`Đã hoàn tác lượt gọi ${entry.name}.`);
}
function resetRound(){
  if(state.history.length&&!confirm('Bắt đầu vòng mới và xóa lịch sử lượt hiện tại?'))return;state.calledIds=[];state.skippedIds=[];state.history=[];selectedStudent=null;lastSkippedId=null;render();announce('Đã bắt đầu vòng mới. Tất cả học sinh đều có thể được chọn.');
}
function clearHistory(){
  if(!state.history.length)return;if(!confirm('Xóa lịch sử và bắt đầu lại vòng gọi tên?'))return;state.history=[];state.calledIds=[];state.skippedIds=[];selectedStudent=null;render();announce('Đã xóa lịch sử lượt chơi.');
}
function applyModeSettings(update,message){
  Object.assign(state,update);state.calledIds=[];state.skippedIds=[];state.history=[];selectedStudent=null;lastSkippedId=null;rotation=0;render();announce(message);
}
async function togglePresentation(){
  const active=document.body.classList.toggle('presentation');if(active&&document.fullscreenEnabled&&!document.fullscreenElement){try{await document.documentElement.requestFullscreen();}catch{}}
  if(!active&&document.fullscreenElement){try{await document.exitFullscreen();}catch{}}
  $('[data-action="present"] em').textContent=active?'Thoát':'Trình chiếu';announce(active?'Đã bật chế độ trình chiếu.':'Đã thoát chế độ trình chiếu.');
}

document.addEventListener('click',event=>{
  const button=event.target.closest('[data-action]');if(!button||button.disabled)return;
  const actions={
    help:()=>$('#help-dialog').showModal(),'close-help':()=>$('#help-dialog').close(),sound:()=>{state.soundOn=!state.soundOn;if(state.soundOn)tone(560,.12);render();},present:togglePresentation,'apply-list':applyList,'clear-list':clearList,'save-class':saveClass,'delete-class':deleteClass,'toggle-repeat':()=>{state.noRepeat=!state.noRepeat;render();},spin,undo:undoLast,'reset-round':resetRound,'clear-history':clearHistory,'close-result':()=>$('#result-dialog').close(),'spin-again':spinAgain,'skip-student':skipStudent,'undo-skip':undoSkip
  };
  actions[button.dataset.action]?.();
});
$('#class-select').addEventListener('change',event=>{if(event.target.value)loadClass(event.target.value);});
$('#mode-select').addEventListener('change',event=>{applyModeSettings({mode:event.target.value},'Đã đổi chế độ và bắt đầu một vòng mới.');});
$('#question-input').addEventListener('input',event=>{state.question=event.target.value.slice(0,300);persist();});
$('#group-count').addEventListener('change',event=>{applyModeSettings({groupCount:Number(event.target.value)},`Đã chia lớp thành ${event.target.value} nhóm.`);});
$('#group-pick').addEventListener('change',event=>{applyModeSettings({groupPick:event.target.value},event.target.value==='group'?'Vòng quay sẽ chọn cả nhóm.':'Vòng quay sẽ chọn một đại diện.');});
$('#csv-input').addEventListener('change',async event=>{
  const file=event.target.files?.[0];if(!file)return;
  try{if(file.size>1024*1024)throw new Error('File CSV quá lớn. Giới hạn là 1 MB.');const names=parseSimpleCsv(await file.text());if(!names.length)throw new Error('Không tìm thấy tên học sinh trong file CSV.');updateStudents(names);}
  catch(error){announce(error.message||'Không thể đọc file CSV.');alert(error.message||'Không thể đọc file CSV.');}finally{event.target.value='';}
});
document.addEventListener('keydown',event=>{
  const typing=['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName);if(event.code==='Space'&&!typing&&!spinning&&!$('[open]')){event.preventDefault();spin();}if(event.key==='Escape'&&document.body.classList.contains('presentation')&&!document.fullscreenElement){document.body.classList.remove('presentation');}
});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&document.body.classList.contains('presentation')){document.body.classList.remove('presentation');$('[data-action="present"] em').textContent='Trình chiếu';}});
['result-dialog','help-dialog'].forEach(id=>{$('#'+id).addEventListener('click',event=>{if(event.target===event.currentTarget)event.currentTarget.close();});});

render();
