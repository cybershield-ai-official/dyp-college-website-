/* =====================================================================
   Dr. D. Y. Patil ACS Junior College — website script
   Plain JavaScript, no libraries. Everything sits inside one block { }
   so no variables leak into the global scope.
   Data (facilities, events, gallery photos) is kept in arrays at the top:
   edit an array to change what the page shows.
   ===================================================================== */
{
// ----- Data: facilities and events (edit these arrays to change the page) -----
const facilities = [
 ["Smart classrooms","Digital boards and projectors in spacious, airy classrooms.",'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'],
 ["Science laboratories","Separate Physics, Chemistry and Biology labs for practicals.",'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/>'],
 ["Computer lab","Modern computers with internet for coding and IT practicals.",'<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M2 20h20"/>'],
 ["Library","Textbooks, reference books, journals and a quiet reading hall.",'<path d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM8 7h7"/>'],
 ["Sports ground","Space for cricket, kabaddi, athletics and indoor games.",'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'],
 ["Auditorium","Hall for seminars, Annual Day and cultural programmes.",'<path d="M3 21V9l9-6 9 6v12M9 21v-6h6v6"/>'],
 ["CCTV & safety","Secure campus with CCTV and fire-safety equipment.",'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>'],
 ["Near the station","Short walk from Akurdi Railway Station for easy travel.",'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M8 21l2-4M16 21l-2-4M5 11h14"/>']
];
const events = [
 // [category, title, when, description, photo]
 ["academic","Innovation Exhibition 2026","2026","Students showcased working science models and projects to guests and judges.","images/science2.jpg"],
 ["academic","Guest Lecture: Careers & GST","Career guidance","CA Govind Chomal guided students on career options and the basics of GST.","images/guest-lecture.jpg"],
 ["cultural","Traditional Day","Campus celebration","Students and staff of the D. Y. Patil Educational Complex celebrated in colourful traditional dress.","images/traditional-day.jpg"],
 ["sports","International Yoga Day","21 June","Mass yoga session promoting health and mindfulness.","images/yoga-day.jpg"]
];
// Gallery photos: [file, caption, showInGrid?, badge?, wide?]  (hidden photos still appear in the viewer, right after the tile before them)
const gallery = [
 ["images/campus.jpg","Aerial view of the Dr. D. Y. Patil Educational Complex, Akurdi"],
 ["images/gate.jpg","Main gate"],
 ["images/classroom1.jpg","Classrooms: students writing an exam in a spacious classroom", true, "+1 photo"],
 ["images/classroom2.jpg","Classrooms: bright, airy rooms with large windows", false],
 ["images/library1.jpg","Library: reading hall and bookshelves", true, "+2 photos"],
 ["images/library2.jpg","Library: students browsing reference books", false],
 ["images/library3.jpg","Library: issue counter and reading area", false],
 ["images/guest-lecture.jpg","Guest lecture: career counselling & GST"],
 ["images/science1.jpg","Innovation Exhibition 2026: students explaining their project to a guest", true, "+3 photos"],
 ["images/science2.jpg","Innovation Exhibition 2026: guests visiting student models", false],
 ["images/science3.jpg","Innovation Exhibition 2026: a guest reviewing a working model", false],
 ["images/science4.jpg","Innovation Exhibition 2026: students presenting their city model", false],
 ["images/traditional-day.jpg","Traditional Day at the D. Y. Patil Educational Complex, Akurdi", true, "", true]
];

// ----- Render facilities -----
document.getElementById('facList').innerHTML = facilities.map(([t,d,ic]) =>
 `<div class="reveal"><svg viewBox="0 0 24 24">${ic}</svg><h3>${t}</h3><p>${d}</p></div>`).join('');

// ----- Render events + filter tabs -----
const evList = document.getElementById('evList');
function showEvents(f){
 evList.innerHTML = events.filter(e => f==='all' || e[0]===f).map(([c,t,d,p,img]) =>
  `<article class="ev"><div class="pic"><img src="${img}" alt="${t}" loading="lazy"></div><div class="body"><small>${d}</small><h3>${t}</h3><p>${p}</p></div></article>`).join('');
}

// ----- Render gallery + lightbox -----
document.getElementById('galList').innerHTML = gallery.map(([src,cap,show,badge,wide],i) => show===false ? '' :
 `<button${wide ? ' class="wide"' : ''} data-i="${i}"><img src="${src}" alt="" loading="lazy">${badge ? `<em>${badge}</em>` : ''}<span>${cap.split(':')[0]}</span><span class="sr"> — open photo: ${cap}</span></button>`).join('');
const lb = document.getElementById('lb'), lbImg = document.getElementById('lbImg'), lbCap = document.getElementById('lbCap');
let cur = 0, lastFocus = null;
function openLb(i){
 cur = (i + gallery.length) % gallery.length;
 lbImg.src = gallery[cur][0]; lbImg.alt = gallery[cur][1]; lbCap.textContent = gallery[cur][1];
 if(!lb.classList.contains('open')){ lastFocus = document.activeElement; lb.classList.add('open'); document.body.style.overflow='hidden'; document.getElementById('lbX').focus(); }
}
function closeLb(){ lb.classList.remove('open'); document.body.style.overflow=''; if(lastFocus) lastFocus.focus(); }
document.getElementById('galList').addEventListener('click', e => { const b = e.target.closest('button'); if(b) openLb(+b.dataset.i); });
document.getElementById('lbX').addEventListener('click', closeLb);
document.getElementById('glBtn').addEventListener('click', () => openLb(gallery.findIndex(g => g[0]==='images/guest-lecture.jpg')));
document.getElementById('lbP').addEventListener('click', () => openLb(cur-1));
document.getElementById('lbN').addEventListener('click', () => openLb(cur+1));
lb.addEventListener('click', e => { if(e.target === lb) closeLb(); });
document.addEventListener('keydown', e => {
 if(!lb.classList.contains('open')) return;
 if(e.key==='Escape') closeLb(); if(e.key==='ArrowLeft') openLb(cur-1); if(e.key==='ArrowRight') openLb(cur+1);
});
// ----- Science exhibition slideshow (photos are the gallery items starting with images/science) -----
const sci = gallery.map((g,i) => [g,i]).filter(([g]) => g[0].startsWith('images/science'));
const sciBox = document.getElementById('sciSlides'), sciDots = document.getElementById('sciDots');
sciBox.innerHTML = sci.map(([g,i]) => `<button data-i="${i}" aria-label="Open photo: ${g[1]}"><img src="${g[0]}" alt="${g[1]}" loading="lazy"></button>`).join('');
sciDots.innerHTML = sci.map((s,n) => `<button data-n="${n}" aria-label="Go to photo ${n+1}"></button>`).join('');
let sciN = 0;
function sciGo(n){ sciN = (n + sci.length) % sci.length; sciBox.scrollTo({left: sciN * sciBox.clientWidth, behavior:'smooth'}); }
function sciMark(){ sciN = Math.round(sciBox.scrollLeft / sciBox.clientWidth); [...sciDots.children].forEach((d,k) => d.classList.toggle('on', k===sciN)); }
sciBox.addEventListener('scroll', sciMark, {passive:true}); sciMark();
document.getElementById('sciPrev').addEventListener('click', () => sciGo(sciN-1));
document.getElementById('sciNext').addEventListener('click', () => sciGo(sciN+1));
sciDots.addEventListener('click', e => { const d = e.target.closest('button'); if(d) sciGo(+d.dataset.n); });
sciBox.addEventListener('keydown', e => { if(e.key==='ArrowRight') sciGo(sciN+1); if(e.key==='ArrowLeft') sciGo(sciN-1); });
sciBox.addEventListener('click', e => { const b = e.target.closest('button'); if(b) openLb(+b.dataset.i); });
// auto-advance every 4 s, paused while the pointer is over it
let sciTimer = setInterval(() => sciGo(sciN+1), 4000);
const sciCard = sciBox.parentElement;
sciCard.addEventListener('pointerenter', () => clearInterval(sciTimer));
sciCard.addEventListener('pointerleave', () => { clearInterval(sciTimer); sciTimer = setInterval(() => sciGo(sciN+1), 4000); });
if(matchMedia('(prefers-reduced-motion: reduce)').matches) clearInterval(sciTimer);

// swipe on phones
let sx = 0;
lb.addEventListener('touchstart', e => sx = e.touches[0].clientX, {passive:true});
lb.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if(Math.abs(dx) > 50) openLb(cur + (dx < 0 ? 1 : -1)); });
showEvents('all');
document.getElementById('tabs').addEventListener('click', e => {
 const b = e.target.closest('button'); if(!b) return;
 document.querySelectorAll('#tabs button').forEach(x => x.classList.toggle('on', x===b));
 showEvents(b.dataset.f);
});

// ----- Mobile menu -----
const nav = document.getElementById('nav'), menuBtn = document.getElementById('menuBtn');
menuBtn.addEventListener('click', () => {
 const open = nav.classList.toggle('open');
 menuBtn.setAttribute('aria-expanded', open); menuBtn.textContent = open ? '✕' : '☰';
});
nav.addEventListener('click', e => { if(e.target.tagName==='A'){ nav.classList.remove('open'); menuBtn.textContent='☰'; } });

// ----- Header shadow, back-to-top, active link -----
const header = document.getElementById('top'), totop = document.getElementById('totop');
const links = [...document.querySelectorAll('nav a')];
window.addEventListener('scroll', () => {
 header.classList.toggle('scrolled', scrollY > 10);
 totop.classList.toggle('show', scrollY > 600);
 let cur = '';
 document.querySelectorAll('section[id]').forEach(s => { if(scrollY >= s.offsetTop - 120) cur = s.id; });
 links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#'+cur));
});
totop.addEventListener('click', () => scrollTo({top:0, behavior:'smooth'}));

// ----- Scroll reveal + counters -----
const revealObs = new IntersectionObserver(items => items.forEach(i => {
 if(i.isIntersecting){ i.target.classList.add('show'); revealObs.unobserve(i.target); }
}), {threshold:.15});
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

const countObs = new IntersectionObserver(items => items.forEach(i => {
 if(!i.isIntersecting) return;
 const el = i.target, end = +el.dataset.count, plus = el.hasAttribute('data-plus');
 let n = 0; const step = Math.max(1, Math.ceil(end/60));
 const t = setInterval(() => { n = Math.min(end, n+step); el.textContent = n + (plus && n===end ? '+' : ''); if(n===end) clearInterval(t); }, 25);
 countObs.unobserve(el);
}), {threshold:.6});
document.querySelectorAll('[data-count]').forEach(el => countObs.observe(el));

// ----- Enquiry form: validation + real submission (Netlify Forms) -----
// Netlify stores submissions in the site dashboard. Anywhere else (a local file, a preview) the
// request fails and we say so honestly instead of pretending it was sent.
const $ = id => document.getElementById(id);
const form = $('form'), fname=$('fname'), fphone=$('fphone'), femail=$('femail'), fstream=$('fstream'), fconsent=$('fconsent'), fsend=$('fsend'), ok=$('ok');
fphone.addEventListener('input', () => { fphone.value = fphone.value.replace(/\D/g,'').slice(0,10); });
const fieldErr = (input, errId, msg) => { $(errId).textContent = msg; input.setAttribute('aria-invalid', msg ? 'true' : 'false'); return !msg; };
form.addEventListener('submit', async e => {
 e.preventDefault();
 const name = fname.value.trim(), email = femail.value.trim();
 const checks = [
  [fname, fieldErr(fname,'e1', name.length < 3 ? 'Please enter the full name.' : '')],
  [fphone, fieldErr(fphone,'e2', /^[6-9]\d{9}$/.test(fphone.value) ? '' : 'Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9.')],
  [femail, fieldErr(femail,'e4', !email || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? '' : 'Enter a valid email address, or leave it empty.')],
  [fstream, fieldErr(fstream,'e3', fstream.value ? '' : 'Please choose a stream.')],
  [fconsent, fieldErr(fconsent,'e5', fconsent.checked ? '' : 'Please tick the box so the office can contact you.')]
 ];
 const firstBad = checks.find(([, good]) => !good);
 if(firstBad){ firstBad[0].focus(); return; }
 if(form.elements['bot-field'].value) return; // spam bot filled the hidden field
 fsend.disabled = true; fsend.textContent = 'Sending…'; ok.className = 'ok'; ok.style.display = 'none';
 try{
  const res = await fetch('/', {method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:new URLSearchParams(new FormData(form)).toString()});
  if(!res.ok) throw new Error('HTTP ' + res.status);
  ok.textContent = `Thank you, ${name}! Your ${fstream.value} enquiry has been sent. The college office will contact you on ${fphone.value}.`;
  form.reset();
 }catch(err){
  ok.className = 'ok fail';
  ok.innerHTML = 'Sorry, your enquiry could not be sent right now. Please call <a href="tel:+912027658165">+91-20-27658165</a> or email <a href="mailto:info@dypacsjuniorcollege.ac.in">info@dypacsjuniorcollege.ac.in</a>.';
 }finally{
  ok.style.display = 'block'; fsend.disabled = false; fsend.textContent = 'Send enquiry';
 }
});

// ----- Dark mode button: follows the device setting until the visitor chooses, then remembers -----
const root = document.documentElement, themeBtn = document.getElementById('themeBtn');
const systemDark = matchMedia('(prefers-color-scheme: dark)');
function isDark(){ return root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches; }
function paintTheme(){
 root.classList.toggle('dark', isDark());
 themeBtn.setAttribute('aria-label', isDark() ? 'Switch to light mode' : 'Switch to dark mode');
}
try { const saved = localStorage.getItem('dyp-theme'); if(saved) root.dataset.theme = saved; } catch(e) {}
paintTheme();
systemDark.addEventListener('change', paintTheme);
themeBtn.addEventListener('click', () => {
 root.dataset.theme = isDark() ? 'light' : 'dark';
 try { localStorage.setItem('dyp-theme', root.dataset.theme); } catch(e) {}
 paintTheme();
});

// ----- "Which stream suits me?" quiz -----
// Each answer adds points to one stream: a = Arts, c = Commerce, s = Science
const streams = {
 a: {name:'Arts', msg:'You enjoy ideas, people, languages and society, which is what Arts is about. It leads to law, journalism, civil services, psychology and teaching.'},
 c: {name:'Commerce', msg:'You enjoy numbers, planning and how businesses work, which is what Commerce is about. It leads to CA, management, banking and starting your own business.'},
 s: {name:'Science', msg:'You enjoy experiments, formulas and building things, which is what Science is about. It leads to engineering, medicine, research and technology.'}
};
const questions = [
 ["Which subject do you enjoy most?", [["Maths, Physics or Biology",{s:2}],["Accounts and business studies",{c:2}],["History, languages or psychology",{a:2}]]],
 ["Which project sounds more fun?", [["Building a working model or robot",{s:1}],["Running a stall at the college fair",{c:1}],["Writing and acting in a short play",{a:1}]]],
 ["Your dream career is closer to…", [["Engineer, doctor or scientist",{s:2}],["CA, manager or entrepreneur",{c:2}],["Lawyer, journalist or civil servant",{a:2}],["I'm not sure yet",{}]]],
 ["How do you like to solve problems?", [["Experiments and formulas",{s:1}],["Planning, numbers and budgets",{c:1}],["Discussion, reading and understanding people",{a:1}]]],
 ["Which would you rather read?", [["A science or technology article",{s:1}],["A business or stock-market story",{c:1}],["A novel or a story about history",{a:1}]]]
];
const quizBody = document.getElementById('quizBody');
let qi = 0, score = {a:0, c:0, s:0};
function showQuestion(){
 const [text, opts] = questions[qi];
 quizBody.innerHTML = `<div class="qbar"><span style="width:${qi/questions.length*100}%"></span></div>
  <p class="qstep">Question ${qi+1} of ${questions.length}</p><p class="qtext">${text}</p>
  <div class="qopts">${opts.map(([label],k) => `<button type="button" data-k="${k}">${label}</button>`).join('')}</div>`;
}
function showResult(){
 const keys = Object.keys(streams), total = keys.reduce((t,k) => t + score[k], 0) || 1;
 const best = Math.max(...keys.map(k => score[k])), winners = keys.filter(k => score[k] === best);
 const stream = winners.length === 1 && best > 0 ? streams[winners[0]].name : '';
 const msg = stream ? streams[winners[0]].msg : 'Your interests are spread across more than one stream. Meet our teachers to talk through your options before you decide.';
 const pct = Object.fromEntries(keys.map(k => [k, Math.round(score[k]/total*100)]));
 quizBody.innerHTML = `<div class="qbar"><span style="width:100%"></span></div><div class="qresult">
  <h4>${stream ? stream + ' looks like a great fit' : 'More than one stream suits you'}</h4><p>${msg}</p>
  <div class="qscore">${keys.map(k => `<div>${streams[k].name}<i><b style="width:0" data-w="${pct[k]}"></b></i>${pct[k]}%</div>`).join('')}</div>
  <div class="qactions"><button type="button" class="btn send" id="qEnquire">Enquire about ${stream || 'admissions'}</button><button type="button" class="btn ghost" id="qAgain">Take the quiz again</button></div></div>`;
 requestAnimationFrame(() => quizBody.querySelectorAll('.qscore b').forEach(b => b.style.width = b.dataset.w + '%'));
 document.getElementById('qAgain').addEventListener('click', () => { qi = 0; score = {a:0, c:0, s:0}; showQuestion(); quizBody.querySelector('button').focus(); });
 document.getElementById('qEnquire').addEventListener('click', () => {
  if(stream) document.getElementById('fstream').value = stream;
  document.getElementById('contact').scrollIntoView({behavior:'smooth'});
  document.getElementById('fname').focus({preventScroll:true});
 });
}
quizBody.addEventListener('click', e => {
 const b = e.target.closest('.qopts button'); if(!b) return;
 const pts = questions[qi][1][+b.dataset.k][1];
 for(const k in pts) score[k] += pts[k]; qi++;
 qi < questions.length ? showQuestion() : showResult();
 const first = quizBody.querySelector('button'); if(first) first.focus({preventScroll:true});
});
showQuestion();

// =====================================================================
// Admission Assistant: an offline chat helper
// It does NOT call any online AI. It understands typed questions with
// simple natural-language matching (keywords, synonyms and spelling-mistake
// tolerance) and answers ONLY from the college's real admission pages.
// =====================================================================
const asLaunch = document.getElementById('asLaunch'), asPanel = document.getElementById('asPanel');
const asLog = document.getElementById('asLog'), asChips = document.getElementById('asChips');
const asForm = document.getElementById('asForm'), asInput = document.getElementById('asInput');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const APPLY_URL = 'https://dypjrc.edunexttechnologies.com/mvc/std/DynamicEnquiryForm';

// ---- Knowledge: facts from the college website (Admissions, Courses, About pages) ----
const subjects = {
 Arts: ['<b>Compulsory:</b> English, Economics, Geography, Environmental Science, Physical Education','<b>Second language (choose 1):</b> Marathi or Hindi','<b>Group A (choose 1):</b> Political Science or Sociology','<b>Group B (choose 1):</b> History or Psychology'],
 Commerce: ['<b>Compulsory:</b> English, IT, Environmental Education, Health &amp; Physical Education','<b>Optional (any 4):</b> Economics, Mathematics &amp; Statistics, Secretarial Practice, Organisation of Commerce and Management, Book-keeping and Accountancy'],
 Science: ['<b>Compulsory:</b> English, Environmental Education, Health &amp; Physical Education','<b>Electives:</b> Physics and Chemistry, plus any 2 of Mathematics &amp; Statistics, Biology or Economics','<b>Any 1:</b> Information Technology or Computer Science (bifocal)']
};
const docs = ['SSC (10th) mark sheet or equivalent, passed in at least 5 subjects including English','School leaving certificate','Migration certificate (if you are from another board)','Caste certificate, validity and non-creamy layer certificate (if applicable)','Photocopies of all the above for the office'];
const list = items => '<ul>' + items.map(i => `<li>${i}</li>`).join('') + '</ul>';

// Each topic: words that trigger it, its answer and follow-up buttons
const topics = [
 {id:'guide', keys:['guide','step by step','start','begin','help me apply','admission guide','walk me'], run:() => startGuide()},
 {id:'quiz', keys:['quiz','test','which stream','choose stream','confused','suit','suits me','not sure','decide','help me choose'], run:() => startQuiz()},
 {id:'eligible', keys:['eligible','eligibility','qualify','criteria','10th','ssc','cbse','icse','board','who can apply','requirement','percentage','marks','cutoff','merit'],
  say:'<p>Students who have passed <b>10th (SSC, CBSE, ICSE or an equivalent board)</b> can apply.</p><p>Admission is on <b>merit and seat availability</b>. Std XI admission is done through the <b>centralised admission process</b>. The website doesn\'t list a cut-off percentage; the office can tell you the latest.</p>',
  chips:['Documents needed','How to apply','Guide me step by step']},
 {id:'docs', keys:['document','documents','papers','certificate','marksheet','mark sheet','leaving','lc','migration','caste','creamy','what to bring','paperwork'],
  say:'<p>Keep these ready:</p>'+list(docs)+'<p>Admission is confirmed only after <b>all</b> documents are submitted.</p>', chips:['How to apply','Fees','Guide me step by step']},
 {id:'apply', keys:['apply','application','process','procedure','steps','how to join','admission form','form','register','enrol','enroll','join','take admission','get admission','admission process','admission form'],
  say:`<p>How to apply:</p><ol><li>Fill in the admission form carefully (available at the college office, or online).</li><li>Submit it with photocopies of all documents at the office.</li><li>Admission is confirmed once every document is submitted. Taking a form doesn't guarantee a seat; fees are paid the same day and the form is signed by the authorities.</li></ol><p><a href="${APPLY_URL}" target="_blank" rel="noopener">Open the official Apply Now form ↗</a></p>`,
  chips:['Fill the enquiry form here','Documents needed','Fees']},
 {id:'fees', keys:['fee','fees','cost','tuition','charges','money','pay','payment','price','expensive','how much'],
  say:'<p>The college website lists <b>tuition fees of ₹32,200 per year</b>.</p><p>It doesn\'t say which stream this is for, or what else is charged, so please <b>confirm the fee for your stream with the office</b>: +91-20-27658165.</p>', chips:['Contact the office','How to apply']},
 {id:'dates', keys:['date','dates','deadline','last date','when','schedule','timeline','start date','2027'],
  say:'<p>Admissions for <b>2027–28</b> are the next intake. The website doesn\'t list dates yet, so please call the office (+91-20-27658165) or check the college website for the schedule.</p>', chips:['Contact the office','Guide me step by step']},
 {id:'arts', keys:['arts','art','humanities','psychology','sociology','history','political','geography','marathi','hindi'], say:() => '<p><b>Arts subjects</b></p>'+list(subjects.Arts), chips:['Commerce subjects','Science subjects','Help me choose']},
 {id:'commerce', keys:['commerce','accounts','accountancy','book-keeping','bookkeeping','secretarial','business'], say:() => '<p><b>Commerce subjects</b></p>'+list(subjects.Commerce)+'<p>Guidance for CA Foundation, CUET and BBA/BMS entrances.</p>', chips:['Arts subjects','Science subjects','Help me choose']},
 {id:'science', keys:['science','physics','chemistry','biology','maths','mathematics','computer','pcm','pcb','jee','neet','cet'], say:() => '<p><b>Science subjects</b></p>'+list(subjects.Science)+'<p>Guidance for JEE, NEET and MHT-CET.</p>', chips:['Arts subjects','Commerce subjects','Help me choose']},
 {id:'streams', keys:['stream','streams','course','courses','subjects','offer','available','options'],
  say:'<p>We offer three streams for Class 11 and 12 under the <b>Maharashtra State Board</b>: <b>Arts, Commerce and Science</b>.</p><p>Which one\'s subjects would you like to see?</p>', chips:['Arts subjects','Commerce subjects','Science subjects','Help me choose']},
 {id:'rules', keys:['rule','rules','attendance','id card','mobile','phone use','ragging','discipline','parking','regulation'],
  say:'<p>Key rules:</p>'+list(['At least <b>75% attendance</b> in lectures and practicals','Carry and display your <b>ID card</b> on campus','<b>No mobiles in classrooms</b>: a phone used there is confiscated (₹500 fine)','<b>Ragging</b> is strictly prohibited','Park vehicles outside the college premises']), chips:['How to apply','Fees']},
 {id:'seats', keys:['seat','seats','intake','capacity','how many students'],
  say:'<p>The college website lists a <b>total intake of 80</b>. Please ask the office how many seats are available in your stream.</p>', chips:['Contact the office','How to apply']},
 {id:'contact', keys:['contact','call','phone','number','email','mail','address','location','where','reach','office','visit','map'],
  say:'<p><b>Phone:</b> +91-20-27658165<br><b>Email:</b> info@dypacsjuniorcollege.ac.in<br><b>Address:</b> Near Akurdi Railway Station, Sector-29, Pradhikaran, Akurdi, Pune 411044</p><p><a href="https://www.google.com/maps/search/?api=1&amp;query=Dr.+D.+Y.+Patil+Arts+Commerce+Science+Junior+College+Akurdi+Pune" target="_blank" rel="noopener">Open in Google Maps ↗</a></p>', chips:['Fill the enquiry form here','How to apply']},
 {id:'about', keys:['about','established','principal','history of college','since','founded','board affiliation','udise','u-dise'],
  say:'<p>Dr. D. Y. Patil Arts, Commerce and Science Junior College, Akurdi was <b>established in 2018</b> and is approved by the <b>Maharashtra State Board</b>. The principal is <b>Dr. H. D. Biradar</b>.</p>', chips:['Streams','How to apply']},
 {id:'hello', keys:['hi','hello','hey','namaste','good morning','good evening'], say:'<p>Hello! How can I help with your admission?</p>', chips:['Guide me step by step','Am I eligible?','Fees','Help me choose']},
 {id:'thanks', keys:['thanks','thank you','thank','ok thanks','bye','great'], say:'<p>You\'re welcome. All the best with your admission!</p>', chips:['Guide me step by step','Contact the office']}
];

// Buttons that map straight to a topic
const chipTopic = {'Am I eligible?':'eligible','Documents needed':'docs','How to apply':'apply','Fees':'fees','Streams':'streams','Contact the office':'contact',
 'Arts subjects':'arts','Commerce subjects':'commerce','Science subjects':'science','Help me choose':'quiz','Take the stream quiz':'quiz','Guide me step by step':'guide','Rules':'rules'};

// ---- Understanding typed text: keywords + spelling-mistake tolerance ----
const norm = t => t.toLowerCase().replace(/[^a-z0-9\s-]/g,' ').replace(/\s+/g,' ').trim();
function editDistance(a, b){ // Levenshtein distance: how many letter changes turn a into b
 const d = Array.from({length:a.length+1}, (_,i) => [i, ...Array(b.length).fill(0)]);
 for(let j=1;j<=b.length;j++) d[0][j] = j;
 for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++)
  d[i][j] = Math.min(d[i-1][j]+1, d[i][j-1]+1, d[i-1][j-1] + (a[i-1]===b[j-1] ? 0 : 1));
 return d[a.length][b.length];
}
function understand(text){
 const t = ' ' + norm(text) + ' ', words = t.trim().split(' ');
 let best = null, bestScore = 0;
 for(const topic of topics){
  let s = 0;
  for(const k of topic.keys){
   if(k.includes(' ')){ if(t.includes(' '+k+' ')) s += 3; continue; }
   if(words.includes(k)) s += 2;
   else if(k.length >= 4 && words.some(w => w.length >= 4 && Math.abs(w.length-k.length) <= 2 && editDistance(w,k) <= (k.length >= 8 ? 2 : 1))) s += 1.5; // typos: "documnets" → documents, "fess" → fees
  }
  if(s > bestScore){ bestScore = s; best = topic; }
 }
 return bestScore >= 1.5 ? best : null;
}

// ---- Chat display helpers ----
function addMsg(html, who){
 const m = document.createElement('div'); m.className = 'as-msg as-' + who;
 if(who === 'user') m.textContent = html; else m.innerHTML = html; // user text is never treated as HTML
 asLog.appendChild(m); asLog.scrollTop = asLog.scrollHeight; return m;
}
function setChips(labels){ asChips.innerHTML = (labels||[]).map(l => `<button type="button">${l}</button>`).join(''); }
// ---- Read aloud: uses the browser's built-in voice (works offline) ----
const canSpeak = 'speechSynthesis' in window;
function addSpeak(m){
 if(!canSpeak) return;
 const b = document.createElement('button'); b.type = 'button'; b.className = 'as-speak';
 b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>Read aloud';
 m.appendChild(b);
}
function resetSpeak(){ asLog.querySelectorAll('.as-speak.on').forEach(x => { x.classList.remove('on'); x.lastChild.textContent = 'Read aloud'; }); }
function speak(b){ // read one answer aloud
 speechSynthesis.cancel(); resetSpeak();
 const text = [...b.parentElement.childNodes].filter(n => n !== b).map(n => n.textContent).join(' ').replace(/[↗🎉✓]/g,'');
 const u = new SpeechSynthesisUtterance(text); u.lang = 'en-IN'; u.rate = 1;
 const v = speechSynthesis.getVoices().find(v => v.lang === 'en-IN'); if(v) u.voice = v;
 u.onend = u.onerror = () => { b.classList.remove('on'); b.lastChild.textContent = 'Read aloud'; };
 b.classList.add('on'); b.lastChild.textContent = 'Stop'; speechSynthesis.speak(u);
}
asLog.addEventListener('click', e => {
 const b = e.target.closest('.as-speak'); if(!b) return;
 if(b.classList.contains('on')){ speechSynthesis.cancel(); resetSpeak(); } else speak(b);
});

// ---- Auto read-aloud switch (header): off by default, remembered on this device ----
const asAuto = document.getElementById('asAuto');
let autoRead = false;
try { autoRead = localStorage.getItem('dyp-autoread') === 'on'; } catch(e) {}
function paintAuto(){ asAuto.setAttribute('aria-pressed', autoRead); asAuto.setAttribute('aria-label', 'Read answers aloud automatically: ' + (autoRead ? 'on' : 'off')); }
if(!canSpeak) asAuto.hidden = true;
paintAuto();
asAuto.addEventListener('click', () => {
 autoRead = !autoRead; paintAuto();
 try { localStorage.setItem('dyp-autoread', autoRead ? 'on' : 'off'); } catch(e) {}
 const note = document.createElement('div'); note.className = 'as-note';
 note.textContent = autoRead ? '🔊 Auto read-aloud is on' : '🔇 Auto read-aloud is off';
 asLog.appendChild(note); asLog.scrollTop = asLog.scrollHeight;
 if(!autoRead){ speechSynthesis.cancel(); resetSpeak(); }
 else { const last = [...asLog.querySelectorAll('.as-bot .as-speak')].pop(); if(last) speak(last); }
});
function showBot(html){ // add an answer, then read it if auto read-aloud is on
 const m = addMsg(html,'bot'); addSpeak(m);
 if(autoRead && canSpeak){ const b = m.querySelector('.as-speak'); if(b) speak(b); }
}
function botSay(html, chips){
 setChips([]);
 if(reduceMotion){ showBot(html); setChips(chips); return; }
 const typing = addMsg('<span class="as-typing"><i></i><i></i><i></i></span>','bot'); typing.style.padding = '0';
 setTimeout(() => { typing.remove(); showBot(html); setChips(chips); }, 450);
}
let mode = null; // null = free chat · 'quiz' · 'guide'
function answerTopic(topic){
 if(topic.run) return topic.run();
 botSay(typeof topic.say === 'function' ? topic.say() : topic.say, topic.chips);
}

// ---- Stream quiz inside the chat (same questions as the quiz on the page) ----
let cq = 0, cscore = {a:0, c:0, s:0};
function startQuiz(){ mode = 'quiz'; cq = 0; cscore = {a:0, c:0, s:0}; botSay('<p>Let\'s find your stream. Tap an answer for each of 5 questions.</p>'); setTimeout(askQuiz, reduceMotion ? 0 : 500); }
function askQuiz(){ const [q, opts] = questions[cq]; botSay(`<p class="as-progress">Question ${cq+1} of ${questions.length}</p><p>${q}</p>`, opts.map(o => o[0])); }
function quizAnswer(label){
 const opt = questions[cq][1].find(o => o[0] === label); if(!opt) return botSay('<p>Please tap one of the answers below.</p>', questions[cq][1].map(o => o[0]));
 for(const k in opt[1]) cscore[k] += opt[1][k];
 if(++cq < questions.length) return askQuiz();
 mode = guideStep ? 'guide' : null;
 const keys = Object.keys(streams), best = Math.max(...keys.map(k => cscore[k])), win = keys.filter(k => cscore[k] === best);
 if(win.length === 1 && best > 0){
  const s = streams[win[0]]; chosenStream = s.name;
  botSay(`<p><b>${s.name} looks like a great fit!</b></p><p>${s.msg}</p>`, guideStep ? ['Continue to documents'] : [`${s.name} subjects`,'Guide me step by step','Fill the enquiry form here']);
 } else {
  botSay('<p><b>More than one stream suits you.</b> Meet our teachers to talk through your options before you decide.</p>', guideStep ? ['Continue to documents'] : ['Streams','Contact the office']);
 }
}

// ---- Step-by-step admission guide ----
let guideStep = 0, chosenStream = '', ticked = new Set();
function startGuide(){ mode = 'guide'; guideStep = 1; chosenStream = '';
 botSay('<p><b>Step 1 of 4: Eligibility</b></p><p>Have you passed (or are you appearing for) <b>10th</b> from SSC, CBSE, ICSE or an equivalent board?</p>', ['Yes','Not yet','No']); }
function guide(label){
 if(guideStep === 1){
  if(label === 'No') { mode = null; guideStep = 0; return botSay('<p>You need to pass 10th (or an equivalent exam) to apply for Class 11. Please contact the office if you have questions about your board.</p>', ['Contact the office']); }
  guideStep = 2;
  return botSay(`<p>${label === 'Yes' ? 'Great, you can apply.' : 'You can plan ahead and apply once your result is out.'} Admission is on merit and seat availability.</p><p><b>Step 2 of 4: Stream</b></p><p>Do you know which stream you want?</p>`, ['Arts','Commerce','Science','Help me choose']);
 }
 if(guideStep === 2){
  if(label === 'Help me choose') return startQuiz();
  if(['Arts','Commerce','Science'].includes(label)) chosenStream = label;
  return stepDocs();
 }
 if(guideStep === 3) return stepApply();
}
function stepDocs(){
 guideStep = 3; mode = 'guide'; ticked = new Set();
 botSay(`<p>${chosenStream ? `<b>${chosenStream}</b> it is.` : ''}</p><p><b>Step 3 of 4: Documents</b></p><p>Tick each one when it's ready:</p><ul class="as-check">${docs.map((d,i) => `<li><label><input type="checkbox" data-doc="${i}"> ${d}</label></li>`).join('')}</ul><p class="as-progress" id="asDocCount">0 of ${docs.length} ready</p>`, ['Continue to applying']);
}
function stepApply(){
 guideStep = 0; mode = null;
 const left = docs.length - ticked.size;
 botSay(`<p><b>Step 4 of 4: Apply</b></p>${left ? `<p>You still need ${left} document${left>1?'s':''}; keep them ready before visiting.</p>` : '<p>All documents ready. 🎉</p>'}<ol><li>Fill in the admission form (office or online).</li><li>Submit it with photocopies of your documents.</li><li>Admission is confirmed once all documents are in.</li></ol><p><a href="${APPLY_URL}" target="_blank" rel="noopener">Open the official Apply Now form ↗</a></p>`, ['Fill the enquiry form here','Fees','Contact the office']);
}
asLog.addEventListener('change', e => {
 const c = e.target.closest('[data-doc]'); if(!c) return;
 c.checked ? ticked.add(c.dataset.doc) : ticked.delete(c.dataset.doc);
 const out = document.getElementById('asDocCount'); if(out) out.textContent = `${ticked.size} of ${docs.length} ready`;
});

// ---- Handling a button tap or typed message ----
function handle(text, fromChip){
 if(!text.trim()) return;
 addMsg(text, 'user');
 if(text === 'Fill the enquiry form here'){ // hand over to the page's enquiry form
  if(chosenStream) document.getElementById('fstream').value = chosenStream;
  closeAssistant(); document.getElementById('contact').scrollIntoView({behavior:'smooth'});
  document.getElementById('fname').focus({preventScroll:true}); return;
 }
 if(text === 'Continue to documents') return stepDocs();
 if(text === 'Continue to applying') return stepApply();
 if(mode === 'quiz' && fromChip) return quizAnswer(text);
 if(mode === 'guide' && fromChip && guideStep) return guide(text);
 if(fromChip && chipTopic[text]) return answerTopic(topics.find(t => t.id === chipTopic[text]));
 if(fromChip && /^(Arts|Commerce|Science) subjects$/.test(text)) return answerTopic(topics.find(t => t.id === text.split(' ')[0].toLowerCase()));
 mode = null; guideStep = 0; // typing a new question leaves the quiz or guide
 const topic = understand(text);
 if(topic) return answerTopic(topic);
 botSay('<p>Sorry, I don\'t have that information. I can only answer from the college\'s admission pages. For anything else, please call <b>+91-20-27658165</b> or email info@dypacsjuniorcollege.ac.in.</p>', ['Guide me step by step','Fees','Documents needed','Streams']);
}
asChips.addEventListener('click', e => { const b = e.target.closest('button'); if(b) handle(b.textContent, true); });
asForm.addEventListener('submit', e => { e.preventDefault(); const v = asInput.value; asInput.value = ''; handle(v, false); });

// ---- Opening and closing ----
let started = false;
function openAssistant(){
 asPanel.hidden = false; asLaunch.hidden = true; asLaunch.setAttribute('aria-expanded','true');
 if(!started){ started = true; botSay('<p>Hi! I\'m the DYP Admission Assistant. I can guide you through admission for <b>2027–28</b>, help you choose a stream, or answer questions about fees, documents and subjects.</p>', ['Guide me step by step','Am I eligible?','Help me choose','Fees','Documents needed']); }
 asInput.focus();
}
function closeAssistant(){ if(canSpeak) speechSynthesis.cancel(); asPanel.hidden = true; asLaunch.hidden = false; asLaunch.setAttribute('aria-expanded','false'); asLaunch.focus(); }
asLaunch.addEventListener('click', openAssistant);
document.getElementById('asClose').addEventListener('click', closeAssistant);
document.addEventListener('keydown', e => { if(e.key === 'Escape' && !asPanel.hidden && !lb.classList.contains('open')) closeAssistant(); });

// =====================================================================
// Subject combination builder: follows the college's subject rules
// =====================================================================
const combos = {
 Arts: {fixed:[['Compulsory',['English','Economics','Geography','Environmental Science','Physical Education']]],
        groups:[{name:'Second language',pick:1,options:['Marathi','Hindi']},{name:'Group A',pick:1,options:['Political Science','Sociology']},{name:'Group B',pick:1,options:['History','Psychology']}]},
 Commerce: {fixed:[['Compulsory',['English','IT','Environmental Education','Health & Physical Education']]],
        groups:[{name:'Optional subjects',pick:4,options:['Economics','Mathematics & Statistics','Secretarial Practice','Organisation of Commerce and Management','Book-keeping and Accountancy']}]},
 Science: {fixed:[['Compulsory',['English','Environmental Education','Health & Physical Education']],['Core electives',['Physics','Chemistry']]],
        groups:[{name:'Electives',pick:2,options:['Mathematics & Statistics','Biology','Economics']},{name:'Skill subject',pick:1,options:['Information Technology','Computer Science (bifocal)']}]}
};
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const bTabs = document.getElementById('bTabs'), bGroups = document.getElementById('bGroups'), bSummary = document.getElementById('bSummary');
const picks = {Arts:{}, Commerce:{}, Science:{}}; // remembers choices per stream
let bStream = '';
function renderBuilder(){
 bTabs.querySelectorAll('button').forEach(b => { const on = b.dataset.s === bStream; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
 if(!bStream){ bGroups.innerHTML = ''; bSummary.innerHTML = '<p class="b-empty">Choose a stream above to start building your subjects.</p>'; return; }
 const c = combos[bStream], p = picks[bStream];
 bGroups.innerHTML = c.fixed.map(([label, items]) => `<fieldset class="b-group done"><legend>${label}<span>included</span></legend><div class="b-fixed">${items.map(i => `<span>${esc(i)}</span>`).join('')}</div></fieldset>`).join('')
  + c.groups.map((g, gi) => {
   const chosen = p[gi] || [], full = chosen.length >= g.pick, type = g.pick === 1 ? 'radio' : 'checkbox';
   return `<fieldset class="b-group${chosen.length === g.pick ? ' done' : ''}"><legend>${g.name}<span>choose ${g.pick === 1 ? '1' : 'any ' + g.pick} · ${chosen.length}/${g.pick}</span></legend><div class="b-opts">${
    g.options.map(o => { const on = chosen.includes(o); return `<label><input type="${type}" name="g${gi}" data-g="${gi}" value="${esc(o)}"${on ? ' checked' : ''}${type === 'checkbox' && full && !on ? ' disabled' : ''}> ${esc(o)}</label>`; }).join('')}</div></fieldset>`;
  }).join('');
 const all = c.fixed.flatMap(f => f[1]), chosenAll = c.groups.flatMap((g, gi) => p[gi] || []);
 const missing = c.groups.reduce((n, g, gi) => n + g.pick - (p[gi] || []).length, 0);
 bSummary.innerHTML = `<h4>Your ${bStream} subjects</h4><ol>${all.map(s => `<li>${esc(s)}</li>`).join('')}${chosenAll.map(s => `<li class="new">${esc(s)}</li>`).join('')}</ol>
  <p class="b-status${missing ? '' : ' valid'}">${missing ? `Choose ${missing} more subject${missing > 1 ? 's' : ''} to complete your combination.` : `✓ Valid combination: ${all.length + chosenAll.length} subjects.`}</p>
  <button type="button" class="btn send" id="bUse"${missing ? ' disabled' : ''}>Use this in my enquiry</button>`;
}
bTabs.addEventListener('click', e => { const b = e.target.closest('button'); if(b){ bStream = b.dataset.s; renderBuilder(); } });
bGroups.addEventListener('change', e => {
 const inp = e.target; if(!inp.dataset.g) return;
 const gi = +inp.dataset.g, g = combos[bStream].groups[gi];
 let list = picks[bStream][gi] || [];
 if(g.pick === 1) list = [inp.value];
 else list = inp.checked ? [...list, inp.value].slice(0, g.pick) : list.filter(v => v !== inp.value);
 picks[bStream][gi] = list; renderBuilder();
 const again = bGroups.querySelector(`input[data-g="${gi}"][value="${CSS.escape(inp.value)}"]`); if(again) again.focus();
});
bSummary.addEventListener('click', e => {
 if(e.target.id !== 'bUse') return;
 const c = combos[bStream], chosen = c.groups.flatMap((g, gi) => picks[bStream][gi] || []);
 document.getElementById('fstream').value = bStream;
 document.getElementById('fmsg').value = `My ${bStream} subject choice: ${chosen.join(', ')}.`;
 document.getElementById('contact').scrollIntoView({behavior:'smooth'});
 document.getElementById('fname').focus({preventScroll:true});
});
renderBuilder();

// =====================================================================
// Virtual campus tour: six stops with the college's real photos
// =====================================================================
const tour = [
 {title:'Welcome to the campus', text:'The Dr. D. Y. Patil Educational Complex in Akurdi, near Akurdi Railway Station. Tap the marker to begin at the main gate.', photos:[['images/campus.jpg','Aerial view of the Dr. D. Y. Patil Educational Complex, Akurdi']], hot:{x:.61, y:.58}},
 {title:'Main gate', text:'Every day starts here, at the entrance to the D. Y. Patil Educational Complex.', photos:[['images/gate.jpg','Main gate of the D. Y. Patil Educational Complex']]},
 {title:'Classrooms', text:'Bright, airy classrooms with large windows. The principal\'s message describes our digitally equipped classrooms.', photos:[['images/classroom1.jpg','Students in a classroom'],['images/classroom2.jpg','Classroom with large windows']]},
 {title:'Library', text:'Shelves of textbooks and reference books, with space to read and study.', photos:[['images/library1.jpg','Library bookshelves'],['images/library2.jpg','Students browsing reference books'],['images/library3.jpg','Library issue counter and reading area']]},
 {title:'Labs and the Innovation Exhibition', text:'Physics, chemistry, biology and computer labs, and the 2026 Innovation Exhibition where students showed their working models.', photos:[['images/science1.jpg','Students explaining their project'],['images/science2.jpg','Guests visiting student models'],['images/science4.jpg','Students presenting a city model']]},
 {title:'Campus life', text:'Celebrations like Traditional Day bring the whole campus together.', photos:[['images/traditional-day.jpg','Traditional Day at the D. Y. Patil Educational Complex']]}
];
const tImg = document.getElementById('tImg'), tHot = document.getElementById('tHot'), tStops = document.getElementById('tStops'), tThumbs = document.getElementById('tThumbs');
const tPlay = document.getElementById('tPlay');
let ts = 0, tp = 0, tTimer = null;
const seen = new Set();
tStops.innerHTML = tour.map((s, i) => `<li><button type="button" data-i="${i}"><i>${i+1}</i>${s.title}</button></li>`).join('');
function placeHot(){ // keep the marker on the main gate however the photo is cropped
 const st = tour[ts]; if(!st.hot || !tImg.naturalWidth){ tHot.hidden = true; return; }
 const W = tImg.clientWidth, H = tImg.clientHeight, s = Math.max(W / tImg.naturalWidth, H / tImg.naturalHeight);
 const x = (W - tImg.naturalWidth * s) / 2 + st.hot.x * tImg.naturalWidth * s, y = (H - tImg.naturalHeight * s) / 2 + st.hot.y * tImg.naturalHeight * s;
 tHot.style.left = x + 'px'; tHot.style.top = y + 'px'; tHot.classList.toggle('flip', x > W - 190); tHot.hidden = !(x > 0 && x < W && y > 0 && y < H);
}
function showStop(i, photo = 0){
 ts = (i + tour.length) % tour.length; tp = photo; seen.add(ts);
 const st = tour[ts], [src, alt] = st.photos[tp];
 tImg.classList.add('fade'); tImg.classList.remove('kb');
 setTimeout(() => { tImg.src = src; tImg.alt = alt; }, reduceMotion ? 0 : 150);
 document.getElementById('tStep').textContent = `Stop ${ts+1} of ${tour.length}`;
 document.getElementById('tTitle').textContent = st.title;
 document.getElementById('tText').textContent = st.text;
 tThumbs.innerHTML = st.photos.length > 1 ? st.photos.map(([s, a], k) => `<button type="button" data-k="${k}" aria-label="Photo ${k+1}: ${a}" aria-pressed="${k === tp}"><img src="${s}" alt=""></button>`).join('') : '';
 tStops.querySelectorAll('button').forEach((b, k) => { b.toggleAttribute('aria-current', k === ts); if(k === ts) b.setAttribute('aria-current','step'); b.classList.toggle('seen', seen.has(k) && k !== ts); });
 tHot.hidden = true;
}
tImg.addEventListener('load', () => { tImg.classList.remove('fade'); if(!tour[ts].hot) tImg.classList.add('kb'); placeHot(); });
new ResizeObserver(placeHot).observe(tImg);
tStops.addEventListener('click', e => { const b = e.target.closest('button'); if(b){ stopAuto(); showStop(+b.dataset.i); } });
tThumbs.addEventListener('click', e => { const b = e.target.closest('button'); if(b) showStop(ts, +b.dataset.k); });
tHot.addEventListener('click', () => { stopAuto(); showStop(1); });
document.getElementById('tNext').addEventListener('click', () => { stopAuto(); showStop(ts + 1); });
document.getElementById('tPrev').addEventListener('click', () => { stopAuto(); showStop(ts - 1); });
function stopAuto(){ clearInterval(tTimer); tTimer = null; tPlay.textContent = '▶ Auto tour'; tPlay.setAttribute('aria-pressed','false'); }
tPlay.addEventListener('click', () => {
 if(tTimer) return stopAuto();
 tPlay.textContent = '❚❚ Pause'; tPlay.setAttribute('aria-pressed','true');
 showStop(ts + 1); tTimer = setInterval(() => showStop(ts + 1), 5000);
});
document.getElementById('tStage').addEventListener('keydown', e => { if(e.key === 'ArrowRight'){ stopAuto(); showStop(ts + 1); } if(e.key === 'ArrowLeft'){ stopAuto(); showStop(ts - 1); } });
document.getElementById('tStage').tabIndex = 0;
showStop(0);

// =====================================================================
// Decorations: heading icons, wave dividers, floating shapes, stat rings
// (visual only: content stays in the HTML)
// =====================================================================
const icons = { // 24px line icons, one per section
 about:'<path d="M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M2 10l10-6 10 6"/>',
 faculty:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>',
 streams:'<path d="M2 5h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2zM22 5h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/>',
 infra:'<path d="M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16M9 21v-4h6v4M8 7h2M14 7h2M8 11h2M14 11h2"/>',
 tour:'<circle cx="12" cy="12" r="10"/><path d="M16 8l-2 6-6 2 2-6z"/>',
 activities:'<path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.3 6.8 19.1l1-5.8L3.5 9.2l5.9-.8z"/>',
 achieve:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
 events:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
 gallery:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>',
 contact:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'
};
for(const [id, path] of Object.entries(icons)){
 const h2 = document.querySelector(`#${id} h2`);
 if(h2) h2.insertAdjacentHTML('afterbegin', `<span class="h-ico" aria-hidden="true"><svg viewBox="0 0 24 24">${path}</svg></span>`);
}
// Wave dividers: the tinted/maroon bands get curved top and bottom edges
for(const id of ['streams','activities','events']){
 const s = document.getElementById(id);
 s.insertAdjacentHTML('afterbegin','<div class="wave top" aria-hidden="true"></div>');
 s.insertAdjacentHTML('beforeend','<div class="wave bottom" aria-hidden="true"></div>');
}
// Floating shapes: [section, kind, colour, size px, position css, delay s, hide on phones?]
const shapes = [
 ['about','ring','brand',90,'top:12%;right:4%',0], ['about','dots','accent',110,'bottom:10%;left:2%',2,1],
 ['infra','plus','accent',34,'top:14%;right:8%',1], ['infra','disc','brand',160,'bottom:-40px;left:-40px',3,1],
 ['tour','pill','',140,'top:10%;right:6%;height:22px',1.5,1],
 ['achieve','ring','accent',70,'top:8%;right:10%',0.5], ['achieve','plus','brand',28,'bottom:14%;left:5%',2.5,1],
 ['gallery','dots','brand',96,'top:10%;right:3%',1,1], ['contact','ring','brand',120,'bottom:12%;right:5%',2], ['contact','plus','accent',30,'top:16%;left:4%',0.8,1]
];
for(const [id, kind, col, size, pos, d, hideSm] of shapes){
 const el = document.createElement('div');
 el.className = `shape ${kind} c-${col || 'brand'}${hideSm ? ' hide-sm' : ''}`; el.setAttribute('aria-hidden','true');
 el.style.cssText = `width:${size}px;height:${size}px;${pos};--d:-${d}s`;
 document.getElementById(id).appendChild(el);
}
// Stat rings: a gradient ring draws around each number when the stats scroll into view
document.querySelector('.stats').insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a1630"/><stop offset="1" stop-color="#c9a227"/></linearGradient></defs></svg>');
document.querySelectorAll('.stats .wrap > div').forEach(d => d.insertAdjacentHTML('afterbegin','<svg class="stat-ring" viewBox="0 0 120 120" aria-hidden="true"><circle class="track" cx="60" cy="60" r="52"/><circle class="arc" cx="60" cy="60" r="52"/></svg>'));
const ringObs = new IntersectionObserver(items => items.forEach(i => { if(i.isIntersecting){ i.target.querySelectorAll('.stat-ring').forEach((r,k) => setTimeout(() => r.classList.add('drawn'), k*200)); ringObs.unobserve(i.target); } }), {threshold:.4});
ringObs.observe(document.querySelector('.stats'));

// ----- Leadership & faculty directory -----
// Add verified entries only: {name, role, dept, qual, photo}. Nothing here is invented.
const faculty = [
 {name:'Dr. H. D. Biradar', role:'Principal', dept:'', qual:'', quote:'We commit ourselves for the overall development of the students.'}
];
const initials = n => n.replace(/^(Dr|Prof|Mr|Mrs|Ms)\.?\s+/,'').split(/\s+/).filter(w => /^[A-Z]/.test(w)).map(w => w[0]).slice(0,2).join('');
document.getElementById('facDir').innerHTML = faculty.map(f => `<article class="person">
 ${f.photo ? `<img src="${f.photo}" alt="${f.name}" width="88" height="88" loading="lazy">` : `<span class="mono" aria-hidden="true">${initials(f.name)}</span>`}
 <div><h3>${f.name}</h3><p class="meta">${[f.role, f.dept].filter(Boolean).join(' · ')}</p>${f.qual ? `<p>${f.qual}</p>` : ''}${f.quote ? `<p class="pq">“${f.quote}”</p>` : ''}</div>
</article>`).join('') + `<article class="person team"><strong>13+</strong><div><h3>Faculty members</h3><p>Teachers across Arts, Commerce and Science, with guidance for board exams, JEE, NEET, MHT-CET, CA Foundation and CUET. Individual teacher profiles will be added here once confirmed by the college office.</p></div></article>`;

// ----- Virtual tour: full-screen mode -----
const tStageEl = document.getElementById('tStage'), tFull = document.getElementById('tFull'), tourBox = tStageEl.closest('.tour');
if(!document.fullscreenEnabled && !document.webkitFullscreenEnabled){ tFull.hidden = true; }
tFull.addEventListener('click', () => {
 if(document.fullscreenElement || document.webkitFullscreenElement){ (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
 else { (tourBox.requestFullscreen || tourBox.webkitRequestFullscreen).call(tourBox); }
});
const fsChange = () => { const on = !!(document.fullscreenElement || document.webkitFullscreenElement); tFull.setAttribute('aria-pressed', on); tFull.querySelector('span').textContent = on ? 'Exit full screen' : 'Full screen'; };
document.addEventListener('fullscreenchange', fsChange); document.addEventListener('webkitfullscreenchange', fsChange);

document.getElementById('yr').textContent = new Date().getFullYear();
}
