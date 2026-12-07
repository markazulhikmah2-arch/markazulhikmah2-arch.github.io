'use strict';
{
/* ================= utils ================= */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const pad=n=>String(n).padStart(2,'0');
const DAY=864e5;
const dk=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const pd=s=>{const[y,m,d]=String(s).split('-').map(Number);return new Date(y||1970,(m||1)-1,d||1)};
const addD=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return dk(d)};
const dUntil=s=>Math.round((pd(s)-pd(dk()))/DAY);
const t0d=()=>pd(dk()).getTime();
const ds=s=>pd(s).getTime();
const uid=()=>Math.random().toString(36).slice(2,10);
const money=n=>'৳'+bn(Math.round(+n||0).toLocaleString('en-IN'));
const fm=m=>{m=Math.max(0,Math.round(m||0));const h=Math.floor(m/60);return h?`${bn(h)} ঘ ${bn(m%60)} মি`:`${bn(m)} মি`};
const bnDate=s=>pd(s).toLocaleDateString('bn-BD',{day:'numeric',month:'short'});
const bnDay=s=>pd(s).toLocaleDateString('bn-BD',{weekday:'short',day:'numeric',month:'short'});
const enDate=s=>s?pd(s).toLocaleDateString('en-GB',{day:'numeric',month:'short'}):'the agreed date';
const clock=s=>{s=Math.max(0,Math.floor(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+':'+pad(m):pad(m))+':'+pad(x)};
const hm2m=s=>{const[a,b]=String(s||'0:0').split(':').map(Number);return(a||0)*60+(b||0)};
const nowM=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()+d.getSeconds()/60};
const t12=s=>{const m=hm2m(s),h=Math.floor(m/60)%24;return bn((h%12||12)+':'+pad(m%60))};
const part=s=>{const h=Math.floor(hm2m(s)/60);return h<4?'রাত':h<12?'সকাল':h<15?'দুপুর':h<18?'বিকেল':h<20?'সন্ধ্যা':'রাত'};
const pct=x=>Math.max(0,Math.min(100,Math.round((x||0)*100)));
const ic=(n,s=18)=>`<svg class="i" width="${s}" height="${s}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const sum=(a,f)=>a.reduce((s,x)=>s+(+f(x)||0),0);
const typing=()=>{const a=document.activeElement;return!!a&&(/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)||a.isContentEditable)};
const weekStart=()=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+1)%7));return d.getTime()};
const empty=(icon,t)=>`<div class="empty"><span class="ei">${ic(icon,22)}</span><span>${t}</span></div>`;

/* ================= constants ================= */
const SC=['#8b8f99','#2f9bd6','#3b5bfd','#ff7a33','#8a5cf6','#0ea5a4','#079455'];
const STAGES=['ব্রিফ','ফুটেজ এসেছে','রাফ কাট','রিভিশন','ফাইনাল','ডেলিভার্ড','পেমেন্ট পেয়েছি'];
const WORK={
 cut:['কাটিং / স্টোরি','#3d6bff','flow','w'],color:['কালার গ্রেডিং','#8a5cf6','p50','w'],sound:['সাউন্ড','#14a38b','p50','w'],motion:['মোশন / গ্রাফিক্স','#e2558a','deep','w'],rev:['রিভিশন','#ff7a33','pomo','w'],
 admin:['মেসেজ / অ্যাডমিন','#8b8f99','pomo','o'],out:['আউটরিচ / ক্লায়েন্ট খোঁজা','#d4a20b','pomo','o'],skill:['স্কিল প্র্যাকটিস','#2f9bd6','pomo','o'],
 cwatch:['কোর্স: ক্লাস দেখা','#0ea5a4','p50','c'],cprac:['কোর্স: প্র্যাকটিস','#16a34a','p50','c'],cass:['কোর্স: অ্যাসাইনমেন্ট','#65a30d','deep','c'],ccom:['কোর্স: লাইভ / কমিউনিটি','#0891b2','pomo','c']};
const W=k=>WORK[k]||WORK.admin;
const isCourse=k=>!!WORK[k]&&WORK[k][3]==='c';
const M={
 pomo:{n:'পোমোডোরো',w:25,b:5,lb:15,d:'২৫ মিনিট কাজ, ৫ মিনিট বিরতি। ৪ সেশন পর ১৫ মিনিটের লম্বা বিরতি।'},
 p50:{n:'৫০ / ১০',w:50,b:10,d:'৫০ মিনিট কাজ, ১০ মিনিট বিরতি। এডিটিং আর ক্লাস দেখার জন্য আরামদায়ক।'},
 deep:{n:'ডিপ ওয়ার্ক ৯০',w:90,b:20,d:'৯০ মিনিট কোনো ব্যাঘাত নয়, তারপর ২০ মিনিট বিরতি। ফোন দূরে রাখো।'},
 flow:{n:'ফ্লোটাইম',w:0,b:0,d:'ঘড়ি সামনে গোনে। ফ্লো ভাঙলে থামাও; কাজের পাঁচ ভাগের এক ভাগ বিরতি পাবে।'},
 box:{n:'টাইমবক্স',w:-1,b:0,d:'একটা কাজের জন্য বাঁধা সময়। শেষ হলে থামো, পারফেকশনিজম নয়।'}};
const RT={deep:['ডিপ ওয়ার্ক','#3d6bff','cut','deep'],edit:['এডিটিং / রিভিশন','#8a5cf6','rev','p50'],admin:['মেসেজ ও অ্যাডমিন','#8b8f99','admin','pomo'],out:['আউটরিচ','#d4a20b','out','pomo'],course:['কোর্স: ক্লাস','#0ea5a4','cwatch','p50'],prac:['কোর্স: প্র্যাকটিস','#16a34a','cprac','p50'],plan:['পরিকল্পনা / রিভিউ','#ff4d2e',null,null],brk:['বিরতি / খাওয়া','#a3a3ad',null,null],life:['ব্যক্তিগত / ব্যায়াম','#e2558a',null,null]};
const R=k=>RT[k]||RT.life;
const WD=['রবি','সোম','মঙ্গল','বুধ','বৃহস্পতি','শুক্র','শনি'];
const PLAT=['YouTube 16:9','Reels / TikTok 9:16','Shorts 9:16','Instagram 4:5','Facebook','অ্যাড / কমার্শিয়াল','পডকাস্ট','ওয়েডিং / ইভেন্ট','অন্যান্য'];
const QC=['অডিও লেভেল ঠিক (ইউটিউবে ~−14 LUFS, পিক −1 dB-এর নিচে)','ডায়ালগ পরিষ্কার, মিউজিক ঠিকমতো ডাক করা','টাইটেল, নাম ও লোয়ার থার্ডে বানান ভুল নেই','শট থেকে শটে কালার মিলছে','ব্ল্যাক ফ্রেম, ফ্ল্যাশ ফ্রেম বা জাম্প নেই','সাবটাইটেল সিঙ্ক ও বানান ঠিক','লোগো, CTA ও এন্ড কার্ড আছে','রেজোলিউশন, ফ্রেম রেট ও রেশিও ব্রিফ অনুযায়ী','মিউজিক ও স্টক ফুটেজের লাইসেন্স আছে','রিলে টেক্সট সেফ জোনে (UI-র নিচে চাপা পড়ছে না)','এক্সপোর্ট করা ফাইল শুরু থেকে শেষ পর্যন্ত একবার দেখা হয়েছে','প্রজেক্ট ও এক্সপোর্ট ব্যাকআপ নেওয়া হয়েছে'];
const QN={do:['এখনই করো','জরুরি ও গুরুত্বপূর্ণ'],plan:['পরিকল্পনা করো','গুরুত্বপূর্ণ, জরুরি নয়: স্কিল, কোর্স, পোর্টফোলিও'],delegate:['অন্যকে দাও','জরুরি, কিন্তু তোমার স্কিল লাগে না'],drop:['বাদ দাও','জরুরিও না, গুরুত্বপূর্ণও না']};
const HAB=[{id:'h1',n:'অন্তত ২টা ফোকাস সেশন'},{id:'h2',n:'প্রজেক্ট ব্যাকআপ'},{id:'h3',n:'মেসেজ ইনবক্স ক্লিয়ার'},{id:'h4',n:'কোর্সের অন্তত ১টা সেশন'},{id:'h5',n:'শাটডাউন রুটিন'}];
const LST=[['বাকি','#8b8f99'],['দেখছি','#2f55ee'],['দেখা শেষ','#c27803'],['প্র্যাকটিস শেষ','#0b8656'],['কাজে লাগিয়েছি','#ff4d2e']];
const EVK={live:'লাইভ ক্লাস',assign:'অ্যাসাইনমেন্ট জমা',other:'অন্যান্য'};
const MILES=['কোন ধরনের এডিট বিক্রি করব ঠিক করা (নিশ)','পোর্টফোলিওতে সেরা ৩টা কাজ','Fiverr / Upwork / LinkedIn প্রোফাইল সম্পূর্ণ','প্রথম ২০টা পিচ পাঠানো','প্রথম পেইড ক্লায়েন্ট','প্রথম ৫টা রিভিউ / টেস্টিমোনিয়াল','প্রথম রিপিট ক্লায়েন্ট','মাসিক আয়ের লক্ষ্য ছোঁয়া'];
const TPL={
 kickoff:['প্রজেক্ট শুরু',c=>`Hi ${c.client}, excited to start "${c.title}"! To get going, please share: 1) all footage and audio, 2) logo and brand fonts/colours, 3) one or two reference videos you like, 4) final length and platform. Target delivery: ${c.date}.`],
 footage:['ফুটেজের ফলো-আপ',c=>`Hi ${c.client}, hope you're doing well! Just checking in on the footage for "${c.title}". Once I have it I can start the edit and keep the ${c.date} delivery on track. Could you share it today?`],
 revlimit:['রিভিশন লিমিট',c=>`Hi ${c.client}, quick heads-up: this is the last of the ${c.max} revision rounds included for "${c.title}". Further rounds are BDT ${c.rate} each. Please send all remaining notes together so we can wrap it up smoothly.`],
 late:['দেরির জন্য আপডেট',c=>`Hi ${c.client}, a quick update on "${c.title}": it's taking a little longer than planned because I want the final cut to be right. I can deliver by [new date]. Sorry for the delay, and thanks for your patience.`],
 delivery:['ডেলিভারি + আপসেল',c=>`Hi ${c.client}, here's the final version of "${c.title}". Let me know if everything looks good! I can also cut 3 short Reels/Shorts from it for extra reach. Want me to do that?`],
 payment:['পেমেন্ট রিমাইন্ডার',c=>`Hi ${c.client}, thanks again for working with me on "${c.title}"! A friendly reminder that the payment of BDT ${c.fee} is still pending. Let me know if you need an invoice or anything else from my side.`],
 reconnect:['পুরনো ক্লায়েন্টকে নক',c=>`Hi ${c.client}, it's been a while since we worked on "${c.title}". Planning any new videos this month? I have a few open slots and would love to work together again.`],
 outreach:['নতুন ক্লায়েন্টকে পিচ',c=>`Hi ${c.client}, I came across your videos and really liked [something specific]. I'm a video editor focused on [your niche]. I made a quick idea for how your next video could hook viewers in the first 3 seconds. Would you like me to send it over?`],
 nudge:['অপেক্ষার ফলো-আপ',c=>`Hi ${c.who}, just following up on: ${c.what}. Could you let me know when you get a chance? Thanks!`]};

/* ================= state ================= */
const blk=(s,e,k,t)=>({id:uid(),s,e,k,t});
function defRoutine(){return{off:[5],work:[blk('06:30','07:00','plan','সকালের রুটিন: পানি, হাঁটা, আজকের টপ ৩ বাছা'),blk('09:00','11:30','deep','ডিপ ওয়ার্ক ১: ক্লায়েন্ট এডিট, ফ্রগ আগে'),blk('11:30','12:00','admin','মেসেজ ব্যাচ ১'),blk('12:00','13:30','edit','রিভিশন / কালার / সাউন্ড'),blk('13:30','14:30','brk','লাঞ্চ ও বিশ্রাম'),blk('14:30','16:30','deep','ডিপ ওয়ার্ক ২'),blk('16:30','17:00','out','আউটরিচ: আজকের পিচগুলো পাঠাও'),blk('17:00','17:30','admin','মেসেজ ব্যাচ ২'),blk('17:30','17:45','plan','শাটডাউন রুটিন'),blk('20:00','21:00','course','Skills to Bills: ক্লাস দেখা'),blk('21:00','21:45','prac','শেখা জিনিস প্র্যাকটিস')],
 free:[blk('09:00','09:30','plan','সাপ্তাহিক রিভিউ ও প্ল্যান'),blk('10:00','11:30','course','কোর্সের বাকি ক্লাস'),blk('11:30','12:30','prac','পোর্টফোলিও প্র্যাকটিস'),blk('17:00','18:30','life','পরিবার / বাইরে ঘোরা')]}}
function defCourse(){return{name:'Skills to Bills',by:'Digital Dropouts',start:dk(),goal:6,inc:50000,pitch:5,modules:[],events:[],qs:[],wins:[],earn:[],out:{},miles:MILES.map((n,i)=>({id:'m'+i,n,done:false,at:0}))}}
function blank(){return{v:2,updatedAt:0,demo:false,onb:false,set:{name:'',cap:5,wip:3,soft:true,rate:2000,rnotif:true,macBackup:false,lastBackup:'',lastExport:''},projects:[],tasks:[],waiting:[],sessions:[],habits:HAB.map(h=>({...h})),hlog:{},timer:{run:false,m:'pomo',ph:'work',st:0,acc:0,pid:'',sg:'cut',n:0,box:45,brk:0,over:false},qc:{},reviews:{},shut:{},brief:'',routine:defRoutine(),rlog:{},rday:{},course:defCourse()}}
function fix(o){const b=blank();o={...b,...o};o.set={...b.set,...o.set};o.timer={...b.timer,...o.timer};o.routine={...b.routine,...(o.routine||{})};o.course={...b.course,...(o.course||{})};
 for(const k of['projects','tasks','waiting','sessions','habits'])if(!Array.isArray(o[k]))o[k]=b[k];
 for(const k of['modules','events','qs','wins','earn','miles'])if(!Array.isArray(o.course[k]))o.course[k]=b.course[k];
 for(const k of['hlog','qc','reviews','shut','rlog','rday'])if(!o[k]||typeof o[k]!=='object')o[k]={};
 if(!o.course.out||typeof o.course.out!=='object')o.course.out={};
 o.course.modules.forEach(m=>{if(!Array.isArray(m.lessons))m.lessons=[]});return o}
function demo(){
 const S=blank(),t=Date.now(),d=n=>dk(new Date(t+n*DAY));S.demo=true;
 S.projects=[
  {id:'p1',title:'ঈদ ক্যাম্পেইন রিল',client:'Shapla Clothing',stage:2,deadline:d(1),est:8,fee:12000,revUsed:0,revMax:2,platform:'Reels / TikTok 9:16',created:t-5*DAY,stageAt:t-2*DAY,notes:'৩টা ভার্সন: ১৫, ৩০ ও ৬০ সেকেন্ড'},
  {id:'p2',title:'ট্রাভেল ভ্লগ এপিসোড ১৪',client:'Travel with Nabil',stage:3,deadline:d(3),est:6,fee:8000,revUsed:2,revMax:2,platform:'YouTube 16:9',created:t-9*DAY,stageAt:t-DAY,notes:''},
  {id:'p3',title:'প্রোডাক্ট লঞ্চ ভিডিও',client:'Gadget Ghor',stage:0,deadline:d(8),est:10,fee:18000,revUsed:0,revMax:3,platform:'YouTube 16:9',created:t-3*DAY,stageAt:t-3*DAY,notes:''},
  {id:'p4',title:'ওয়েডিং হাইলাইট',client:'Rafi Weddings',stage:5,deadline:d(-4),est:5.5,fee:15000,revUsed:1,revMax:2,platform:'ওয়েডিং / ইভেন্ট',created:t-20*DAY,stageAt:t-5*DAY,deliveredAt:t-5*DAY,notes:''},
  {id:'p5',title:'পডকাস্ট ক্লিপস (৫টি)',client:'Golpo Podcast',stage:6,deadline:d(-70),est:5,fee:6000,revUsed:1,revMax:2,platform:'Shorts 9:16',created:t-80*DAY,stageAt:t-68*DAY,deliveredAt:t-70*DAY,paidAt:t-68*DAY,notes:'',rv:{l:'হুক প্রথম ২ সেকেন্ডে রাখলে ভিউ বাড়ে',s:'ক্যাপশন হাতে লেখা',n:'ক্যাপশনের প্রিসেট বানাবো'}},
  {id:'p6',title:'ব্র্যান্ড স্টোরি ভিডিও',client:'Nodi Tea',stage:6,deadline:d(-7),est:9,fee:20000,revUsed:1,revMax:2,platform:'YouTube 16:9',created:t-25*DAY,stageAt:t-2*DAY,deliveredAt:t-6*DAY,paidAt:t-2*DAY,notes:''}];
 S.tasks=[
  {id:'k1',text:'ঈদ রিলের রাফ কাট শেষ করা',q:'do',top:true,frog:true,pid:'p1',post:0,created:t},
  {id:'k2',text:'ভ্লগ ১৪-এর রিভিশন নোট ধরে ঠিক করা',q:'do',top:true,pid:'p2',post:0,created:t},
  {id:'k3',text:'Gadget Ghor-কে ফুটেজের জন্য ফলো-আপ',q:'do',top:true,pid:'p3',post:0,created:t},
  {id:'k4',text:'পোর্টফোলিও শোরিল আপডেট করা',q:'plan',post:3,created:t-6*DAY},
  {id:'k5',text:'থাম্বনেইল ডিজাইন ডিজাইনারকে দেওয়া',q:'delegate',post:0,created:t},
  {id:'k6',text:'নতুন LUT প্যাক ট্যাগ করে রাখা',q:'inbox',post:0,created:t},
  {id:'k7',text:'পুরনো ড্রাইভের ফাইল ঘাঁটা',q:'drop',post:0,created:t}];
 S.waiting=[{id:'w1',what:'ভ্লগ ১৪-এর ফাইনাল অ্যাপ্রুভাল',who:'Travel with Nabil',since:t-3*DAY}];
 const b0=t0d(),add=(o,h,m,min,p,s,k)=>{const ts=b0-o*DAY+(h*60+m)*6e4;if(ts+min*6e4<t)S.sessions.push({t:ts,m:min,p,s,k})};
 add(0,9,5,90,'p1','cut','deep');add(0,11,35,20,'','admin','pomo');add(0,12,5,50,'p2','rev','p50');add(0,14,35,90,'p1','cut','flow');
 const pl=['p1','p2','p4','p2','p4','p1'];
 for(let o=1;o<=6;o++){const p=pl[o-1],wd=new Date(t-o*DAY).getDay();
  if(wd===5){add(o,10,0,80,'','cwatch','p50');add(o,11,30,50,'','cprac','p50');continue}
  add(o,9,5,o%3?90:60,p,'cut','deep');add(o,12,0,50,p,o%2?'color':'sound','p50');if(o!==4)add(o,14,35,90,p,o===5?'motion':'cut','deep');add(o,16,30,25,'','out','pomo');
  if(o!==3)add(o,20,0,50,'','cwatch','p50');if(o%2)add(o,21,0,35,'','cprac','p50')}
 for(let o=1;o<7;o++){S.hlog[d(-o)]=o%3===0?['h1','h3']:['h1','h2','h3',o%2?'h4':'h5']}
 const r=S.routine;for(let o=1;o<7;o++){const k=d(-o),l=S.rlog[k]={};r.work.forEach((b,i)=>{if(b.k==='plan'||b.k==='admin'||b.k==='brk')l[b.id]=i%4===3&&o%2?'s':'d'})}
 S.rlog[d(0)]={[r.work[0].id]:'d'};
 const c=S.course;c.start=d(-18);c.goal=6;
 const L=(n,st,o,notes,act)=>{const l={id:uid(),n,st,notes:notes||'',act:act||'',link:''};if(st>=2){l.done=d(-o);l.rv=[d(1-o),d(7-o),d(30-o)];l.ri=o>=7?2:0}return l};
 c.modules=[{id:'cm1',n:'মডিউল ১ (নমুনা)',lessons:[L('লেসন ১',4,9,'নমুনা নোট: শেখা জিনিস নিজের ভাষায় ২-৩ লাইনে লেখো।','পোর্টফোলিওর জন্য একটা ১৫ সেকেন্ডের রিল বানানো'),L('লেসন ২',3,6),L('লেসন ৩',2,1)]},{id:'cm2',n:'মডিউল ২ (নমুনা)',lessons:[L('লেসন ১',1,0),L('লেসন ২',0,0),L('লেসন ৩',0,0)]}];
 c.events=[{id:'e1',t:'লাইভ ক্লাস (নমুনা)',date:d(1),time:'21:00',k:'live'},{id:'e2',t:'অ্যাসাইনমেন্ট জমা (নমুনা)',date:d(3),time:'23:59',k:'assign'}];
 c.qs=[{id:'q1',q:'প্রথম ক্লায়েন্টকে কত টাকা চার্জ করা উচিত?',done:false,at:t-6*DAY}];
 c.wins=[{id:'v1',t:'প্রথমবার একটা পিচের রিপ্লাই পেলাম',at:t-2*DAY}];
 c.miles[0].done=true;c.miles[1].done=true;
 for(let o=0;o<7;o++)c.out[d(-o)]={p:o?[5,4,0,6,3,5][o-1]:2,r:o===2||o===5?1:0,w:o===5?1:0};
 S.timer.pid='p1';return S}

const LS='editflow';
const INCLAUDE=!!(window.claude&&window.claude.use);
const STANDALONE_UI=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
let deferredInstall=null,swOK=false,baseTitle='Edit Flow';
let S=(()=>{try{const j=localStorage.getItem(LS);if(j)return fix(JSON.parse(j))}catch(e){}return demo()})();

/* ================= storage & sync (offline-first) ================= */
let ref=null,saving=false,again=false,qt=0,cloud=false,dirty=(()=>{try{return localStorage.getItem(LS+'.dirty')==='1'}catch(e){return false}})();
function syncUI(state,text){const s=$('#sync');s.className='sync '+state;$('#synct').textContent=text;$('#syncw').title=text}
function status(){if(!INCLAUDE)return navigator.onLine?syncUI('','এই ডিভাইসে সেভড'+(swOK?' · অফলাইন রেডি':'')):syncUI('off','অফলাইন · সব এই ডিভাইসে সেভড');
 if(!navigator.onLine)return syncUI('off',dirty?'অফলাইন · এই ডিভাইসে সেভড, নেট এলে সিঙ্ক হবে':'অফলাইন · এই ডিভাইসে সেভড');
 if(!cloud)return syncUI('off','এই ডিভাইসে সেভড');if(saving||dirty)return syncUI('wait','সিঙ্ক হচ্ছে…');syncUI('','ক্লাউডে সিঙ্কড')}
function saveLocal(){try{localStorage.setItem(LS,JSON.stringify(S));localStorage.setItem(LS+'.dirty',dirty?'1':'0')}catch(e){}}
function persist(){S.updatedAt=Date.now();dirty=true;saveLocal();status();clearTimeout(qt);qt=setTimeout(push,800)}
function prune(){const lim=Date.now()-240*DAY;S.sessions=S.sessions.filter(x=>x.t>lim);while(JSON.stringify(S).length>235000&&S.sessions.length>50)S.sessions.splice(0,50)}
async function push(){if(!ref||!navigator.onLine){status();return}if(saving){again=true;return}saving=true;status();
 try{prune();await ref.set(JSON.parse(JSON.stringify(S)));dirty=false;saveLocal()}catch(e){if(e?.code==='quota_exceeded')toast('ক্লাউড স্টোরেজ ভরে গেছে। পুরনো ডেটা কমাও বা ব্যাকআপ নাও।');clearTimeout(qt);qt=setTimeout(push,30000)}
 saving=false;status();if(again){again=false;push()}}
async function connect(){
 if(!window.claude?.use){status();return}
 const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);
 const id=user?await user.id().catch(()=>null):null;
 if(!db||!id){status();return}
 try{ref=db.doc('data/users/'+id+'/state')}catch(e){status();return}
 ref.onSnapshot(s=>{if(s.metadata.fromCache)return;cloud=true;
  const r=s.exists?s.data():null,ru=r?.updatedAt||0;
  if(r&&ru>(S.updatedAt||0)){S=fix(JSON.parse(JSON.stringify(r)));dirty=false;saveLocal();if($('#ov').hidden)render();else nav()}
  else if(!r||ru<(S.updatedAt||0)||dirty){clearTimeout(qt);qt=setTimeout(push,300)}
  status()},()=>{cloud=false;status()});
}
addEventListener('online',()=>{status();push()});addEventListener('offline',status);

/* ================= derived helpers ================= */
const P=id=>S.projects.find(p=>p.id===id);
const tracked=id=>sum(S.sessions.filter(x=>x.p===id),x=>x.m);
const sesIn=(a,b=Infinity)=>S.sessions.filter(x=>x.t>=a&&x.t<b);
const todaySes=()=>sesIn(t0d());
const hToday=()=>S.hlog[dk()]||(S.hlog[dk()]=[]);
function hSet(id,on){const l=hToday(),i=l.indexOf(id);if(on&&i<0)l.push(id);if(!on&&i>=0)l.splice(i,1)}
function streakOf(has){let n=0,d=dk();if(!has(d))d=addD(d,-1);while(has(d)&&n<999){n++;d=addD(d,-1)}return n}
const hStreak=id=>streakOf(k=>(S.hlog[k]||[]).includes(id));
function setStage(p,s){s=Math.max(0,Math.min(6,s));if(s===p.stage)return;if(s===3)p.revUsed=(+p.revUsed||0)+1;p.stage=s;p.stageAt=Date.now();
 if(s>=5&&!p.deliveredAt)p.deliveredAt=Date.now();if(s<5)p.deliveredAt=0;if(s===6&&!p.paidAt)p.paidAt=Date.now();if(s<6)p.paidAt=0;
 if(s===5)setTimeout(()=>toast('ডেলিভার্ড! আপসেল মেসেজ পাঠাও আর সেলফ-রিভিউ লিখে রাখো।','রিভিউ লেখো',()=>openProj(p.id)),50)}
const projOpts=(sel,none='— কোনো প্রজেক্ট নয় —')=>`<option value="">${none}</option>`+S.projects.filter(p=>p.stage<6||p.id===sel).map(p=>`<option value="${esc(p.id)}"${p.id===sel?' selected':''}>${esc(p.title)} · ${esc(p.client)}</option>`).join('');
const ctxOf=p=>({client:p?.client||'there',title:p?.title||'the project',date:enDate(p?.deadline),fee:Math.round(+p?.fee||0).toLocaleString('en-IN'),max:p?.revMax||2,rate:Math.round(+S.set.rate||0).toLocaleString('en-IN')});
/* routine */
const dayType=s=>S.rday[s]||((S.routine.off||[]).includes(pd(s).getDay())?'free':'work');
const blocksFor=s=>[...(S.routine[dayType(s)]||[])].sort((a,b)=>hm2m(a.s)-hm2m(b.s));
function overlap(s,b){const a0=ds(s)+hm2m(b.s)*6e4,a1=ds(s)+hm2m(b.e)*6e4;return sum(S.sessions,x=>Math.max(0,Math.min(x.t+x.m*6e4,a1)-Math.max(x.t,a0))/6e4)}
function bState(s,b){const l=(S.rlog[s]||{})[b.id];if(l==='d')return'done';if(l==='s')return'skip';
 if(R(b.k)[2]){const len=hm2m(b.e)-hm2m(b.s);if(len>0&&overlap(s,b)>=len*.5)return'auto'}
 const td=dk();if(s===td){const n=nowM();if(n>=hm2m(b.s)&&n<hm2m(b.e))return'now';if(n<hm2m(b.s))return'next'}else if(s>td)return'next';return'miss'}
function adherence(s){let done=0,due=0;const bl=blocksFor(s).filter(b=>b.k!=='brk');for(const b of bl){const st=bState(s,b);if(st==='next'||st==='now')continue;due++;if(st==='done'||st==='auto')done++}return{done,due,p:due?done/due:null,total:bl.length}}
/* course */
const C=()=>S.course;
const allLessons=()=>C().modules.flatMap(m=>m.lessons.map(l=>[l,m]));
const findLesson=id=>allLessons().find(([l])=>l.id===id)||[];
const dueRev=()=>allLessons().filter(([l])=>l.rv&&l.ri<l.rv.length&&l.rv[l.ri]<=dk());
function setLesson(l,st){l.st=st;if(st>=2&&!l.done){l.done=dk();l.rv=[addD(dk(),1),addD(dk(),7),addD(dk(),30)];l.ri=0}if(st<2){l.done='';l.rv=[];l.ri=0}}
const cStart=()=>ds(C().start||dk());
const courseMin=(a,b=Infinity)=>sum(sesIn(a,b).filter(x=>isCourse(x.s)),x=>x.m);
const courseStreak=()=>streakOf(k=>courseMin(ds(k),ds(k)+DAY)>0);
const incomeSince=()=>{const a=cStart();return sum(S.projects.filter(p=>p.paidAt>=a),p=>p.fee)+sum(C().earn.filter(e=>e.at>=a),e=>e.amt)};
const upEv=()=>C().events.filter(e=>e.date>=dk()).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')));
const outDay=k=>C().out[k]||(C().out[k]={p:0,r:0,w:0});

/* ================= alerts ================= */
let AL=[];
function alerts(){const A=[],now=Date.now(),cap=+S.set.cap||5;
 for(const p of S.projects){const tr=tracked(p.id)/60;
  if(p.stage<5&&p.deadline){const dl=dUntil(p.deadline),rem=Math.max(0,(+p.est||0)-tr),avail=(dl+1)*cap*.6;
   if(dl<0)A.push({l:'bad',t:`ডেডলাইন পেরিয়ে গেছে: ${p.title}`,d:`${bn(-dl)} দিন দেরি। ক্লায়েন্টকে এখনই নতুন তারিখ জানাও।`,pid:p.id,k:'late'});
   else if(rem>avail||(dl<=1&&p.stage<=2))A.push({l:dl<=1?'bad':'warn',t:`ডেডলাইন ঝুঁকি: ${p.title}`,d:rem>0?`আরও প্রায় ${bn(rem.toFixed(1))} ঘণ্টা কাজ বাকি, হাতে ${dl?bn(dl)+' দিন':'শুধু আজ'}। আজই একটা বড় ফোকাস ব্লক রাখো।`:`এস্টিমেটের সময় শেষ, কিন্তু এখনো ${STAGES[p.stage]} পর্যায়ে, ডেডলাইন ${dl?'কাল':'আজ'}। দ্রুত শেষ করো বা ক্লায়েন্টকে আপডেট দাও।`,pid:p.id,go:1})}
  if(p.stage===0&&now-(p.stageAt||now)>2*DAY)A.push({l:'warn',t:`ফুটেজ এখনো আসেনি: ${p.title}`,d:`${bn(Math.floor((now-p.stageAt)/DAY))} দিন ধরে ব্রিফ পর্যায়ে আটকে আছে। ফলো-আপ পাঠাও।`,pid:p.id,k:'footage'});
  if(p.stage===5&&p.deliveredAt&&now-p.deliveredAt>3*DAY)A.push({l:'warn',t:`পেমেন্ট বাকি: ${p.title}`,d:`ডেলিভারির ${bn(Math.floor((now-p.deliveredAt)/DAY))} দিন পার, ${money(p.fee)} এখনো আসেনি।`,pid:p.id,k:'payment'});
  if(p.stage===3&&p.revMax&&p.revUsed>=p.revMax)A.push({l:'warn',t:`শেষ ফ্রি রিভিশন চলছে: ${p.title}`,d:`${bn(p.revUsed)}/${bn(p.revMax)} রিভিশন। পরের রাউন্ডের আগে চার্জ জানিয়ে দাও।`,pid:p.id,k:'revlimit'})}
 for(const e of upEv()){const du=dUntil(e.date);if(du<=1)A.push({l:du===0?'bad':'warn',t:`${du===0?'আজ':'কাল'} ${EVK[e.k]||''}: ${e.t}`,d:`${e.time?t12(e.time)+' টায়। ':''}আগে থেকে প্রস্তুতি নিয়ে রাখো।`,tab:'course'})}
 const dr=dueRev().length;if(dr)A.push({l:'info',t:`আজ ${bn(dr)}টা লেসন রিভিউ করার দিন`,d:'৫ মিনিট করে নোট পড়ো। ভুলে যাওয়ার আগে রিভিউ করলে মনে থাকে বেশি।',tab:'course'});
 const wi=(new Date().getDay()+1)%7,cw=courseMin(weekStart()),cg=(+C().goal||0)*60;if(cg&&wi>=2&&cw<cg*(wi+1)/7*.6)A.push({l:'info',t:'কোর্সে এই সপ্তাহে পিছিয়ে আছ',d:`${fm(cw)} হয়েছে, লক্ষ্য ${bn(C().goal)} ঘণ্টা। আজকের রুটিনে কোর্সের ব্লকটা মিস কোরো না।`,tab:'course'});
 const od=C().out[dk()]||{p:0};if(new Date().getHours()>=17&&(+C().pitch||0)>0&&od.p<C().pitch)A.push({l:'info',t:`আজ ${bn(od.p)}/${bn(C().pitch)}টা পিচ পাঠানো হয়েছে`,d:'ক্লায়েন্ট আসে আউটরিচ থেকে। ঘুমানোর আগে বাকিগুলো পাঠিয়ে দাও।',tab:'course'});
 const oq=C().qs.filter(q=>!q.done&&now-q.at>5*DAY).length;if(oq)A.push({l:'info',t:`${bn(oq)}টা প্রশ্নের উত্তর এখনো পাওনি`,d:'লাইভ ক্লাস বা কমিউনিটিতে জিজ্ঞেস করে ফেলো।',tab:'course'});
 for(const w of S.waiting){const dd=Math.floor((now-w.since)/DAY);if(dd>=2)A.push({l:'info',t:`অপেক্ষায়: ${w.what}`,d:`${w.who||'কেউ'}: ${bn(dd)} দিন হয়ে গেল। মনে করিয়ে দাও।`,k:'nudge',w})}
 const wip=S.projects.filter(p=>p.stage>=2&&p.stage<=4).length;if(wip>(+S.set.wip||3))A.push({l:'warn',t:`একসাথে ${bn(wip)}টা প্রজেক্ট চলছে`,d:`তোমার WIP লিমিট ${bn(S.set.wip)}। নতুন কাজ ধরার আগে একটা শেষ করো।`,tab:'projects'});
 const act=S.projects.filter(p=>p.stage<=4);if(act.length<2)A.push({l:'info',t:'পাইপলাইন খালি হয়ে আসছে',d:`সামনে মাত্র ${bn(act.length)}টা চলমান প্রজেক্ট। আজ কয়েকটা পিচ পাঠাও বা পুরনো ক্লায়েন্টকে নক করো।`,k:'outreach'});
 const cl={};for(const p of S.projects){const c=cl[p.client]||(cl[p.client]={ts:0,act:false,p});const ts=p.deliveredAt||p.created||0;if(ts>c.ts){c.ts=ts;c.p=p}if(p.stage<=5)c.act=true}
 for(const[c,v]of Object.entries(cl))if(c&&!v.act&&now-v.ts>60*DAY)A.push({l:'info',t:`অনেকদিন কথা হয়নি: ${c}`,d:`শেষ কাজ ${bn(Math.floor((now-v.ts)/DAY))} দিন আগে। একটা ছোট মেসেজ নতুন কাজ আনতে পারে।`,k:'reconnect',pid:v.p.id});
 for(const k of S.tasks)if(!k.done&&k.post>=3)A.push({l:'warn',t:`${bn(k.post)} বার পিছিয়েছ: ${k.text}`,d:'কোথায় আটকে আছ? কাজটা ছোট ছোট ধাপে ভেঙে ফেলো।',split:k.id});
 const inb=S.tasks.filter(k=>!k.done&&k.q==='inbox').length;if(inb>7)A.push({l:'info',t:`ইনবক্সে ${bn(inb)}টা কাজ জমেছে`,d:'৫ মিনিট নিয়ে সাজিয়ে ফেলো।',tab:'tasks'});
 if(!INCLAUDE&&S.sessions.length>5&&(!S.set.lastExport||dUntil(S.set.lastExport)<-7))A.push({l:'info',t:S.set.lastExport?`শেষ ব্যাকআপ ${bn(-dUntil(S.set.lastExport))} দিন আগে`:'এখনো কোনো ব্যাকআপ ফাইল নেওয়া হয়নি',d:'সব ডেটা শুধু এই ডিভাইসে আছে। সপ্তাহে একবার ব্যাকআপ ফাইল রেখে দাও, যেমন iCloud Drive-এ।',btn:['dlbk','ব্যাকআপ ফাইল নাও']});
 const o={bad:0,warn:1,info:2};return A.sort((a,b)=>o[a.l]-o[b.l])}
const tplFor=a=>a.k==='nudge'?TPL.nudge[1]({who:a.w.who||'there',what:a.w.what}):a.k?TPL[a.k][1](ctxOf(P(a.pid))):'';

/* ================= desktop ================= */
let desk=null,inApp=false,trayOn=false,notifOn=false,fullOn=false,lastTray='',actx=null,TRAY='';
function iconPNG(){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
 const rr=(x,y,w,h,r,f)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=f;g.fill()};
 rr(8,8,240,240,56,'#16181d');
 [[38,70,74,'#3d6bff'],[118,70,100,'#7094ff'],[38,122,122,'#14a38b'],[166,122,52,'#8a5cf6'],[38,174,58,'#e2558a'],[102,174,116,'#3d6bff']].forEach(([x,y,w,f])=>rr(x,y,w,36,9,f));
 g.fillStyle='#ff4d2e';g.fillRect(146,50,8,176);g.beginPath();g.moveTo(128,36);g.lineTo(172,36);g.lineTo(150,62);g.closePath();g.fill();return c.toDataURL('image/png')}
function trayPNG(){const c=document.createElement('canvas');c.width=c.height=36;const g=c.getContext('2d');g.fillStyle='#000';
 [[3,11,12],[18,11,15],[3,19,20],[3,27,9],[15,27,18]].forEach(([x,y,w])=>{g.beginPath();g.roundRect(x,y,w,5,2);g.fill()});
 g.fillRect(16.5,6,3,28);g.beginPath();g.moveTo(12,2);g.lineTo(24,2);g.lineTo(18,9);g.closePath();g.fill();return c.toDataURL('image/png')}
function timerText(){const t=S.timer,g=tgt(),e=el();return g?(e>g?'+'+clock(e-g):clock(g-e)):clock(e)}
function updTray(force){if(!inApp||!trayOn)return;const t=S.timer,act=t.run||t.acc;const txt=act?(t.run?'▶ ':'❚❚ ')+timerText():'';
 const key=txt+'|'+t.run;if(!force&&key===lastTray)return;lastTray=key;
 desk.tray.set({icon:TRAY||(TRAY=trayPNG()),title:txt,toolTip:'ফোকাস টাইমার',menu:[{label:t.run?'থামাও':'ফোকাস শুরু করো',click:()=>tgo()},{label:'সেশন শেষ',click:()=>tfin()},{type:'separator'},{label:'অ্যাপ খোলো',click:()=>desk.window.show().catch(()=>{})}]}).catch(()=>{trayOn=false})}
function beep(){try{actx=actx||new AudioContext();const o=actx.createOscillator(),g=actx.createGain(),n=actx.currentTime;o.frequency.value=880;g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(.2,n+.02);g.gain.exponentialRampToValueAtTime(.0001,n+.6);o.connect(g).connect(actx.destination);o.start();o.stop(n+.65)}catch(e){}}
function notify(body){toast(body);beep();if(inApp&&notifOn)desk.notification.show({body}).catch(()=>{});else if(!INCLAUDE&&'Notification' in window&&Notification.permission==='granted'){try{new Notification('Edit Flow',{body,icon:'icon-192.png',tag:'editflow'})}catch(e){}}}
function askWebNotif(){if(!INCLAUDE&&'Notification' in window&&Notification.permission==='default')Notification.requestPermission().catch(()=>{})}
async function askPerms(){if(!inApp)return;try{const r=await desk.permissions.request(['notifications','menu-bar']);notifOn=r.notifications==='granted';trayOn=r['menu-bar']==='granted';updTray(true)}catch(e){}}
const BDIR='~/Documents/Edit Flow Backups';
async function macBackup(manual){if(!inApp||!desk?.fs)return false;
 if(!manual){const st=await desk.permissions.state('full-access').catch(()=>'unavailable');if(st!=='granted')return false}
 try{await desk.fs.mkdir(BDIR,{recursive:true});await desk.fs.writeFile(`${BDIR}/editflow-${dk()}.json`,JSON.stringify(S),'utf8');fullOn=true;
  const ls=(await desk.fs.readdir(BDIR)).filter(e=>e.isFile&&/^editflow-\d{4}-\d\d-\d\d\.json$/.test(e.name)).map(e=>e.name).sort();
  for(const n of ls.slice(0,Math.max(0,ls.length-30)))await desk.shell.trashItem(`${BDIR}/${n}`).catch(()=>{});
  S.set.lastBackup=dk();saveLocal();if(manual)toast('Mac-এ ব্যাকআপ সেভ হয়েছে: Documents › Edit Flow Backups');return true}
 catch(e){if(manual)toast('Mac-এ ব্যাকআপ করা গেল না। অনুমতি দেওয়া আছে কিনা দেখো।');return false}}
async function macRestore(){try{const ls=(await desk.fs.readdir(BDIR)).filter(e=>e.isFile&&/^editflow-.*\.json$/.test(e.name)).map(e=>e.name).sort();if(!ls.length){toast('কোনো ব্যাকআপ ফাইল পাওয়া যায়নি');return}
 const n=ls[ls.length-1],o=JSON.parse(await desk.fs.readFile(`${BDIR}/${n}`,'utf8'));
 modal(`<h2>Mac ব্যাকআপ থেকে ফেরত আনবে?</h2><p class="mut">${esc(n)} ফাইলটা পাওয়া গেছে। এখনকার ডেটা এটা দিয়ে বদলে যাবে। পরে “ফিরিয়ে আনো” চাপলে আগের অবস্থায় ফেরা যাবে।</p><div class="fbtns"><button class="btn pri" data-a="dorestore">ফেরত আনো</button><button class="btn" data-a="close">বাতিল</button></div>`);
 pendingRestore=o}catch(e){toast('ব্যাকআপ পড়া গেল না। Mac অ্যাপে ফুল অ্যাক্সেস অনুমতি লাগবে।')}}
let pendingRestore=null;
async function initDesk(){
 if(!window.claude?.use)return;desk=await claude.use('desktop');
 if(desk?.window){inApp=true;document.body.classList.add('app');
  try{const o=await desk.window.getOptions();if(o?.applied?.titleBarStyle!=='hiddenInset')await desk.window.setOptions({titleBarStyle:'hiddenInset',dragHeight:44,minWidth:760,minHeight:560})}catch(e){}
  desk.app.dock.setIcon(iconPNG()).catch(()=>{});
  desk.Menu.setApplicationMenu([{label:'ফাইল',submenu:[{label:'নতুন কাজ',accelerator:'CmdOrCtrl+N',click:()=>openQuick('task')},{label:'নতুন প্রজেক্ট',accelerator:'CmdOrCtrl+Shift+N',click:()=>openProj()},{type:'separator'},{label:'কমান্ড প্যালেট',accelerator:'CmdOrCtrl+K',click:()=>openCmd()},{label:'ফোকাস শুরু / থামাও',accelerator:'CmdOrCtrl+Shift+F',click:()=>tgo()},{label:'জেন মোড',accelerator:'CmdOrCtrl+Shift+Z',click:()=>openZen()},{type:'separator'},{label:'সেটিংস',accelerator:'CmdOrCtrl+,',click:()=>openSettings()}]},{role:'editMenu'},{label:'যাও',submenu:VIEWS.map(([id,n],i)=>({label:n,accelerator:'CmdOrCtrl+'+(i+1),click:()=>go(id)}))},{role:'windowMenu'}]).catch(()=>{});
  try{const r=await desk.permissions.state();notifOn=r.notifications==='granted';trayOn=r['menu-bar']==='granted';fullOn=r['full-access']==='granted';updTray(true)}catch(e){}
  badge();
  if(S.set.macBackup&&S.set.lastBackup!==dk())macBackup(false);
  if(notifOn&&S.brief!==dk()){const a=alerts(),b=blocksFor(dk())[0];S.brief=dk();persist();desk.notification.show({body:`শুভ দিন! আজ ${bn(a.length)}টা সতর্কতা।${a[0]?' '+a[0].t:''}${b?` প্রথম ব্লক ${t12(b.s)}: ${b.t}`:''}`}).catch(()=>{})}
 }else{const st=await desk?.install?.state?.().catch(()=>null),b=$('#inst');
  if(st==='available'){b.hidden=false;b.title='Mac অ্যাপ হিসেবে ইনস্টল'}else if(st==='installed'&&desk.install.open){b.hidden=false;b.title='Mac অ্যাপে খোলো';b.dataset.open='1'}}}
let lastBadge=null;function badge(){if(!INCLAUDE){const n=AL.filter(a=>a.l!=='info').length;if(n!==lastBadge){lastBadge=n;try{n?navigator.setAppBadge?.(n):navigator.clearAppBadge?.()}catch(e){}}return}if(!inApp)return;const n=AL.filter(a=>a.l!=='info').length;if(n===lastBadge)return;lastBadge=n;desk.app.dock.setBadge(n?String(n):'').catch(()=>{})}

/* ================= timer ================= */
const el=()=>{const t=S.timer;return t.acc+(t.run?(Date.now()-t.st)/1000:0)};
function tgt(){const t=S.timer,m=M[t.m]||M.pomo;if(t.ph==='brk')return(t.m==='flow'?t.brk:(t.m==='pomo'&&t.n>0&&t.n%4===0?m.lb:m.b))*60;if(t.m==='flow')return 0;if(t.m==='box')return(+t.box||45)*60;return m.w*60}
function beepInit(){try{actx=actx||new AudioContext();actx.resume()}catch(e){}}
function tgo(){const t=S.timer;if(t.run){t.acc=el();t.run=false}else{t.run=true;t.st=Date.now();beepInit();askWebNotif();if(inApp&&(!notifOn||!trayOn))askPerms()}persist();render()}
function treset(){Object.assign(S.timer,{ph:'work',acc:0,run:false,st:0,over:false})}
function startFocus({sg,m,pid}){const t=S.timer;if(t.run||t.acc){toast('আগে চলতি সেশনটা শেষ বা রিসেট করো।','ফোকাসে যাও',()=>go('focus'));return}
 if(sg)t.sg=sg;if(m&&M[m])t.m=m;if(pid!==undefined)t.pid=pid;t.ph='work';t.run=true;t.st=Date.now();t.acc=0;t.over=false;beepInit();askWebNotif();if(inApp&&(!notifOn||!trayOn))askPerms();persist();go('focus');render()}
function tfin(){const t=S.timer;
 if(t.ph==='work'){const sec=el(),min=Math.round(sec/60);
  if(min>=1){S.sessions.push({t:Date.now()-sec*1000,m:min,p:t.pid,s:t.sg,k:t.m});t.n++;if(todaySes().length>=2)hSet('h1',true);if(isCourse(t.sg))hSet('h4',true)}
  if(t.m==='box'||min<1){treset();if(min>=1)notify(`টাইমবক্স শেষ, ${fm(min)} লগ হলো।`)}
  else{t.brk=t.m==='flow'?Math.max(5,Math.round(min/5)):0;Object.assign(t,{ph:'brk',acc:0,st:Date.now(),run:true,over:false});notify(`সেশন শেষ, ${fm(min)} লগ হলো। এবার বিরতি: উঠে দাঁড়াও, ২০ ফুট দূরে ২০ সেকেন্ড তাকাও।`)}}
 else{treset();notify('বিরতি শেষ। পরের সেশন শুরু করো।')}
 persist();render()}
function tick(){const t=S.timer,e=el(),g=tgt();let txt,over=false;
 if(g){const r=g-e;if(r<=0&&t.run){if(t.ph==='work'&&S.set.soft){if(!t.over){t.over=true;notify('সময় শেষ। চলতি কাটটা শেষ করে বিরতি নাও।');persist()}over=true;txt='+'+clock(-r)}else{tfin();return}}else txt=r<=0?'+'+clock(-r):clock(r)}else txt=clock(e);
 for(const id of['tc','ztc']){const x=$('#'+id);if(x){x.textContent=txt;x.classList.toggle('over',over)}}
 const p=g?Math.min(1,e/g):(e%3600)/3600,f=$('#f-fill');if(f){f.style.width=p*100+'%';$('#f-ph').style.left=p*100+'%';$('#f-track').classList.toggle('brk',t.ph==='brk')}
 const mt=$('#mini-t');if(mt)mt.textContent=txt;
 const st=$('#stimer');if(st){const sp=P(t.pid);st.className='stimer'+(t.run?' run':'')+(t.ph==='brk'?' brk':'');const lab=t.ph==='brk'?'বিরতি':t.run?'ফোকাস চলছে':t.acc?'থামানো':'ফোকাস টাইমার';const key=lab+t.run+t.sg+t.pid+t.m;if(st.dataset.k!==key){st.dataset.k=key;st.innerHTML=`<div class="l"><span><i></i>${lab}</span><span>${esc(M[t.m]?.n||'')}</span></div><div class="t" id="stt"></div><div class="sm" style="color:#a7abb5;margin:-6px 0 12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(W(t.sg)[0])}${sp?' · '+esc(sp.title):''}</div><div class="b"><button class="${t.run?'':'p'}" data-a="tgo">${ic(t.run?'pause':'play',13)} ${t.run?'থামাও':'শুরু'}</button><button data-a="tfin">${ic('ok',13)} শেষ</button></div>`}$('#stt').textContent=txt}
 if(!INCLAUDE)document.title=(t.run||t.acc)?`${txt} · ${baseTitle}`:baseTitle;
 const tp=$('#tpill'),act=t.run||t.acc;tp.hidden=!act||cur==='focus';if(act){tp.className='tpill'+(t.ph==='brk'?' brk':'')+(t.run?'':' pause');tp.innerHTML=`${ic(t.run?'pause':'play',14)}<span>${txt}</span>`;tp.setAttribute('aria-label',t.run?'টাইমার চলছে, ফোকাসে যাও':'টাইমার থামানো')}
 updTray()}

/* ================= views ================= */
const kpi=(l,v,s,p,c,i='chart')=>`<div class="kpi" style="--kc:${c}"><div class="top"><span class="ico">${ic(i,17)}</span>${l}</div><b>${v}</b><div class="sm mut">${s}</div><div class="bar"><i style="width:${pct(p)}%"></i></div></div>`;
function taskRow(k,o={}){const p=P(k.pid);if(o.compact)return`<div class="row${k.done?' done':''}"><input type="checkbox" data-f="tdone" data-id="${k.id}" ${k.done?'checked':''} aria-label="শেষ হয়েছে"><div class="tx"><span>${esc(k.text)}</span>${k.frog?' <span class="chip frog">ফ্রগ</span>':''}${p?`<div class="sm mut">${esc(p.client)}</div>`:''}</div><div class="ra">${!k.done?`<button class="ib" data-a="tfocus" data-id="${k.id}" title="এই কাজে ফোকাস শুরু" aria-label="ফোকাস">${ic('play',14)}</button>`:''}<button class="ib on" data-a="tstar" data-id="${k.id}" title="টপ ৩ থেকে সরাও" aria-label="টপ ৩ থেকে সরাও">${ic('starf',16)}</button></div></div>`;return`<div class="row${k.done?' done':''}"${o.drag?` draggable="true" data-drag="t:${k.id}"`:''}><input type="checkbox" data-f="tdone" data-id="${k.id}" ${k.done?'checked':''} aria-label="শেষ হয়েছে"><div class="tx"><span>${esc(k.text)}</span> ${k.frog?'<span class="chip frog">ফ্রগ</span>':''} ${p?`<span class="chip">${esc(p.client)}</span>`:''}</div><div class="ra">
 ${o.focus&&!k.done?`<button class="btn sm" data-a="tfocus" data-id="${k.id}">${ic('play',12)} ফোকাস</button>`:''}
 <button class="ib${k.top?' on':''}" data-a="tstar" data-id="${k.id}" title="আজকের টপ ৩" aria-label="টপ ৩">${ic(k.top?'starf':'star')}</button>
 <button class="ib${k.frog?' ok':''}" data-a="tfrog" data-id="${k.id}" title="আজকের ফ্রগ (সবচেয়ে কঠিন কাজ)" aria-label="ফ্রগ">${ic('target')}</button>
 ${!k.done?`<button class="ib" data-a="tpost" data-id="${k.id}" title="কালকে পিছাও" aria-label="পিছাও">${ic('later')}</button>`:''}
 <button class="ib" data-a="tdel" data-id="${k.id}" title="মুছো" aria-label="মুছো">${ic('trash',16)}</button></div></div>`}
function alertHTML(a,i){return`<div class="al ${a.l}"><span class="sv">${ic(a.l==='bad'?'alert':a.l==='warn'?'bell':'info',16)}</span><div class="b"><b>${esc(a.t)}</b><div class="sm mut">${esc(a.d)}</div><div class="acts">${a.k?`<button class="btn sm" data-a="acopy" data-i="${i}">${ic('copy',14)} মেসেজ কপি</button>`:''}${a.pid?`<button class="btn sm gh" data-a="pedit" data-id="${a.pid}">প্রজেক্ট দেখো</button>`:''}${a.go?`<button class="btn sm gh" data-a="pfocus" data-id="${a.pid}">${ic('play',12)} এখনই ফোকাস</button>`:''}${a.split?`<button class="btn sm" data-a="split" data-id="${a.split}">ছোট ধাপে ভাঙো</button>`:''}${a.tab?`<a class="btn sm gh" href="#${a.tab}">খোলো</a>`:''}${a.btn?`<button class="btn sm" data-a="${a.btn[0]}">${a.btn[1]}</button>`:''}</div></div></div>`}

let alAll=false;
function vToday(){
 const h=new Date().getHours(),nm=S.set.name?', '+esc(S.set.name):'',ses=todaySes(),min=sum(ses,x=>x.m),cap=(+S.set.cap||5)*60;
 const bl=blocksFor(dk()),n=nowM(),cu=bl.find(b=>hm2m(b.s)<=n&&n<hm2m(b.e)),nx=bl.find(b=>hm2m(b.s)>n);
 const ad=adherence(dk()),hist=[...Array(7)].map((_,i)=>adherence(addD(dk(),i-6)).p),rst=streakOf(k=>{const a=adherence(k);return a.p!=null&&a.p>=.8});
 const c=C(),cw=courseMin(weekStart()),wk={};sesIn(weekStart()).filter(x=>isCourse(x.s)).forEach(x=>wk[x.s]=(wk[x.s]||0)+x.m);const wt=sum(Object.values(wk),x=>x)||1;
 const top=S.tasks.filter(k=>k.top).sort((a,b)=>(!!b.frog-!!a.frog)||(!!a.done-!!b.done)),open3=top.filter(k=>!k.done).length;
 const dr=dueRev(),ev=upEv()[0],t=S.timer,tp=P(t.pid),od=outDay(dk()),inc=incomeSince(),oq=c.qs.filter(q=>!q.done).length;
 const run=t.run||t.acc,R0=54,Cc=2*Math.PI*R0,fp=Math.min(1,min/cap),bad=AL.filter(a=>a.l!=='info').length;
 const cuFocus=cu&&R(cu.k)[2]&&!['done','auto'].includes(bState(dk(),cu));
 return`<div class="hello"><div><div class="eyebrow">${new Date().toLocaleDateString('bn-BD',{weekday:'long',day:'numeric',month:'long'})} · ${dayType(dk())==='free'?'ছুটির দিন':'কাজের দিন'}</div><h1>${h<12?'শুভ সকাল':h<16?'শুভ দুপুর':h<18?'শুভ বিকেল':'শুভ সন্ধ্যা'}${nm}</h1></div>
 <div class="acts"><button class="btn" data-a="cmdk">${ic('search',16)} খোঁজো <kbd>⌘K</kbd></button><button class="btn pri" data-a="qadd">${ic('plus',16)} দ্রুত যোগ</button></div></div>
 <div class="bento">
  <section class="t hero s5 r2${t.ph==='brk'?' brk':''}">
   <div class="th"><span>${ic('timer',15)} ${t.ph==='brk'?'বিরতি চলছে':t.run?'ফোকাস চলছে':t.acc?'থামানো আছে':'ফোকাস টাইমার'}</span><span class="chip">${esc(M[t.m]?.n)}</span></div>
   <div class="tc" id="tc">00:00</div>
   <div class="what">${esc(W(t.sg)[0])}${tp?` · <b>${esc(tp.title)}</b>`:''} <button class="btn sm gh" data-a="gofocus">বদলাও</button></div>
   <div class="track" id="f-track"><div class="fill" id="f-fill"></div><div class="ph" id="f-ph"></div></div>
   <div class="ctrl"><button class="play" data-a="tgo" aria-label="${t.run?'থামাও':'শুরু করো'}" title="${t.run?'থামাও':'শুরু করো'} (Space)">${ic(t.run?'pause':'play',26)}</button>${run?`<button class="cb" data-a="tfin" title="সেশন শেষ" aria-label="সেশন শেষ">${ic('ok',20)}</button>`:''}<button class="cb" data-a="zen" title="জেন মোড (Z)" aria-label="জেন মোড">${ic('expand',18)}</button>
   <div style="margin-left:auto;text-align:right"><div class="sm mut">আজ মোট</div><b style="font:700 20px var(--fh)">${fm(min)}</b></div></div>
  </section>
  <section class="t s4">
   <div class="th"><span>${ic('routine',15)} রুটিন</span><a href="#routine">পুরো দিন</a></div>
   ${cu?`<div class="now"><i class="live"></i> এখন চলছে · আর ${fm(hm2m(cu.e)-n)}</div><div class="blk">${esc(cu.t)}</div><div class="sm mut">${t12(cu.s)}–${t12(cu.e)} · <span style="color:${R(cu.k)[1]}">${R(cu.k)[0]}</span></div><div class="bar" style="--kc:var(--acc)"><i style="width:${pct((n-hm2m(cu.s))/Math.max(1,hm2m(cu.e)-hm2m(cu.s)))}%"></i></div>`
    :nx?`<div class="now" style="color:var(--mut)">${ic('clock',14)} পরের ব্লক · ${part(nx.s)} ${t12(nx.s)}</div><div class="blk">${esc(nx.t)}</div><div class="sm mut">${R(nx.k)[0]} · ${fm(hm2m(nx.e)-hm2m(nx.s))}</div>`
    :`<div class="blk">আজকের সব ব্লক শেষ</div><div class="sm mut">দারুণ দিন গেল। শাটডাউন রুটিন সেরে নাও।</div>`}
   <div class="acts" style="margin-top:14px">${cuFocus?`<button class="btn sm pri" data-a="rstart" data-id="${cu.id}">${ic('play',12)} ব্লক শুরু</button>`:''}${cu&&nx?`<span class="sm mut">পরে ${t12(nx.s)}: ${esc(nx.t)}</span>`:''}</div>
  </section>
  <section class="t s3">
   <div class="th"><span>${ic('target',15)} আজকের লক্ষ্য</span></div>
   <div class="ring"><svg viewBox="0 0 132 132" aria-hidden="true"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a3d"/><stop offset="1" stop-color="#f2307a"/></linearGradient></defs><circle cx="66" cy="66" r="${R0}" fill="none" stroke="var(--pn2)" stroke-width="12"/><circle cx="66" cy="66" r="${R0}" fill="none" stroke="url(#rg)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${Cc}" stroke-dashoffset="${Cc*(1-fp)}"/></svg><b>${bn(pct(fp))}%<small>${bn(S.set.cap)} ঘণ্টার মধ্যে</small></b></div>
  </section>
  <section class="t s3">
   <div class="th"><span>${ic('chart',15)} রুটিন মানা</span><span class="chip warn">${ic('flame',12)} ${bn(rst)} দিন</span></div>
   <div class="big">${ad.p==null?'—':bn(pct(ad.p))}<small>%</small></div><div class="sm mut">আজ ${bn(ad.done)}/${bn(ad.due)} ব্লক · শেষ ৭ দিন ↓</div>
   <div class="mbars" aria-label="শেষ ৭ দিনের রুটিন মানা">${hist.map(p=>`<i class="${p==null?'':p>=.8?'ok':'on'}" style="height:${Math.max(7,pct(p))}%" title="${p==null?'—':bn(pct(p))+'%'}"></i>`).join('')}</div>
  </section>
  <section class="t s4 teal">
   <div class="th"><span>${ic('course',15)} ${esc(c.name)}</span><a href="#course">খোলো</a></div>
   <div class="big">${fm(cw)}</div><div class="sm mut">এই সপ্তাহে · লক্ষ্য ${bn(c.goal)} ঘণ্টা</div>
   <div class="bar" style="--kc:var(--teal)"><i style="width:${pct(cw/((+c.goal||6)*60))}%"></i></div>
   <div class="split" title="ক্লাস বনাম প্র্যাকটিস">${['cwatch','cprac','cass','ccom'].map(k=>wk[k]?`<i style="width:${wk[k]/wt*100}%;background:${W(k)[1]}"></i>`:'').join('')}</div>
   <div class="acts"><button class="btn sm" data-a="cstart" data-k="cwatch">${ic('play',12)} ক্লাস</button><button class="btn sm" data-a="cstart" data-k="cprac">${ic('play',12)} প্র্যাকটিস</button><span class="chip teal" style="margin-left:auto">${ic('flame',12)} ${bn(courseStreak())} দিন</span></div>
  </section>
  <section class="t s8">
   <div class="th"><span>${ic('clock',15)} আজকের টাইমলাইন</span><span class="lg"><span><i style="background:var(--clip)"></i>V1 আসল ফোকাস</span><span><i style="box-shadow:inset 0 0 0 1.5px var(--mut)"></i>V2 রুটিন প্ল্যান</span><span><i style="background:var(--acc);width:3px"></i>এখন</span></span></div>
   <div class="fig" id="dayfig"><svg role="img" aria-label="আজকের টাইমলাইন: উপরে আসল ফোকাস সেশন, নিচে রুটিনের পরিকল্পনা"></svg></div>
  </section>
  <section class="t s4 r2">
   <div class="th"><span>${ic('star',15)} আজকের টপ ৩</span><a href="#tasks">সব কাজ</a></div>
   ${top.length?top.map(k=>taskRow(k,{compact:1})).join(''):empty('star','“কাজ” পেজে তারা চিহ্ন দিয়ে আজকের ৩টা কাজ বাছো। সবচেয়ে কঠিনটাকে ফ্রগ বানাও।')}
   ${open3>3?`<div class="sm" style="color:var(--warn);margin-top:8px">৩টার বেশি বেছেছ। কিছু কালকের জন্য রাখো।</div>`:''}
   <form class="inline" data-form="cap" style="margin-top:16px"><input name="t" placeholder="মাথায় যা আসে লিখে রাখো…" aria-label="নতুন কাজ" autocomplete="off"><button class="btn ink">যোগ</button></form><div class="sm mut" style="margin-top:8px">ইনবক্সে যাবে। ২ মিনিটের কাজ হলে এখনই সেরে ফেলো।</div>
  </section>
  <section class="t s2">
   <div class="th"><span>${ic('send',15)} পিচ</span></div>
   <div class="big">${bn(od.p)}<small>/${bn(c.pitch)}</small></div><div class="bar" style="--kc:var(--warn)"><i style="width:${pct(c.pitch?od.p/c.pitch:0)}%"></i></div>
   <button class="btn sm" data-a="oinc" data-k="p" data-d="1" style="margin-top:16px;width:100%">${ic('plus',14)} পাঠালাম</button>
  </section>
  <section class="t s3 indigo">
   <div class="th"><span>${ic('money',15)} স্কিল থেকে আয়</span></div>
   <div class="big">${money(inc)}</div><div class="sm mut">কোর্স শুরুর পর থেকে · লক্ষ্য ${money(c.inc)}</div>
   <div class="bar" style="--kc:var(--ok)"><i style="width:${pct(c.inc?inc/c.inc:0)}%"></i></div>
  </section>
  <section class="t s3">
   <div class="th"><span>${ic('book',15)} শেখা</span><a href="#course">খোলো</a></div>
   <div class="kv"><span>আজ রিভিউ</span><b>${bn(dr.length)}টা লেসন</b></div>
   <div class="kv"><span>${ev?esc(EVK[ev.k]||'ইভেন্ট'):'সামনের ক্লাস'}</span><b>${ev?bnDay(ev.date)+(ev.time?' · '+t12(ev.time):''):'—'}</b></div>
   <div class="kv"><span>খোলা প্রশ্ন</span><b>${bn(oq)}টা</b></div>
  </section>
  <section class="t s12">
   <div class="th"><span>${ic('bell',15)} আগাম সতর্কতা</span><span class="chip${bad?' acc':''}">${AL.length?bn(AL.length)+'টা':'সব ঠিক'}</span></div>
   ${AL.length?`<div class="alg">${AL.slice(0,alAll?99:6).map(alertHTML).join('')}</div>${AL.length>6?`<button class="btn sm gh" data-a="alall" style="margin-top:8px">${alAll?'কম দেখাও':`আরও ${bn(AL.length-6)}টা দেখো`}</button>`:''}`:empty('ok','কোনো ঝুঁকি নেই। সব ঠিকঠাক চলছে!')}
  </section>
 </div>`}

function drawDay(){const s=$('#dayfig svg');if(!s)return;const Wd=s.clientWidth,H=s.clientHeight;if(!Wd)return;
 const a0=t0d(),ses=todaySes(),bl=blocksFor(dk()),nowH=(Date.now()-a0)/36e5;let a=8,b=22;
 ses.forEach(x=>{const h=(x.t-a0)/36e5;a=Math.min(a,Math.floor(h));b=Math.max(b,Math.ceil(h+x.m/60))});bl.forEach(x=>{a=Math.min(a,Math.floor(hm2m(x.s)/60));b=Math.max(b,Math.ceil(hm2m(x.e)/60))});
 a=Math.max(0,Math.min(a,Math.floor(nowH)));b=Math.min(24,Math.max(b,Math.ceil(nowH)));
 const nar=Wd<560,L=nar?4:34,Rr=6,X=h=>L+(h-a)/(b-a)*(Wd-L-Rr);let o='';const step=nar?3:(Wd<860?2:1);
 for(let h=a;h<=b;h++){const x=X(h);o+=`<line x1="${x}" x2="${x}" y1="${h%step?21:15}" y2="27" stroke="var(--ln2)"/>`;if(h%step===0&&h<b)o+=`<text x="${x+4}" y="13" font-size="11" fill="var(--mut)">${bn(h%12||12)}${nar?'':(h<12?' AM':' PM')}</text>`}
 const y1=32,h1=70,y2=y1+h1+8,h2=Math.max(40,H-y2-4);
 o+=`<rect x="${L}" y="${y1}" width="${Wd-L-Rr}" height="${h1}" rx="12" fill="var(--pn)"/><rect x="${L}" y="${y2}" width="${Wd-L-Rr}" height="${h2}" rx="12" fill="var(--pn)"/>`;
 if(!nar)o+=`<text x="0" y="${y1+h1/2+5}" font-size="13" font-weight="700" fill="var(--mut)">V1</text><text x="0" y="${y2+h2/2+5}" font-size="13" font-weight="700" fill="var(--mut)">V2</text>`;
 for(const x of bl){const s0=hm2m(x.s)/60,s1=hm2m(x.e)/60,x1=X(s0),w=Math.max(3,X(s1)-x1-2),c=R(x.k)[1],st=bState(dk(),x),fill=st==='done'||st==='auto';
  o+=`<rect x="${x1+1}" y="${y2+5}" width="${w}" height="${h2-10}" rx="6" fill="${c}" fill-opacity="${fill?.85:.13}" stroke="${c}" stroke-opacity="${fill?0:.7}" ${st==='skip'||st==='miss'?'stroke-dasharray="4 3"':''}/>`;
  if(w>72)o+=`<text x="${x1+8}" y="${y2+h2/2+5}" font-size="11.5" font-weight="600" fill="${fill?'#fff':'var(--ink2)'}">${esc(R(x.k)[0])}</text>`}
 for(const x of ses){const h=(x.t-a0)/36e5,x1=X(h),w=Math.max(3,X(h+x.m/60)-x1),c=W(x.s)[1];
  o+=`<rect x="${x1}" y="${y1+5}" width="${w}" height="${h1-10}" rx="7" fill="${c}"/><rect x="${x1}" y="${y1+5}" width="${w}" height="12" rx="7" fill="#fff" opacity=".18"/>`;
  if(w>70)o+=`<text x="${x1+8}" y="${y1+33}" font-size="12" font-weight="700" fill="#fff">${esc(W(x.s)[0])}</text><text x="${x1+8}" y="${y1+51}" font-size="12" fill="#fff" opacity=".85">${esc(fm(x.m))}</text>`}
 const px=X(nowH);o+=`<line x1="${px}" x2="${px}" y1="17" y2="${H-2}" stroke="var(--acc)" stroke-width="2"/><path d="M${px-7} 15h14l-7 9z" fill="var(--acc)"/>`;
 s.innerHTML=o}

function vRoutine(){const td=dk(),bl=blocksFor(td),ad=adherence(td),typ=dayType(td);
 const days=[...Array(7)].map((_,i)=>addD(td,i-6)),hist=days.map(d=>adherence(d)),streak=streakOf(k=>{const a=adherence(k);return a.p!=null&&a.p>=.8});
 const R0=52,Cc=2*Math.PI*R0,p=ad.p||0;
 return`<div class="pg-h"><div><div class="eyebrow">${bnDay(td)} · ${typ==='free'?'ছুটির দিনের রুটিন':'কাজের দিনের রুটিন'}</div><h1>রুটিন</h1><div class="sub">টাইম ব্লকিং: প্রতিটা কাজের নির্দিষ্ট সময়। ফোকাস টাইমার চালালে ব্লকগুলো নিজে থেকেই “হয়েছে” হয়ে যায়।</div></div>
 <div class="acts"><button class="btn" data-a="rtype">${typ==='free'?'আজ কাজের রুটিন চালাও':'আজ ছুটির রুটিন চালাও'}</button><button class="btn ink" data-a="redit">${ic('edit',16)} রুটিন এডিট</button></div></div>
 <div class="cols"><section class="card"><div class="ch"><h2><span class=\"hi\">${ic('routine',16)}</span>আজকের সময়সূচি</h2><span class="sm mut">${bn(bl.length)}টা ব্লক</span></div><div class="sched">${bl.length?bl.map(b=>{const st=bState(td,b),r=R(b.k),len=hm2m(b.e)-hm2m(b.s),n=nowM(),fp=st==='now'?(n-hm2m(b.s))/len:0;
   const lbl={done:'হয়েছে',auto:'হয়েছে (টাইমার)',skip:'বাদ',miss:'মিস',now:'এখন চলছে',next:''}[st];
   return`<div class="sb ${st}" style="--bc:${r[1]}"><div class="sb-t"><b>${t12(b.s)}</b><span>${part(b.s)}</span></div><i class="sb-d"></i><div class="sb-b"><b>${esc(b.t)}</b><div class="sm mut">${t12(b.s)}–${t12(b.e)} · ${fm(len)} · <span style="color:${r[1]}">${r[0]}</span>${lbl?` · ${lbl}`:''}</div>${st==='now'?`<div class="bar" style="--kc:var(--acc)"><i style="width:${pct(fp)}%"></i></div>`:''}</div>
   <div class="sb-a">${r[2]&&!['done','auto'].includes(st)&&st!=='skip'?`<button class="btn sm${st==='now'?' pri':''}" data-a="rstart" data-id="${b.id}">${ic('play',12)} শুরু</button>`:''}<button class="ib${st==='done'||st==='auto'?' ok':''}" data-a="rmark" data-v="d" data-id="${b.id}" title="হয়েছে" aria-label="হয়েছে">${ic('ok')}</button><button class="ib" data-a="rmark" data-v="s" data-id="${b.id}" title="বাদ দাও" aria-label="বাদ দাও">${ic('skip',16)}</button></div></div>`}).join(''):empty('routine','আজকের জন্য কোনো ব্লক নেই। “রুটিন এডিট” থেকে যোগ করো।')}</div></section>
 <div class="col"><section class="card"><div class="ch"><h2><span class=\"hi\">${ic('chart',16)}</span>আজ কতটা মানলে</h2></div><div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">
  <div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="${R0}" fill="none" stroke="var(--pn)" stroke-width="12"/><circle cx="60" cy="60" r="${R0}" fill="none" stroke="var(--acc)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${Cc}" stroke-dashoffset="${Cc*(1-p)}"/></svg><b>${ad.p==null?'—':bn(pct(p))+'%'}</b></div>
  <div><div><b>${bn(ad.done)}</b> <span class="mut">/ ${bn(ad.due)} ব্লক হয়েছে</span></div><div class="sm mut">বাকি ${bn(ad.total-ad.due)}টা ব্লক সামনে</div><div class="chip warn" style="margin-top:8px">${ic('flame',14)} ${bn(streak)} দিন টানা ৮০%+</div></div></div>
  <div class="vb" aria-label="শেষ ৭ দিনের রুটিন মানা">${days.map((d,i)=>`<div><span>${hist[i].p==null?'':bn(pct(hist[i].p))}</span><i style="height:${pct(hist[i].p)}%;background:${(hist[i].p||0)>=.8?'var(--ok)':'var(--acc)'}"></i><span>${pd(d).toLocaleDateString('bn-BD',{weekday:'short'})}</span></div>`).join('')}</div></section>
 <section class="card"><div class="ch"><h2><span class=\"hi\">${ic('star',16)}</span>ভালো রুটিনের নিয়ম</h2></div><ul class="tips"><li>সবচেয়ে কঠিন এডিট দিনের সবচেয়ে ফ্রেশ সময়ে রাখো, মেসেজ নয়।</li><li>মেসেজ আর ইমেইল দিনে দুই বার ব্যাচে দেখো। বাকি সময় নোটিফিকেশন বন্ধ।</li><li>কোর্সের সময় প্রতিদিন একই রাখো। অভ্যাস হয়ে গেলে ইচ্ছাশক্তি লাগে না।</li><li>প্রতিটা দুই ঘণ্টার ব্লকের পর উঠে হাঁটো আর চোখকে বিশ্রাম দাও।</li><li>একটা ব্লক মিস হলে পুরো দিন বাদ দিও না, পরের ব্লক থেকে আবার শুরু করো।</li></ul></section></div></div>`}

function vFocus(){const t=S.timer,m=M[t.m]||M.pomo,run=t.run||t.acc,rec=W(t.sg)[2];
 const ses=todaySes().slice().reverse(),grp=g=>Object.entries(WORK).filter(([,v])=>v[3]===g).map(([k,v])=>`<option value="${k}"${k===t.sg?' selected':''}>${v[0]}</option>`).join('');
 return`<div class="pg-h"><div><h1>ফোকাস</h1><div class="sub">মেথড বাছো, প্রজেক্ট আর কাজের ধাপ ঠিক করো, তারপর শুরু। প্রতিটা সেশন হিসাবে জমা হয়।</div></div><div class="acts"><button class="btn" data-a="zen">${ic('expand',16)} জেন মোড</button></div></div>
 <div class="cols"><div class="tcard">
  <div class="acts"><span class="chip${t.ph==='brk'?' frog':' blue'}">${t.ph==='brk'?'বিরতি':'কাজ'}</span><span class="chip">${m.n}</span>${t.m==='pomo'?`<span class="sm mut">সাইকেল ${bn(t.n%4)}/৪</span>`:''}</div>
  <div class="tc" id="tc">00:00</div>
  <div class="track" id="f-track"><div class="fill" id="f-fill"></div><div class="ph" id="f-ph"></div></div>
  <div class="fgrid" style="margin-top:18px"><label class="f">প্রজেক্ট<select data-f="tpid">${projOpts(t.pid)}</select></label><label class="f">কী করছ<select data-f="tsg"><optgroup label="এডিটিং">${grp('w')}</optgroup><optgroup label="Skills to Bills কোর্স">${grp('c')}</optgroup><optgroup label="অন্যান্য">${grp('o')}</optgroup></select></label>
  ${t.m==='box'?`<label class="f">টাইমবক্স (মিনিট)<input type="number" min="5" max="240" step="5" data-f="tbox" value="${t.box}"></label>`:''}</div>
  <div class="sm mut" style="margin-top:10px">${rec&&rec!==t.m?`এই কাজের জন্য পরামর্শ: <b>${M[rec].n}</b>${run?'':` · <button class="btn sm gh" data-a="tmeth" data-m="${rec}">এটা নাও</button>`}`:'এই কাজের জন্য সঠিক মেথড বেছেছ।'}</div>
  <div class="fbtns"><button class="btn ${t.run?'ink':'pri'}" data-a="tgo">${ic(t.run?'pause':'play',16)} ${t.run?'থামাও':(t.acc?'চালিয়ে যাও':(t.ph==='brk'?'বিরতি শুরু':'শুরু করো'))}</button><button class="btn" data-a="tfin">${ic('ok',16)} ${t.ph==='brk'?'বিরতি শেষ':'সেশন শেষ'}</button><button class="btn gh" data-a="treset">রিসেট</button></div>
  <label class="chk" style="margin-top:12px"><input type="checkbox" data-f="soft" ${S.set.soft?'checked':''}> সফট ব্রেক: সময় শেষ হলে কাট থামবে না, শুধু জানাবে</label>
  <div class="sm mut">শর্টকাট: <kbd>Space</kbd> শুরু/থামাও</div></div>
 <section class="card"><div class="ch"><h2><span class=\"hi\">${ic('timer',16)}</span>মেথড</h2>${run?'<span class="sm mut">চলার সময় বদলানো যাবে না</span>':''}</div>${Object.entries(M).map(([k,v])=>`<button class="mc" data-a="tmeth" data-m="${k}" aria-pressed="${k===t.m}"${run?' disabled':''}><b>${v.n}</b><span>${v.d}</span></button>`).join('')}</section></div>
 <div class="cols eq mt"><section class="card"><div class="ch"><h2>কোন কাজে কোন মেথড</h2></div><div class="scroll"><table class="stack"><thead><tr><th>কাজ</th><th>মেথড</th><th>কেন</th></tr></thead><tbody>
  <tr><td>কাটিং / স্টোরি</td><td>ফ্লোটাইম বা ডিপ ওয়ার্ক</td><td>গল্পের ফ্লো ভাঙা চলবে না</td></tr><tr><td>কালার, সাউন্ড</td><td>৫০ / ১০</td><td>চোখ-কান বিশ্রাম পেলে বিচার ঠিক থাকে</td></tr><tr><td>রিভিশন</td><td>পোমোডোরো</td><td>নোট ধরে ছোট ছোট কাজ</td></tr><tr><td>কোর্সের ক্লাস</td><td>৫০ / ১০</td><td>৫০ মিনিট শেখো, বিরতিতে মনে মনে ঝালাই করো</td></tr><tr><td>মেসেজ, আউটরিচ</td><td>পোমোডোরো + ব্যাচিং</td><td>খুচরা কাজ একসাথে, দিনে ১-২ বার</td></tr><tr><td>রাফ কাট, থাম্বনেইল</td><td>টাইমবক্স</td><td>“আরেকটু ঠিক করি” ফাঁদ এড়াতে</td></tr></tbody></table></div></section>
 <section class="card"><div class="ch"><h2>আজকের সেশন</h2><span class="sm mut">মোট ${fm(sum(ses,x=>x.m))}</span></div>${ses.length?ses.map(x=>{const w=W(x.s),p=P(x.p),d=new Date(x.t);return`<div class="row"><span class="dot" style="background:${w[1]}"></span><div class="tx">${esc(w[0])}${p?' · '+esc(p.title):''}<div class="sm mut">${bn(d.getHours()%12||12)}:${bn(pad(d.getMinutes()))} · ${esc(M[x.k]?.n||'')}</div></div><b class="nw">${fm(x.m)}</b><button class="ib" data-a="sdel" data-t="${x.t}" aria-label="সেশন মুছো" title="মুছো">${ic('trash',15)}</button></div>`}).join(''):empty('timer','আজ এখনো কোনো সেশন হয়নি। প্রথমটা শুরু করো!')}</section></div>`}

let pq='';
function vProjects(){const wip=S.projects.filter(p=>p.stage>=2&&p.stage<=4).length,lim=+S.set.wip||3;
 return`<div class="pg-h"><div><h1>প্রজেক্ট</h1><div class="sub">কার্ড টেনে অন্য কলামে রাখো, বা ← → চাপো। চলমান (রাফ কাট থেকে ফাইনাল): <b style="color:${wip>lim?'var(--warn)':'inherit'}">${bn(wip)}/${bn(lim)}</b></div></div>
 <div class="acts"><input id="psearch" placeholder="প্রজেক্ট বা ক্লায়েন্ট খোঁজো" value="${esc(pq)}" style="width:230px" aria-label="প্রজেক্ট খোঁজো"><button class="btn pri" data-a="pnew">${ic('plus',16)} নতুন প্রজেক্ট</button></div></div>
 <div class="kb">${STAGES.map((st,i)=>{const ps=S.projects.filter(p=>p.stage===i).sort((a,b)=>(a.deadline||'9').localeCompare(b.deadline||'9'));
  return`<div class="kcol${i>=2&&i<=4&&wip>lim?' wip':''}" data-drop="s:${i}" style="--sc:${SC[i]}"><h3><span><i></i>${st}</span><span>${bn(ps.length)}${ps.length?' · '+money(sum(ps,p=>p.fee)):''}</span></h3>${ps.map(p=>{const tr=tracked(p.id)/60,pc=p.est?Math.min(100,tr/p.est*100):0,dl=p.deadline?dUntil(p.deadline):null;
   const dc=dl===null?'':dl<=1?'bad':dl<=3?'warn':'ok',dt=dl===null?'':dl<0?`${bn(-dl)} দিন দেরি`:dl===0?'আজই ডেডলাইন':dl===1?'কাল ডেডলাইন':`${bn(dl)} দিন বাকি · ${bnDate(p.deadline)}`;
   return`<article class="pc${dl!==null&&dl<0&&p.stage<5?' late':''}" draggable="true" data-drag="p:${p.id}" data-q="${esc((p.title+' '+p.client).toLowerCase())}"><div class="pc-h"><b>${esc(p.title)}</b><button class="ib" data-a="pedit" data-id="${p.id}" aria-label="এডিট">${ic('edit',16)}</button></div><div class="sm mut">${esc(p.client)} · ${esc(p.platform)}</div>
   ${p.stage<5&&dt?`<div class="dl ${dc}">${dt}</div>`:''}<div class="hb"><i class="${tr>p.est?'over':''}" style="width:${pc}%"></i></div><div class="sm mut">${bn(tr.toFixed(1))}/${bn(+p.est||0)} ঘণ্টা · রিভিশন ${bn(p.revUsed||0)}/${bn(p.revMax||0)}</div>
   <div class="pc-f"><button class="ib" data-a="pmove" data-id="${p.id}" data-d="-1" aria-label="আগের ধাপ"${i===0?' disabled':''}>${ic('arrowl')}</button><span>${money(p.fee)}</span><button class="ib" data-a="pmove" data-id="${p.id}" data-d="1" aria-label="পরের ধাপ"${i===6?' disabled':''}>${ic('arrowr')}</button></div></article>`}).join('')||`<div class="empty" style="padding:14px 4px">এখানে টেনে আনো</div>`}</div>`}).join('')}</div>`}

function vTasks(){const open=S.tasks.filter(k=>!k.done||k.doneAt>t0d()),inbox=open.filter(k=>k.q==='inbox'),now=Date.now();
 return`<div class="pg-h"><div><h1>কাজ</h1><div class="sub">মাথায় যা আসে আগে ইনবক্সে রাখো, পরে ম্যাট্রিক্সে সাজাও। দিনে ১টা বড়, ৩টা মাঝারি, ৫টা ছোট কাজের বেশি নয় (১-৩-৫ রুল)।</div></div></div>
 <div class="cols eq"><section class="card"><div class="ch"><h2><span class=\"hi\">${ic('inbox',16)}</span>ইনবক্স</h2><span class="chip">${bn(inbox.length)}টা</span></div>
  <form class="inline" data-form="cap" style="margin-bottom:6px"><input name="t" placeholder="নতুন কাজ লেখো, Enter চাপো" aria-label="নতুন কাজ" autocomplete="off"><button class="btn ink">যোগ</button></form>
  ${inbox.length?inbox.map(k=>`<div class="row" draggable="true" data-drag="t:${k.id}"><div class="tx">${esc(k.text)}</div><div class="ra" style="flex-wrap:wrap;gap:4px"><button class="btn sm" data-a="t2" data-id="${k.id}">${ic('ok',14)} ২ মিনিটে শেষ</button>${Object.keys(QN).map(q=>`<button class="btn sm gh" data-a="tq" data-q="${q}" data-id="${k.id}">${QN[q][0].split(' ')[0]}</button>`).join('')}<button class="ib" data-a="tdel" data-id="${k.id}" aria-label="মুছো">${ic('trash',16)}</button></div></div>`).join(''):empty('inbox','ইনবক্স ফাঁকা। মাথাও হালকা।')}</section>
 <section class="card"><div class="ch"><h2><span class=\"hi\">${ic('clock',16)}</span>অপেক্ষায় আছি</h2><span class="sm mut">ফুটেজ, অ্যাপ্রুভাল, পেমেন্ট</span></div>
  <form class="inline" data-form="wait" style="margin-bottom:6px;flex-wrap:wrap"><input name="what" placeholder="কী আসার কথা" aria-label="কী" style="flex:2 1 160px"><input name="who" placeholder="কার কাছ থেকে" aria-label="কার কাছ থেকে" style="flex:1 1 120px"><button class="btn ink">যোগ</button></form>
  ${S.waiting.length?S.waiting.map(w=>{const d=Math.floor((now-w.since)/DAY);return`<div class="row"><div class="tx">${esc(w.what)}<div class="sm mut">${esc(w.who||'')} · ${d?bn(d)+' দিন ধরে':'আজ থেকে'}</div></div><div class="ra"><button class="btn sm" data-a="wcopy" data-id="${w.id}">${ic('copy',14)} মনে করাও</button><button class="btn sm gh" data-a="wdone" data-id="${w.id}">এসেছে</button></div></div>`}).join(''):empty('clock','কারো কাছে কিছু আটকে নেই।')}</section></div>
 <div class="mx">${['do','plan','delegate','drop'].map(q=>{const l=open.filter(k=>k.q===q);return`<div class="q ${q}" data-drop="q:${q}"><h3>${QN[q][0]}<small>${QN[q][1]}</small></h3><div style="margin-top:8px">${l.length?l.map(k=>taskRow(k,{drag:1})).join(''):'<div class="empty" style="padding:12px">এখানে টেনে আনো</div>'}</div></div>`}).join('')}</div>`}

function vCourse(){const c=C(),day=Math.max(1,Math.floor((t0d()-cStart())/DAY)+1),ws=weekStart(),wmin=courseMin(ws),gmin=(+c.goal||6)*60,tot=courseMin(cStart());
 const ls=allLessons(),done=ls.filter(([l])=>l.st>=2).length,prac=ls.filter(([l])=>l.st>=3).length,dr=dueRev(),st=courseStreak(),inc=incomeSince();
 const wk={};sesIn(ws).filter(x=>isCourse(x.s)).forEach(x=>wk[x.s]=(wk[x.s]||0)+x.m);const wt=sum(Object.values(wk),x=>x)||1;
 const watch=wk.cwatch||0,doing=(wk.cprac||0)+(wk.cass||0),ratio=watch?doing/watch:0;
 const od=outDay(dk()),wo={p:0,r:0,w:0};for(let i=0;i<7;i++){const o=c.out[addD(dk(),-i)];if(o){wo.p+=o.p||0;wo.r+=o.r||0;wo.w+=o.w||0}}
 return`<div class="pg-h"><div><div class="eyebrow">${esc(c.by||'')} · কোর্সের ${bn(day)}তম দিন</div><h1>${esc(c.name)}</h1><div class="sub">স্কিল থেকে আয়: ক্লাস দেখা → প্র্যাকটিস → ক্লায়েন্টের কাজে লাগানো → আয়। প্রতিটা ধাপ এখানে মাপা হয়।</div></div>
 <div class="acts"><button class="btn pri" data-a="cstart" data-k="cwatch">${ic('play',14)} ক্লাস দেখা শুরু</button><button class="btn" data-a="cstart" data-k="cprac">${ic('play',14)} প্র্যাকটিস শুরু</button><button class="ib" data-a="settings" data-sec="course" title="কোর্স সেটিংস" aria-label="কোর্স সেটিংস">${ic('gear')}</button></div></div>
 <div class="kpis">${kpi('এই সপ্তাহে',fm(wmin),`লক্ষ্য ${bn(c.goal)} ঘণ্টা`,wmin/gmin,'#0ea5a4','timer')}${kpi('কোর্সে মোট সময়',fm(tot),`শুরু ${bnDate(c.start)} থেকে`,1,'var(--clip)','clock')}${kpi('লেসন অগ্রগতি',`${bn(done)}/${bn(ls.length)}`,`${bn(prac)}টা প্র্যাকটিস করা`,ls.length?done/ls.length:0,'var(--ok)','book')}${kpi('কোর্স স্ট্রিক',bn(st)+' দিন','প্রতিদিন অন্তত একটা সেশন',Math.min(1,st/7),'var(--warn)','flame')}</div>
 <div class="cols"><div class="col">
  <section class="card"><div class="ch"><h2><span class=\"hi\">${ic('chart',16)}</span>শেখা বনাম করা (এই সপ্তাহে)</h2><span class="chip ${ratio>=1?'frog':'warn'}">প্র্যাকটিস ${bn(ratio.toFixed(1))}× ক্লাস</span></div>
   <div class="split">${['cwatch','cprac','cass','ccom'].map(k=>wk[k]?`<i style="width:${wk[k]/wt*100}%;background:${W(k)[1]}" title="${W(k)[0]}"></i>`:'').join('')}</div>
   <div class="acts sm">${['cwatch','cprac','cass','ccom'].map(k=>`<span><span class="dot" style="background:${W(k)[1]}"></span>${W(k)[0].replace('কোর্স: ','')} ${fm(wk[k]||0)}</span>`).join('')}</div>
   <p class="sm mut" style="margin:10px 0 0">${!watch&&!doing?'এই সপ্তাহে এখনো কোর্সের সেশন হয়নি। আজকের রুটিনের কোর্স ব্লক দিয়ে শুরু করো।':ratio<1?'শুধু দেখলে স্কিল হয় না। প্রতি ১ ঘণ্টা ক্লাসের পর অন্তত ১ ঘণ্টা নিজে করে দেখো।':'চমৎকার! যা শিখছ তা হাতে-কলমে করছ। এভাবেই স্কিল আয়ে বদলায়।'}</p></section>
  <section class="card"><div class="ch"><h2><span class=\"hi\">${ic('book',16)}</span>মডিউল ও লেসন</h2><button class="btn sm" data-a="modadd">${ic('plus',14)} মডিউল</button></div>
   ${c.modules.length?c.modules.map(m=>{const d=m.lessons.filter(l=>l.st>=2).length;return`<details class="mod" ${m.open!==false?'open':''} data-mod="${m.id}"><summary><span style="flex:1">${esc(m.n)}</span><span class="sm mut">${bn(d)}/${bn(m.lessons.length)}</span><div class="bar" style="--kc:var(--ok)"><i style="width:${m.lessons.length?d/m.lessons.length*100:0}%"></i></div></summary><div class="in">
    ${m.lessons.map(l=>{const s=LST[l.st||0],due=l.rv&&l.ri<l.rv.length&&l.rv[l.ri]<=dk();return`<div class="lesson"><button class="lst" style="background:${s[1]}" data-a="lcycle" data-id="${l.id}" title="অবস্থা বদলাও">${s[0]}</button><button class="lt" data-a="lopen" data-id="${l.id}">${esc(l.n)} ${l.notes?`<span class="chip">নোট</span>`:''} ${l.act?`<span class="chip blue">অ্যাকশন</span>`:''} ${due?`<span class="chip acc">রিভিউ</span>`:''}</button><button class="ib" data-a="lopen" data-id="${l.id}" aria-label="খোলো">${ic('edit',16)}</button></div>`}).join('')||'<div class="sm mut" style="padding:8px 0">এখনো লেসন নেই।</div>'}
    <form class="inline" data-form="ladd" data-mod="${m.id}" style="margin-top:8px"><input name="n" placeholder="লেসনের নাম (একাধিক হলে প্রতি লাইনে একটা পেস্ট করো)" aria-label="নতুন লেসন" autocomplete="off"><button class="btn sm">যোগ</button></form>
    <div class="acts" style="margin-top:6px"><button class="btn sm gh" data-a="lbulk" data-id="${m.id}">অনেকগুলো একসাথে যোগ</button><button class="btn sm gh" data-a="modren" data-id="${m.id}">নাম বদলাও</button><button class="btn sm gh" data-a="moddel" data-id="${m.id}">মুছো</button></div></div></details>`}).join(''):empty('book','কোর্সের মডিউলগুলো যোগ করো। কোর্স পোর্টাল থেকে লেসনের নাম কপি করে একসাথে পেস্ট করা যায়।')}
   <div class="sm mut">লেসনের রঙিন বোতামে চাপ দিলে অবস্থা বদলায়: বাকি → দেখছি → দেখা শেষ → প্র্যাকটিস শেষ → কাজে লাগিয়েছি। “দেখা শেষ” হলে ১, ৭ আর ৩০ দিন পর রিভিউ করার কথা মনে করিয়ে দেবে।</div></section>
  <section class="card"><div class="ch"><h2><span class=\"hi\">${ic('send',16)}</span>আউটরিচ: আজ</h2><span class="sm mut">লক্ষ্য দিনে ${bn(c.pitch)}টা পিচ</span></div>
   <div class="cnt">${[['p','পিচ পাঠানো'],['r','রিপ্লাই এসেছে'],['w','ক্লায়েন্ট পেয়েছি']].map(([k,n])=>`<div><b>${bn(od[k]||0)}</b><span class="sm mut">${n}</span><div class="acts"><button class="ib" data-a="oinc" data-k="${k}" data-d="-1" aria-label="${n} কমাও">−</button><button class="btn sm" data-a="oinc" data-k="${k}" data-d="1" aria-label="${n} বাড়াও">${ic('plus',14)}</button></div></div>`).join('')}</div>
   <div class="sm mut" style="margin-top:10px">শেষ ৭ দিন: ${bn(wo.p)}টা পিচ · ${bn(wo.r)}টা রিপ্লাই (${wo.p?bn(Math.round(wo.r/wo.p*100)):'০'}%) · ${bn(wo.w)}টা ক্লায়েন্ট। পিচের টেমপ্লেট টুলস সেকশনে আছে।</div></section>
 </div><div class="col">
  <section class="card"><div class="ch"><h2><span class=\"hi\">${ic('later',16)}</span>আজকের রিভিউ</h2><span class="chip${dr.length?' acc':''}">${bn(dr.length)}টা</span></div>${dr.length?dr.map(([l,m])=>`<div class="row"><div class="tx">${esc(l.n)}<div class="sm mut">${esc(m.n)} · ${['১ দিন','৭ দিন','৩০ দিন'][l.ri]||''} পরের রিভিউ</div></div><div class="ra"><button class="btn sm gh" data-a="lopen" data-id="${l.id}">নোট</button><button class="btn sm" data-a="lrev" data-id="${l.id}">${ic('ok',14)} করেছি</button></div></div>`).join(''):empty('ok','আজ রিভিউ করার কিছু নেই।')}</section>
  <section class="card"><div class="ch"><h2><span class=\"hi\">${ic('clock',16)}</span>সামনে কী আছে</h2></div>${upEv().length?upEv().slice(0,6).map(e=>`<div class="row"><div class="tx">${esc(e.t)}<div class="sm mut">${esc(EVK[e.k]||'')} · ${bnDay(e.date)}${e.time?' · '+t12(e.time):''} · ${dUntil(e.date)===0?'আজ':dUntil(e.date)===1?'কাল':bn(dUntil(e.date))+' দিন পর'}</div></div><button class="ib" data-a="evdel" data-id="${e.id}" aria-label="মুছো">${ic('trash',15)}</button></div>`).join(''):empty('clock','লাইভ ক্লাস আর অ্যাসাইনমেন্টের তারিখ যোগ করো। আগের দিন মনে করিয়ে দেবে।')}
   <form data-form="ev" class="fgrid" style="margin-top:10px"><input name="t" placeholder="কী (যেমন: লাইভ ক্লাস)" aria-label="ইভেন্টের নাম" required style="grid-column:1/-1"><input type="date" name="date" value="${addD(dk(),1)}" aria-label="তারিখ" required><input type="time" name="time" value="21:00" aria-label="সময়"><select name="k" aria-label="ধরন">${Object.entries(EVK).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select><button class="btn sm">যোগ করো</button></form></section>
  <section class="card"><div class="ch"><h2><span class=\"hi\">${ic('money',16)}</span>Skills → Bills</h2><span class="sm mut">কোর্স শুরুর পর থেকে</span></div>
   <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap"><b style="font:700 28px 'Anek Bangla'">${money(inc)}</b><span class="sm mut">লক্ষ্য ${money(c.inc)}</span></div><div class="bar" style="--kc:var(--ok)"><i style="width:${pct(c.inc?inc/c.inc:0)}%"></i></div>
   <div class="sm mut" style="margin:6px 0 10px">পেমেন্ট পাওয়া প্রজেক্ট নিজে থেকে যোগ হয়। অন্য আয় নিচে যোগ করো।</div>
   <form class="inline" data-form="earn"><input type="number" name="amt" min="1" placeholder="৳ পরিমাণ" aria-label="আয়ের পরিমাণ" style="flex:0 0 120px" required><input name="n" placeholder="কোথা থেকে" aria-label="আয়ের উৎস"><button class="btn sm">যোগ</button></form>
   <h3 style="margin:16px 0 4px">মাইলস্টোন</h3><div class="ladder">${c.miles.map((m,i)=>`<div class="mile${m.done?' on':''}"><button class="n" data-a="mile" data-id="${m.id}" aria-label="${esc(m.n)}: ${m.done?'হয়েছে':'বাকি'}">${m.done?ic('ok',14):bn(i+1)}</button><span class="tx">${esc(m.n)}</span></div>`).join('')}</div></section>
  <section class="card"><div class="ch"><h2><span class=\"hi\">${ic('q',16)}</span>প্রশ্নের খাতা</h2><span class="sm mut">লাইভ ক্লাসে জিজ্ঞেস করবে</span></div>
   <form class="inline" data-form="cq" style="margin-bottom:6px"><input name="q" placeholder="কোথায় আটকে আছ?" aria-label="নতুন প্রশ্ন" autocomplete="off"><button class="btn sm">যোগ</button></form>
   ${c.qs.length?c.qs.slice().sort((a,b)=>a.done-b.done).map(q=>`<div class="row${q.done?' done':''}"><input type="checkbox" data-f="qdone" data-id="${q.id}" ${q.done?'checked':''} aria-label="উত্তর পেয়েছি"><div class="tx"><span>${esc(q.q)}</span></div><button class="ib" data-a="qdel" data-id="${q.id}" aria-label="মুছো">${ic('trash',15)}</button></div>`).join(''):empty('q','প্রশ্ন জমিয়ে রাখো, ক্লাসে একসাথে জিজ্ঞেস করো।')}</section>
  <section class="card"><div class="ch"><h2><span class=\"hi\">${ic('trophy',16)}</span>উইন জার্নাল</h2></div>
   <form class="inline" data-form="win" style="margin-bottom:6px"><input name="t" placeholder="আজকের ছোট বা বড় সাফল্য" aria-label="নতুন উইন" autocomplete="off"><button class="btn sm">যোগ</button></form>
   ${c.wins.length?c.wins.slice().reverse().slice(0,8).map(w=>`<div class="row"><div class="tx">${esc(w.t)}<div class="sm mut">${bnDate(dk(new Date(w.at)))}</div></div><button class="ib" data-a="windel" data-id="${w.id}" aria-label="মুছো">${ic('trash',15)}</button></div>`).join(''):empty('trophy','প্রথম রিপ্লাই, প্রথম রিভিউ, প্রথম পেমেন্ট, সব লিখে রাখো। কমিউনিটিতে শেয়ার করার মতো গল্প জমবে।')}</section>
  <section class="card"><div class="ch"><h2><span class=\"hi\">${ic('star',16)}</span>কোর্স থেকে পুরো ফায়দা নেওয়ার নিয়ম</h2></div><ul class="tips">
   <li>প্রতিদিন একই সময়ে ক্লাস। রুটিনের কোর্স ব্লক মিস কোরো না।</li><li>ক্লাস দেখার পরপরই নিজে করে দেখো। প্র্যাকটিস ক্লাসের সময়ের সমান বা বেশি রাখো।</li><li>প্রতিটা লেসন থেকে নিজের ভাষায় ২-৩ লাইনের নোট আর ১টা অ্যাকশন লেখো।</li><li>অ্যাকশনটা ৭ দিনের মধ্যে আসল ক্লায়েন্টের কাজে বা পোর্টফোলিওতে লাগাও।</li><li>আটকে গেলে প্রশ্ন লিখে রাখো, পরের লাইভ ক্লাসে জিজ্ঞেস করো।</li><li>নিজের কাজ কমিউনিটিতে শেয়ার করে ফিডব্যাক নাও।</li><li>প্রতিদিন পিচ পাঠাও। কোর্স শেষ হওয়ার আগেই ক্লায়েন্ট খোঁজা শুরু করো।</li></ul></section>
 </div></div>`}

let qcPid='',tpPid='',gv={c:'',p:'',v:1};
const slug=s=>String(s||'').trim().replace(/\s+/g,'').replace(/[^\wঀ-৿-]/g,'');
function genOut(){const c=slug(gv.c)||'Client',p=slug(gv.p)||'Project',v=Math.max(1,+gv.v||1),root=`${c}_${p}_${dk().slice(0,7)}`;
 return{tree:`${root}/\n├── 01_Footage/\n├── 02_Audio/  (Music · SFX · VO)\n├── 03_Graphics/\n├── 04_Project/\n├── 05_Exports/\n└── 06_Delivery/`,cmd:`mkdir -p "${root}"/{01_Footage,02_Audio/{Music,SFX,VO},03_Graphics,04_Project,05_Exports,06_Delivery}`,file:`${c}_${p}_v${pad(v)}_${dk()}.mp4`}}
function vTools(){if(!qcPid||!P(qcPid))qcPid=(S.projects.find(p=>p.stage>=2&&p.stage<=4)||S.projects[0])?.id||'';if(tpPid&&!P(tpPid))tpPid='';
 const on=S.qc[qcPid]||[];if(!gv.c&&!gv.p){const p=P(qcPid);if(p){gv.c=p.client;gv.p=p.title}}const g=genOut(),c=ctxOf(P(tpPid));
 return`<div class="pg-h"><div><h1>টুলস</h1><div class="sub">ডেলিভারির আগের চেক, এক্সপোর্ট সেটিংস, ফোল্ডার কাঠামো আর ক্লায়েন্ট মেসেজ, সব এক জায়গায়।</div></div></div>
 <div class="cols eq"><section class="card"><div class="ch"><h2><span class=\"hi\">${ic('check',16)}</span>ডেলিভারির আগে QC</h2><span class="sm mut">${bn(on.length)}/${bn(QC.length)}</span></div>
  <select data-f="qcpid" aria-label="প্রজেক্ট">${projOpts(qcPid,'— প্রজেক্ট বাছো —')}</select><div class="bar" style="--kc:var(--ok);margin:10px 0"><i style="width:${qcPid?on.length/QC.length*100:0}%"></i></div>
  ${QC.map((q,i)=>`<label class="chk" style="border-bottom:1px solid var(--ln)"><input type="checkbox" data-f="qci" data-i="${i}" ${on.includes(i)?'checked':''} ${qcPid?'':'disabled'}><span>${q}</span></label>`).join('')}
  ${qcPid&&on.length===QC.length?`<div style="color:var(--ok);font-weight:700;margin-top:10px">সব ঠিক আছে, ডেলিভারির জন্য প্রস্তুত!</div>`:''}</section>
 <div class="col"><section class="card"><div class="ch"><h2><span class=\"hi\">${ic('tool',16)}</span>ফোল্ডার ও ফাইলের নাম</h2></div>
  <div class="fgrid"><input data-g="c" value="${esc(gv.c)}" placeholder="ক্লায়েন্ট" aria-label="ক্লায়েন্ট"><input data-g="p" value="${esc(gv.p)}" placeholder="প্রজেক্ট" aria-label="প্রজেক্ট"><label class="f">ভার্সন<input data-g="v" type="number" min="1" value="${gv.v}"></label></div>
  <div class="pre" id="g-tree">${esc(g.tree)}</div><div class="sm mut">Terminal-এ পেস্ট করলে পুরো কাঠামো তৈরি হবে:</div><div class="pre" id="g-cmd">${esc(g.cmd)}</div><div class="pre" id="g-file">${esc(g.file)}</div>
  <div class="acts"><button class="btn sm" data-a="copyel" data-el="g-cmd">${ic('copy',14)} কমান্ড কপি</button><button class="btn sm" data-a="copyel" data-el="g-file">${ic('copy',14)} ফাইলের নাম কপি</button></div></section>
 <section class="card"><div class="ch"><h2>এক্সপোর্ট প্রিসেট</h2><span class="sm mut">সাধারণ গাইড, প্ল্যাটফর্ম বদলাতে পারে</span></div><div class="scroll"><table class="stack"><thead><tr><th>প্ল্যাটফর্ম</th><th>রেশিও / সাইজ</th><th>ভিডিও</th><th>অডিও</th></tr></thead><tbody>
  <tr><td>YouTube</td><td>16:9 · 1920×1080 / 3840×2160</td><td>H.264; 1080p ~10–12 Mbps, 4K ~35–45 Mbps</td><td>AAC 48 kHz, ~−14 LUFS</td></tr>
  <tr><td>Reels / TikTok / Shorts</td><td>9:16 · 1080×1920</td><td>H.264, 30 fps, ~8–12 Mbps; নিচের ২০% ও ডান পাশে টেক্সট নয়</td><td>AAC 48 kHz, ~−14 LUFS</td></tr>
  <tr><td>Instagram / Facebook ফিড</td><td>4:5 · 1080×1350</td><td>H.264, ~8 Mbps</td><td>AAC 48 kHz</td></tr>
  <tr><td>LinkedIn / স্কয়ার</td><td>1:1 · 1080×1080</td><td>H.264, ~8 Mbps; সাবটাইটেল বার্ন-ইন</td><td>AAC 48 kHz</td></tr>
  <tr><td>মাস্টার / আর্কাইভ</td><td>সোর্স অনুযায়ী</td><td>ProRes 422 HQ বা DNxHR HQ</td><td>WAV 48 kHz, 24-bit</td></tr></tbody></table></div></section></div></div>
 <section class="card mt"><div class="ch"><h2><span class=\"hi\">${ic('send',16)}</span>ক্লায়েন্ট মেসেজ টেমপ্লেট</h2><select data-f="tplpid" aria-label="প্রজেক্ট" style="width:auto;max-width:100%">${projOpts(tpPid,'— প্রজেক্ট বাছলে নাম বসে যাবে —')}</select></div>
  ${Object.entries(TPL).filter(([k])=>k!=='nudge').map(([k,[n,f]])=>`<div class="tp"><div class="ch" style="margin:0"><b>${n}</b><button class="btn sm" data-a="tplcopy" data-k="${k}">${ic('copy',14)} কপি</button></div><p>${esc(f(c))}</p></div>`).join('')}</section>`}

function vReview(){const a0=t0d(),done=S.tasks.filter(k=>k.done&&k.doneAt>=a0),min=sum(todaySes(),x=>x.m),opn=S.tasks.filter(k=>!k.done&&k.q!=='drop'&&k.q!=='inbox'),inb=S.tasks.filter(k=>!k.done&&k.q==='inbox').length,ht=hToday(),td=dk();
 const days=[...Array(7)].map((_,i)=>addD(td,i-6)),w0=ds(days[0]),ws=sesIn(w0),wm=sum(ws,x=>x.m),bs={};ws.forEach(x=>bs[x.s]=(bs[x.s]||0)+x.m);
 const del=S.projects.filter(p=>p.deliveredAt>=w0).length,paid=sum(S.projects.filter(p=>p.paidAt>=w0),p=>p.fee);
 const byDay=days.map(d=>sum(sesIn(ds(d),ds(d)+DAY),x=>x.m)),mx=Math.max(60,...byDay),top=Object.entries(bs).sort((a,b)=>b[1]-a[1]),bmx=top[0]?.[1]||1;
 const fin=S.projects.filter(p=>p.stage>=5&&p.est>0&&tracked(p.id)>0),acc=fin.length?sum(fin,p=>tracked(p.id)/60/p.est)/fin.length:0;
 const cl={};S.projects.filter(p=>p.stage===6).forEach(p=>cl[p.client]=(cl[p.client]||0)+(+p.fee||0));const tot=sum(Object.values(cl),x=>x),bc=Object.entries(cl).sort((a,b)=>b[1]-a[1])[0];
 const rv={};S.projects.forEach(p=>rv[p.client]=(rv[p.client]||0)+(+p.revUsed||0));const rc=Object.entries(rv).sort((a,b)=>b[1]-a[1])[0];
 const adh=days.map(d=>adherence(d).p).filter(x=>x!=null),adAvg=adh.length?sum(adh,x=>x)/adh.length:null,cm=sum(ws.filter(x=>isCourse(x.s)),x=>x.m);
 const wk=dk(new Date(weekStart())),r=S.reviews[wk]||{};
 return`<div class="pg-h"><div><h1>রিভিউ</h1><div class="sub">দিন শেষে ৫ মিনিট, সপ্তাহ শেষে ২০ মিনিট। এই অভ্যাসটাই বাকি সবকিছু ঠিক রাখে।</div></div></div>
 <div class="cols eq"><section class="card"><div class="ch"><h2><span class=\"hi\">${ic('ok',16)}</span>দিন শেষের শাটডাউন</h2><span class="sm mut">৫ মিনিট</span></div><div class="steps">
  <div class="st"><div><b>আজ যা হলো</b><div class="sm mut">${fm(min)} ফোকাস · ${bn(done.length)}টা কাজ শেষ · রুটিন ${adherence(td).p==null?'—':bn(pct(adherence(td).p))+'%'}</div>${done.map(k=>`<div class="sm">✓ ${esc(k.text)}</div>`).join('')}</div></div>
  <div class="st"><div><b>কালকের টপ ৩ বাছো (Ivy Lee)</b><div class="sm mut">তারা দিয়ে বাছো, সবচেয়ে কঠিনটাকে ফ্রগ বানাও। সকালে অ্যাপ খুললেই এগুলো সামনে থাকবে।</div>${opn.slice(0,8).map(k=>taskRow(k)).join('')||'<div class="sm mut">খোলা কাজ নেই</div>'}</div></div>
  <div class="st"><div><label class="chk"><input type="checkbox" data-f="hab1" data-h="h2" ${ht.includes('h2')?'checked':''}> আজকের প্রজেক্ট ফাইল ব্যাকআপ হয়েছে</label><label class="chk"><input type="checkbox" data-f="hab1" data-h="h3" ${ht.includes('h3')?'checked':''}> সব ক্লায়েন্ট মেসেজের উত্তর দেওয়া হয়েছে</label></div></div>
  <div class="st"><div><b>ইনবক্স</b><div class="sm mut">${inb?`${bn(inb)}টা কাজ সাজানো বাকি · <a href="#tasks">সাজাও</a>`:'ফাঁকা। দারুণ!'}</div></div></div></div>
  <button class="btn pri" data-a="shut" style="width:100%;margin-top:12px">${S.shut[td]?'আজকের শাটডাউন হয়ে গেছে ✓':'দিন শেষ, ল্যাপটপ বন্ধ'}</button></section>
 <section class="card"><div class="ch"><h2><span class=\"hi\">${ic('flame',16)}</span>অভ্যাস</h2><span class="sm mut">শেষ ৭ দিন · স্ট্রিক</span></div>
  <div class="hg"><span></span>${days.map(d=>`<span class="d">${pd(d).toLocaleDateString('bn-BD',{weekday:'narrow'})}</span>`).join('')}<span class="d">স্ট্রিক</span>
  ${S.habits.map(h=>`<span class="sm" style="display:flex;align-items:center;gap:2px"><span style="flex:1">${esc(h.n)}</span><button class="ib" data-a="hdel" data-id="${esc(h.id)}" aria-label="অভ্যাস মুছো" style="width:24px;height:24px">${ic('x',13)}</button></span>${days.map(d=>{const on=(S.hlog[d]||[]).includes(h.id);return`<button class="c${on?' on':''}" data-a="hab" data-h="${esc(h.id)}" data-d="${d}" aria-label="${esc(h.n)} ${d}" aria-pressed="${on}"></button>`}).join('')}<b class="d" style="color:var(--ink)">${bn(hStreak(h.id))}</b>`).join('')}</div>
  <form class="inline" data-form="hab" style="margin-top:12px"><input name="n" placeholder="নতুন অভ্যাস" aria-label="নতুন অভ্যাস"><button class="btn sm">যোগ</button></form></section></div>
 <div class="cols eq mt"><section class="card"><div class="ch"><h2><span class=\"hi\">${ic('chart',16)}</span>সাপ্তাহিক রিপোর্ট</h2><span class="sm mut">শেষ ৭ দিন</span></div>
  <div class="kp"><div><b>${fm(wm)}</b><span class="sm mut">মোট ফোকাস</span></div><div><b>${bn(del)}টা</b><span class="sm mut">ডেলিভারি</span></div><div><b>${money(paid)}</b><span class="sm mut">পেমেন্ট এসেছে</span></div><div><b>${wm?money(paid/(wm/60)):'—'}</b><span class="sm mut">প্রতি ঘণ্টায় আয়</span></div><div><b>${adAvg==null?'—':bn(pct(adAvg))+'%'}</b><span class="sm mut">গড় রুটিন মানা</span></div><div><b>${fm(cm)}</b><span class="sm mut">কোর্সে সময়</span></div></div>
  <div class="vb">${days.map((d,i)=>`<div><i style="height:${byDay[i]/mx*100}%" title="${fm(byDay[i])}"></i><span>${pd(d).toLocaleDateString('bn-BD',{weekday:'short'})}</span></div>`).join('')}</div>
  <h3 style="margin-top:18px">কোন কাজে সময় গেল</h3><div class="bars">${top.length?top.map(([k,m])=>`<div class="br"><span>${esc(W(k)[0])}</span><i style="width:${m/bmx*100}%;background:${W(k)[1]}"></i><span class="nw">${fm(m)}</span></div>`).join(''):'<div class="sm mut">এই সপ্তাহে সেশন নেই</div>'}</div>
  <h3 style="margin-top:18px">যা শেখার আছে</h3><ul class="ins">${top[0]?`<li>সবচেয়ে বেশি সময় যায় <b>${esc(W(top[0][0])[0])}</b>-এ। এই কাজে প্রিসেট, টেমপ্লেট বা শর্টকাট শিখলে সবচেয়ে বেশি সময় বাঁচবে।</li>`:''}
  ${fin.length?`<li>শেষ হওয়া প্রজেক্টে এস্টিমেটের <b>${bn(Math.round(acc*100))}%</b> সময় লেগেছে। ${acc>1.15?'এস্টিমেট আর দাম দুটোই বাড়াও।':acc<.85?'তুমি দ্রুত, ডেডলাইন আরেকটু আগে দিতে পারো।':'এস্টিমেট ভালোই মিলছে।'}</li>`:''}
  ${bc&&tot?`<li>৮০/২০: <b>${esc(bc[0])}</b> থেকে মোট আয়ের ${bn(Math.round(bc[1]/tot*100))}% এসেছে। এমন ক্লায়েন্ট আরও খোঁজো।</li>`:''}
  ${rc&&rc[1]>=2?`<li>সবচেয়ে বেশি রিভিশন চায় <b>${esc(rc[0])}</b> (${bn(rc[1])}টা)। পরের বার ব্রিফ আরও পরিষ্কার করে নাও।</li>`:''}
  ${adAvg!=null&&adAvg<.7?'<li>রুটিন ৭০%-এর কম মানা হচ্ছে। রুটিনটা হয়তো বেশি টাইট, কয়েকটা ব্লক ছোট বা বাস্তবসম্মত করো।</li>':''}</ul></section>
 <section class="card"><div class="ch"><h2><span class=\"hi\">${ic('edit',16)}</span>সাপ্তাহিক রিভিউ</h2><span class="sm mut">${bnDate(wk)} থেকে শুরু হওয়া সপ্তাহ</span></div>
  ${[['g','এই সপ্তাহে কী ভালো গেল?'],['w','কোথায় সময় নষ্ট হলো, কেন?'],['c','কোর্স থেকে কী শিখলাম, কোথায় কাজে লাগালাম?'],['n','আগামী সপ্তাহের প্রধান ৩টা লক্ষ্য']].map(([k,q])=>`<label class="f" style="margin-bottom:12px">${q}<textarea data-f="wr" data-wk="${wk}" data-k="${k}">${esc(r[k])}</textarea></label>`).join('')}<div class="sm mut">লেখা নিজে থেকেই সেভ হয়।</div></section></div>`}

/* ================= standalone ================= */
function dlBackup(){if(INCLAUDE){copy(JSON.stringify(S));return}try{const b=new Blob([JSON.stringify(S,null,1)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`EditFlow-backup-${dk()}.json`;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);S.set.lastExport=dk();persist();render();toast('ব্যাকআপ ফাইল ডাউনলোড হয়েছে। iCloud Drive বা Google Drive-এ রেখে দাও।')}catch(e){copy(JSON.stringify(S))}}
function readBackupFile(file){const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(String(r.result));if(!o||!Array.isArray(o.projects))throw 0;pendingRestore=o;modal(`<h2>ব্যাকআপ ফাইল থেকে ফেরত আনবে?</h2><p class="mut">${esc(file.name)} · ${bn(o.projects.length)}টা প্রজেক্ট, ${bn((o.sessions||[]).length)}টা সেশন। এখনকার ডেটা এটা দিয়ে বদলে যাবে। পরে “ফিরিয়ে আনো” চাপলে আগের অবস্থায় ফেরা যাবে।</p><div class="fbtns"><button class="btn pri" data-a="dorestore">ফেরত আনো</button><button class="btn gh" data-a="close">বাতিল</button></div>`)}catch(e){toast('এই ফাইলটা Edit Flow-এর ব্যাকআপ মনে হচ্ছে না')}};r.readAsText(file)}
function showInstall(){const b=$('#inst');if(INCLAUDE||STANDALONE_UI())return;b.hidden=false}
async function doInstall(){if(deferredInstall){deferredInstall.prompt();const r=await deferredInstall.userChoice.catch(()=>null);deferredInstall=null;if(r?.outcome==='accepted')$('#inst').hidden=true;return}
 modal(`<h2>Mac-এ অ্যাপ হিসেবে ইনস্টল করো</h2><p class="mut">ইনস্টল করলে নিজের উইন্ডো আর Dock আইকন পাবে, ইন্টারনেট ছাড়াও চলবে।</p><div class="steps" style="margin-top:12px"><div class="st"><div><b>Safari</b><div class="sm mut">মেনু বারে File › Add to Dock… চাপো (macOS Sonoma বা নতুন)।</div></div></div><div class="st"><div><b>Chrome / Edge</b><div class="sm mut">ঠিকানা বারের ডান পাশে ইনস্টল আইকন চাপো, বা মেনু › Cast, save and share › Install page as app।</div></div></div></div><div class="fbtns"><button class="btn" data-a="close">ঠিক আছে</button></div>`)}
if(!INCLAUDE){
 if(/^https?:$/.test(location.protocol))for(const[rel,href]of[['manifest','manifest.webmanifest'],['apple-touch-icon','icon-180.png'],['icon','icon-192.png']]){const l=document.createElement('link');l.rel=rel;l.href=href;document.head.append(l)}
 if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').then(r=>{swOK=true;status();r.update?.()}).catch(()=>{});
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;showInstall()});
 addEventListener('appinstalled',()=>{$('#inst').hidden=true;toast('ইনস্টল হয়েছে! এখন Dock বা Launchpad থেকে খুলতে পারবে।')});
 navigator.storage?.persist?.().catch(()=>{});
 if(/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&/^https?:$/.test(location.protocol))setTimeout(showInstall,500);
}

/* ================= modals ================= */
function modal(html,wide){const m=$('#md');m.className='md'+(wide?' wide':'');m.innerHTML=html;$('#ov').hidden=false;setTimeout(()=>{const f=$('#md [autofocus]')||$('#md input:not([type=checkbox]):not([type=hidden]),#md textarea');f?.focus()},40)}
const close=()=>{$('#ov').hidden=true;$('#md').innerHTML='';pendingRestore=null;if(needRender){needRender=false;render()}};
let needRender=false;
function openProj(id){const p=id?P(id):null,v=p||{title:'',client:'',platform:PLAT[0],deadline:addD(dk(),7),est:6,fee:0,revUsed:0,revMax:2,stage:0,notes:'',rv:{}},rv=v.rv||{};
 modal(`<form data-form="proj" data-id="${esc(id||'')}"><h2>${p?'প্রজেক্ট':'নতুন প্রজেক্ট'}</h2>${p?`<p class="sm mut" style="margin:0 0 6px">ট্র্যাক করা সময় ${fm(tracked(p.id))}${p.est?` · এস্টিমেট ${bn(p.est)} ঘণ্টা`:''}</p>`:''}
 <label class="f" style="margin-top:12px">প্রজেক্টের নাম<input name="title" required value="${esc(v.title)}" autofocus></label>
 <div class="fgrid" style="margin-top:10px"><label class="f">ক্লায়েন্ট<input name="client" value="${esc(v.client)}"></label><label class="f">প্ল্যাটফর্ম<select name="platform">${PLAT.map(x=>`<option${x===v.platform?' selected':''}>${esc(x)}</option>`).join('')}</select></label>
 <label class="f">ডেডলাইন<input type="date" name="deadline" value="${esc(v.deadline||'')}"></label><label class="f">ধাপ<select name="stage">${STAGES.map((s,i)=>`<option value="${i}"${i===v.stage?' selected':''}>${s}</option>`).join('')}</select></label>
 <label class="f">আনুমানিক সময় (ঘণ্টা)<input type="number" min="0" step="0.5" name="est" value="${esc(v.est)}"></label><label class="f">ফি (৳)<input type="number" min="0" step="100" name="fee" value="${esc(v.fee)}"></label>
 <label class="f">ফ্রি রিভিশন<input type="number" min="0" name="revMax" value="${esc(v.revMax)}"></label><label class="f">রিভিশন হয়েছে<input type="number" min="0" name="revUsed" value="${esc(v.revUsed)}"></label></div>
 <label class="f" style="margin-top:10px">নোট (ক্লায়েন্টের পছন্দ, স্টাইল, রেফারেন্স)<textarea name="notes">${esc(v.notes)}</textarea></label>
 ${p&&p.stage>=4?`<h3 style="margin-top:16px">সেলফ-রিভিউ</h3><label class="f" style="margin-top:8px">কী শিখলাম<textarea name="rl">${esc(rv.l)}</textarea></label><label class="f" style="margin-top:8px">কোথায় সময় নষ্ট হলো<textarea name="rs">${esc(rv.s)}</textarea></label><label class="f" style="margin-top:8px">পরের বার কী আলাদা করব<textarea name="rn">${esc(rv.n)}</textarea></label>`:''}
 <div class="fbtns"><button class="btn pri" type="submit">সেভ</button>${p?`<button class="btn" type="button" data-a="pdel" data-id="${p.id}">${ic('trash',16)} মুছো</button>`:''}<button class="btn gh" type="button" data-a="close">বাতিল</button></div></form>`)}
function rrow(b={s:'09:00',e:'10:00',k:'deep',t:''}){return`<div class="rr"><input type="time" class="s" value="${esc(b.s)}" aria-label="শুরু" required><input type="time" class="e" value="${esc(b.e)}" aria-label="শেষ" required><input class="t" value="${esc(b.t)}" placeholder="কী করবে" aria-label="ব্লকের নাম" required><select class="k" aria-label="ধরন">${Object.entries(RT).map(([k,v])=>`<option value="${k}"${k===b.k?' selected':''}>${v[0]}</option>`).join('')}</select><input type="hidden" class="id" value="${esc(b.id||'')}"><button type="button" class="ib" data-a="rrdel" aria-label="ব্লক মুছো">${ic('trash',16)}</button></div>`}
function openRoutine(){const r=S.routine;
 modal(`<form data-form="routine"><h2>রুটিন এডিট</h2><p class="sm mut">কাজের দিন আর ছুটির দিনের জন্য আলাদা রুটিন। ফোকাস ধরনের ব্লকে টাইমার চালালে নিজে থেকেই “হয়েছে” হয়ে যাবে।</p>
 <h3 style="margin-top:14px">ছুটির দিন কোনগুলো?</h3><div class="days" style="margin:8px 0 16px">${WD.map((d,i)=>`<label><input type="checkbox" name="off" value="${i}" ${(r.off||[]).includes(i)?'checked':''}> ${d}</label>`).join('')}</div>
 <h3>কাজের দিন</h3><div id="re-work" style="margin-top:8px">${blocksSorted(r.work).map(rrow).join('')}</div><button type="button" class="btn sm" data-a="radd" data-g="work">${ic('plus',14)} ব্লক যোগ</button>
 <h3 style="margin-top:18px">ছুটির দিন</h3><div id="re-free" style="margin-top:8px">${blocksSorted(r.free).map(rrow).join('')}</div><button type="button" class="btn sm" data-a="radd" data-g="free">${ic('plus',14)} ব্লক যোগ</button>
 <div class="fbtns"><button class="btn pri" type="submit">সেভ</button><button class="btn" type="button" data-a="rdefault">ডিফল্ট রুটিনে ফেরো</button><button class="btn gh" type="button" data-a="close">বাতিল</button></div></form>`,true)}
const blocksSorted=a=>[...(a||[])].sort((x,y)=>hm2m(x.s)-hm2m(y.s));
function openLesson(id){const[l,m]=findLesson(id);if(!l)return;
 modal(`<form data-form="lesson" data-id="${l.id}"><div class="eyebrow">${esc(m.n)}</div><h2>${esc(l.n)}</h2>
 <label class="f" style="margin-top:12px">লেসনের নাম<input name="n" value="${esc(l.n)}" required></label>
 <label class="f" style="margin-top:10px">অবস্থা<select name="st">${LST.map((s,i)=>`<option value="${i}"${i===(l.st||0)?' selected':''}>${s[0]}</option>`).join('')}</select></label>
 <label class="f" style="margin-top:10px">মূল শিক্ষা, নিজের ভাষায় (২-৩ লাইন)<textarea name="notes" placeholder="যেমন: হুক প্রথম ৩ সেকেন্ডে না থাকলে দর্শক চলে যায়…">${esc(l.notes)}</textarea></label>
 <label class="f" style="margin-top:10px">এই লেসন থেকে ১টা অ্যাকশন<input name="act" value="${esc(l.act)}" placeholder="যেমন: পরের ক্লায়েন্ট ভিডিওতে নতুন হুক স্টাইল ট্রাই করা"></label>
 <label class="f" style="margin-top:10px">প্র্যাকটিসের লিংক (ড্রাইভ, ইউটিউব…)<input name="link" type="url" value="${esc(l.link)}" placeholder="https://"></label>
 ${l.link&&/^https:\/\//.test(l.link)?`<a class="sm" href="${esc(l.link)}" target="_blank" rel="noopener">${ic('link',14)} লিংক খোলো</a>`:''}
 ${l.rv?.length?`<p class="sm mut">রিভিউ: ${l.rv.map((d,i)=>`${bnDate(d)}${i<l.ri?' ✓':''}`).join(' · ')}</p>`:''}
 <div class="fbtns"><button class="btn pri" type="submit">সেভ</button><button class="btn" type="button" data-a="lact" data-id="${l.id}">${ic('send',14)} অ্যাকশন কাজের লিস্টে</button><button class="btn gh" type="button" data-a="ldel" data-id="${l.id}">${ic('trash',16)} মুছো</button></div></form>`)}
function openSettings(sec){const s=S.set,c=C();
 modal(`<form data-form="settings"><h2>সেটিংস ও ডেটা</h2>
 <h3 style="margin-top:16px">তুমি ও লক্ষ্য</h3><div class="fgrid" style="margin-top:8px"><label class="f">তোমার নাম<input name="name" value="${esc(s.name)}"></label><label class="f">দৈনিক ফোকাস লক্ষ্য (ঘণ্টা)<input type="number" min="1" max="14" step="0.5" name="cap" value="${esc(s.cap)}"></label><label class="f">একসাথে সর্বোচ্চ চলমান প্রজেক্ট (WIP)<input type="number" min="1" max="10" name="wip" value="${esc(s.wip)}"></label><label class="f">বাড়তি রিভিশনের চার্জ (৳)<input type="number" min="0" step="100" name="rate" value="${esc(s.rate)}"></label></div>
 <label class="chk"><input type="checkbox" name="soft" ${s.soft?'checked':''}> সফট ব্রেক (সময় শেষে টাইমার থামবে না, শুধু জানাবে)</label><label class="chk"><input type="checkbox" name="rnotif" ${s.rnotif?'checked':''}> রুটিনের প্রতিটা ব্লক শুরুর সময় জানাও</label>
 <h3 style="margin-top:16px" id="set-course">কোর্স</h3><div class="fgrid" style="margin-top:8px"><label class="f">কোর্সের নাম<input name="cname" value="${esc(c.name)}"></label><label class="f">কার কোর্স<input name="cby" value="${esc(c.by)}"></label><label class="f">শুরুর তারিখ<input type="date" name="cstart" value="${esc(c.start)}"></label><label class="f">সাপ্তাহিক সময়ের লক্ষ্য (ঘণ্টা)<input type="number" min="1" max="60" name="cgoal" value="${esc(c.goal)}"></label><label class="f">আয়ের লক্ষ্য (৳)<input type="number" min="0" step="1000" name="cinc" value="${esc(c.inc)}"></label><label class="f">দৈনিক পিচের লক্ষ্য<input type="number" min="0" max="50" name="cpitch" value="${esc(c.pitch)}"></label></div>
 <div class="fbtns"><button class="btn pri" type="submit">সেভ</button><button class="btn" type="button" data-a="redit">রুটিন এডিট</button></div></form>
 <h3 style="margin-top:20px">Mac অ্যাপ</h3>${inApp?`<p class="sm mut">মেনু বারে টাইমার, নোটিফিকেশন আর অফলাইন ব্যাকআপ।</p><div class="acts"><button class="btn sm" data-a="perm">মেনু বার ও নোটিফিকেশন চালু করো</button><button class="btn sm" data-a="permman">অনুমতি দেখো</button></div>
  <label class="chk" style="margin-top:10px"><input type="checkbox" data-f="macbk" ${s.macBackup?'checked':''}> প্রতিদিন Mac-এ ব্যাকআপ রাখো (Documents › Edit Flow Backups, শেষ ৩০টা)</label><div class="acts"><button class="btn sm" data-a="bknow">এখনই Mac-এ ব্যাকআপ</button><button class="btn sm gh" data-a="bkrestore">Mac ব্যাকআপ থেকে ফেরত আনো</button></div>${s.lastBackup?`<p class="sm mut">শেষ ব্যাকআপ: ${bnDate(s.lastBackup)}</p>`:''}`
  :INCLAUDE?`<p class="sm mut">Claude ডেস্কটপ অ্যাপে এই পেজ খুলে বাম পাশের “অ্যাপ হিসেবে ইনস্টল” চাপলে নিজের উইন্ডো, Dock আইকন, মেনু বারে টাইমার, নোটিফিকেশন আর Mac-এ অটো ব্যাকআপ পাবে।</p>`:`<p class="sm mut">${STANDALONE_UI()?'অ্যাপ হিসেবে চলছে।':'ব্রাউজার থেকে অ্যাপ হিসেবে ইনস্টল করলে নিজের উইন্ডো আর Dock আইকন পাবে।'} নোটিফিকেশন: ${'Notification' in window?({granted:'চালু',denied:'বন্ধ (ব্রাউজার সেটিংস থেকে চালু করো)',default:'এখনো অনুমতি দাওনি'})[Notification.permission]:'সমর্থিত নয়'}।</p><div class="acts">${STANDALONE_UI()?'':`<button class="btn sm" data-a="install">${ic('down',14)} ইনস্টল করো</button>`}${'Notification' in window&&Notification.permission==='default'?`<button class="btn sm" data-a="wnotif">নোটিফিকেশন চালু করো</button>`:''}</div>`}
 <h3 style="margin-top:20px">ডেটা</h3><p class="sm mut">${INCLAUDE?'সব কিছু আগে এই ডিভাইসে সেভ হয়, তাই ইন্টারনেট ছাড়াও কাজ চলে। নেট এলে তোমার Claude অ্যাকাউন্টে সিঙ্ক হয়, যা শুধু তুমি দেখতে পাও।':`সব ডেটা এই ডিভাইসেই থাকে, কোনো সার্ভারে যায় না। অন্য ডিভাইসে নিতে বা নিরাপদ রাখতে ব্যাকআপ ফাইল ডাউনলোড করে iCloud Drive-এ রাখো।${S.set.lastExport?` শেষ ব্যাকআপ: ${bnDate(S.set.lastExport)}।`:''}`}</p>
 <div class="acts">${INCLAUDE?'':`<button class="btn sm" data-a="dlbk">${ic('down',14)} ব্যাকআপ ফাইল ডাউনলোড</button>`}<button class="btn sm" data-a="impfile">${ic('file',14)} ব্যাকআপ ফাইল থেকে ফেরত আনো</button><input type="file" id="impfile" accept=".json,application/json" data-f="impfile" hidden><button class="btn sm" data-a="export">${ic('copy',14)} JSON কপি</button><button class="btn sm gh" data-a="import">JSON পেস্ট করে ফেরত আনো</button><button class="btn sm gh" data-a="loaddemo">নমুনা ডেটা দেখো</button><button class="btn sm gh" data-a="wipe">${ic('trash',14)} সব মুছে নতুন শুরু</button></div>`,true);
 if(sec==='course')setTimeout(()=>$('#set-course')?.scrollIntoView({block:'start'}),60)}
function openOnb(){const real=!S.demo&&(S.projects.length||S.tasks.length||S.sessions.length),c=C();
 modal(`<form data-form="onb"><div class="eyebrow">Edit Flow ২.০</div><h2>স্বাগতম! ১ মিনিটে সাজিয়ে নাও</h2><p class="mut" style="margin:6px 0 0">এগুলো পরে সেটিংস থেকে বদলানো যাবে।</p>
 <div class="fgrid" style="margin-top:16px"><label class="f">তোমার নাম<input name="name" value="${esc(S.set.name)}" autofocus></label><label class="f">দৈনিক ফোকাস লক্ষ্য (ঘণ্টা)<input type="number" min="1" max="14" step="0.5" name="cap" value="${esc(S.set.cap)}"></label>
 <label class="f">Skills to Bills কবে শুরু করেছ<input type="date" name="cstart" value="${esc(S.demo?dk():c.start)}"></label><label class="f">কোর্সে সপ্তাহে কত ঘণ্টা দেবে<input type="number" min="1" max="60" name="cgoal" value="${esc(c.goal)}"></label>
 <label class="f">কোর্স শেষে আয়ের লক্ষ্য (৳)<input type="number" min="0" step="1000" name="cinc" value="${esc(c.inc)}"></label><label class="f">দিনে কয়টা পিচ পাঠাবে<input type="number" min="0" max="50" name="cpitch" value="${esc(c.pitch)}"></label></div>
 <h3 style="margin-top:16px">ছুটির দিন</h3><div class="days" style="margin-top:8px">${WD.map((d,i)=>`<label><input type="checkbox" name="off" value="${i}" ${(S.routine.off||[]).includes(i)?'checked':''}> ${d}</label>`).join('')}</div>
 <p class="sm mut" style="margin-top:12px">একটা ভালো ডিফল্ট রুটিন সেট করা আছে: সকালে ডিপ ওয়ার্ক, দিনে দুইবার মেসেজ, বিকেলে আউটরিচ, রাতে কোর্স। পরে “রুটিন” সেকশন থেকে বদলাতে পারবে।</p>
 ${real?'':`<h3 style="margin-top:14px">কীভাবে শুরু করবে?</h3><label class="chk"><input type="radio" name="mode" value="fresh" checked> খালি থেকে নিজের কাজ দিয়ে শুরু</label><label class="chk"><input type="radio" name="mode" value="demo"> আগে নমুনা ডেটা দিয়ে ঘুরে দেখি</label>`}
 <div class="fbtns"><button class="btn pri" type="submit">শুরু করি</button></div></form>`)}
let qType='task';
function openQuick(t){qType=t||qType;const T={task:['কাজ','কী করতে হবে?'],proj:['প্রজেক্ট','প্রজেক্টের নাম'],wait:['অপেক্ষা','কী আসার কথা?'],q:['কোর্সের প্রশ্ন','কোথায় আটকে আছ?'],win:['উইন','আজকের সাফল্য']};
 modal(`<form data-form="qadd"><h2>দ্রুত যোগ করো</h2><div class="seg" role="group" aria-label="কী যোগ করবে" style="margin:12px 0">${Object.entries(T).map(([k,v])=>`<button type="button" data-a="qtype" data-t="${k}" aria-pressed="${k===qType}">${v[0]}</button>`).join('')}</div>
 <input name="t" placeholder="${T[qType][1]}" aria-label="${T[qType][1]}" autocomplete="off" required autofocus>${qType==='wait'?'<input name="who" placeholder="কার কাছ থেকে" aria-label="কার কাছ থেকে" style="margin-top:8px">':''}
 <div class="fbtns"><button class="btn pri" type="submit">যোগ করো</button><button class="btn gh" type="button" data-a="close">বাতিল</button></div><p class="sm mut">যেকোনো জায়গা থেকে <kbd>N</kbd> চাপলে এটা খোলে।</p></form>`)}
function openKeys(){modal(`<h2>কিবোর্ড শর্টকাট</h2><table style="margin-top:12px"><tbody>${[['⌘K / Ctrl K','খোঁজো বা কমান্ড দাও'],['N','দ্রুত যোগ করো'],['Space','ফোকাস টাইমার শুরু / থামাও'],['১–৮ (1–8)','সেকশন বদলাও'],['Z','জেন মোড'],['?','এই তালিকা'],['Esc','বন্ধ করো']].map(([k,v])=>`<tr><td><kbd>${k}</kbd></td><td>${v}</td></tr>`).join('')}</tbody></table><p class="sm mut">Mac অ্যাপে ⌘N নতুন কাজ, ⌘1–⌘8 সেকশন, ⌘⇧F টাইমার।</p><div class="fbtns"><button class="btn" data-a="close">ঠিক আছে</button></div>`)}
function openZen(){const z=$('#zen'),t=S.timer,p=P(t.pid);z.innerHTML=`<div><div style="opacity:.7">${esc(W(t.sg)[0])}${p?' · '+esc(p.title):''} · ${esc(M[t.m]?.n)}</div><div class="tc" id="ztc"></div><div class="acts" style="justify-content:center"><button class="btn pri" data-a="tgo">${ic(t.run?'pause':'play',16)} ${t.run?'থামাও':'শুরু'}</button><button class="btn" data-a="tfin">${ic('ok',16)} সেশন শেষ</button><button class="btn" data-a="zclose">বের হও (Esc)</button></div></div>`;z.hidden=false;document.documentElement.requestFullscreen?.().catch(()=>{});tick()}
function closeZen(){$('#zen').hidden=true;if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{})}

/* ================= command palette ================= */
let cmdSel=0,cmdList=[];
function cmdItems(){const it=[],A=(g,l,i,run,k,sub)=>it.push({g,l,i,run,k,sub});
 VIEWS.forEach(([id,n,i],x)=>A('যাও',n,i,()=>go(id),String(x+1)));
 A('কাজ',S.timer.run?'টাইমার থামাও':'ফোকাস টাইমার শুরু করো','play',tgo,'Space');A('কাজ','নতুন কাজ যোগ করো','plus',()=>openQuick('task'),'N');A('কাজ','নতুন প্রজেক্ট','kanban',()=>openProj());
 A('কাজ','কোর্স: ক্লাস দেখা শুরু','course',()=>startFocus({sg:'cwatch',m:'p50',pid:''}));A('কাজ','কোর্স: প্র্যাকটিস শুরু','course',()=>startFocus({sg:'cprac',m:'p50',pid:''}));
 A('কাজ','জেন মোড (ফুলস্ক্রিন টাইমার)','expand',openZen,'Z');A('কাজ','রুটিন এডিট','routine',openRoutine);A('কাজ','আজকের পিচ +১','send',()=>{outDay(dk()).p++;persist();render();toast('পিচ যোগ হলো')});
 A('কাজ','সেটিংস ও ডেটা','gear',()=>openSettings());A('কাজ','কিবোর্ড শর্টকাট','key',openKeys,'?');
 S.projects.forEach(p=>A('প্রজেক্ট',p.title,'kanban',()=>{go('projects');openProj(p.id)},'',`${p.client} · ${STAGES[p.stage]}`));
 S.tasks.filter(k=>!k.done).forEach(k=>A('কাজের লিস্ট',k.text,'check',()=>go('tasks'),'',QN[k.q]?.[0]||'ইনবক্স'));
 allLessons().forEach(([l,m])=>A('লেসন',l.n,'book',()=>{go('course');openLesson(l.id)},'',`${m.n} · ${LST[l.st||0][0]}`));
 return it}
function openCmd(){const c=$('#cmd');if(!c.hidden)return;c.hidden=false;const i=$('#cmdi');i.value='';cmdFilter();setTimeout(()=>i.focus(),20)}
function closeCmd(){$('#cmd').hidden=true}
function cmdFilter(){const q=$('#cmdi').value.trim().toLowerCase(),all=cmdItems(),ts=q.split(/\s+/).filter(Boolean);
 cmdList=(ts.length?all.filter(x=>{const h=(x.l+' '+(x.sub||'')+' '+x.g).toLowerCase();return ts.every(t=>h.includes(t))}):all.filter(x=>x.g==='যাও'||x.g==='কাজ')).slice(0,40);cmdSel=0;drawCmd()}
function drawCmd(){let g='',h='';cmdList.forEach((x,i)=>{if(x.g!==g){g=x.g;h+=`<div class="cg">${esc(g)}</div>`}h+=`<button class="ci" role="option" data-ci="${i}" aria-selected="${i===cmdSel}">${ic(x.i)}<span>${esc(x.l)}${x.sub?`<span class="sm mut"> · ${esc(x.sub)}</span>`:''}</span>${x.k?`<small><kbd>${esc(x.k)}</kbd></small>`:''}</button>`});
 $('#cmdl').innerHTML=h||`<div class="empty">কিছু পাওয়া যায়নি</div>`;$('#cmdl [aria-selected=true]')?.scrollIntoView({block:'nearest'})}
function cmdRun(i){const x=cmdList[i];if(!x)return;closeCmd();x.run()}
$('#cmdi').addEventListener('input',cmdFilter);
$('#cmdi').addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();cmdSel=Math.min(cmdList.length-1,cmdSel+1);drawCmd()}else if(e.key==='ArrowUp'){e.preventDefault();cmdSel=Math.max(0,cmdSel-1);drawCmd()}else if(e.key==='Enter'){e.preventDefault();cmdRun(cmdSel)}else if(e.key==='Escape'){e.preventDefault();closeCmd()}});
$('#cmdl').addEventListener('click',e=>{const b=e.target.closest('[data-ci]');if(b)cmdRun(+b.dataset.ci)});
$('#cmd').addEventListener('click',e=>{if(e.target.id==='cmd')closeCmd()});

/* ================= routing & render ================= */
const VIEWS=[['today','আজ','home',vToday,'প্রতিদিন'],['routine','রুটিন','routine',vRoutine,'প্রতিদিন'],['focus','ফোকাস','timer',vFocus,'প্রতিদিন'],['projects','প্রজেক্ট','kanban',vProjects,'ক্লায়েন্টের কাজ'],['tasks','কাজ','check',vTasks,'ক্লায়েন্টের কাজ'],['course','কোর্স','course',vCourse,'গ্রোথ'],['review','রিভিউ','chart',vReview,'গ্রোথ'],['tools','টুলস','tool',vTools,'রিসোর্স']];
let cur='today',lastView='';
const go=id=>{if(location.hash!=='#'+id)location.hash=id;else route()};
function route(){const h=location.hash.slice(1);cur=VIEWS.some(v=>v[0]===h)?h:'today';render()}
function nav(){const b={today:AL.filter(a=>a.l!=='info').length,tasks:S.tasks.filter(k=>!k.done&&k.q==='inbox').length,course:dueRev().length};
 $('#nav').innerHTML=VIEWS.map(([id,n,i],x)=>`<a href="#${id}" class="np"${id===cur?' aria-current="page"':''} title="${n} · ${x+1}">${ic(i,17)}<span>${n}</span>${b[id]?`<em class="${id==='today'?'u':''}">${bn(b[id])}</em>`:''}</a>`).join('');
 const nm=(S.set.name||'').trim();$('#av').textContent=nm?[...nm][0]:'E';
 const mob=['today','routine','focus','course'];$('#bnav').innerHTML=mob.map(id=>{const v=VIEWS.find(x=>x[0]===id);return`<a href="#${id}"${id===cur?' aria-current="page"':''}>${ic(v[2],22)}<span>${id==='course'?'কোর্স':v[1]}</span>${b[id]?`<em>${bn(b[id])}</em>`:''}</a>`}).join('')+`<button data-a="more"${mob.includes(cur)?'':' aria-current="page"'}>${ic('more',22)}<span>আরো</span></button>`}
const ro=new ResizeObserver(()=>drawDay());
function render(){AL=alerts();const v=VIEWS.find(x=>x[0]===cur),el=$('#view');el.innerHTML=v[3]();
 if(lastView!==cur){el.classList.remove('vin');void el.offsetWidth;el.classList.add('vin');scrollTo(0,0);lastView=cur;baseTitle=v[1]==='আজ'?'Edit Flow':`${v[1]} · Edit Flow`;document.title=baseTitle}
 ro.disconnect();const f=$('#dayfig');if(f){ro.observe(f);drawDay()}
 for(const c of $$('.stack td')){let i=0,q=c;while(q=q.previousElementSibling)i++;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}
 if(cur==='projects'&&pq){const q=pq.trim().toLowerCase();$$('.pc').forEach(c=>c.hidden=!!q&&!c.dataset.q.includes(q))}
 $('#demo').hidden=!S.demo;nav();badge();tick()}
addEventListener('hashchange',route);

/* ================= events ================= */
let undoSnap='';
const snap=()=>{undoSnap=JSON.stringify(S)};
const undoToast=msg=>toast(msg,'ফিরিয়ে আনো',()=>{if(!undoSnap)return;S=fix(JSON.parse(undoSnap));undoSnap='';persist();render()});
let tt=0;function toast(msg,label,fn){const t=$('#toast');t.innerHTML='';const s=document.createElement('span');s.textContent=msg;t.append(s);
 if(label){const b=document.createElement('button');b.textContent=label;b.onclick=()=>{t.hidden=true;fn()};t.append(b)}t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,label?8000:3200)}
async function copy(text){try{await navigator.clipboard.writeText(text);toast('কপি হয়েছে')}catch(e){modal(`<h2>কপি করো</h2><p class="sm mut">নিচের লেখা সিলেক্ট করে ⌘C চাপো।</p><textarea id="cpy" rows="8">${esc(text)}</textarea><div class="fbtns"><button class="btn" data-a="close">বন্ধ</button></div>`);setTimeout(()=>{const c=$('#cpy');c?.focus();c?.select()},60)}}

document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,id=b.dataset.id,k=S.tasks.find(x=>x.id===id);
 if(b.tagName==='BUTTON'&&b.type!=='submit')e.preventDefault();
 const c=C();
 switch(a){
 /* timer */
 case 'tgo':tgo();return;case 'tfin':tfin();return;case 'treset':treset();persist();render();return;
 case 'tmeth':if(!S.timer.run&&!S.timer.acc){S.timer.m=b.dataset.m;S.timer.ph='work'}break;
 case 'zen':openZen();return;case 'zclose':closeZen();return;case 'gofocus':go('focus');return;
 case 'sdel':{snap();const t=+b.dataset.t;S.sessions=S.sessions.filter(x=>x.t!==t);persist();render();undoToast('সেশন মুছে ফেলা হয়েছে');return}
 /* tasks */
 case 'tstar':k.top=!k.top;if(!k.top)k.frog=false;if(k.top&&k.q==='inbox')k.q='do';break;
 case 'tfrog':S.tasks.forEach(x=>{if(x!==k)x.frog=false});k.frog=!k.frog;if(k.frog){k.top=true;if(k.q==='inbox')k.q='do'}break;
 case 'tpost':k.post=(k.post||0)+1;k.top=false;k.frog=false;toast(k.post>=3?'৩ বার পিছালে কাজটা ভেঙে ছোট করো।':'কালকের জন্য রাখা হলো');break;
 case 'tdel':snap();S.tasks=S.tasks.filter(x=>x.id!==id);persist();render();undoToast('কাজ মুছে ফেলা হয়েছে');return;
 case 't2':k.done=true;k.doneAt=Date.now();toast('দারুণ! ২ মিনিটের কাজ শেষ।');break;
 case 'tq':k.q=b.dataset.q;break;
 case 'tfocus':S.timer.pid=k.pid||'';if(!S.timer.run)S.timer.sg=P(k.pid)?.stage===3?'rev':'cut';persist();go('focus');return;
 case 'pfocus':S.timer.pid=id;persist();go('focus');return;
 case 'wdone':snap();S.waiting=S.waiting.filter(w=>w.id!==id);persist();render();undoToast('এসেছে! এবার কাজ এগোও।');return;
 case 'wcopy':{const w=S.waiting.find(x=>x.id===id);copy(TPL.nudge[1]({who:w.who||'there',what:w.what}));return}
 case 'split':{const t=S.tasks.find(x=>x.id===id);modal(`<form data-form="split" data-id="${esc(id)}"><h2>ছোট ধাপে ভাঙো</h2><p class="sm mut">“${esc(t.text)}”। প্রতি লাইনে একটা ছোট কাজ লেখো। প্রথমটা যেন ১৫ মিনিটে শুরু করা যায়।</p><textarea name="steps" rows="6" placeholder="যেমন: সেরা ৫টা ক্লিপ বাছা" autofocus></textarea><div class="fbtns"><button class="btn pri">ধাপগুলো যোগ করো</button><button class="btn gh" type="button" data-a="close">বাতিল</button></div></form>`);return}
 /* alerts & copy */
 case 'acopy':copy(tplFor(AL[+b.dataset.i]));return;
 case 'tplcopy':copy(TPL[b.dataset.k][1](ctxOf(P(tpPid))));return;
 case 'copyel':copy($('#'+b.dataset.el).textContent);return;
 /* projects */
 case 'pnew':openProj();return;case 'pedit':openProj(id);return;case 'close':close();return;
 case 'pmove':{const p=P(id);setStage(p,p.stage+(+b.dataset.d));break}
 case 'pdel':snap();S.projects=S.projects.filter(p=>p.id!==id);close();persist();render();undoToast('প্রজেক্ট মুছে ফেলা হয়েছে');return;
 /* routine */
 case 'rstart':{const bl=blocksFor(dk()).find(x=>x.id===id);if(!bl)return;const r=R(bl.k);startFocus({sg:r[2],m:r[3],pid:isCourse(r[2])?'':S.timer.pid});return}
 case 'rmark':{const l=S.rlog[dk()]||(S.rlog[dk()]={}),v=b.dataset.v;l[id]=l[id]===v?undefined:v;if(!l[id])delete l[id];break}
 case 'rtype':{const td=dk(),cu=dayType(td);S.rday[td]=cu==='free'?'work':'free';toast(S.rday[td]==='free'?'আজ ছুটির রুটিন চলবে':'আজ কাজের রুটিন চলবে');break}
 case 'redit':openRoutine();return;
 case 'radd':$('#re-'+b.dataset.g).insertAdjacentHTML('beforeend',rrow());$('#re-'+b.dataset.g+' .rr:last-child .t').focus();return;
 case 'rrdel':b.closest('.rr').remove();return;
 case 'rdefault':{const d=defRoutine(),off=S.routine.off;S.routine={...d,off};close();persist();render();toast('ডিফল্ট রুটিন সেট হলো');return}
 /* course */
 case 'cstart':startFocus({sg:b.dataset.k,m:'p50',pid:''});return;
 case 'modadd':modal(`<form data-form="mod"><h2>নতুন মডিউল</h2><input name="n" placeholder="মডিউলের নাম" required autofocus style="margin-top:12px"><label class="f" style="margin-top:10px">লেসনগুলো (ঐচ্ছিক, প্রতি লাইনে একটা)<textarea name="ls" rows="6"></textarea></label><div class="fbtns"><button class="btn pri">যোগ করো</button><button class="btn gh" type="button" data-a="close">বাতিল</button></div></form>`);return;
 case 'modren':{const m=c.modules.find(x=>x.id===id);modal(`<form data-form="modren" data-id="${id}"><h2>মডিউলের নাম</h2><input name="n" value="${esc(m.n)}" required autofocus style="margin-top:12px"><div class="fbtns"><button class="btn pri">সেভ</button><button class="btn gh" type="button" data-a="close">বাতিল</button></div></form>`);return}
 case 'moddel':snap();c.modules=c.modules.filter(m=>m.id!==id);persist();render();undoToast('মডিউল মুছে ফেলা হয়েছে');return;
 case 'lbulk':modal(`<form data-form="lbulk" data-id="${id}"><h2>অনেকগুলো লেসন যোগ করো</h2><p class="sm mut">কোর্স পোর্টাল থেকে লেসনের তালিকা কপি করে পেস্ট করো, প্রতি লাইনে একটা।</p><textarea name="ls" rows="10" autofocus required></textarea><div class="fbtns"><button class="btn pri">যোগ করো</button><button class="btn gh" type="button" data-a="close">বাতিল</button></div></form>`);return;
 case 'lcycle':{const[l]=findLesson(id);setLesson(l,((l.st||0)+1)%LST.length);if(l.st===2)toast('দেখা শেষ! এখনই ১৫ মিনিট প্র্যাকটিস করবে?','প্র্যাকটিস শুরু',()=>startFocus({sg:'cprac',m:'pomo',pid:''}));break}
 case 'lopen':openLesson(id);return;
 case 'lrev':{const[l]=findLesson(id);l.ri=(l.ri||0)+1;toast('রিভিউ হলো। পরেরটা সময়মতো মনে করিয়ে দেবো।');break}
 case 'lact':{const[l]=findLesson(id),f=b.closest('form'),act=(f?.act?.value||l.act||'').trim();if(!act){toast('আগে অ্যাকশনের ঘরটা লেখো');return}l.act=act;S.tasks.push({id:uid(),text:'কোর্স অ্যাকশন: '+act.slice(0,180),q:'do',post:0,created:Date.now()});persist();toast('কাজের লিস্টে যোগ হলো');return}
 case 'ldel':{snap();for(const m of c.modules)m.lessons=m.lessons.filter(l=>l.id!==id);close();persist();render();undoToast('লেসন মুছে ফেলা হয়েছে');return}
 case 'evdel':snap();c.events=c.events.filter(e=>e.id!==id);persist();render();undoToast('মুছে ফেলা হয়েছে');return;
 case 'oinc':{const o=outDay(dk()),kk=b.dataset.k;o[kk]=Math.max(0,(o[kk]||0)+(+b.dataset.d));if(kk==='w'&&+b.dataset.d>0)toast('অভিনন্দন! নতুন ক্লায়েন্ট। উইন জার্নালে লিখে রাখো।');break}
 case 'mile':{const m=c.miles.find(x=>x.id===id);m.done=!m.done;m.at=m.done?Date.now():0;if(m.done){c.wins.push({id:uid(),t:'মাইলস্টোন: '+m.n,at:Date.now()});toast('দারুণ! মাইলস্টোন পূর্ণ হলো।')}break}
 case 'qdel':snap();c.qs=c.qs.filter(q=>q.id!==id);persist();render();undoToast('প্রশ্ন মুছে ফেলা হয়েছে');return;
 case 'windel':snap();c.wins=c.wins.filter(w=>w.id!==id);persist();render();undoToast('মুছে ফেলা হয়েছে');return;
 /* review */
 case 'hab':{const l=S.hlog[b.dataset.d]||(S.hlog[b.dataset.d]=[]),i=l.indexOf(b.dataset.h);i<0?l.push(b.dataset.h):l.splice(i,1);break}
 case 'hdel':snap();S.habits=S.habits.filter(h=>h.id!==id);persist();render();undoToast('অভ্যাস মুছে ফেলা হয়েছে');return;
 case 'shut':hSet('h5',true);S.shut[dk()]=1;toast('দিন শেষ। ভালো কাজ করেছ, এবার বিশ্রাম!');break;
 /* shell */
 case 'alall':alAll=!alAll;render();return;
 case 'dlbk':dlBackup();return;
 case 'cmdk':openCmd();return;case 'qadd':openQuick('task');return;case 'qtype':openQuick(b.dataset.t);return;case 'keys':openKeys();return;
 case 'settings':openSettings(b.dataset.sec);return;
 case 'more':modal(`<h2>সব সেকশন</h2><div style="display:grid;gap:4px;margin-top:12px">${VIEWS.map(([id,n,i])=>`<a class="nv" href="#${id}" data-a="close">${ic(i)}<span>${n}</span></a>`).join('')}<button class="nv" data-a="settings">${ic('gear')}<span>সেটিংস ও ডেটা</span></button></div>`);return;
 case 'install':{if(!INCLAUDE){doInstall();return}const fn=desk?.install?.open&&b.dataset.open?'open':'request';desk?.install?.[fn]?.().catch(()=>{});return}
 case 'perm':askPerms();return;
 case 'wnotif':Notification.requestPermission().then(()=>openSettings()).catch(()=>{});return;case 'permman':desk?.permissions?.manage?.().catch(()=>{});return;
 case 'bknow':macBackup(true);return;case 'bkrestore':macRestore();return;
 case 'dorestore':if(pendingRestore){snap();S=fix(pendingRestore);close();persist();render();undoToast('Mac ব্যাকআপ থেকে ফেরত আনা হয়েছে')}return;
 case 'export':copy(JSON.stringify(S));return;
 case 'impfile':$('#impfile')?.click();return;
 case 'import':modal(`<form data-form="import"><h2>ব্যাকআপ থেকে ফেরত আনো</h2><p class="sm mut">আগে কপি করা JSON এখানে পেস্ট করো। এখনকার ডেটা এটা দিয়ে বদলে যাবে।</p><textarea name="j" rows="8" autofocus></textarea><div class="fbtns"><button class="btn pri">ফেরত আনো</button><button class="btn gh" type="button" data-a="close">বাতিল</button></div></form>`);return;
 case 'cleardemo':case 'wipe':{snap();const set=S.set,crs=C(),rt=S.routine;S=blank();S.onb=true;S.set={...S.set,...set};S.routine=rt;S.course={...defCourse(),name:crs.name,by:crs.by,start:a==='cleardemo'?dk():crs.start,goal:crs.goal,inc:crs.inc,pitch:crs.pitch};close();persist();render();undoToast(a==='wipe'?'সব মুছে ফেলা হয়েছে':'নমুনা মুছে ফেলা হয়েছে। এবার নিজের কাজ যোগ করো!');return}
 case 'loaddemo':{snap();const set=S.set;S=demo();S.onb=true;S.set={...S.set,...set,name:set.name};close();persist();render();undoToast('নমুনা ডেটা লোড হলো');return}
 default:return}
 persist();render()});

document.addEventListener('change',e=>{const t=e.target,f=t.dataset.f;if(!f)return;const id=t.dataset.id,k=S.tasks.find(x=>x.id===id);
 switch(f){
 case 'tdone':k.done=t.checked;k.doneAt=t.checked?Date.now():0;if(t.checked&&k.frog)toast('ফ্রগ শেষ! বাকি দিনটা এখন সহজ।');break;
 case 'tpid':S.timer.pid=t.value;break;case 'tsg':S.timer.sg=t.value;break;
 case 'tbox':S.timer.box=Math.max(5,Math.min(240,+t.value||45));break;
 case 'soft':S.set.soft=t.checked;break;
 case 'qcpid':qcPid=t.value;render();return;
 case 'qci':{const l=S.qc[qcPid]||(S.qc[qcPid]=[]),i=+t.dataset.i,j=l.indexOf(i);t.checked?(j<0&&l.push(i)):(j>=0&&l.splice(j,1));break}
 case 'tplpid':tpPid=t.value;render();return;
 case 'hab1':hSet(t.dataset.h,t.checked);break;
 case 'qdone':{const q=C().qs.find(x=>x.id===id);q.done=t.checked;break}
 case 'wr':{const r=S.reviews[t.dataset.wk]||(S.reviews[t.dataset.wk]={});r[t.dataset.k]=t.value;persist();return}
 case 'impfile':if(t.files?.[0])readBackupFile(t.files[0]);t.value='';return;
 case 'macbk':S.set.macBackup=t.checked;persist();if(t.checked)macBackup(true);return;
 default:return}
 persist();render()});
document.addEventListener('input',e=>{const t=e.target;
 if(t.dataset.g){gv[t.dataset.g]=t.value;const g=genOut();$('#g-tree').textContent=g.tree;$('#g-cmd').textContent=g.cmd;$('#g-file').textContent=g.file}
 if(t.id==='psearch'){pq=t.value;const q=pq.trim().toLowerCase();$$('.pc').forEach(c=>c.hidden=!!q&&!c.dataset.q.includes(q))}});
document.addEventListener('toggle',e=>{const d=e.target;if(d.dataset?.mod){const m=C().modules.find(x=>x.id===d.dataset.mod);if(m&&m.open!==d.open){m.open=d.open;S.updatedAt=Date.now();dirty=true;saveLocal()}}},true);

document.addEventListener('submit',e=>{const f=e.target,k=f.dataset.form;if(!k)return;e.preventDefault();const d=new FormData(f),c=C(),str=n=>String(d.get(n)||'').trim(),lines=n=>str(n).split('\n').map(s=>s.replace(/^[-*•\d.)\s]+/,'').trim()).filter(Boolean);
 if(k==='cap'){const t=str('t');if(!t)return;S.tasks.push({id:uid(),text:t.slice(0,200),q:'inbox',post:0,created:Date.now()});f.reset();toast('ইনবক্সে রাখা হলো')}
 else if(k==='wait'){const w=str('what');if(!w)return;S.waiting.push({id:uid(),what:w.slice(0,160),who:str('who').slice(0,80),since:Date.now()});f.reset()}
 else if(k==='hab'){const n=str('n');if(!n)return;S.habits.push({id:'h'+uid(),n:n.slice(0,60)});f.reset()}
 else if(k==='proj'){const id=f.dataset.id,p=id?P(id):{id:uid(),created:Date.now(),stage:0,stageAt:Date.now(),revUsed:0};
  Object.assign(p,{title:str('title').slice(0,120),client:str('client').slice(0,80),platform:String(d.get('platform')),deadline:str('deadline'),est:Math.max(0,+d.get('est')||0),fee:Math.max(0,+d.get('fee')||0),revMax:Math.max(0,+d.get('revMax')||0),notes:String(d.get('notes')||'').slice(0,3000)});
  const ns=+d.get('stage'),ru=Math.max(0,+d.get('revUsed')||0);if(!id){p.stage=ns;p.revUsed=ru;S.projects.push(p);if(ns>=5)p.deliveredAt=Date.now();if(ns===6)p.paidAt=Date.now();toast('প্রজেক্ট যোগ হলো')}else{const old=+p.revUsed||0;setStage(p,ns);if(ru!==old)p.revUsed=ru}
  if(d.has('rl'))p.rv={l:String(d.get('rl')),s:String(d.get('rs')),n:String(d.get('rn'))};close()}
 else if(k==='split'){const t=S.tasks.find(x=>x.id===f.dataset.id),steps=lines('steps');if(!steps.length)return;
  steps.forEach((s,i)=>S.tasks.push({id:uid(),text:s.slice(0,200),q:t.q==='inbox'?'do':t.q,pid:t.pid,post:0,top:i===0&&!!t.top,created:Date.now()}));S.tasks=S.tasks.filter(x=>x!==t);close();toast('ধাপে ভাঙা হলো। প্রথমটা দিয়ে শুরু করো।')}
 else if(k==='import'){try{const o=JSON.parse(str('j'));if(!o||!Array.isArray(o.projects))throw 0;snap();S=fix(o);S.onb=true;close();undoToast('ডেটা ফেরত আনা হয়েছে')}catch(x){toast('এই লেখাটা ঠিক ব্যাকআপ মনে হচ্ছে না');return}}
 else if(k==='routine'){const rd=g=>$$('#re-'+g+' .rr').map(r=>({id:$('.id',r).value||uid(),s:$('.s',r).value,e:$('.e',r).value,t:$('.t',r).value.trim().slice(0,100),k:$('.k',r).value})).filter(b=>b.t&&b.s&&b.e);
  const bad=[...rd('work'),...rd('free')].find(b=>hm2m(b.e)<=hm2m(b.s));if(bad){toast(`“${bad.t}” ব্লকের শেষের সময় শুরুর পরে হতে হবে`);return}
  S.routine={off:d.getAll('off').map(Number),work:blocksSorted(rd('work')),free:blocksSorted(rd('free'))};close();toast('রুটিন সেভ হয়েছে')}
 else if(k==='lesson'){const[l]=findLesson(f.dataset.id);if(!l)return;l.n=str('n').slice(0,150)||l.n;setLesson(l,+d.get('st'));l.notes=String(d.get('notes')||'').slice(0,4000);l.act=str('act').slice(0,200);l.link=str('link').slice(0,500);close()}
 else if(k==='ladd'){const m=c.modules.find(x=>x.id===f.dataset.mod),ls=lines('n');if(!m||!ls.length)return;ls.forEach(n=>m.lessons.push({id:uid(),n:n.slice(0,150),st:0,notes:'',act:'',link:''}));m.open=true}
 else if(k==='lbulk'){const m=c.modules.find(x=>x.id===f.dataset.id);lines('ls').forEach(n=>m.lessons.push({id:uid(),n:n.slice(0,150),st:0,notes:'',act:'',link:''}));m.open=true;close()}
 else if(k==='mod'){const n=str('n');if(!n)return;c.modules.push({id:uid(),n:n.slice(0,120),open:true,lessons:lines('ls').map(x=>({id:uid(),n:x.slice(0,150),st:0,notes:'',act:'',link:''}))});close()}
 else if(k==='modren'){const m=c.modules.find(x=>x.id===f.dataset.id);m.n=str('n').slice(0,120)||m.n;close()}
 else if(k==='ev'){const t=str('t');if(!t||!str('date'))return;c.events.push({id:uid(),t:t.slice(0,120),date:str('date'),time:str('time'),k:String(d.get('k'))});toast('যোগ হলো। আগের দিন মনে করিয়ে দেবো।')}
 else if(k==='earn'){const a=Math.max(0,+d.get('amt')||0);if(!a)return;c.earn.push({id:uid(),amt:a,n:str('n').slice(0,80),at:Date.now()});toast('আয় যোগ হলো। এগিয়ে চলো!')}
 else if(k==='cq'){const q=str('q');if(!q)return;c.qs.push({id:uid(),q:q.slice(0,300),done:false,at:Date.now()})}
 else if(k==='win'){const t=str('t');if(!t)return;c.wins.push({id:uid(),t:t.slice(0,200),at:Date.now()});toast('দারুণ! এভাবেই জমতে থাকুক।')}
 else if(k==='settings'){const s=S.set;s.name=str('name').slice(0,40);s.cap=Math.max(1,+d.get('cap')||5);s.wip=Math.max(1,+d.get('wip')||3);s.rate=Math.max(0,+d.get('rate')||0);s.soft=d.has('soft');s.rnotif=d.has('rnotif');
  c.name=str('cname').slice(0,60)||'Skills to Bills';c.by=str('cby').slice(0,60);c.start=str('cstart')||c.start;c.goal=Math.max(1,+d.get('cgoal')||6);c.inc=Math.max(0,+d.get('cinc')||0);c.pitch=Math.max(0,+d.get('cpitch')||0);close();toast('সেভ হয়েছে')}
 else if(k==='onb'){const mode=d.get('mode');if(mode==='demo'){const nm=str('name');S=demo();S.set.name=nm}else if(mode==='fresh'&&S.demo){const rt=S.routine;S=blank();S.routine=rt}
  S.onb=true;S.set.name=str('name').slice(0,40);S.set.cap=Math.max(1,+d.get('cap')||5);S.routine.off=d.getAll('off').map(Number);
  if(mode!=='demo')C().start=str('cstart')||dk();C().goal=Math.max(1,+d.get('cgoal')||6);C().inc=Math.max(0,+d.get('cinc')||0);C().pitch=Math.max(0,+d.get('cpitch')||0);close();toast(mode==='demo'?'নমুনা ডেটা দিয়ে ঘুরে দেখো। উপরের নীল বার থেকে যেকোনো সময় মুছতে পারবে।':'সব প্রস্তুত! প্রথম প্রজেক্ট বা কাজ যোগ করো।')}
 else if(k==='qadd'){const t=str('t');if(!t)return;
  if(qType==='task'){S.tasks.push({id:uid(),text:t.slice(0,200),q:'inbox',post:0,created:Date.now()});toast('ইনবক্সে রাখা হলো')}
  else if(qType==='wait'){S.waiting.push({id:uid(),what:t.slice(0,160),who:str('who').slice(0,80),since:Date.now()});toast('অপেক্ষার লিস্টে রাখা হলো')}
  else if(qType==='q'){c.qs.push({id:uid(),q:t.slice(0,300),done:false,at:Date.now()});toast('প্রশ্নের খাতায় রাখা হলো')}
  else if(qType==='win'){c.wins.push({id:uid(),t:t.slice(0,200),at:Date.now()});toast('উইন জার্নালে রাখা হলো')}
  else if(qType==='proj'){close();openProj();$('#md [name=title]').value=t;return}
  close()}
 persist();render()});

/* drag & drop */
let dragId='';
document.addEventListener('dragstart',e=>{const d=e.target.closest?.('[data-drag]');if(!d)return;dragId=d.dataset.drag;e.dataTransfer.setData('text/plain',dragId);e.dataTransfer.effectAllowed='move';d.classList.add('dragging')});
document.addEventListener('dragend',()=>{$$('.dragging').forEach(x=>x.classList.remove('dragging'));$$('.over').forEach(x=>x.classList.remove('over'))});
document.addEventListener('dragover',e=>{const z=e.target.closest?.('[data-drop]');if(!z||!dragId)return;const ok=(dragId[0]==='p'&&z.dataset.drop[0]==='s')||(dragId[0]==='t'&&z.dataset.drop[0]==='q');if(!ok)return;e.preventDefault();$$('.over').forEach(x=>x!==z&&x.classList.remove('over'));z.classList.add('over')});
document.addEventListener('drop',e=>{const z=e.target.closest?.('[data-drop]');if(!z||!dragId)return;e.preventDefault();const[t,id]=dragId.split(':'),[zt,v]=z.dataset.drop.split(':');dragId='';
 if(t==='p'&&zt==='s'){const p=P(id);if(p)setStage(p,+v)}else if(t==='t'&&zt==='q'){const k=S.tasks.find(x=>x.id===id);if(k)k.q=v}else return;persist();render()});

/* keyboard */
addEventListener('keydown',e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#cmd').hidden?openCmd():closeCmd();return}
 if(e.key==='Escape'){if(!$('#zen').hidden){closeZen();return}if(!$('#cmd').hidden){closeCmd();return}if(!$('#ov').hidden){close();return}}
 if(e.metaKey||e.ctrlKey||e.altKey||typing()||!$('#ov').hidden||!$('#cmd').hidden)return;
 if(e.key==='n'||e.key==='N'){e.preventDefault();openQuick('task')}
 else if(e.key==='?'){e.preventDefault();openKeys()}
 else if(e.key===' '){if(e.target.closest?.('button,a,summary'))return;e.preventDefault();tgo()}
 else if(e.key==='z'||e.key==='Z'){e.preventDefault();$('#zen').hidden?openZen():closeZen()}
 else if(/^[1-8]$/.test(e.key)){go(VIEWS[+e.key-1][0])}});
$('#ov').addEventListener('click',e=>{if(e.target.id==='ov')close()});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&!$('#zen').hidden)closeZen()});

/* minute loop: routine notifications, daily backup, refresh today */
const notified={};let lastMin=-1;
setInterval(()=>{const d=new Date(),m=d.getHours()*60+d.getMinutes();if(m===lastMin)return;lastMin=m;
 if(S.set.rnotif)for(const b of blocksFor(dk()))if(hm2m(b.s)===m&&!notified[dk()+b.id]){notified[dk()+b.id]=1;notify(`এখন রুটিনে: ${b.t}`)}
 for(const e of upEv())if(e.date===dk()&&e.time&&hm2m(e.time)-m===15&&!notified[e.id]){notified[e.id]=1;notify(`১৫ মিনিট পর ${EVK[e.k]||''}: ${e.t}`)}
 if(inApp&&S.set.macBackup&&S.set.lastBackup!==dk())macBackup(false);
 if((cur==='today'||cur==='routine')&&$('#ov').hidden&&$('#cmd').hidden&&!typing())render()},5000);

/* boot */
for(const c of $$('.stack td')){let i=0,q=c;while(q=q.previousElementSibling)i++;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}
route();status();setInterval(tick,1000);
if(!S.onb)setTimeout(openOnb,300);
connect().catch(()=>status());initDesk().catch(()=>{});
}
