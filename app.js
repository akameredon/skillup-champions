const COURSES = window.SKILLUP_COURSES || [];
let progress = {};
try { progress = JSON.parse(localStorage.getItem("skillup-champions-progress-v2") || "{}"); } catch {}
let activeCourse = null, activeLevel = "Timed practice", questionIndex = 0, selectedAnswers = {}, activeQuestions = [], examTimer = null, remainingSeconds = 600, roundSubmitted = false;
const app = document.getElementById("app");
const appTitle = "SkillUp Champions";
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function saveProgress(){ try { localStorage.setItem("skillup-champions-progress-v2", JSON.stringify(progress)); } catch {} }
function go(view){ document.body.dataset.view = view; render(view); }
function courseStats(id){ return progress[id] || {attempts:0,best:0,correct:0}; }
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
}
function home(){
 const attempts=Object.values(progress).reduce((n,p)=>n+(p.attempts||0),0);
 const best=Object.values(progress).reduce((n,p)=>n+(p.best||0),0);
 shell('<section class="hero"><div class="eyebrow">SKILLUP IMO · COHORT 5</div><h1>Build skill. Build confidence.</h1><p>Learn the ideas behind your chosen course, practise with explanations and track your progress—one step at a time.</p><div class="hero-actions"><button class="btn btn-primary" data-view="learn">Explore 13 courses →</button><button class="btn btn-ghost" data-view="timetable">Exam timetable</button></div></section><div class="stats"><div class="stat"><strong>'+attempts+'</strong><span>Practice rounds</span></div><div class="stat"><strong>'+best+'</strong><span>Best answers</span></div><div class="stat"><strong>13</strong><span>Cohort 5 courses</span></div></div><div class="notice"><strong>Independent learning resource.</strong> This is not the official MDEEG portal. It does not verify candidate registration or exam eligibility. Never enter your real NIN, IMSSBN, passwords or OTPs here.</div><div class="section-title"><h2>Choose your course</h2></div><div class="course-grid">'+COURSES.map(courseCard).join("")+'</div>');
}
function courseCard(c){
 const s=courseStats(c.id);
 return '<article class="course-card" data-course="'+c.id+'"><div class="icon">'+c.icon+'</div><h3>'+escapeHTML(c.name)+'</h3><p>'+escapeHTML(c.summary)+'</p><div class="progress-bar"><i style="width:'+Math.min(100,s.best*5)+'%"></i></div><small class="muted">'+s.attempts+' practice rounds · Best '+s.best+'/5</small></article>';
}
function catalogue(view){
 shell('<button class="back" data-view="home">← Home</button><div class="section-title"><h2>'+(view==="learn"?"Choose a course to study":"Choose a course to practise")+'</h2><span class="muted">13 Cohort 5 tracks</span></div><div class="course-grid">'+COURSES.map(courseCard).join("")+'</div>');
}
function coursePage(){
 const c=activeCourse; if(!c){go("learn");return;}
 shell('<button class="back" data-view="learn">← All courses</button><section class="card"><div class="icon">'+c.icon+'</div><div class="eyebrow" style="color:var(--purple)">COHORT 5 COURSE</div><h2>'+escapeHTML(c.name)+'</h2><p class="muted">'+escapeHTML(c.summary)+'</p><div class="section-title"><h2>What you will study</h2></div><div class="lesson-box"><ul>'+c.topics.map(t=>'<li>'+escapeHTML(t)+'</li>').join("")+'</ul></div><h3>Practical activity</h3><p class="muted">'+escapeHTML(c.practical)+'</p><div class="stats"><div class="stat"><strong>'+c.questions.length+'</strong><span>Starter questions</span></div><div class="stat"><strong>'+courseStats(c.id).best+'/5</strong><span>Best score</span></div><div class="stat"><strong>'+courseStats(c.id).attempts+'</strong><span>Rounds</span></div></div><button class="btn btn-solid btn-block" data-action="lesson">Study this course</button><button class="btn btn-primary btn-block" style="margin-top:9px" data-action="choose-level">Start 20-question timed drill</button></section>');
}
function lessonPage(){
 const c=activeCourse;
 shell('<button class="back" data-action="course">← '+escapeHTML(c.name)+'</button><section class="card"><div class="eyebrow" style="color:var(--purple)">SHORT LESSON</div><h2>'+escapeHTML(c.name)+'</h2><p class="muted">'+escapeHTML(c.summary)+'</p><h3>Core lesson</h3><div class="lesson-box">'+escapeHTML(c.lesson)+'</div><h3>Topics in this course</h3><div>'+c.topics.map(t=>'<span class="topic-chip">'+escapeHTML(t)+'</span>').join("")+'</div><h3 style="margin-top:18px">Try it in practice</h3><p class="muted">'+escapeHTML(c.practical)+'</p><button class="btn btn-solid btn-block" data-action="choose-level">Check my understanding</button></section>');
}
function levelPage(){
 const c=activeCourse;
 shell('<button class="back" data-action="course">← '+escapeHTML(c.name)+'</button><section class="card"><div class="eyebrow" style="color:var(--purple)">REPORTED-FORMAT PRACTICE</div><h2>20 questions · 10 minutes</h2><p class="muted">This independent timed drill is designed around the reported format: 20 multiple-choice questions in 10 minutes. It is practice, not the official exam system.</p><div class="stats"><div class="stat"><strong>05</strong><span>Digital literacy</span></div><div class="stat"><strong>05</strong><span>Logical reasoning</span></div><div class="stat"><strong>10</strong><span>Course fundamentals</span></div></div><ul class="muted"><li>One answer per question.</li><li>Submit once at the end, or the drill submits automatically when time runs out.</li><li>After submission, answers are locked and you can review explanations.</li><li>This is a practice-round rule, not confirmation of the live exam rules.</li></ul><div class="notice">The Ministry's public exam notice confirms that candidates must be registered, have verified NIN and write only during their assigned time. It does not publish the question count, duration or pass mark on the pages checked. No official cut-off is assumed here. To access the real examination, use the <a href="https://mdeeg.im.gov.ng/pre-admission-exam" target="_blank" rel="noopener">official MDEEG exam page</a> or <a href="https://www.myimoapp.com/" target="_blank" rel="noopener">MyImoApp</a> during your assigned window. Never enter your NIN on SkillUp Champions.</div><p class="muted">Available for this course: '+c.questions.length+' questions in the drill pool.</p><button class="btn btn-solid btn-block" data-action="start-exam">Begin timed drill</button></section>');
}
function shuffleItems(items){const copy=[...items];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;}
function startPractice(){
 if(examTimer) clearInterval(examTimer);
 activeLevel="Timed practice";
 activeQuestions=shuffleItems(activeCourse.questions).map(q=>{const choices=q[1].map((text,index)=>({text,correct:index===q[2]}));const mixed=shuffleItems(choices);return [q[0],mixed.map(x=>x.text),mixed.findIndex(x=>x.correct),q[3],q[4],q[5]];});
 questionIndex=0;selectedAnswers={};remainingSeconds=600;roundSubmitted=false;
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
 shell('<button class="back" data-action="exit-exam">← Exit drill</button><div class="row"><strong>'+escapeHTML(activeCourse.name)+'</strong><span class="topic-chip">'+escapeHTML(q[5]||"Course Fundamentals")+'</span></div><div class="timer-strip"><span>QUESTION '+(questionIndex+1)+' OF '+count+'</span><strong id="timer">'+formatTime(remainingSeconds)+'</strong></div><div class="progress-bar"><i style="width:'+((questionIndex+1)/count*100)+'%"></i></div><section class="q-card" style="margin-top:16px"><h3>'+escapeHTML(q[0])+'</h3><div class="answers">'+q[1].map((a,i)=>'<button class="answer '+(selectedAnswers[questionIndex]===i?'selected':'')+'" data-answer="'+i+'"><span class="letter">'+("ABCD"[i])+'</span>'+escapeHTML(a)+'</button>').join("")+'</div><div class="quiz-actions"><button class="btn btn-soft" data-action="previous" '+(questionIndex===0?'disabled':'')+'>Previous</button><button class="btn btn-solid" data-action="next" '+(selectedAnswers[questionIndex]===undefined?'disabled':'')+'>'+(questionIndex===count-1?'Submit final answers':'Next →')+'</button></div></section><p class="muted" style="text-align:center">'+Object.keys(selectedAnswers).length+' of '+count+' answered · '+Math.max(0,Math.ceil(remainingSeconds/30))+' half-minute intervals remaining</p>');
}
function finishRound(autoSubmitted=false){
 if(roundSubmitted)return;
 roundSubmitted=true;
 if(examTimer){clearInterval(examTimer);examTimer=null;}
 const total=activeQuestions.length;
 const correct=activeQuestions.reduce((n,q,i)=>n+(selectedAnswers[i]===q[2]?1:0),0);
 const stats=courseStats(activeCourse.id);
 stats.attempts++;stats.best=Math.max(stats.best,correct);stats.correct=(stats.correct||0)+correct;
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
 shell('<div class="section-title"><h2>Your learning progress</h2></div><div class="stats"><div class="stat"><strong>'+attempts+'</strong><span>Practice rounds</span></div><div class="stat"><strong>'+COURSES.filter(c=>courseStats(c.id).best>=16).length+'</strong><span>Courses at 80%+</span></div><div class="stat"><strong>'+COURSES.length+'</strong><span>Available courses</span></div></div><div class="card"><h3>Course performance</h3>'+COURSES.map(c=>'<div style="margin:15px 0"><div class="row"><strong>'+c.icon+' '+escapeHTML(c.name)+'</strong><span class="muted">'+courseStats(c.id).best+'/5</span></div><div class="progress-bar"><i style="width:'+courseStats(c.id).best*5+'%"></i></div><small class="muted">'+courseStats(c.id).attempts+' rounds completed</small></div>').join("")+'</div><p class="muted">Progress is saved in this browser on this device. It is not uploaded to a cloud account.</p><button class="btn btn-soft" data-action="reset">Reset local progress</button>');
}
function timetable(){
 const rows=[["Thu 17 Dec 2026","9:00 AM–12:00 PM","Graphic Design","Group A"],["Thu 17 Dec 2026","1:00 PM–4:00 PM","Graphic Design","Group B"],["Fri 18 Dec 2026","9:00 AM–12:00 PM","Video & Photo Editing","Group A"],["Fri 18 Dec 2026","1:00 PM–4:00 PM","Video & Photo Editing","Group B"],["Mon 21 Dec 2026","9:00 AM–12:00 PM","Data Analysis","No group stated"],["Mon 21 Dec 2026","1:00 PM–4:00 PM","Computer Appreciation","No group stated"],["Tue 22 Dec 2026","9:00 AM–12:00 PM","AI Content Creation and AI Prompt Engineering","As listed"],["Tue 22 Dec 2026","1:00 PM–4:00 PM","Digital Marketing, Virtual Assistant, CCTV Engineer, Drone Pilot, Phone Repairs, Clean Energy and Voice Acting","As listed"]];
 shell('<button class="back" data-view="home">← Home</button><div class="section-title"><h2>Official Cohort 5 exam timetable</h2></div><div class="notice">Times shown are West Africa Time (WAT). This is a transcription of the published timetable. Check your own official assignment and group; do not infer your exam slot from this page.</div><div class="card" style="margin-top:14px"><div class="table-wrap"><table><thead><tr><th>Date</th><th>Time (WAT)</th><th>Course</th><th>Group</th></tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+escapeHTML(x)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div><p class="muted">The timetable does not verify individual candidate eligibility or assignment.</p><a href="https://mdeeg.im.gov.ng/timetable.pdf" target="_blank" rel="noopener">Open official MDEEG timetable PDF ↗</a></div>');
}
function toast(message){const t=document.getElementById("toast");if(!t)return;t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);}
app.addEventListener("click",e=>{
 const nav=e.target.closest("[data-view]");if(nav){go(nav.dataset.view);return;}
 const card=e.target.closest("[data-course]");if(card){activeCourse=COURSES.find(c=>c.id===card.dataset.course);go("course");return;}
 const level=e.target.closest("[data-level]");if(level){startPractice(level.dataset.level);return;}
 const answer=e.target.closest("[data-answer]");if(answer){if(!roundSubmitted){selectedAnswers[questionIndex]=Number(answer.dataset.answer);quizPage();}return;}
 const action=e.target.closest("[data-action]");if(!action)return;
 switch(action.dataset.action){
 case "lesson":go("lesson");break;
 case "course":go("course");break;
 case "choose-level":levelPage();break;
 case "start-exam":startPractice();break;
 case "exit-exam":if(confirm("Exit this timed drill? Your current answers will be submitted and locked."))finishRound(true);break;
 case "previous":if(!roundSubmitted){questionIndex=Math.max(0,questionIndex-1);quizPage();}break;
 case "next":if(!roundSubmitted){if(questionIndex===activeQuestions.length-1)finishRound(false);else{questionIndex++;quizPage();}}break;
 case "review":reviewPage();break;
 case "reset":if(confirm("Delete all SkillUp Champions progress saved in this browser?")){progress={};saveProgress();go("progress");}break;
 }
});
document.getElementById("bottomNav").addEventListener("click",e=>{const b=e.target.closest("[data-view]");if(b)go(b.dataset.view);});
document.getElementById("soundToggle").addEventListener("click",()=>{
 if(!("speechSynthesis" in window)){toast("Read aloud is not supported in this browser.");return;}
 if(speechSynthesis.speaking){speechSynthesis.cancel();return;}
 const utterance=new SpeechSynthesisUtterance(app.innerText||"");
 utterance.lang="en";speechSynthesis.speak(utterance);
});
if("serviceWorker" in navigator && location.protocol!=="file:") window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
go("home");
