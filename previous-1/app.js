const T=[["bangla", "বাংলা ভাষা ও সাহিত্য", [["bhasha-o-byakoron", "ভাষা ও ব্যাকরণ", [["proyog-opoproyog", "প্রয়োগ-অপপ্রয়োগ"], ["banan-o-bakko-shuddhi", "বানান ও বাক্য শুদ্ধি"], ["poribhasha", "পরিভাষা"], ["somarthok-biporit-shobdo", "সমার্থক ও বিপরীতার্থক শব্দ"], ["dhoni", "ধ্বনি"], ["borno", "বর্ণ"], ["shobdo", "শব্দ"], ["pod", "পদ"], ["bakko", "বাক্য"], ["prottoy", "প্রত্যয়"], ["sondhi", "সন্ধি"], ["somas", "সমাস"], ["karok-bibhokti", "কারক ও বিভক্তি"], ["uposorgo", "উপসর্গ"], ["bagdhara", "বাগধারা"], ["ek-kothay-prokash", "এক কথায় প্রকাশ"]]], ["sahitto", "সাহিত্য", [["prachin-o-moddhojug", "প্রাচীন ও মধ্যযুগ"], ["adhunik-jug", "আধুনিক যুগ (১৮০০-বর্তমান)"]]]]], ["english", "English Language and Literature", [["grammar", "Grammar", [["parts-of-speech", "Parts of Speech"], ["idioms-phrases", "Idioms & Phrases"], ["clauses", "Clauses"], ["corrections", "Corrections"], ["sentences-transformations", "Sentences & Transformations"], ["words", "Words"], ["composition", "Composition"]]], ["literature", "Literature", [["english-literature", "English Literature"]]]]], ["bangladesh", "বাংলাদেশ বিষয়াবলি", [["jatiyo-bishoy", "জাতীয় বিষয়াবলি"], ["krishi", "কৃষিজ সম্পদ"], ["jonoshongkha", "জনসংখ্যা ও নৃগোষ্ঠী"], ["orthoniti", "অর্থনীতি"], ["shilpo-banijjo", "শিল্প ও বাণিজ্য"], ["songbidhan", "সংবিধান"], ["rajnoitik-byabostha", "রাজনৈতিক ব্যবস্থা"], ["sorkar-byabostha", "সরকার ব্যবস্থা"], ["jatiyo-orjon", "জাতীয় অর্জন ও প্রতিষ্ঠান"]]], ["international", "আন্তর্জাতিক বিষয়াবলি", [["itihas-bhu-rajniti", "বৈশ্বিক ইতিহাস ও ভূ-রাজনীতি"], ["nirapotta", "আন্তর্জাতিক নিরাপত্তা"], ["shamprotik", "সাম্প্রতিক ঘটনাপ্রবাহ"], ["poribesh-kutniti", "পরিবেশগত ইস্যু ও কূটনীতি"], ["songothon", "সংগঠন ও অর্থনৈতিক প্রতিষ্ঠান"]]], ["geography", "ভূগোল, পরিবেশ ও দুর্যোগ", [["obosthan-simana", "ভৌগোলিক অবস্থান ও সীমানা"], ["bhouto-poribesh", "ভৌত পরিবেশ ও সম্পদ"], ["bangladesh-poribesh", "বাংলাদেশের পরিবেশ"], ["jolobayu", "জলবায়ু পরিবর্তন"], ["durjog", "প্রাকৃতিক দুর্যোগ"]]], ["science", "সাধারণ বিজ্ঞান", [["bhouto-biggan", "ভৌত বিজ্ঞান"], ["jib-biggan", "জীব বিজ্ঞান"], ["adhunik-biggan", "আধুনিক বিজ্ঞান"]]], ["computer", "কম্পিউটার ও তথ্যপ্রযুক্তি", [["computer", "কম্পিউটার"], ["totthoprojukti", "তথ্যপ্রযুক্তি"]]], ["math", "গাণিতিক যুক্তি", [["patigonit", "পাটিগণিত"], ["bijgonit", "বীজগণিত ও সমীকরণ"], ["suchok-log-dhara", "সূচক, লগারিদম ও ধারা"], ["jyamiti-porimiti", "জ্যামিতি ও পরিমিতি"], ["set-binnash-shombhabbota", "সেট, বিন্যাস, সম্ভাব্যতা"]]], ["mental-ability", "মানসিক দক্ষতা", [["verbal-reasoning", "ভাষাগত যৌক্তিক বিচার"], ["problem-solving", "সমস্যা সমাধান"], ["spelling-language", "বানান ও ভাষা"], ["mechanical-reasoning", "যান্ত্রিক দক্ষতা"], ["space-relation", "স্থানাঙ্ক সম্পর্ক"], ["numerical-ability", "সংখ্যাগত ক্ষমতা"]]], ["ethics", "নৈতিকতা, মূল্যবোধ ও সুশাসন", [["songa-o-somporko", "সংজ্ঞা ও সম্পর্ক"], ["gurutto-o-unnoyon", "গুরুত্ব ও জাতীয় উন্নয়ন"]]]];
const PREV=[["bcs-35", "35তম বিসিএস"], ["bcs-36", "36তম বিসিএস"], ["bcs-37", "37তম বিসিএস"], ["bcs-38", "38তম বিসিএস"], ["bcs-39", "39তম বিসিএস"], ["bcs-40", "40তম বিসিএস"], ["bcs-41", "41তম বিসিএস"], ["bcs-42", "42তম বিসিএস"], ["bcs-43", "43তম বিসিএস"], ["bcs-44", "44তম বিসিএস"], ["bcs-45", "45তম বিসিএস"], ["bcs-46", "46তম বিসিএস"], ["bcs-47", "47তম বিসিএস"], ["bcs-48", "48তম বিসিএস"], ["bcs-49", "49তম বিসিএস"], ["bcs-50", "50তম বিসিএস"]];
const $=id=>document.getElementById(id),bn=n=>n.toLocaleString("bn-BD");
const MARKS=[30,30,25,25,10,15,15,20,15,15];
let acts=[],current=[],back=goHome,clock=null,exam=false,loaded=[];
function questions(list){loaded=list}
function load(path){return new Promise(res=>{const s=document.createElement("script");s.src=path+".js";
 s.onload=()=>{res(loaded);loaded=[];s.remove()};s.onerror=()=>{res([]);s.remove()};document.body.appendChild(s)})}
function show(id){if(id!=="quiz")clearInterval(clock);["home","nav","quiz"].forEach(v=>$(v).style.display=v===id?"block":"none");scrollTo(0,0)}
function goHome(){show("home")}
function card(title,sub,fn){const n=acts.push(fn)-1;return `<div class="card"><h3>${title}</h3><small>${sub}</small><button class="btn" onclick="acts[${n}]()">শুরু করো</button></div>`}
function list(title,cards,prev){$("ntitle").innerText=title;$("nlist").innerHTML=cards;$("nback").onclick=prev;show("nav")}
function choose(t){list(t[1],card("বিসিএস","অধ্যায় ধরে প্রস্তুতি",()=>open_(t,"bcs",()=>choose(t)))+card("সকল চাকরি পরীক্ষা","অধ্যায় ধরে প্রস্তুতি",()=>open_(t,"all-jobs",()=>choose(t))),goHome)}
function open_(node,dir,prev){
 const [slug,name,kids]=node,path=dir+"/"+slug,here=()=>open_(node,dir,prev);
 if(!kids)return load(path).then(q=>begin(name,q,prev));
 list(name,kids.map(k=>card(k[1],k[2]?"ভেতরে দেখো":"প্রশ্ন অনুশীলন",()=>open_(k,path,here))).join(""),prev)}
function files(node,dir){const p=dir+"/"+node[0];return node[2]?node[2].flatMap(k=>files(k,p)):[p]}
function shuffle(a){return a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1])}
async function model(name,dir,negative){
 const q=[];
 for(const p of T.flatMap(t=>files(t,dir)))q.push(...await load(p));
 begin(name,shuffle(q).slice(0,20),goHome);exam=negative;let left=current.length*45;
 const tick=()=>{$("timer").innerText="বাকি সময়: "+Math.floor(left/60)+":"+String(left%60).padStart(2,"0")+(exam?" | ভুল উত্তরে -০.৫":"");if(left--<=0)submitQuiz()};
 tick();clock=setInterval(tick,1000)}
const SUBS=[["bangla", "বাংলা"], ["english", "English"], ["bangladesh", "বাংলাদেশ বিষয়াবলি"], ["international", "আন্তর্জাতিক বিষয়াবলি"], ["geography", "ভূগোল, পরিবেশ ও দুর্যোগ"], ["science", "সাধারণ বিজ্ঞান"], ["computer", "কম্পিউটার ও তথ্যপ্রযুক্তি"], ["math", "গাণিতিক যুক্তি"], ["mental-ability", "মানসিক দক্ষতা"], ["ethics", "নৈতিকতা ও সুশাসন"]];
function prevList(){list("বিগত বছরের প্রশ্ন",PREV.map(p=>card(p[1],"বিষয় বেছে নাও",()=>prevSubjects(p))).join(""),goHome)}
function prevSubjects(p){list(p[1],SUBS.map(s=>card(s[1],"প্রশ্ন দেখো",()=>load("previous-questions/"+p[0]+"/"+s[0]).then(q=>begin(p[1]+": "+s[1],q,()=>prevSubjects(p))))).join(""),prevList)}
function startMix(){model("ডেমো পরীক্ষা","bcs",true)}
function begin(title,qs,prev){clearInterval(clock);exam=false;back=prev;current=qs.map(q=>({...q,sel:-1}));
 $("qtitle").innerText=title;$("timer").innerText="";$("result").innerText=qs.length?"":"শিগগিরই প্রশ্ন যোগ হবে।";
 $("submitBtn").style.display=qs.length?"":"none";$("submitBtn").disabled=false;draw(false);show("quiz")}
function draw(done){$("qlist").innerHTML=current.map((q,i)=>`<div class="q"><p>${bn(i+1)}. ${q.q}</p>${q.o.map((o,j)=>{
 const c=done?(j===q.a-1?"right":j===q.sel?"wrong":""):(j===q.sel?"sel":"");
 return `<label class="opt ${c}" ${done?"":`onclick="pick(${i},${j})"`}>${o}</label>`}).join("")}${done&&q.e&&!q.e.startsWith("এখানে")?`<small>${q.e}</small>`:""}</div>`).join("")}
function pick(i,j){current[i].sel=j;draw(false)}
function submitQuiz(){clearInterval(clock);const ok=current.filter(q=>q.sel===q.a-1).length,bad=current.filter(q=>q.sel>-1&&q.sel!==q.a-1).length;
 draw(true);$("submitBtn").style.display="none";$("result").innerText=`তোমার স্কোর: ${exam?ok-bad*0.5:ok} / ${current.length} (সঠিক ${ok}, ভুল ${bad})`}
function filterCards(){const t=$("search").value.trim().toLowerCase();document.querySelectorAll("#subjects .card").forEach(c=>c.style.display=c.innerText.toLowerCase().includes(t)?"":"none")}
$("map").innerHTML=T.map((t,i)=>`<button style="flex-grow:${MARKS[i]}" onclick="choose(T[${i}])"><b>${bn(MARKS[i])}</b>${t[1]}</button>`).join("");
$("subjects").innerHTML=T.map(t=>card(t[1],"বিসিএস ও সকল চাকরি",()=>choose(t))).join("");
$("jobs").innerHTML=card("ফ্রি ডেমো পরীক্ষা","২০টি পর্যন্ত প্রশ্ন",startMix)+card("বিসিএস মডেল টেস্ট","নেগেটিভ মার্কিং সহ",()=>model("বিসিএস মডেল টেস্ট","bcs",true))+card("সকল চাকরি মডেল টেস্ট","সব বিষয় মিক্স",()=>model("সকল চাকরি মডেল টেস্ট","all-jobs",false))+card("বিগত বছরের প্রশ্ন","৩৫তম থেকে ৫০তম বিসিএস",prevList);
const d=Math.ceil((new Date("2027-01-31T18:00:00+06:00")-Date.now())/864e5);
$("days").innerText=d>0?"শেষ হতে "+bn(d)+" দিন বাকি":"আবেদনের সময় শেষ";
