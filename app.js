const COURSES = window.SKILLUP_COURSES || [];
const ADVANCED_WORKBOOK_ITEMS = {
 "ai-prompt":[8,9],"graphic-design":[6,8],"virtual-assistant":[6,7],
 "drone-pilot":[7,8],"video-photo":[6,8],"computer-appreciation":[6,8],
 "voice-acting":[5,9],"ai-content":[8,9],"digital-marketing":[7,8],
 "data-analysis":[5,6,9],"cctv-engineer":[6,7,8],"phone-repairs":[5,8],
 "clean-energy":[3,4,7,8]
};
for (const course of COURSES) {
 const imported = (window.SKILLUP_SPREADSHEET_BANK && window.SKILLUP_SPREADSHEET_BANK[course.id]) || [];
 const seen = new Set(course.questions.map(q => String(q[0]).trim().toLowerCase()));
 for (let i=0;i<imported.length;i++) {
  const q=imported[i], key=String(q[0]).trim().toLowerCase();
  if (!seen.has(key)) {
   const level=(ADVANCED_WORKBOOK_ITEMS[course.id]||[]).includes(i)?"Advanced":"Course Fundamentals";
   course.questions.push([...q, "Workbook core", level]);
   seen.add(key);
  }
 }
}

// Load the completed competency banks after the base and workbook questions.
// Deduplicate by full prompt and skip any malformed item before it reaches a learner.
for (const course of COURSES) {
 const seen = new Set(course.questions.map(q => String(q[0]).trim().toLowerCase()));
 const additions = [
  ...((window.SKILLUP_FINAL_EXPANSION && window.SKILLUP_FINAL_EXPANSION[course.id]) || []),
  ...((window.SKILLUP_LAST_MILE_QUESTIONS && window.SKILLUP_LAST_MILE_QUESTIONS[course.id]) || [])
 ];
 for (const q of additions) {
  const key=String(q[0]||"").trim().toLowerCase();
  if(!key||seen.has(key)||!Array.isArray(q[1])||q[1].length!==4||new Set(q[1]).size!==4||!Number.isInteger(q[2])||q[2]<0||q[2]>3||!q[3])continue;
  course.questions.push(q);
  seen.add(key);
 }
}
let progress = {};
try { progress = JSON.parse(localStorage.getItem("skillup-champions-progress-v2") || "{}"); } catch {}
let activeCourse = null, activeLevel = "Timed practice", questionIndex = 0, selectedAnswers = {}, activeQuestions = [], examTimer = null, remainingSeconds = 600, roundSubmitted = false, practiceDifficulty = "all", selectedCount = 20;
let sourceQuestionIndex=0, sourceRevealed=false, sourceCategory="All topics";
let sourceProgress={};
try{sourceProgress=JSON.parse(localStorage.getItem("skillup-video-photo-source-progress-v1")||"{}");}catch{}
const app = document.getElementById("app");
const appTitle = "SkillUp Champions";
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function saveProgress(){ try { localStorage.setItem("skillup-champions-progress-v2", JSON.stringify(progress)); } catch {} }
function go(view){ document.body.dataset.currentView = view; render(view); }
function openCourse(courseId){
 const selected=COURSES.find(c=>c.id===courseId);
 if(!selected){toast("This course could not be opened. Please refresh and try again.");return;}
 activeCourse=selected;practiceDifficulty="all";selectedCount=20;go("course");
}
function courseStats(id){
 const stats=progress[id] || {attempts:0,best:0,bestTotal:0,bestPercent:0,correct:0,completedLevels:[]};
 if(!Array.isArray(stats.completedLevels)) stats.completedLevels=[];
 // Migrate only exact historic round sizes; a 20+ question difficulty drill is not a 20-question milestone.
 if(stats.attempts>0 && stats.bestTotal===20 && !stats.completedLevels.includes(20)) stats.completedLevels.push(20);
 if(stats.bestTotal===50){if(!stats.completedLevels.includes(20))stats.completedLevels.push(20);if(!stats.completedLevels.includes(50))stats.completedLevels.push(50);}
 if(stats.bestTotal===100){[20,50,100].forEach(n=>{if(!stats.completedLevels.includes(n))stats.completedLevels.push(n);});}
 progress[id]=stats;
 return stats;
}
function levelUnlockState(count,poolLength){
 const done=courseStats(activeCourse.id).completedLevels;
 if(count===20)return {unlocked:poolLength>=20,reason:poolLength<20?"Not enough unique questions yet":""};
 if(count===50){
  if(!done.includes(20))return {unlocked:false,reason:"Complete the 20-question level first"};
  if(poolLength<50)return {unlocked:false,reason:"50 unique questions are not available in this course yet"};
  return {unlocked:true,reason:"Unlocked after completing 20 questions"};
 }
 if(count===100){
  if(!done.includes(50))return {unlocked:false,reason:"Complete the 50-question level first"};
  if(poolLength<100)return {unlocked:false,reason:"100 unique questions are not available in this course yet"};
  return {unlocked:true,reason:"Unlocked after completing 50 questions"};
 }
 return {unlocked:false,reason:"Unavailable"};
}
function shell(content){ app.innerHTML = content + '<footer>SkillUp Champions is an independent learning and exam-preparation resource. It is not the official MDEEG portal and is not endorsed by the Ministry. Questions are original practice material, not official past questions. <a href="https://mdeeg.im.gov.ng/skill-up" target="_blank" rel="noopener">Official SkillUp portal</a> · <a href="https://mdeeg.im.gov.ng/pre-admission-exam" target="_blank" rel="noopener">Official exam page</a> · <a href="https://www.myimoapp.com/" target="_blank" rel="noopener">MyImoApp</a> · <a href="https://mdeeg.im.gov.ng/timetable.pdf" target="_blank" rel="noopener">Official timetable PDF</a></footer>'; }
function render(view="home"){
 document.querySelector(".topbar").classList.remove("hide");
 document.getElementById("bottomNav").classList.remove("hide");
 document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 if(view==="home") home();
 else if(view==="learn"||view==="practice") catalogue(view);
 else if(view==="progress") dashboard();
 else if(view==="timetable") timetable();
 else if(view==="course") coursePage();
 else if(view==="lesson") lessonPage();
 else if(view==="quiz") quizPage();
 else if(view==="result") resultPage();
 else if(view==="source-study") sourceStudyPage();
}
function home(){
 const attempts=Object.values(progress).reduce((n,p)=>n+(p.attempts||0),0);
 const best=Object.values(progress).reduce((n,p)=>n+(p.best||0),0);
 shell('<section class="hero"><div class="eyebrow">SKILLUP IMO · COHORT 5</div><h1>Build skill. Build confidence.</h1><p>Learn the ideas behind your chosen course, practise with explanations and track your progress—one step at a time.</p><div class="hero-actions"><button class="btn btn-primary" data-view="learn">Explore 13 courses →</button><button class="btn btn-ghost" data-view="timetable">Exam timetable</button></div></section><div class="stats"><div class="stat"><strong>'+attempts+'</strong><span>Practice rounds</span></div><div class="stat"><strong>'+best+'</strong><span>Best answers</span></div><div class="stat"><strong>13</strong><span>Cohort 5 courses</span></div></div><div class="notice"><strong>Independent learning resource.</strong> This is not the official MDEEG portal. It does not verify candidate registration or exam eligibility. Never enter your real NIN, IMSSBN, passwords or OTPs here.</div><div class="section-title"><h2>Choose your course</h2></div><div class="course-grid">'+COURSES.map(courseCard).join("")+'</div>');
}
function courseCard(c){
 const s=courseStats(c.id);
 return '<button type="button" class="course-card" data-course="'+escapeHTML(c.id)+'" aria-label="Open course: '+escapeHTML(c.name)+'"><div class="icon">'+escapeHTML(c.icon)+'</div><h3>'+escapeHTML(c.name)+'</h3><p>'+escapeHTML(c.summary)+'</p><div class="progress-bar"><i style="width:'+Math.min(100,(s.bestPercent||0)*100)+'%"></i></div><small class="muted">'+s.attempts+' practice rounds · Best '+s.best+'/'+(s.bestTotal||20)+'</small><span class="course-open">Open course <span aria-hidden="true">→</span></span></button>';
}
function catalogue(view){
 shell('<button class="back" data-view="home">← Home</button><div class="section-title"><h2>'+(view==="learn"?"Choose a course to study":"Choose a course to practise")+'</h2><span class="muted">13 Cohort 5 tracks</span></div><div class="course-grid">'+COURSES.map(courseCard).join("")+'</div>');
}
function coursePage(){
 const c=activeCourse; if(!c){go("learn");return;}
 shell('<button class="back" data-view="learn">← All courses</button><section class="card"><div class="icon">'+c.icon+'</div><div class="eyebrow" style="color:var(--purple)">COHORT 5 COURSE</div><h2>'+escapeHTML(c.name)+'</h2><p class="muted">'+escapeHTML(c.summary)+'</p><div class="section-title"><h2>What you will study</h2></div><div class="lesson-box"><ul>'+c.topics.map(t=>'<li>'+escapeHTML(t)+'</li>').join("")+'</ul></div><h3>Practical activity</h3><p class="muted">'+escapeHTML(c.practical)+'</p><div class="stats"><div class="stat"><strong>'+c.questions.length+'</strong><span>Timed drill questions</span></div><div class="stat"><strong>'+courseStats(c.id).best+'/'+(courseStats(c.id).bestTotal||20)+'</strong><span>Best score</span></div><div class="stat"><strong>'+courseStats(c.id).attempts+'</strong><span>Rounds</span></div></div><button class="btn btn-solid btn-block" data-action="lesson">Study this course</button><button class="btn btn-primary btn-block" style="margin-top:9px" data-action="choose-level">Choose practice options</button>'+(c.id==="video-photo"?'<div class="source-study-promo"><div><strong>Original source study · 100 questions</strong><span>All questions and answers from the supplied Video & Photo study file, kept in their original wording.</span></div><button class="btn btn-source" data-action="source-study">Open source study</button></div>':'')+'</section>');
}
function lessonPage(){
 const c=activeCourse;
 shell('<button class="back" data-action="course">← '+escapeHTML(c.name)+'</button><section class="card"><div class="eyebrow" style="color:var(--purple)">SHORT LESSON</div><h2>'+escapeHTML(c.name)+'</h2><p class="muted">'+escapeHTML(c.summary)+'</p><h3>Core lesson</h3><div class="lesson-box">'+escapeHTML(c.lesson)+'</div><h3>Topics in this course</h3><div>'+c.topics.map(t=>'<span class="topic-chip">'+escapeHTML(t)+'</span>').join("")+'</div><h3 style="margin-top:18px">Try it in practice</h3><p class="muted">'+escapeHTML(c.practical)+'</p><button class="btn btn-solid btn-block" data-action="choose-level">Check my understanding</button></section>');
}

function sourceItems(){
 const bank=window.SKILLUP_VIDEO_PHOTO_SOURCE||[];
 return bank.filter(q=>sourceCategory==="All topics"||q.category===sourceCategory);
}
function saveSourceProgress(){try{localStorage.setItem("skillup-video-photo-source-progress-v1",JSON.stringify(sourceProgress));}catch{}}
function sourceStudyPage(){
 const all=window.SKILLUP_VIDEO_PHOTO_SOURCE||[];
 const items=sourceItems();
 if(!all.length){shell('<p class="notice">The original source bank has not loaded. Please refresh the app.</p>');return;}
 if(sourceQuestionIndex>=items.length)sourceQuestionIndex=Math.max(0,items.length-1);
 const q=items[sourceQuestionIndex];
 const known=Object.values(sourceProgress).filter(v=>v==="known").length;
 const options=["All topics",...new Set(all.map(q=>q.category))];
 shell('<button class="back" data-action="course">← Video & Photo Editing</button><section class="source-study-head"><div class="eyebrow">ORIGINAL SOURCE STUDY</div><h2>Learn all 100 questions</h2><p>Original wording and answers from the supplied Dullard Tutor study file. This is a learning/revision activity, separate from the existing timed multiple-choice bank.</p><div class="source-stats"><span><strong>'+all.length+'</strong> source questions</span><span><strong>'+known+'</strong> marked known</span><span><strong>'+all.length-known+'</strong> to revisit</span></div></section><label class="field-label" for="sourceCategory">Study topic</label><select id="sourceCategory" class="source-select">'+options.map(x=>'<option value="'+escapeHTML(x)+'" '+(x===sourceCategory?'selected':'')+'>'+escapeHTML(x)+'</option>').join("")+'</select><div class="source-progress"><span>Question '+(sourceQuestionIndex+1)+' of '+items.length+'</span><span>'+escapeHTML(q.category)+'</span></div><section class="source-question-card"><div class="eyebrow">QUESTION '+q.id+'</div><h2>'+escapeHTML(q.question)+'</h2><button class="btn btn-source" data-action="source-reveal">'+(sourceRevealed?'Hide answer':'Reveal original answer')+'</button>'+(sourceRevealed?'<div class="source-answer"><span>ANSWER FROM SOURCE</span><strong>'+escapeHTML(q.answer)+'</strong><div class="source-voice-actions"><button class="btn btn-soft" data-action="source-speak-answer">🔊 Listen to answer</button><button class="btn btn-soft" data-action="source-speak-question">🔊 Listen to question</button></div></div>':'<p class="muted">Try answering aloud or in your own words before revealing the source answer.</p><button class="btn btn-soft" data-action="source-speak-question">🔊 Listen to question</button>')+'</section><div class="source-mark-row"><button class="btn btn-soft" data-action="source-prev" '+(sourceQuestionIndex===0?'disabled':'')+'>← Previous</button>'+(sourceRevealed?'<button class="btn btn-source" data-action="source-known">I know this</button><button class="btn btn-soft" data-action="source-review">Review again</button>':'')+'<button class="btn btn-solid" data-action="source-next">'+(sourceQuestionIndex===items.length-1?'Finish topic':'Next question →')+'</button></div><p class="muted source-footnote">Your known/review marks are saved locally on this device. The source contains answer statements but no explanations or multiple-choice distractors, so this study mode does not invent them or pretend to score them.</p>');
}
function speakSourceText(text){
 if(!("speechSynthesis" in window)){toast("Read aloud is not supported in this browser.");return;}
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="en";speechSynthesis.speak(u);
}
function moveSourceQuestion(delta){
 const items=sourceItems();
 if(delta>0&&sourceQuestionIndex>=items.length-1){sourceQuestionIndex=0;sourceRevealed=false;sourceStudyPage();toast("You reached the end of this topic. The questions are ready to review again.");return;}
 sourceQuestionIndex=Math.max(0,Math.min(items.length-1,sourceQuestionIndex+delta));sourceRevealed=false;sourceStudyPage();
}

function questionDifficulty(q){
 const tag=String(q[5]||q[4]||"").toLowerCase();
 if(["beginner","intermediate","advanced"].includes(tag)) return tag;
 if(tag==="digital literacy"||tag==="logical reasoning & aptitude") return "beginner";
 if(tag==="course fundamentals") return "intermediate";
 return "unrated";
}
function availableForDifficulty(){
 const source=practiceDifficulty==="all"?activeCourse.questions:activeCourse.questions.filter(q=>questionDifficulty(q)===practiceDifficulty);
 const seen=new Set();
 return source.filter(q=>{const key=String(q[0]).trim().toLowerCase();if(seen.has(key))return false;seen.add(key);return true;});
}
function levelPage(){
 const c=activeCourse,pool=availableForDifficulty(),mixed=practiceDifficulty==="all";
 if(mixed && selectedCount>pool.length)selectedCount=Math.min(20,pool.length);
 const counts=[20,50,100];
 const countButtons=mixed?'<div class="choice-row">'+counts.map(n=>{const state=levelUnlockState(n,pool.length);return '<button class="choice-pill '+(n===selectedCount?'chosen':'')+'" '+(!state.unlocked?'disabled':'')+' data-count="'+n+'" title="'+escapeHTML(state.reason)+'">'+n+' questions'+(!state.unlocked?' · complete previous level':'')+'</button>';}).join("")+'</div><p class="muted small-note">Complete 20 questions to open the 50-question round. Complete 50 to open the 100-question round. Each round draws distinct questions from this course bank.</p>':
 '<div class="notice compact-notice"><strong>'+pool.length+' '+(practiceDifficulty.charAt(0).toUpperCase()+practiceDifficulty.slice(1))+' questions available.</strong> This focused practice includes every available question at this difficulty. Mixed practice has the separate 20 → 50 → 100 progression.</div>';
 const diffs=[["all","Mixed / all levels"],["beginner","Beginner"],["intermediate","Intermediate"],["advanced","Advanced"]];
 const startCount=mixed?Math.min(selectedCount,pool.length):pool.length;
 const countLabel=mixed?startCount+"-question practice":startCount+"-question "+practiceDifficulty+" practice";
 shell('<button class="back" data-action="course">← '+escapeHTML(c.name)+'</button><section class="card practice-panel"><div class="eyebrow" style="color:var(--purple)">PRACTICE SETUP</div><h2>Choose how to practise</h2><label class="field-label">Question difficulty</label><div class="choice-row difficulty-row">'+diffs.map(([v,label])=>'<button class="choice-pill '+(practiceDifficulty===v?'chosen':'')+'" data-difficulty="'+v+'">'+label+'</button>').join("")+'</div><label class="field-label">'+(mixed?"Question count":"Available practice set")+'</label>'+countButtons+'<div class="notice compact-notice">Each question has a simple explanation after submission. Allow about 30 seconds per question. This is an independent practice tool, not the official exam system.</div><div class="stats"><div class="stat"><strong>'+pool.length+'</strong><span>Unique questions available</span></div><div class="stat"><strong>30 sec</strong><span>Per question</span></div><div class="stat"><strong>4</strong><span>Answer choices</span></div></div><button class="btn btn-solid btn-block" data-action="start-exam" '+(startCount===0?'disabled':'')+'>Start '+countLabel+'</button></section>');
}
function shuffleItems(items){const copy=[...items];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;}
function startPractice(count=20){
 if(examTimer) clearInterval(examTimer);
 const pool=availableForDifficulty();
 if(count>pool.length){toast("That practice length is not available in this question set yet.");return;}
 if(!pool.length){toast("No reviewed questions are available for this level yet.");return;}
 const chosen=shuffleItems(pool).slice(0,count);
 activeLevel=chosen.length+" questions · "+(practiceDifficulty==="all"?"Mixed levels":practiceDifficulty.charAt(0).toUpperCase()+practiceDifficulty.slice(1));
 activeQuestions=chosen.map(q=>{const choices=q[1].map((text,index)=>({text,correct:index===q[2]}));const mixed=shuffleItems(choices);return [q[0],mixed.map(x=>x.text),mixed.findIndex(x=>x.correct),q[3],q[4],q[5]];});
 questionIndex=0;selectedAnswers={};remainingSeconds=activeQuestions.length*30;roundSubmitted=false;
 go("quiz");
 examTimer=setInterval(()=>{
   if(roundSubmitted){clearInterval(examTimer);examTimer=null;return;}
   remainingSeconds=Math.max(0,remainingSeconds-1);
   const timer=document.getElementById("timer");
   if(timer) timer.textContent=formatTime(remainingSeconds);
   if(remainingSeconds<=0) finishRound(true);
 },1000);
}
function formatTime(seconds){return Math.floor(seconds/60).toString().padStart(2,"0")+":"+Math.floor(seconds%60).toString().padStart(2,"0");}
function quizPage(){
 const q=activeQuestions[questionIndex], count=activeQuestions.length;
 shell('<button class="back" data-action="exit-exam">← Exit drill</button><div class="row"><strong>'+escapeHTML(activeCourse.name)+'</strong><span class="topic-chip">'+escapeHTML(q[5]||"Course Fundamentals")+'</span></div><div class="timer-strip"><span>QUESTION '+(questionIndex+1)+' OF '+count+'</span><strong id="timer">'+formatTime(remainingSeconds)+'</strong></div><div class="progress-bar"><i style="width:'+((questionIndex+1)/count*100)+'%"></i></div><section class="q-card" style="margin-top:16px"><h3>'+escapeHTML(q[0])+'</h3><div class="answers">'+q[1].map((a,i)=>'<button class="answer '+(selectedAnswers[questionIndex]===i?'selected':'')+'" data-answer="'+i+'"><span class="letter">'+("ABCD"[i])+'</span>'+escapeHTML(a)+'</button>').join("")+'</div><div class="quiz-actions"><button class="btn btn-soft" data-action="previous" '+(questionIndex===0?'disabled':'')+'>Previous</button><button class="btn btn-solid" data-action="next" '+'>'+(questionIndex===count-1?'Submit final answers':'Next →')+'</button></div></section><p class="muted" style="text-align:center">'+Object.keys(selectedAnswers).length+' of '+count+' answered</p>');
}
function finishRound(autoSubmitted=false){
 if(roundSubmitted)return;
 roundSubmitted=true;
 if(examTimer){clearInterval(examTimer);examTimer=null;}
 const total=activeQuestions.length;
 const correct=activeQuestions.reduce((n,q,i)=>n+(selectedAnswers[i]===q[2]?1:0),0);
 const stats=courseStats(activeCourse.id);
 if(!Array.isArray(stats.completedLevels))stats.completedLevels=[];
 if([20,50,100].includes(total)&&!stats.completedLevels.includes(total))stats.completedLevels.push(total);
 stats.completedLevels.sort((a,b)=>a-b);
 const scoreRatio=total?correct/total:0;
 const previousRatio=stats.bestTotal?stats.best/Math.max(1,stats.bestTotal):0;
 if(scoreRatio>previousRatio||!stats.bestTotal){stats.best=correct;stats.bestTotal=total;stats.bestPercent=scoreRatio;}
 stats.attempts++;stats.correct=(stats.correct||0)+correct;
 progress[activeCourse.id]=stats;
 progress.last={courseId:activeCourse.id,level:activeLevel,answers:{...selectedAnswers},questions:activeQuestions,total,correct,autoSubmitted,submittedAt:new Date().toISOString()};
 saveProgress();go("result");
}
function resultPage(){
 const r=progress.last;if(!r){go("home");return;}
 const c=COURSES.find(x=>x.id===r.courseId);
 shell('<section class="card" style="text-align:center"><div class="eyebrow" style="color:var(--purple)">PRACTICE COMPLETE</div><h2>'+escapeHTML(c.name)+'</h2><div class="result-score">'+r.correct+'/'+r.total+'</div><h3>'+(r.correct===r.total?'Excellent work!':r.correct>=Math.ceil(r.total*.6)?'Good progress. Keep practising.':'Keep learning—review the explanations and try again.')+'</h3><p class="muted">Format: '+r.level+'. '+(r.autoSubmitted?'The drill was submitted automatically when the timer expired or you exited.':'You submitted your answers once.')+' This is not an official exam result or pass/fail decision.</p><button class="btn btn-solid btn-block" data-action="review">Review answers and explanations</button><button class="btn btn-soft btn-block" style="margin-top:9px" data-action="course">Back to course</button></section>');
}
function reviewPage(){
 const r=progress.last,c=COURSES.find(x=>x.id===r.courseId);
 const qs=r.questions||c.questions;
 shell('<button class="back" data-view="result">← Results</button><h2>Answer review</h2>'+qs.map((q,i)=>'<section class="card" style="margin:10px 0"><div class="q-meta"><span>Question '+(i+1)+'</span><span class="topic-chip">'+(r.answers[i]===q[2]?'Correct':'Review this')+'</span></div><strong>'+escapeHTML(q[0])+'</strong><p class="muted">Your answer: '+(r.answers[i]===undefined?'Not answered':escapeHTML(q[1][r.answers[i]]))+'</p><p class="muted">Correct answer: <b>'+escapeHTML(q[1][q[2]])+'</b></p><div class="lesson-box">'+escapeHTML(q[3])+'</div></section>').join(""));
}
function dashboard(){
 const attempts=Object.values(progress).reduce((n,p)=>n+(p.attempts||0),0);
 shell('<div class="section-title"><h2>Your learning progress</h2></div><div class="stats"><div class="stat"><strong>'+attempts+'</strong><span>Practice rounds</span></div><div class="stat"><strong>'+COURSES.filter(c=>(courseStats(c.id).bestPercent||0)>=.8).length+'</strong><span>Courses at 80%+</span></div><div class="stat"><strong>'+COURSES.length+'</strong><span>Available courses</span></div></div><div class="card"><h3>Course performance</h3>'+COURSES.map(c=>'<div style="margin:15px 0"><div class="row"><strong>'+c.icon+' '+escapeHTML(c.name)+'</strong><span class="muted">'+courseStats(c.id).best+'/'+(courseStats(c.id).bestTotal||20)+'</span></div><div class="progress-bar"><i style="width:'+(courseStats(c.id).bestPercent||0)*100+'%"></i></div><small class="muted">'+courseStats(c.id).attempts+' rounds completed</small></div>').join("")+'</div><p class="muted">Progress is saved in this browser on this device. It is not uploaded to a cloud account.</p><button class="btn btn-soft" data-action="reset">Reset local progress</button>');
}
const EXAM_SLOTS={
 "graphic-design":{date:"Thursday 17 December 2026",slots:[["9:00 AM–12:00 PM","Group A"],["1:00 PM–4:00 PM","Group B"]],note:"Graphic Design has two groups. Confirm your assigned group on your official candidate information."},
 "video-photo":{date:"Friday 18 December 2026",slots:[["9:00 AM–12:00 PM","Group A"],["1:00 PM–4:00 PM","Group B"]],note:"Video & Photo Editing has two groups. Confirm your assigned group on your official candidate information."},
 "data-analysis":{date:"Monday 21 December 2026",slots:[["9:00 AM–12:00 PM","No group stated"]]},
 "computer-appreciation":{date:"Monday 21 December 2026",slots:[["1:00 PM–4:00 PM","No group stated"]]},
 "ai-content":{date:"Tuesday 22 December 2026",slots:[["9:00 AM–12:00 PM","As listed"]]},
 "ai-prompt":{date:"Tuesday 22 December 2026",slots:[["9:00 AM–12:00 PM","As listed"]]},
 "digital-marketing":{date:"Tuesday 22 December 2026",slots:[["1:00 PM–4:00 PM","As listed"]]},
 "virtual-assistant":{date:"Tuesday 22 December 2026",slots:[["1:00 PM–4:00 PM","As listed"]]},
 "cctv-engineer":{date:"Tuesday 22 December 2026",slots:[["1:00 PM–4:00 PM","As listed"]]},
 "drone-pilot":{date:"Tuesday 22 December 2026",slots:[["1:00 PM–4:00 PM","As listed"]]},
 "phone-repairs":{date:"Tuesday 22 December 2026",slots:[["1:00 PM–4:00 PM","As listed"]]},
 "clean-energy":{date:"Tuesday 22 December 2026",slots:[["1:00 PM–4:00 PM","As listed"]]},
 "voice-acting":{date:"Tuesday 22 December 2026",slots:[["1:00 PM–4:00 PM","As listed"]]}
};
let timetableCourseId="data-analysis";
function timetable(){
 const selected=COURSES.find(c=>c.id===timetableCourseId)||COURSES.find(c=>c.id==="data-analysis")||COURSES[0];
 const slot=EXAM_SLOTS[selected.id];
 const slotRows=slot.slots.map(s=>'<div class="stat"><strong>'+escapeHTML(s[0])+'</strong><span>'+escapeHTML(s[1])+'</span></div>').join("");
 shell('<button class="back" data-view="home">← Home</button><div class="section-title"><h2>Check your exam schedule</h2></div><p class="muted">Choose the course you are preparing for to see its scheduled exam slot.</p><label class="field-label" for="examCourseSelect">Choose your course</label><select id="examCourseSelect" class="source-select">'+COURSES.map(c=>'<option value="'+escapeHTML(c.id)+'" '+(c.id===selected.id?'selected':'')+'>'+escapeHTML(c.name)+'</option>').join("")+'</select><section class="card" style="margin-top:14px"><div class="eyebrow">YOUR SELECTED COURSE</div><h2>'+escapeHTML(selected.name)+'</h2><div class="notice"><strong>Your official exam is not happening now.</strong><br>Your scheduled exam date is <strong>'+escapeHTML(slot.date)+'</strong>. The time shown below is West Africa Time (WAT).</div><div class="stats">'+slotRows+'</div>'+(slot.note?'<p class="muted">'+escapeHTML(slot.note)+'</p>':'')+'<div class="notice compact-notice"><strong>You do not have to wait until exam day to prepare.</strong> Practice is available right now. You can study lessons, answer practice questions and track your progress before your official exam.</div><button class="btn btn-primary btn-block" data-action="open-selected-course" data-course-id="'+escapeHTML(selected.id)+'">Start practising '+escapeHTML(selected.name)+' now →</button></section><div class="card" style="margin-top:14px"><p class="muted">This page displays the published Cohort 5 timetable. It does not verify your registration, eligibility or personal group assignment.</p><a href="https://mdeeg.im.gov.ng/timetable.pdf" target="_blank" rel="noopener">Open official MDEEG timetable PDF ↗</a></div>');
}
const TEXT_SIZE_KEY="skillup-champions-text-size-v1";
function applyTextSize(big){document.body.classList.toggle("big-text",!!big);const b=document.getElementById("textSizeToggle");if(b){b.textContent=big?"A−":"A+";b.setAttribute("aria-pressed",big?"true":"false");}}
let savedTextSize=false;try{savedTextSize=localStorage.getItem(TEXT_SIZE_KEY)==="1";}catch{}
applyTextSize(savedTextSize);
document.getElementById("textSizeToggle").addEventListener("click",()=>{const next=!document.body.classList.contains("big-text");applyTextSize(next);try{localStorage.setItem(TEXT_SIZE_KEY,next?"1":"0");}catch{}});
const THEME_KEY="skillup-champions-theme-v1";
function applyTheme(theme){document.body.dataset.theme=theme==="plum"?"plum":"classic";const b=document.getElementById("themeToggle");if(b){b.textContent=theme==="plum"?"◐ Plum & gold":"◐ Classic";b.setAttribute("aria-pressed",theme==="plum"?"true":"false");}}
let savedTheme="classic";try{savedTheme=localStorage.getItem(THEME_KEY)||"classic";}catch{}
applyTheme(savedTheme);
document.getElementById("themeToggle").addEventListener("click",()=>{const next=document.body.dataset.theme==="plum"?"classic":"plum";applyTheme(next);try{localStorage.setItem(THEME_KEY,next);}catch{}});
function toast(message){const t=document.getElementById("toast");if(!t)return;t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);}
app.addEventListener("click",e=>{
 const nav=e.target.closest("button[data-view],a[data-view]");if(nav){go(nav.dataset.view);return;}
 const card=e.target.closest(".course-card[data-course]");if(card){openCourse(card.dataset.course);return;}
 const selectedCourse=e.target.closest('[data-action="open-selected-course"]');if(selectedCourse){openCourse(selectedCourse.dataset.courseId);return;}
 const difficulty=e.target.closest("[data-difficulty]");if(difficulty){practiceDifficulty=difficulty.dataset.difficulty;selectedCount=Math.min(20,availableForDifficulty().length);levelPage();return;}
 const count=e.target.closest("[data-count]");if(count&&!count.disabled){selectedCount=Number(count.dataset.count);levelPage();return;}
 const level=e.target.closest("[data-level]");if(level){startPractice(20);return;}
 const answer=e.target.closest("[data-answer]");if(answer){if(!roundSubmitted){selectedAnswers[questionIndex]=Number(answer.dataset.answer);quizPage();}return;}
 const action=e.target.closest("[data-action]");if(!action)return;
 switch(action.dataset.action){
 case "lesson":go("lesson");break;
 case "course":go("course");break;
 case "choose-level":levelPage();break;
 case "start-exam":startPractice(practiceDifficulty==="all"?Math.min(selectedCount,availableForDifficulty().length):availableForDifficulty().length);break;
 case "exit-exam":if(confirm("Exit this timed drill? Your current answers will be submitted and locked."))finishRound(true);break;
 case "previous":if(!roundSubmitted){questionIndex=Math.max(0,questionIndex-1);quizPage();}break;
 case "next":if(!roundSubmitted){if(questionIndex===activeQuestions.length-1)finishRound(false);else{questionIndex++;quizPage();}}break;
 case "review":reviewPage();break;
 case "source-study":sourceQuestionIndex=0;sourceRevealed=false;sourceCategory="All topics";go("source-study");break;
 case "source-reveal":sourceRevealed=!sourceRevealed;sourceStudyPage();break;
 case "source-known":{const sq=sourceItems()[sourceQuestionIndex];sourceProgress[sq.id]="known";saveSourceProgress();moveSourceQuestion(1);break;}
 case "source-review":{const sq=sourceItems()[sourceQuestionIndex];sourceProgress[sq.id]="review";saveSourceProgress();moveSourceQuestion(1);break;}
 case "source-next":moveSourceQuestion(1);break;
 case "source-prev":moveSourceQuestion(-1);break;
 case "source-speak-question":{const sq=sourceItems()[sourceQuestionIndex];speakSourceText(sq.question);break;}
 case "source-speak-answer":{const sq=sourceItems()[sourceQuestionIndex];speakSourceText(sq.answer);break;}

 case "reset":if(confirm("Delete all SkillUp Champions progress saved in this browser?")){progress={};saveProgress();go("progress");}break;
 }
});
app.addEventListener("keydown",e=>{const card=e.target.closest(".course-card[data-course]");if(card&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openCourse(card.dataset.course);}});
app.addEventListener("change",e=>{if(e.target&&e.target.id==="sourceCategory"){sourceCategory=e.target.value;sourceQuestionIndex=0;sourceRevealed=false;sourceStudyPage();}else if(e.target&&e.target.id==="examCourseSelect"){timetableCourseId=e.target.value;timetable();}});
document.getElementById("bottomNav").addEventListener("click",e=>{const b=e.target.closest("button[data-view]");if(b)go(b.dataset.view);});
document.getElementById("soundToggle").addEventListener("click",()=>{
 if(!("speechSynthesis" in window)){toast("Read aloud is not supported in this browser.");return;}
 if(speechSynthesis.speaking){speechSynthesis.cancel();return;}
 const utterance=new SpeechSynthesisUtterance(app.innerText||"");
 utterance.lang="en";speechSynthesis.speak(utterance);
});
if("serviceWorker" in navigator && location.protocol!=="file:") window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
go("home");
