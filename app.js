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

/* ================= v6 constants ================= */
const AREAS_DEF=[{id:'a-client',n:'ক্লায়েন্ট এডিট',pri:'p',c:'#4b57ff'},{id:'a-qafila',n:'Hajj Umrah Qafila',pri:'p',c:'#0ea5a4'},{id:'a-hikmah',n:'Al Hikmah Foundation',pri:'s',c:'#8b5cf6'},{id:'a-course',n:'Skills to Bills কোর্স',pri:'s',c:'#f59e0b'}];
const CH_DEF=[{id:'c-qfb',n:'Qafila · Facebook',area:'a-qafila',per:7},{id:'c-hfb',n:'Al Hikmah · Facebook',area:'a-hikmah',per:3},{id:'c-hyt',n:'Al Hikmah · YouTube',area:'a-hikmah',per:1}];
const PT={poster:'পোস্টার',reel:'রিল / শর্টস',video:'ভিডিও',ad:'ভিডিও অ্যাড',update:'আপডেট / ঘোষণা'};
const PST=[['আইডিয়া','#8b8f99'],['ডিজাইন / এডিট','#2f55ee'],['অনুমোদন বাকি','#c27803'],['পোস্ট হয়েছে','#0b8656']];
const REASONS={client:'জরুরি ক্লায়েন্টের কাজ',sudden:'হঠাৎ আসা কাজ',tired:'ক্লান্তি / অসুস্থতা',phone:'ফোন / সোশ্যাল মিডিয়া',tight:'রুটিন বেশি টাইট',family:'পরিবার / ব্যক্তিগত',other:'অন্যান্য'};
const LIB_DEF=[
 {id:'l1',type:'prompt',area:'a-qafila',t:'Qafila দৈনিক পোস্টারের ক্যাপশন',b:'তুমি একটি হজ ও উমরাহ কাফেলার সোশ্যাল মিডিয়া কনটেন্ট রাইটার। আজকের পোস্টারের বিষয়: {বিষয়}।\nবাংলায় ৩টা ভিন্ন ক্যাপশন লেখো: প্রথম লাইনে মনোযোগ কাড়া হুক, মাঝে ২-৩ লাইনের মূল কথা, শেষে যোগাযোগের CTA ({ফোন নম্বর})।\nকুরআন বা হাদিস উদ্ধৃত করলে সূত্র দাও; নিশ্চিত না হলে উদ্ধৃতি দিয়ো না।\nশেষে ৮টা প্রাসঙ্গিক হ্যাশট্যাগ।'},
 {id:'l2',type:'prompt',area:'a-hikmah',t:'Foundation প্রজেক্ট আপডেট পোস্ট',b:'Al Hikmah Foundation-এর জন্য একটা প্রজেক্ট আপডেট পোস্ট লেখো।\nপ্রজেক্ট: {প্রজেক্টের নাম}\nকী হয়েছে: {সংক্ষেপে}\nকতজন উপকৃত: {সংখ্যা}\nটোন: আন্তরিক, স্বচ্ছ, অতিরঞ্জন ছাড়া।\nকাঠামো: হুক → কী করেছি → ফলাফল → দাতাদের ধন্যবাদ → পরের পদক্ষেপ ও কীভাবে যুক্ত হওয়া যায়।'},
 {id:'l3',type:'prompt',area:'',t:'YouTube টাইটেল, বর্ণনা ও ট্যাগ (SEO)',b:'ভিডিওর বিষয়: {বিষয়}। লক্ষ্য দর্শক: {দর্শক}।\n১০টা টাইটেল আইডিয়া দাও (৬০ অক্ষরের মধ্যে, মূল কিওয়ার্ড শুরুতে)।\nএকটা SEO-বান্ধব বর্ণনা: প্রথম ২ লাইনে কিওয়ার্ড, টাইমস্ট্যাম্পের জায়গা, শেষে CTA।\n১৫টা ট্যাগ, আর থাম্বনেইলের জন্য ৩-৪ শব্দের ৩টা লেখা।'},
 {id:'l4',type:'prompt',area:'',t:'রিল / শর্টসের হুক ও স্ক্রিপ্ট',b:'বিষয়: {বিষয়}।\n৩০-৪৫ সেকেন্ডের রিলের জন্য ৫টা হুক দাও (প্রথম ৩ সেকেন্ড)।\nতারপর সেরা হুক দিয়ে শট-বাই-শট স্ক্রিপ্ট: প্রতিটা শটে ভিজ্যুয়াল, অন-স্ক্রিন টেক্সট আর ভয়েসওভার।'},
 {id:'l5',type:'prompt',area:'',t:'পেজ / চ্যানেলের SEO ও মার্কেটিং অডিট',b:'আমার পেজ বা চ্যানেল: {লিংক}।\nএই দিকগুলো ধরে ভুল খুঁজে দাও আর প্রতিটার সমাধান দাও: নাম ও বায়োতে কিওয়ার্ড, প্রোফাইল ও কভার, পোস্টের নিয়মিততা, হুক, CTA, হ্যাশট্যাগ, পোস্টের সময়, এনগেজমেন্ট, কমেন্টের উত্তর।\nশেষে ৩০ দিনের একটা উন্নতির পরিকল্পনা।'},
 {id:'l6',type:'sop',area:'a-qafila',t:'দৈনিক পোস্টার: বানানো থেকে পোস্ট',b:'১. মাসের শুরুতে ৩০টা বিষয় ঠিক করো (কনটেন্ট › সিরিজ বানাও)।\n২. Canva টেমপ্লেটে একসাথে পুরো সপ্তাহের পোস্টার বানাও।\n৩. ক্যাপশন প্রম্পট দিয়ে ক্যাপশন লেখো, তথ্য যাচাই করো।\n৪. Meta Business Suite-এ পুরো সপ্তাহ শিডিউল করো।\n৫. পোস্ট হলে কনটেন্ট ক্যালেন্ডারে “পোস্ট হয়েছে” করো, সপ্তাহ শেষে রিচ লিখে রাখো।'},
 {id:'l7',type:'sop',area:'a-qafila',t:'মাসিক ভিডিও অ্যাড চালানো',b:'১. মাসের প্রথম সপ্তাহে অ্যাডের বার্তা ও অফার ঠিক করো।\n২. স্ক্রিপ্ট লিখে শুটিং (Fahad ভাইয়ের ভিডিও বা কাফেলার ফুটেজ)।\n৩. এডিট: প্রথম ৩ সেকেন্ডে হুক, সাবটাইটেল, শেষে স্পষ্ট CTA।\n৪. 9:16 আর 1:1 দুই সাইজে এক্সপোর্ট।\n৫. বাজেট আর টার্গেট অডিয়েন্স ঠিক করে অ্যাড চালু করো।\n৬. ৭ দিন পর ফলাফল দেখে লেখা বা ভিডিও বদলাও।\n৭. মাস শেষে খরচ, মেসেজ আর বুকিংয়ের সংখ্যা লিখে রাখো।'},
 {id:'l8',type:'sop',area:'a-hikmah',t:'Foundation প্রজেক্টের কনটেন্ট',b:'১. প্রজেক্ট শুরুর আগে ঘোষণা পোস্ট ও ভিডিও।\n২. কাজের দিনে ছবি ও ছোট ভিডিও সংগ্রহ (অনুমতি নিয়ে, মানুষের মর্যাদা রেখে)।\n৩. ২৪ ঘণ্টার মধ্যে আপডেট পোস্ট।\n৪. সপ্তাহের মধ্যে মোশন গ্রাফিক্স বা রিল।\n৫. মাস শেষে স্বচ্ছতা রিপোর্ট: কত টাকা, কোথায়, কতজন উপকৃত।'}];

/* ================= state ================= */
const blk=(s,e,k,t)=>({id:uid(),s,e,k,t});
function defRoutine(){return{off:[5],work:[blk('06:30','07:00','plan','সকালের রুটিন: পানি, হাঁটা, আজকের টপ ৩ বাছা'),blk('09:00','11:30','deep','ডিপ ওয়ার্ক ১: ক্লায়েন্ট এডিট, ফ্রগ আগে'),blk('11:30','12:00','admin','মেসেজ ব্যাচ ১'),blk('12:00','13:30','edit','রিভিশন / কালার / সাউন্ড'),blk('13:30','14:30','brk','লাঞ্চ ও বিশ্রাম'),blk('14:30','16:30','deep','ডিপ ওয়ার্ক ২'),blk('16:30','17:00','out','আউটরিচ: আজকের পিচগুলো পাঠাও'),blk('17:00','17:30','admin','মেসেজ ব্যাচ ২'),blk('17:30','17:45','plan','শাটডাউন রুটিন'),blk('20:00','21:00','course','Skills to Bills: ক্লাস দেখা'),blk('21:00','21:45','prac','শেখা জিনিস প্র্যাকটিস')],
 free:[blk('09:00','09:30','plan','সাপ্তাহিক রিভিউ ও প্ল্যান'),blk('10:00','11:30','course','কোর্সের বাকি ক্লাস'),blk('11:30','12:30','prac','পোর্টফোলিও প্র্যাকটিস'),blk('17:00','18:30','life','পরিবার / বাইরে ঘোরা')]}}
function defCourse(){return{name:'Skills to Bills',by:'Digital Dropouts',start:dk(),goal:6,inc:50000,pitch:5,modules:[],events:[],qs:[],wins:[],earn:[],out:{},miles:MILES.map((n,i)=>({id:'m'+i,n,done:false,at:0}))}}
function blank(){return{v:2,since:dk(),updatedAt:0,demo:false,onb:false,set:{name:'',cap:5,wip:3,soft:true,rate:2000,rnotif:true,macBackup:false,lastBackup:'',lastExport:'',ap:{sheet:'1LFbsTp-etsJok_moDDFyINcJiVRJyjEdkFDnX5nzOj8',ch:'c-qfb',url:'',key:'',last:0,try:0,err:'',gone:[]}},projects:[],tasks:[],waiting:[],sessions:[],habits:HAB.map(h=>({...h})),hlog:{},timer:{run:false,m:'pomo',ph:'work',st:0,acc:0,pid:'',sg:'cut',n:0,box:45,brk:0,over:false},qc:{},reviews:{},shut:{},brief:'',routine:defRoutine(),rlog:{},rday:{},course:defCourse(),areas:AREAS_DEF.map(a=>({...a})),goals:[],channels:CH_DEF.map(c=>({...c})),posts:[],lib:LIB_DEF.map(x=>({...x})),rreason:{}}}
function fix(o){const b=blank();o={...b,...o};if(o.demo)o=stripDemo(o);o.set={...b.set,...o.set};o.timer={...b.timer,...o.timer};o.routine={...b.routine,...(o.routine||{})};o.course={...b.course,...(o.course||{})};
 for(const k of['projects','tasks','waiting','sessions','habits'])if(!Array.isArray(o[k]))o[k]=b[k];
 for(const k of['modules','events','qs','wins','earn','miles'])if(!Array.isArray(o.course[k]))o.course[k]=b.course[k];
 for(const k of['areas','goals','channels','posts','lib'])if(!Array.isArray(o[k]))o[k]=b[k];if(!o.rreason||typeof o.rreason!=='object')o.rreason={};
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

let demoStripped=false;
function stripDemo(o){const off={p1:5,p2:9,p3:3,p4:20,p5:80,p6:25};let T0=Date.now();for(const p of o.projects||[])if(off[p.id]&&p.created){T0=p.created+off[p.id]*DAY;break}
 const ids=new Set(['p1','p2','p3','p4','p5','p6','k1','k2','k3','k4','k5','k6','k7','w1','cm1','cm2','e1','e2','q1','v1']),d0=dk(new Date(T0));
 o.projects=(o.projects||[]).filter(p=>!ids.has(p.id));o.tasks=(o.tasks||[]).filter(k=>!ids.has(k.id));o.waiting=(o.waiting||[]).filter(w=>!ids.has(w.id));
 o.sessions=(o.sessions||[]).filter(x=>x.t>=T0);for(const k of['hlog','rlog'])if(o[k])for(const d of Object.keys(o[k]))if(d<d0)delete o[k][d];
 if(o.qc)for(const k of Object.keys(o.qc))if(ids.has(k))delete o.qc[k];if(o.timer&&ids.has(o.timer.pid))o.timer.pid='';
 const c=o.course;if(c){c.modules=(c.modules||[]).filter(m=>!ids.has(m.id));c.events=(c.events||[]).filter(e=>!ids.has(e.id));c.qs=(c.qs||[]).filter(q=>!ids.has(q.id));c.wins=(c.wins||[]).filter(w=>!ids.has(w.id));
  if(c.out)for(const d of Object.keys(c.out))if(d<=d0)delete c.out[d];(c.miles||[]).forEach(m=>{if(m.done&&!m.at)m.done=false});if(c.start===dk(new Date(T0-18*DAY)))c.start=d0}
 o.demo=false;o.updatedAt=Date.now();demoStripped=true;return o}
const LS='editflow';
const INCLAUDE=!!(window.claude&&window.claude.use);
const STANDALONE_UI=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
let deferredInstall=null,swOK=false,baseTitle='Edit Flow';
let S=(()=>{try{const j=localStorage.getItem(LS);if(j)return fix(JSON.parse(j))}catch(e){}return blank()})();

/* ================= storage & sync (offline-first) ================= */
let ref=null,saving=false,again=false,qt=0,cloud=false,dirty=(()=>{try{return localStorage.getItem(LS+'.dirty')==='1'}catch(e){return false}})();
function syncUI(state,text){const s=$('#sync');s.className='sync '+state;$('#synct').textContent=text;$('#syncw').title=text}
function status(){if(!INCLAUDE){try{if(csOn())return csStatus()}catch(e){}return navigator.onLine?syncUI('','এই ডিভাইসে সেভড'+(swOK?' · অফলাইন রেডি':'')):syncUI('off','অফলাইন · সব এই ডিভাইসে সেভড')}
 if(!navigator.onLine)return syncUI('off',dirty?'অফলাইন · এই ডিভাইসে সেভড, নেট এলে সিঙ্ক হবে':'অফলাইন · এই ডিভাইসে সেভড');
 if(!cloud)return syncUI('off','এই ডিভাইসে সেভড');if(saving||dirty)return syncUI('wait','সিঙ্ক হচ্ছে…');syncUI('','ক্লাউডে সিঙ্কড')}
function saveLocal(){try{localStorage.setItem(LS,JSON.stringify(S));localStorage.setItem(LS+'.dirty',dirty?'1':'0')}catch(e){}}
function persist(){S.updatedAt=Date.now();dirty=true;saveLocal();status();clearTimeout(qt);qt=setTimeout(push,800);try{csQueue()}catch(e){}}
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
  if(r&&ru>(S.updatedAt||0)){S=fix(JSON.parse(JSON.stringify(r)));dirty=S.updatedAt>ru;saveLocal();if(dirty){clearTimeout(qt);qt=setTimeout(push,300)}if($('#ov').hidden)render();else nav()}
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
const STEP_BASE=['ব্রিফ বুঝে নেওয়া ও কিকঅফ মেসেজ','ফুটেজ ও অ্যাসেট সংগ্রহ, ফোল্ডার তৈরি','রাফ কাট','ফাইন কাট ও পেসিং','কালার গ্রেডিং','সাউন্ড মিক্স ও মিউজিক','QC চেকলিস্ট','এক্সপোর্ট ও ডেলিভারি'];
const STEP_EXTRA={'YouTube 16:9':['থাম্বনেইল ও টাইটেল আইডিয়া','চ্যাপ্টার মার্কার ও এন্ড স্ক্রিন'],'Reels / TikTok 9:16':['প্রথম ৩ সেকেন্ডের হুক','ক্যাপশন / সাবটাইটেল','সেফ জোন চেক'],'Shorts 9:16':['প্রথম ৩ সেকেন্ডের হুক','ক্যাপশন / সাবটাইটেল'],'Instagram 4:5':['ক্যাপশন / সাবটাইটেল','কভার ফ্রেম'],'পডকাস্ট':['মাল্টিক্যাম সিঙ্ক','সেরা ক্লিপ বাছাই','সাবটাইটেল'],'ওয়েডিং / ইভেন্ট':['হাইলাইট মোমেন্ট বাছাই','মিউজিক লাইসেন্স','প্রিভিউ লিংক পাঠানো'],'অ্যাড / কমার্শিয়াল':['ব্র্যান্ড গাইডলাইন মিলানো','লোগো ও CTA','একাধিক রেশিওতে এক্সপোর্ট']};
const mkSteps=pl=>{const b=[...STEP_BASE];b.splice(6,0,...(STEP_EXTRA[pl]||[]));return b.map(t=>({id:uid(),t,done:false}))};
const auto=()=>S.set.auto!==false;
function setStage(p,s){s=Math.max(0,Math.min(6,s));if(s===p.stage)return;const from=p.stage;if(s===3)p.revUsed=(+p.revUsed||0)+1;p.stage=s;p.stageAt=Date.now();
 if(s>=5&&!p.deliveredAt)p.deliveredAt=Date.now();if(s<5)p.deliveredAt=0;if(s===6&&!p.paidAt)p.paidAt=Date.now();if(s<6)p.paidAt=0;
 const msg=[];if(auto()){
  if(from===0&&s>=1){const n=S.waiting.length;S.waiting=S.waiting.filter(w=>w.id!=='af-'+p.id);if(S.waiting.length<n)msg.push('ফুটেজের অপেক্ষা সরালাম')}
  if(s>=2)(p.steps||[]).slice(0,2).forEach(x=>x.done=true);
  if(s>=5)(p.steps||[]).forEach(x=>x.done=true);
  if(s===3)msg.push(`রিভিশন রাউন্ড ${bn(p.revUsed)}`);
  if(s===5&&!S.waiting.some(w=>w.id==='ap-'+p.id)){S.waiting.push({id:'ap-'+p.id,what:`পেমেন্ট: ${p.title} (${money(p.fee)})`,who:p.client,since:Date.now(),pid:p.id});msg.push('পেমেন্টের অপেক্ষায় রাখলাম')}
  if(s===6){S.waiting=S.waiting.filter(w=>w.id!=='ap-'+p.id&&w.id!=='af-'+p.id);msg.push('অপেক্ষার লিস্ট থেকে সরালাম')}}
 const act=s===5?['ডেলিভারি মেসেজ কপি',()=>copy(TPL.delivery[1](ctxOf(p)))]:s===3?['ফিডব্যাক যোগ করো',()=>openProj(p.id)]:[];
 setTimeout(()=>toast(`${p.title} → ${STAGES[s]}${msg.length?' · '+msg.join(' · '):''}`,act[0],act[1]),40)}
const projOpts=(sel,none='— কোনো প্রজেক্ট নয় —')=>`<option value="">${none}</option>`+S.projects.filter(p=>p.stage<6||p.id===sel).map(p=>`<option value="${esc(p.id)}"${p.id===sel?' selected':''}>${esc(p.title)} · ${esc(p.client)}</option>`).join('');
const ctxOf=p=>({client:p?.client||'there',title:p?.title||'the project',date:enDate(p?.deadline),fee:Math.round(+p?.fee||0).toLocaleString('en-IN'),max:p?.revMax||2,rate:Math.round(+S.set.rate||0).toLocaleString('en-IN')});
/* routine */
const dayType=s=>S.rday[s]||((S.routine.off||[]).includes(pd(s).getDay())?'free':'work');
const blocksFor=s=>[...(S.routine[dayType(s)]||[])].sort((a,b)=>hm2m(a.s)-hm2m(b.s));
function overlap(s,b){const a0=ds(s)+hm2m(b.s)*6e4,a1=ds(s)+hm2m(b.e)*6e4;return sum(S.sessions,x=>Math.max(0,Math.min(x.t+x.m*6e4,a1)-Math.max(x.t,a0))/6e4)}
function bState(s,b){const l=(S.rlog[s]||{})[b.id];if(l==='d')return'done';if(l==='s')return'skip';
 if(R(b.k)[2]){const len=hm2m(b.e)-hm2m(b.s);if(len>0&&overlap(s,b)>=len*.5)return'auto'}
 const td=dk();if(s===td){const n=nowM();if(n>=hm2m(b.s)&&n<hm2m(b.e))return'now';if(n<hm2m(b.s))return'next'}else if(s>td)return'next';return'miss'}
function adherence(s){if(S&&S.since&&s<S.since)return{done:0,due:0,p:null,total:0};let done=0,due=0;const bl=blocksFor(s).filter(b=>b.k!=='brk');for(const b of bl){const st=bState(s,b);if(st==='next'||st==='now')continue;due++;if(st==='done'||st==='auto')done++}return{done,due,p:due?done/due:null,total:bl.length}}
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
 for(const p of S.posts){const x=p.ap;if(!x||x.fb||/❌/.test(x.s||''))continue;const du=dUntil(p.date);if(du<0||du>1)continue;
  const day=du?'কাল':'আজ',when=`${day}${p.time?' '+(/^\d{1,2}:\d\d$/.test(p.time)?part(p.time)+' '+t12(p.time):p.time)+'-এর':'কের'}`,nm=p.title||PT[p.type]||'পোস্ট',pk=apPosterName(p);
  if(!x.ok)A.push({l:du?'warn':'bad',t:`${when} পোস্টে অনুমোদন বাকি: ${nm}`,d:(p.img?'ছবি দেওয়া আছে।':`ছবিও নেই। "Edit Flow পোস্টার" ফোল্ডারে ${pk} নামে পোস্টার রাখলে নিজে বসে যাবে।`)+' অনুমোদন না দিলে পোস্টটা যাবে না।',post:p.id,img:!!p.img});
  else if(!p.img)A.push({l:'warn',t:`${when} পোস্টে এখনো ছবি নেই: ${nm}`,d:`সময়ের আগে "Edit Flow পোস্টার" ফোল্ডারে ${pk} নামে পোস্টার রাখো। না রাখলে শুধু লেখাটা Facebook-এ যাবে।`,post:p.id,ok:1})}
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
 const hr=new Date().getHours();for(const c of S.channels||[]){const tp=(S.posts||[]).filter(p=>p.ch===c.id&&p.date===dk());if(tp.some(p=>p.st<3)&&hr>=18)A.push({l:'warn',t:`আজকের পোস্ট এখনো হয়নি: ${c.n}`,d:`${bn(tp.filter(p=>p.st<3).length)}টা পোস্ট বাকি। ধারাবাহিকতা ধরে রাখতে আজই পোস্ট করো বা শিডিউল করো।`,tab:'content'});else if(c.per>=7&&!tp.length&&hr>=12)A.push({l:'info',t:`আজ ${c.n}-এ কোনো পোস্ট পরিকল্পনা নেই`,d:'দৈনিক চ্যানেল। একটা পোস্ট যোগ করো, বা পুরো মাসের সিরিজ একবারে বানিয়ে রাখো।',tab:'content'})}
 const apErr=(S.posts||[]).filter(p=>/❌/.test(p.ap?.s||''));if(apErr.length)A.push({l:'warn',t:`${bn(apErr.length)}টা অটো-পোস্ট আটকে আছে`,d:'Facebook বা Instagram-এ যায়নি। কনটেন্ট পেজে কারণ দেখে “আবার চেষ্টা” চাপো।',tab:'content'});
 const ap=(S.posts||[]).filter(p=>p.st===2&&dUntil(p.date)<=1).length;if(ap)A.push({l:'info',t:`${bn(ap)}টা পোস্ট অনুমোদনের অপেক্ষায়`,d:'আজ-কালের পোস্ট। দেখে অনুমোদন দাও যাতে সময়মতো যায়।',tab:'content'});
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
  if(min>=1){S.sessions.push({t:Date.now()-sec*1000,m:min,p:t.pid,s:t.sg,k:t.m,a:t.area||P(t.pid)?.area||(isCourse(t.sg)?'a-course':'')});t.n++;if(todaySes().length>=2)hSet('h1',true);if(isCourse(t.sg))hSet('h4',true)}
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
function alertHTML(a,i){return`<div class="al ${a.l}"><span class="sv">${ic(a.l==='bad'?'alert':a.l==='warn'?'bell':'info',16)}</span><div class="b"><b>${esc(a.t)}</b><div class="sm mut">${esc(a.d)}</div><div class="acts">${a.k?`<button class="btn sm" data-a="acopy" data-i="${i}">${ic('copy',14)} মেসেজ কপি</button>`:''}${a.pid?`<button class="btn sm gh" data-a="pedit" data-id="${a.pid}">প্রজেক্ট দেখো</button>`:''}${a.go?`<button class="btn sm gh" data-a="pfocus" data-id="${a.pid}">${ic('play',12)} এখনই ফোকাস</button>`:''}${a.split?`<button class="btn sm" data-a="split" data-id="${a.split}">ছোট ধাপে ভাঙো</button>`:''}${a.tab?`<a class="btn sm gh" href="#${a.tab}">খোলো</a>`:''}${a.btn?`<button class="btn sm" data-a="${a.btn[0]}">${a.btn[1]}</button>`:''}${a.post?`${a.ok?'':`<button class="btn sm pri" data-a="apretry" data-id="${a.post}">${ic('send',13)} অনুমোদন দাও</button>`}${a.img?'':`<a class="btn sm" href="${AP_POSTER}" target="_blank" rel="noopener">${ic('cloud',13)} পোস্টার ফোল্ডার</a>`}<button class="btn sm gh" data-a="postopen" data-id="${a.post}">পোস্ট খোলো</button>`:''}</div></div></div>`}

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
   <div class="th"><span>${ic('star',15)} আজকের টপ ৩</span><button class="lk" data-a="autoplan">${ic('star',12)} অটো সাজাও</button></div>
   ${top.length?top.map(k=>taskRow(k,{compact:1})).join(''):empty('star','“অটো সাজাও” চাপলে প্রজেক্টের ডেডলাইন দেখে আজকের ৩টা কাজ বেছে দেবো। নিজেও “কাজ” পেজে তারা দিয়ে বাছতে পারো।')}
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
  <section class="t s4">
   <div class="th"><span>${ic('send',15)} আজকের কনটেন্ট</span><a href="#content">ক্যালেন্ডার</a></div>
   ${S.channels.length?S.channels.map(c=>{const ps=S.posts.filter(p=>p.ch===c.id&&p.date===dk());return`<div class="kv"><span>${esc(c.n)}</span>${ps.length?`<span class="acts" style="gap:4px">${ps.map(p=>`<span class="chip" style="color:${PST[p.st][1]}">${PST[p.st][0]}</span>`).join('')}</span>`:`<b class="mut" style="font-weight:500">${c.per>=7?'আজ পোস্ট নেই':'—'}</b>`}</div>`}).join(''):empty('send','“কনটেন্ট” পেজে তোমার পেজ আর চ্যানেল যোগ করো।')}
   <button class="btn sm" data-a="postnew" style="margin-top:12px;width:100%">${ic('plus',14)} পোস্ট যোগ করো</button>
  </section>
  <section class="t s8">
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
 <div class="kpis">${kpi('আজ মানা',ad.p==null?'—':bn(pct(p))+'%',`${bn(ad.done)}/${bn(ad.due)} ব্লক এখন পর্যন্ত`,p,'var(--acc)','chart')}${kpi('মোট ব্লক',bn(ad.total)+'টা',`বাকি ${bn(ad.total-ad.due)}টা সামনে`,ad.total?ad.due/ad.total:0,'var(--clip)','routine')}${kpi('টানা ভালো দিন',bn(streak)+' দিন','৮০% বা বেশি রুটিন মানা',Math.min(1,streak/7),'var(--warn)','flame')}${kpi('আজকের ফোকাস',fm(sum(todaySes(),x=>x.m)),`লক্ষ্য ${bn(S.set.cap)} ঘণ্টা`,sum(todaySes(),x=>x.m)/((+S.set.cap||5)*60),'var(--ok)','timer')}</div>
 <div class="cols"><section class="card"><div class="ch"><h2><span class="hi">${ic('routine',16)}</span>আজকের সময়সূচি</h2><span class="sm mut">${bn(bl.length)}টা ব্লক</span></div><div class="sched">${bl.length?bl.map(b=>{const st=bState(td,b),r=R(b.k),len=hm2m(b.e)-hm2m(b.s),n=nowM(),fp=st==='now'?(n-hm2m(b.s))/len:0;
   const lbl={done:'হয়েছে',auto:'হয়েছে (টাইমার)',skip:'বাদ',miss:'মিস',now:'এখন চলছে',next:''}[st];
   return`<div class="sb ${st}" style="--bc:${r[1]}"><div class="sb-t"><b>${t12(b.s)}</b><span>${part(b.s)}</span></div><i class="sb-d"></i><div class="sb-b"><b>${esc(b.t)}</b><div class="sm mut">${t12(b.s)}–${t12(b.e)} · ${fm(len)} · <span style="color:${r[1]}">${r[0]}</span>${lbl?` · ${lbl}`:''}</div>${st==='now'?`<div class="bar" style="--kc:var(--acc)"><i style="width:${pct(fp)}%"></i></div>`:''}</div>
   <div class="sb-a">${r[2]&&!['done','auto'].includes(st)&&st!=='skip'?`<button class="btn sm${st==='now'?' pri':''}" data-a="rstart" data-id="${b.id}">${ic('play',12)} শুরু</button>`:''}<button class="ib${st==='done'||st==='auto'?' ok':''}" data-a="rmark" data-v="d" data-id="${b.id}" title="হয়েছে" aria-label="হয়েছে">${ic('ok')}</button><button class="ib" data-a="rmark" data-v="s" data-id="${b.id}" title="বাদ দাও" aria-label="বাদ দাও">${ic('skip',16)}</button>${(st==='skip'||st==='miss')&&b.k!=='brk'?`<select class="rsel" data-f="rreason" data-id="${b.id}" aria-label="কেন হলো না"><option value="">কেন হলো না?</option>${Object.entries(REASONS).map(([k,v])=>`<option value="${k}"${(S.rreason[td]||{})[b.id]===k?' selected':''}>${v}</option>`).join('')}</select>`:''}</div></div>`}).join(''):empty('routine','আজকের জন্য কোনো ব্লক নেই। “রুটিন এডিট” থেকে যোগ করো।')}</div></section>
 <div class="col"><section class="card"><div class="ch"><h2><span class="hi">${ic('chart',16)}</span>শেষ ৭ দিন</h2></div><div hidden>
  <div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="${R0}" fill="none" stroke="var(--pn)" stroke-width="12"/><circle cx="60" cy="60" r="${R0}" fill="none" stroke="var(--acc)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${Cc}" stroke-dashoffset="${Cc*(1-p)}"/></svg><b>${ad.p==null?'—':bn(pct(p))+'%'}</b></div>
  <div><div><b>${bn(ad.done)}</b> <span class="mut">/ ${bn(ad.due)} ব্লক হয়েছে</span></div><div class="sm mut">বাকি ${bn(ad.total-ad.due)}টা ব্লক সামনে</div><div class="chip warn" style="margin-top:8px">${ic('flame',14)} ${bn(streak)} দিন টানা ৮০%+</div></div></div>
  <div class="vb" aria-label="শেষ ৭ দিনের রুটিন মানা">${days.map((d,i)=>`<div><span>${hist[i].p==null?'':bn(pct(hist[i].p))}</span><i style="height:${pct(hist[i].p)}%;background:${(hist[i].p||0)>=.8?'var(--ok)':'var(--acc)'}"></i><span>${pd(d).toLocaleDateString('bn-BD',{weekday:'short'})}</span></div>`).join('')}</div></section>
 <section class="card"><div class="ch"><h2><span class="hi">${ic('star',16)}</span>ভালো রুটিনের নিয়ম</h2></div><ul class="tips"><li>সবচেয়ে কঠিন এডিট দিনের সবচেয়ে ফ্রেশ সময়ে রাখো, মেসেজ নয়।</li><li>মেসেজ আর ইমেইল দিনে দুই বার ব্যাচে দেখো। বাকি সময় নোটিফিকেশন বন্ধ।</li><li>কোর্সের সময় প্রতিদিন একই রাখো। অভ্যাস হয়ে গেলে ইচ্ছাশক্তি লাগে না।</li><li>প্রতিটা দুই ঘণ্টার ব্লকের পর উঠে হাঁটো আর চোখকে বিশ্রাম দাও।</li><li>একটা ব্লক মিস হলে পুরো দিন বাদ দিও না, পরের ব্লক থেকে আবার শুরু করো।</li></ul></section></div></div>`}

function vFocus(){const t=S.timer,m=M[t.m]||M.pomo,run=t.run||t.acc,rec=W(t.sg)[2];
 const ses=todaySes().slice().reverse(),grp=g=>Object.entries(WORK).filter(([,v])=>v[3]===g).map(([k,v])=>`<option value="${k}"${k===t.sg?' selected':''}>${v[0]}</option>`).join('');
 return`<div class="pg-h"><div><h1>ফোকাস</h1><div class="sub">মেথড বাছো, প্রজেক্ট আর কাজের ধাপ ঠিক করো, তারপর শুরু। প্রতিটা সেশন হিসাবে জমা হয়।</div></div><div class="acts"><button class="btn" data-a="zen">${ic('expand',16)} জেন মোড</button></div></div>
 <div class="cols"><div class="tcard">
  <div class="acts"><span class="chip${t.ph==='brk'?' frog':' blue'}">${t.ph==='brk'?'বিরতি':'কাজ'}</span><span class="chip">${m.n}</span>${t.m==='pomo'?`<span class="sm mut">সাইকেল ${bn(t.n%4)}/৪</span>`:''}</div>
  <div class="tc" id="tc">00:00</div>
  <div class="track" id="f-track"><div class="fill" id="f-fill"></div><div class="ph" id="f-ph"></div></div>
  <div class="fgrid" style="margin-top:18px"><label class="f">প্রজেক্ট<select data-f="tpid">${projOpts(t.pid)}</select></label><label class="f">কী করছ<select data-f="tsg"><optgroup label="এডিটিং">${grp('w')}</optgroup><optgroup label="Skills to Bills কোর্স">${grp('c')}</optgroup><optgroup label="অন্যান্য">${grp('o')}</optgroup></select></label><label class="f">কাজের ক্ষেত্র<select data-f="tarea"><option value="">প্রজেক্ট অনুযায়ী নিজে থেকে</option>${S.areas.map(a=>`<option value="${a.id}"${a.id===t.area?' selected':''}>${esc(a.n)}</option>`).join('')}</select></label>
  ${t.m==='box'?`<label class="f">টাইমবক্স (মিনিট)<input type="number" min="5" max="240" step="5" data-f="tbox" value="${t.box}"></label>`:''}</div>
  <div class="sm mut" style="margin-top:10px">${rec&&rec!==t.m?`এই কাজের জন্য পরামর্শ: <b>${M[rec].n}</b>${run?'':` · <button class="btn sm gh" data-a="tmeth" data-m="${rec}">এটা নাও</button>`}`:'এই কাজের জন্য সঠিক মেথড বেছেছ।'}</div>
  <div class="fbtns"><button class="btn ${t.run?'ink':'pri'}" data-a="tgo">${ic(t.run?'pause':'play',16)} ${t.run?'থামাও':(t.acc?'চালিয়ে যাও':(t.ph==='brk'?'বিরতি শুরু':'শুরু করো'))}</button><button class="btn" data-a="tfin">${ic('ok',16)} ${t.ph==='brk'?'বিরতি শেষ':'সেশন শেষ'}</button><button class="btn gh" data-a="treset">রিসেট</button></div>
  <label class="chk" style="margin-top:12px"><input type="checkbox" data-f="soft" ${S.set.soft?'checked':''}> সফট ব্রেক: সময় শেষ হলে কাট থামবে না, শুধু জানাবে</label>
  <div class="sm mut">শর্টকাট: <kbd>Space</kbd> শুরু/থামাও</div></div>
 <section class="card"><div class="ch"><h2><span class="hi">${ic('timer',16)}</span>মেথড</h2>${run?'<span class="sm mut">চলার সময় বদলানো যাবে না</span>':''}</div>${Object.entries(M).map(([k,v])=>`<button class="mc" data-a="tmeth" data-m="${k}" aria-pressed="${k===t.m}"${run?' disabled':''}><b>${v.n}</b><span>${v.d}</span></button>`).join('')}</section></div>
 <div class="cols eq mt"><section class="card"><div class="ch"><h2>কোন কাজে কোন মেথড</h2></div><div class="scroll"><table class="stack"><thead><tr><th>কাজ</th><th>মেথড</th><th>কেন</th></tr></thead><tbody>
  <tr><td>কাটিং / স্টোরি</td><td>ফ্লোটাইম বা ডিপ ওয়ার্ক</td><td>গল্পের ফ্লো ভাঙা চলবে না</td></tr><tr><td>কালার, সাউন্ড</td><td>৫০ / ১০</td><td>চোখ-কান বিশ্রাম পেলে বিচার ঠিক থাকে</td></tr><tr><td>রিভিশন</td><td>পোমোডোরো</td><td>নোট ধরে ছোট ছোট কাজ</td></tr><tr><td>কোর্সের ক্লাস</td><td>৫০ / ১০</td><td>৫০ মিনিট শেখো, বিরতিতে মনে মনে ঝালাই করো</td></tr><tr><td>মেসেজ, আউটরিচ</td><td>পোমোডোরো + ব্যাচিং</td><td>খুচরা কাজ একসাথে, দিনে ১-২ বার</td></tr><tr><td>রাফ কাট, থাম্বনেইল</td><td>টাইমবক্স</td><td>“আরেকটু ঠিক করি” ফাঁদ এড়াতে</td></tr></tbody></table></div></section>
 <section class="card"><div class="ch"><h2>আজকের সেশন</h2><span class="sm mut">মোট ${fm(sum(ses,x=>x.m))}</span></div>${ses.length?ses.map(x=>{const w=W(x.s),p=P(x.p),d=new Date(x.t);return`<div class="row"><span class="dot" style="background:${w[1]}"></span><div class="tx">${esc(w[0])}${p?' · '+esc(p.title):''}<div class="sm mut">${bn(d.getHours()%12||12)}:${bn(pad(d.getMinutes()))} · ${esc(M[x.k]?.n||'')}</div></div><b class="nw">${fm(x.m)}</b><button class="ib" data-a="sdel" data-t="${x.t}" aria-label="সেশন মুছো" title="মুছো">${ic('trash',15)}</button></div>`}).join(''):empty('timer','আজ এখনো কোনো সেশন হয়নি। প্রথমটা শুরু করো!')}</section></div>`}

let pq='',pTab='act';
function boardHTML(){const wip=S.projects.filter(p=>p.stage>=2&&p.stage<=4).length,lim=+S.set.wip||3;
 return`<div class="kb">${STAGES.map((st,i)=>{const ps=S.projects.filter(p=>p.stage===i).sort((a,b)=>(a.deadline||'9').localeCompare(b.deadline||'9'));
  return`<div class="kcol${i>=2&&i<=4&&wip>lim?' wip':''}" data-drop="s:${i}" style="--sc:${SC[i]}"><h3><span><i></i>${st}</span><span>${bn(ps.length)}${ps.length?' · '+money(sum(ps,p=>p.fee)):''}</span></h3>${ps.map(p=>{const dl=p.deadline?dUntil(p.deadline):null,stp=p.steps||[],sd=stp.filter(x=>x.done).length;
   const dc=dl===null?'':dl<=1?'bad':dl<=3?'warn':'ok',dt=dl===null?'':dl<0?`${bn(-dl)} দিন দেরি`:dl===0?'আজই ডেডলাইন':dl===1?'কাল ডেডলাইন':`${bn(dl)} দিন বাকি`;
   return`<article class="pc${dl!==null&&dl<0&&p.stage<5?' late':''}" draggable="true" data-drag="p:${p.id}" data-q="${esc((p.title+' '+p.client).toLowerCase())}"><div class="pc-h"><b>${esc(p.title)}</b><button class="ib" data-a="pedit" data-id="${p.id}" aria-label="খোলো">${ic('edit',16)}</button></div><div class="sm mut">${esc(p.client)} · ${esc(p.platform)}</div>
   ${p.stage<5&&dt?`<div class="dl ${dc}">${dt}</div>`:''}${stp.length?`<div class="hb"><i style="width:${sd/stp.length*100}%;background:var(--ok)"></i></div><div class="sm mut">${bn(sd)}/${bn(stp.length)} ধাপ</div>`:''}
   <div class="pc-f"><button class="ib" data-a="pmove" data-id="${p.id}" data-d="-1" aria-label="আগের ধাপ"${i===0?' disabled':''}>${ic('arrowl')}</button><span>${money(p.fee)}</span><button class="ib" data-a="pmove" data-id="${p.id}" data-d="1" aria-label="পরের ধাপ"${i===6?' disabled':''}>${ic('arrowr')}</button></div></article>`}).join('')||`<div class="empty" style="padding:14px 4px">এখানে টেনে আনো</div>`}</div>`}).join('')}</div>`}
function prow(p){const dl=p.deadline?dUntil(p.deadline):null,st=p.steps||[],sd=st.filter(x=>x.done).length,fb=(p.fb||[]).filter(f=>!f.done).length;
 const dc=dl===null||p.stage>=5?'':dl<=1?'bad':dl<=3?'warn':'ok',dt=dl===null?'—':p.stage>=5?bnDate(p.deadline):dl<0?`${bn(-dl)} দিন দেরি`:dl===0?'আজ':dl===1?'কাল':`${bn(dl)} দিন বাকি`;
 return`<div class="prow" data-q="${esc((p.title+' '+p.client).toLowerCase())}"><button class="pt" data-a="pedit" data-id="${p.id}"><i style="background:${SC[p.stage]}"></i><span><b>${esc(p.title)}</b><small>${esc(p.client||'—')} · ${esc(p.platform)}${fb?` · <em>${bn(fb)}টা ফিডব্যাক বাকি</em>`:''}</small></span></button>
 <select data-f="pstage" data-id="${p.id}" aria-label="ধাপ বদলাও" class="pst">${STAGES.map((x,i)=>`<option value="${i}"${i===p.stage?' selected':''}>${x}</option>`).join('')}</select>
 <span><span class="dl ${dc}" style="margin:0">${dt}</span></span>
 <span class="pp">${st.length?`<span class="bar" style="--kc:var(--ok);margin:0"><i style="width:${sd/st.length*100}%"></i></span><small>${bn(sd)}/${bn(st.length)} ধাপ</small>`:`<small class="mut">${bn((tracked(p.id)/60).toFixed(1))} ঘণ্টা কাজ</small>`}</span>
 <b class="pf">${money(p.fee)}</b>
 <span class="ra">${p.stage<5?`<button class="ib" data-a="pfocus" data-id="${p.id}" title="এই প্রজেক্টে ফোকাস শুরু" aria-label="ফোকাস">${ic('play',14)}</button>`:''}<button class="ib" data-a="pedit" data-id="${p.id}" title="খোলো" aria-label="খোলো">${ic('arrowr',16)}</button></span></div>`}
function vProjects(){const lim=+S.set.wip||3,act=S.projects.filter(p=>p.stage<=4),wip=S.projects.filter(p=>p.stage>=2&&p.stage<=4).length,due=S.projects.filter(p=>p.stage===5),view=S.set.pview||'list';
 const m0=(()=>{const d=new Date();d.setDate(1);d.setHours(0,0,0,0);return d.getTime()})(),mInc=sum(S.projects.filter(p=>p.paidAt>=m0),p=>p.fee),near=act.filter(p=>p.deadline).sort((a,b)=>a.deadline.localeCompare(b.deadline))[0],nd=near?dUntil(near.deadline):0;
 const head=`<div class="pg-h"><div><h1>প্রজেক্ট</h1><div class="sub">সব ক্লায়েন্টের কাজ এক জায়গায়। ধাপ বদলালে চেকলিস্ট, অপেক্ষার লিস্ট আর ফলো-আপ নিজে থেকে আপডেট হয়।</div></div>
 <div class="acts"><div class="seg" role="group" aria-label="দেখার ধরন"><button data-a="pview" data-v="list" aria-pressed="${view==='list'}">লিস্ট</button><button data-a="pview" data-v="board" aria-pressed="${view==='board'}">বোর্ড</button></div><button class="btn pri" data-a="pnew">${ic('plus',16)} নতুন প্রজেক্ট</button></div></div>
 <div class="kpis">${kpi('চলমান প্রজেক্ট',bn(act.length),`এডিট চলছে ${bn(wip)}টা · লিমিট ${bn(lim)}`,Math.min(1,wip/lim),wip>lim?'var(--warn)':'var(--clip)','kanban')}${kpi('কাছের ডেডলাইন',near?(nd<0?`${bn(-nd)} দিন দেরি`:nd===0?'আজ':`${bn(nd)} দিন`):'—',near?esc(near.title):'কোনো ডেডলাইন নেই',near?Math.max(.05,1-nd/14):0,'var(--acc)','clock')}${kpi('বাকি পেমেন্ট',money(sum(due,p=>p.fee)),`${bn(due.length)}টা ডেলিভার্ড প্রজেক্ট`,due.length?1:0,'var(--warn)','money')}${kpi('এই মাসে আয়',money(mInc),'পেমেন্ট পাওয়া প্রজেক্ট থেকে',C().inc?mInc/C().inc:0,'var(--ok)','chart')}</div>`;
 if(view==='board')return head+boardHTML();
 const tabs={act:['চলমান',p=>p.stage<=4],pay:['পেমেন্ট বাকি',p=>p.stage===5],done:['শেষ',p=>p.stage===6],all:['সব',()=>true]};
 const list=S.projects.filter(tabs[pTab][1]).sort((a,b)=>((a.stage===6)-(b.stage===6))||(a.deadline||'9999').localeCompare(b.deadline||'9999'));
 return head+`<section class="card"><div class="ch"><div class="seg" role="tablist">${Object.entries(tabs).map(([k,[n,f]])=>`<button role="tab" data-a="ptab" data-v="${k}" aria-pressed="${k===pTab}">${n} <span class="mut">${bn(S.projects.filter(f).length)}</span></button>`).join('')}</div><input id="psearch" placeholder="প্রজেক্ট বা ক্লায়েন্ট খোঁজো" value="${esc(pq)}" style="max-width:280px" aria-label="প্রজেক্ট খোঁজো"></div>
 ${list.length?`<div class="plist"><div class="ph-row"><span>প্রজেক্ট</span><span>ধাপ</span><span>ডেডলাইন</span><span>অগ্রগতি</span><span>ফি</span><span></span></div>${list.map(prow).join('')}</div>`:empty('kanban',pTab==='act'?'কোনো চলমান প্রজেক্ট নেই। “নতুন প্রজেক্ট” চেপে শুরু করো, ধাপের চেকলিস্ট নিজে থেকে তৈরি হবে।':'এখানে এখনো কিছু নেই।')}</section>`}

function vTasks(){const open=S.tasks.filter(k=>!k.done||k.doneAt>t0d()),inbox=open.filter(k=>k.q==='inbox'),now=Date.now();
 const dn=S.tasks.filter(k=>k.done&&k.doneAt>=t0d()).length,stuck=S.tasks.filter(k=>!k.done&&k.post>=3).length,topn=S.tasks.filter(k=>k.top&&!k.done).length;
 return`<div class="pg-h"><div><h1>কাজ</h1><div class="sub">মাথায় যা আসে আগে ইনবক্সে রাখো, পরে ম্যাট্রিক্সে সাজাও। দিনে ১টা বড়, ৩টা মাঝারি, ৫টা ছোট কাজ (১-৩-৫ রুল)।</div></div><div class="acts"><button class="btn" data-a="autoplan">${ic('star',16)} আজকের টপ ৩ অটো সাজাও</button></div></div>
 <div class="kpis">${kpi('ইনবক্সে',bn(inbox.length)+'টা','সাজানো বাকি',Math.min(1,inbox.length/8),'var(--clip)','inbox')}${kpi('আজ শেষ',bn(dn)+'টা','চমৎকার, চালিয়ে যাও',Math.min(1,dn/5),'var(--ok)','ok')}${kpi('অপেক্ষায়',bn(S.waiting.length)+'টা','অন্যের উত্তরের অপেক্ষা',Math.min(1,S.waiting.length/5),'var(--warn)','clock')}${kpi('আজকের টপ ৩',bn(topn)+'টা বাকি',stuck?`${bn(stuck)}টা কাজ বারবার পিছাচ্ছে`:'কিছুই আটকে নেই',topn/3,'var(--acc)','target')}</div>
 <div class="cols eq"><section class="card"><div class="ch"><h2><span class="hi">${ic('inbox',16)}</span>ইনবক্স</h2><span class="chip">${bn(inbox.length)}টা</span></div>
  <form class="inline" data-form="cap" style="margin-bottom:6px"><input name="t" placeholder="নতুন কাজ লেখো, Enter চাপো" aria-label="নতুন কাজ" autocomplete="off"><button class="btn ink">যোগ</button></form>
  ${inbox.length?inbox.map(k=>`<div class="row" draggable="true" data-drag="t:${k.id}"><div class="tx">${esc(k.text)}</div><div class="ra" style="flex-wrap:wrap;gap:4px"><button class="btn sm" data-a="t2" data-id="${k.id}">${ic('ok',14)} ২ মিনিটে শেষ</button>${Object.keys(QN).map(q=>`<button class="btn sm gh" data-a="tq" data-q="${q}" data-id="${k.id}">${QN[q][0].split(' ')[0]}</button>`).join('')}<button class="ib" data-a="tdel" data-id="${k.id}" aria-label="মুছো">${ic('trash',16)}</button></div></div>`).join(''):empty('inbox','ইনবক্স ফাঁকা। মাথাও হালকা।')}</section>
 <section class="card"><div class="ch"><h2><span class="hi">${ic('clock',16)}</span>অপেক্ষায় আছি</h2><span class="sm mut">ফুটেজ, অ্যাপ্রুভাল, পেমেন্ট</span></div>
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
  <section class="card"><div class="ch"><h2><span class="hi">${ic('chart',16)}</span>শেখা বনাম করা (এই সপ্তাহে)</h2><span class="chip ${ratio>=1?'frog':'warn'}">প্র্যাকটিস ${bn(ratio.toFixed(1))}× ক্লাস</span></div>
   <div class="split">${['cwatch','cprac','cass','ccom'].map(k=>wk[k]?`<i style="width:${wk[k]/wt*100}%;background:${W(k)[1]}" title="${W(k)[0]}"></i>`:'').join('')}</div>
   <div class="acts sm">${['cwatch','cprac','cass','ccom'].map(k=>`<span><span class="dot" style="background:${W(k)[1]}"></span>${W(k)[0].replace('কোর্স: ','')} ${fm(wk[k]||0)}</span>`).join('')}</div>
   <p class="sm mut" style="margin:10px 0 0">${!watch&&!doing?'এই সপ্তাহে এখনো কোর্সের সেশন হয়নি। আজকের রুটিনের কোর্স ব্লক দিয়ে শুরু করো।':ratio<1?'শুধু দেখলে স্কিল হয় না। প্রতি ১ ঘণ্টা ক্লাসের পর অন্তত ১ ঘণ্টা নিজে করে দেখো।':'চমৎকার! যা শিখছ তা হাতে-কলমে করছ। এভাবেই স্কিল আয়ে বদলায়।'}</p></section>
  <section class="card"><div class="ch"><h2><span class="hi">${ic('book',16)}</span>মডিউল ও লেসন</h2><button class="btn sm" data-a="modadd">${ic('plus',14)} মডিউল</button></div>
   ${c.modules.length?c.modules.map(m=>{const d=m.lessons.filter(l=>l.st>=2).length;return`<details class="mod" ${m.open!==false?'open':''} data-mod="${m.id}"><summary><span style="flex:1">${esc(m.n)}</span><span class="sm mut">${bn(d)}/${bn(m.lessons.length)}</span><div class="bar" style="--kc:var(--ok)"><i style="width:${m.lessons.length?d/m.lessons.length*100:0}%"></i></div></summary><div class="in">
    ${m.lessons.map(l=>{const s=LST[l.st||0],due=l.rv&&l.ri<l.rv.length&&l.rv[l.ri]<=dk();return`<div class="lesson"><button class="lst" style="background:${s[1]}" data-a="lcycle" data-id="${l.id}" title="অবস্থা বদলাও">${s[0]}</button><button class="lt" data-a="lopen" data-id="${l.id}">${esc(l.n)} ${l.notes?`<span class="chip">নোট</span>`:''} ${l.act?`<span class="chip blue">অ্যাকশন</span>`:''} ${due?`<span class="chip acc">রিভিউ</span>`:''}</button><button class="ib" data-a="lopen" data-id="${l.id}" aria-label="খোলো">${ic('edit',16)}</button></div>`}).join('')||'<div class="sm mut" style="padding:8px 0">এখনো লেসন নেই।</div>'}
    <form class="inline" data-form="ladd" data-mod="${m.id}" style="margin-top:8px"><input name="n" placeholder="লেসনের নাম (একাধিক হলে প্রতি লাইনে একটা পেস্ট করো)" aria-label="নতুন লেসন" autocomplete="off"><button class="btn sm">যোগ</button></form>
    <div class="acts" style="margin-top:6px"><button class="btn sm gh" data-a="lbulk" data-id="${m.id}">অনেকগুলো একসাথে যোগ</button><button class="btn sm gh" data-a="modren" data-id="${m.id}">নাম বদলাও</button><button class="btn sm gh" data-a="moddel" data-id="${m.id}">মুছো</button></div></div></details>`}).join(''):empty('book','কোর্সের মডিউলগুলো যোগ করো। কোর্স পোর্টাল থেকে লেসনের নাম কপি করে একসাথে পেস্ট করা যায়।')}
   <div class="sm mut">লেসনের রঙিন বোতামে চাপ দিলে অবস্থা বদলায়: বাকি → দেখছি → দেখা শেষ → প্র্যাকটিস শেষ → কাজে লাগিয়েছি। “দেখা শেষ” হলে ১, ৭ আর ৩০ দিন পর রিভিউ করার কথা মনে করিয়ে দেবে।</div></section>
  <section class="card"><div class="ch"><h2><span class="hi">${ic('send',16)}</span>আউটরিচ: আজ</h2><span class="sm mut">লক্ষ্য দিনে ${bn(c.pitch)}টা পিচ</span></div>
   <div class="cnt">${[['p','পিচ পাঠানো'],['r','রিপ্লাই এসেছে'],['w','ক্লায়েন্ট পেয়েছি']].map(([k,n])=>`<div><b>${bn(od[k]||0)}</b><span class="sm mut">${n}</span><div class="acts"><button class="ib" data-a="oinc" data-k="${k}" data-d="-1" aria-label="${n} কমাও">−</button><button class="btn sm" data-a="oinc" data-k="${k}" data-d="1" aria-label="${n} বাড়াও">${ic('plus',14)}</button></div></div>`).join('')}</div>
   <div class="sm mut" style="margin-top:10px">শেষ ৭ দিন: ${bn(wo.p)}টা পিচ · ${bn(wo.r)}টা রিপ্লাই (${wo.p?bn(Math.round(wo.r/wo.p*100)):'০'}%) · ${bn(wo.w)}টা ক্লায়েন্ট। পিচের টেমপ্লেট টুলস সেকশনে আছে।</div></section>
 </div><div class="col">
  <section class="card"><div class="ch"><h2><span class="hi">${ic('later',16)}</span>আজকের রিভিউ</h2><span class="chip${dr.length?' acc':''}">${bn(dr.length)}টা</span></div>${dr.length?dr.map(([l,m])=>`<div class="row"><div class="tx">${esc(l.n)}<div class="sm mut">${esc(m.n)} · ${['১ দিন','৭ দিন','৩০ দিন'][l.ri]||''} পরের রিভিউ</div></div><div class="ra"><button class="btn sm gh" data-a="lopen" data-id="${l.id}">নোট</button><button class="btn sm" data-a="lrev" data-id="${l.id}">${ic('ok',14)} করেছি</button></div></div>`).join(''):empty('ok','আজ রিভিউ করার কিছু নেই।')}</section>
  <section class="card"><div class="ch"><h2><span class="hi">${ic('clock',16)}</span>সামনে কী আছে</h2></div>${upEv().length?upEv().slice(0,6).map(e=>`<div class="row"><div class="tx">${esc(e.t)}<div class="sm mut">${esc(EVK[e.k]||'')} · ${bnDay(e.date)}${e.time?' · '+t12(e.time):''} · ${dUntil(e.date)===0?'আজ':dUntil(e.date)===1?'কাল':bn(dUntil(e.date))+' দিন পর'}</div></div><button class="ib" data-a="evdel" data-id="${e.id}" aria-label="মুছো">${ic('trash',15)}</button></div>`).join(''):empty('clock','লাইভ ক্লাস আর অ্যাসাইনমেন্টের তারিখ যোগ করো। আগের দিন মনে করিয়ে দেবে।')}
   <form data-form="ev" class="fgrid" style="margin-top:10px"><input name="t" placeholder="কী (যেমন: লাইভ ক্লাস)" aria-label="ইভেন্টের নাম" required style="grid-column:1/-1"><input type="date" name="date" value="${addD(dk(),1)}" aria-label="তারিখ" required><input type="time" name="time" value="21:00" aria-label="সময়"><select name="k" aria-label="ধরন">${Object.entries(EVK).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select><button class="btn sm">যোগ করো</button></form></section>
  <section class="card"><div class="ch"><h2><span class="hi">${ic('money',16)}</span>Skills → Bills</h2><span class="sm mut">কোর্স শুরুর পর থেকে</span></div>
   <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap"><b style="font:700 28px 'Anek Bangla'">${money(inc)}</b><span class="sm mut">লক্ষ্য ${money(c.inc)}</span></div><div class="bar" style="--kc:var(--ok)"><i style="width:${pct(c.inc?inc/c.inc:0)}%"></i></div>
   <div class="sm mut" style="margin:6px 0 10px">পেমেন্ট পাওয়া প্রজেক্ট নিজে থেকে যোগ হয়। অন্য আয় নিচে যোগ করো।</div>
   <form class="inline" data-form="earn"><input type="number" name="amt" min="1" placeholder="৳ পরিমাণ" aria-label="আয়ের পরিমাণ" style="flex:0 0 120px" required><input name="n" placeholder="কোথা থেকে" aria-label="আয়ের উৎস"><button class="btn sm">যোগ</button></form>
   <h3 style="margin:16px 0 4px">মাইলস্টোন</h3><div class="ladder">${c.miles.map((m,i)=>`<div class="mile${m.done?' on':''}"><button class="n" data-a="mile" data-id="${m.id}" aria-label="${esc(m.n)}: ${m.done?'হয়েছে':'বাকি'}">${m.done?ic('ok',14):bn(i+1)}</button><span class="tx">${esc(m.n)}</span></div>`).join('')}</div></section>
  <section class="card"><div class="ch"><h2><span class="hi">${ic('q',16)}</span>প্রশ্নের খাতা</h2><span class="sm mut">লাইভ ক্লাসে জিজ্ঞেস করবে</span></div>
   <form class="inline" data-form="cq" style="margin-bottom:6px"><input name="q" placeholder="কোথায় আটকে আছ?" aria-label="নতুন প্রশ্ন" autocomplete="off"><button class="btn sm">যোগ</button></form>
   ${c.qs.length?c.qs.slice().sort((a,b)=>a.done-b.done).map(q=>`<div class="row${q.done?' done':''}"><input type="checkbox" data-f="qdone" data-id="${q.id}" ${q.done?'checked':''} aria-label="উত্তর পেয়েছি"><div class="tx"><span>${esc(q.q)}</span></div><button class="ib" data-a="qdel" data-id="${q.id}" aria-label="মুছো">${ic('trash',15)}</button></div>`).join(''):empty('q','প্রশ্ন জমিয়ে রাখো, ক্লাসে একসাথে জিজ্ঞেস করো।')}</section>
  <section class="card"><div class="ch"><h2><span class="hi">${ic('trophy',16)}</span>উইন জার্নাল</h2></div>
   <form class="inline" data-form="win" style="margin-bottom:6px"><input name="t" placeholder="আজকের ছোট বা বড় সাফল্য" aria-label="নতুন উইন" autocomplete="off"><button class="btn sm">যোগ</button></form>
   ${c.wins.length?c.wins.slice().reverse().slice(0,8).map(w=>`<div class="row"><div class="tx">${esc(w.t)}<div class="sm mut">${bnDate(dk(new Date(w.at)))}</div></div><button class="ib" data-a="windel" data-id="${w.id}" aria-label="মুছো">${ic('trash',15)}</button></div>`).join(''):empty('trophy','প্রথম রিপ্লাই, প্রথম রিভিউ, প্রথম পেমেন্ট, সব লিখে রাখো। কমিউনিটিতে শেয়ার করার মতো গল্প জমবে।')}</section>
  <section class="card"><div class="ch"><h2><span class="hi">${ic('star',16)}</span>কোর্স থেকে পুরো ফায়দা নেওয়ার নিয়ম</h2></div><ul class="tips">
   <li>প্রতিদিন একই সময়ে ক্লাস। রুটিনের কোর্স ব্লক মিস কোরো না।</li><li>ক্লাস দেখার পরপরই নিজে করে দেখো। প্র্যাকটিস ক্লাসের সময়ের সমান বা বেশি রাখো।</li><li>প্রতিটা লেসন থেকে নিজের ভাষায় ২-৩ লাইনের নোট আর ১টা অ্যাকশন লেখো।</li><li>অ্যাকশনটা ৭ দিনের মধ্যে আসল ক্লায়েন্টের কাজে বা পোর্টফোলিওতে লাগাও।</li><li>আটকে গেলে প্রশ্ন লিখে রাখো, পরের লাইভ ক্লাসে জিজ্ঞেস করো।</li><li>নিজের কাজ কমিউনিটিতে শেয়ার করে ফিডব্যাক নাও।</li><li>প্রতিদিন পিচ পাঠাও। কোর্স শেষ হওয়ার আগেই ক্লায়েন্ট খোঁজা শুরু করো।</li></ul></section>
 </div></div>`}

let qcPid='',tpPid='',gv={c:'',p:'',v:1};
const slug=s=>String(s||'').trim().replace(/\s+/g,'').replace(/[^\wঀ-৿-]/g,'');
function genOut(){const c=slug(gv.c)||'Client',p=slug(gv.p)||'Project',v=Math.max(1,+gv.v||1),root=`${c}_${p}_${dk().slice(0,7)}`;
 return{tree:`${root}/\n├── 01_Footage/\n├── 02_Audio/  (Music · SFX · VO)\n├── 03_Graphics/\n├── 04_Project/\n├── 05_Exports/\n└── 06_Delivery/`,cmd:`mkdir -p "${root}"/{01_Footage,02_Audio/{Music,SFX,VO},03_Graphics,04_Project,05_Exports,06_Delivery}`,file:`${c}_${p}_v${pad(v)}_${dk()}.mp4`}}
let tTab='quote',qv={type:'YouTube 16:9',len:8,cx:'1',rush:false};
const HPM={'YouTube 16:9':1,'Reels / TikTok 9:16':4,'Shorts 9:16':4,'Instagram 4:5':3,'Facebook':1.2,'অ্যাড / কমার্শিয়াল':6,'পডকাস্ট':.3,'ওয়েডিং / ইভেন্ট':2,'অন্যান্য':1};
const CX={'.8':'সহজ','1':'মাঝারি','1.4':'জটিল'};
function quote(){const len=Math.max(.1,+qv.len||1),cx=+qv.cx||1,fin=S.projects.filter(p=>p.stage>=5&&p.est>0&&tracked(p.id)>0);
 const hf=fin.length>=2?Math.min(2,Math.max(.6,sum(fin,p=>tracked(p.id)/60/p.est)/fin.length)):1,same=fin.filter(p=>p.platform===qv.type),avg=same.length?sum(same,p=>tracked(p.id)/60)/same.length:null;
 const hrs=Math.round((Math.max(1,(HPM[qv.type]||1)*len*cx)*hf+1)*2)/2,rate=+S.set.hourly||800,price=Math.max(500,Math.round(hrs*rate*(qv.rush?1.3:1)/500)*500),days=Math.max(1,Math.ceil(hrs/((+S.set.cap||5)*.6)))+(qv.rush?0:1);
 return{hrs,price,days,hf,avg,n:same.length,rate}}
const quoteMsg=q=>`Hi! For a ${qv.len}-minute ${qv.type} edit (${({'.8':'simple','1':'standard','1.4':'complex'})[qv.cx]} level), my quote is BDT ${q.price.toLocaleString('en-IN')}. This includes 2 revision rounds, colour correction, sound mix and export ready for the platform. Delivery: ${q.days} working day${q.days>1?'s':''} after I receive all footage${qv.rush?' (rush delivery)':''}. Shall I get started?`;
function vTools(){if(!qcPid||!P(qcPid))qcPid=(S.projects.find(p=>p.stage>=2&&p.stage<=4)||S.projects[0])?.id||'';if(tpPid&&!P(tpPid))tpPid='';
 const tabs={quote:['কোটেশন','money'],qc:['ডেলিভারি QC','check'],folder:['ফোল্ডার ও নাম','tool'],export:['এক্সপোর্ট প্রিসেট','down'],msg:['মেসেজ টেমপ্লেট','send'],lib:['প্রম্পট ও SOP','book']};
 let body='';
 if(tTab==='quote'){const q=quote();body=`<div class="cols"><section class="card"><div class="ch"><h2><span class="hi">${ic('money',16)}</span>কোটেশন ক্যালকুলেটর</h2></div>
  <div class="fgrid"><label class="f">কাজের ধরন<select data-f="qv" data-k="type">${PLAT.map(x=>`<option${x===qv.type?' selected':''}>${esc(x)}</option>`).join('')}</select></label><label class="f">ফাইনাল ভিডিওর দৈর্ঘ্য (মিনিট)<input type="number" min="0.1" step="0.5" data-f="qv" data-k="len" value="${esc(qv.len)}"></label></div>
  <div style="margin-top:14px" class="f sm" >কাজটা কতটা জটিল?</div><div class="seg" style="margin-top:6px">${Object.entries(CX).map(([k,n])=>`<button data-a="qcx" data-v="${k}" aria-pressed="${k===qv.cx}">${n}</button>`).join('')}</div>
  <label class="chk" style="margin-top:10px"><input type="checkbox" data-f="qv" data-k="rush" ${qv.rush?'checked':''}> জরুরি ডেলিভারি (৩০% বেশি)</label>
  <div class="sm mut" style="margin-top:6px">তোমার ঘণ্টাপ্রতি রেট ${money(q.rate)} · সেটিংস থেকে বদলানো যায়।${q.hf!==1?` আগের প্রজেক্টে এস্টিমেটের ${bn(Math.round(q.hf*100))}% সময় লেগেছে, সেটা হিসাবে ধরা হয়েছে।`:''}${q.avg?` তোমার আগের ${bn(q.n)}টা এই ধরনের কাজে গড়ে ${bn(q.avg.toFixed(1))} ঘণ্টা লেগেছে।`:''}</div></section>
  <section class="card t teal"><div class="th"><span>${ic('target',15)} প্রস্তাবিত কোটেশন</span></div><div class="big">${money(q.price)}</div><div class="sm mut">আনুমানিক ${bn(q.hrs)} ঘণ্টা কাজ · ডেলিভারি ${bn(q.days)} দিনে</div>
  <div class="acts" style="margin-top:18px"><button class="btn pri" data-a="qcopy">${ic('copy',14)} ক্লায়েন্টকে পাঠানোর মেসেজ কপি</button><button class="btn" data-a="qproj">${ic('plus',14)} এই হিসাবে প্রজেক্ট বানাও</button></div>
  <p class="sm mut" style="margin:14px 0 0">${esc(quoteMsg(q))}</p></section></div>`}
 else if(tTab==='qc'){const on=S.qc[qcPid]||[];body=`<section class="card" style="max-width:860px"><div class="ch"><h2><span class="hi">${ic('check',16)}</span>ডেলিভারির আগে QC</h2><span class="chip${qcPid&&on.length===QC.length?' frog':''}">${bn(on.length)}/${bn(QC.length)}</span></div>
  <select data-f="qcpid" aria-label="প্রজেক্ট">${projOpts(qcPid,'— প্রজেক্ট বাছো —')}</select><div class="bar" style="--kc:var(--ok);margin:12px 0 8px"><i style="width:${qcPid?on.length/QC.length*100:0}%"></i></div>
  ${QC.map((q,i)=>`<label class="chk" style="border-bottom:1px solid var(--ln);padding:10px 0"><input type="checkbox" data-f="qci" data-i="${i}" ${on.includes(i)?'checked':''} ${qcPid?'':'disabled'}><span>${q}</span></label>`).join('')}
  ${qcPid&&on.length===QC.length?`<div style="color:var(--ok);font-weight:700;margin-top:12px">সব ঠিক আছে, ডেলিভারির জন্য প্রস্তুত!</div>`:''}</section>`}
 else if(tTab==='folder'){if(!gv.c&&!gv.p){const p=P(qcPid);if(p){gv.c=p.client;gv.p=p.title}}const g=genOut();body=`<section class="card" style="max-width:860px"><div class="ch"><h2><span class="hi">${ic('tool',16)}</span>ফোল্ডার কাঠামো ও ফাইলের নাম</h2></div>
  <div class="fgrid"><label class="f">ক্লায়েন্ট<input data-g="c" value="${esc(gv.c)}"></label><label class="f">প্রজেক্ট<input data-g="p" value="${esc(gv.p)}"></label><label class="f">ভার্সন<input data-g="v" type="number" min="1" value="${gv.v}"></label></div>
  <div class="pre" id="g-tree">${esc(g.tree)}</div><div class="sm mut">Mac-এর Terminal-এ পেস্ট করলে পুরো কাঠামো তৈরি হবে:</div><div class="pre" id="g-cmd">${esc(g.cmd)}</div><div class="sm mut">এক্সপোর্ট ফাইলের নাম:</div><div class="pre" id="g-file">${esc(g.file)}</div>
  <div class="acts"><button class="btn sm" data-a="copyel" data-el="g-cmd">${ic('copy',14)} কমান্ড কপি</button><button class="btn sm" data-a="copyel" data-el="g-file">${ic('copy',14)} ফাইলের নাম কপি</button></div></section>`}
 else if(tTab==='export'){body=`<section class="card"><div class="ch"><h2><span class="hi">${ic('down',16)}</span>এক্সপোর্ট প্রিসেট</h2><span class="sm mut">সাধারণ গাইড, প্ল্যাটফর্ম বদলাতে পারে</span></div><div class="scroll"><table class="stack"><thead><tr><th>প্ল্যাটফর্ম</th><th>রেশিও / সাইজ</th><th>ভিডিও</th><th>অডিও</th></tr></thead><tbody>
  <tr><td>YouTube</td><td>16:9 · 1920×1080 / 3840×2160</td><td>H.264; 1080p ~10–12 Mbps, 4K ~35–45 Mbps</td><td>AAC 48 kHz, ~−14 LUFS</td></tr>
  <tr><td>Reels / TikTok / Shorts</td><td>9:16 · 1080×1920</td><td>H.264, 30 fps, ~8–12 Mbps; নিচের ২০% ও ডান পাশে টেক্সট নয়</td><td>AAC 48 kHz, ~−14 LUFS</td></tr>
  <tr><td>Instagram / Facebook ফিড</td><td>4:5 · 1080×1350</td><td>H.264, ~8 Mbps</td><td>AAC 48 kHz</td></tr>
  <tr><td>LinkedIn / স্কয়ার</td><td>1:1 · 1080×1080</td><td>H.264, ~8 Mbps; সাবটাইটেল বার্ন-ইন</td><td>AAC 48 kHz</td></tr>
  <tr><td>মাস্টার / আর্কাইভ</td><td>সোর্স অনুযায়ী</td><td>ProRes 422 HQ বা DNxHR HQ</td><td>WAV 48 kHz, 24-bit</td></tr></tbody></table></div></section>`}
 else if(tTab==='lib'){body=libHTML()}
 else{const c=ctxOf(P(tpPid));body=`<section class="card"><div class="ch"><h2><span class="hi">${ic('send',16)}</span>ক্লায়েন্ট মেসেজ টেমপ্লেট</h2><select data-f="tplpid" aria-label="প্রজেক্ট" style="width:auto;max-width:100%">${projOpts(tpPid,'— প্রজেক্ট বাছলে নাম বসে যাবে —')}</select></div>
  ${Object.entries(TPL).filter(([k])=>k!=='nudge').map(([k,[n,f]])=>`<div class="tp"><div class="ch" style="margin:0"><b>${n}</b><button class="btn sm" data-a="tplcopy" data-k="${k}">${ic('copy',14)} কপি</button></div><p>${esc(f(c))}</p></div>`).join('')}</section>`}
 return`<div class="pg-h"><div><h1>টুলস</h1><div class="sub">কোটেশন, ডেলিভারির আগের চেক, ফোল্ডার কাঠামো, এক্সপোর্ট সেটিংস, ক্লায়েন্ট মেসেজ আর AI প্রম্পট ও SOP লাইব্রেরি।</div></div></div>
 <div class="seg tabbar" role="tablist">${Object.entries(tabs).map(([k,[n,i]])=>`<button role="tab" data-a="ttab" data-v="${k}" aria-pressed="${k===tTab}">${ic(i,15)} ${n}</button>`).join('')}</div>${body}`}

let rTab='day';
function vReview(){const a0=t0d(),done=S.tasks.filter(k=>k.done&&k.doneAt>=a0),min=sum(todaySes(),x=>x.m),opn=S.tasks.filter(k=>!k.done&&k.q!=='drop'&&k.q!=='inbox'),inb=S.tasks.filter(k=>!k.done&&k.q==='inbox').length,ht=hToday(),td=dk();
 const days=[...Array(7)].map((_,i)=>addD(td,i-6)),w0=ds(days[0]),ws=sesIn(w0),wm=sum(ws,x=>x.m),bs={};ws.forEach(x=>bs[x.s]=(bs[x.s]||0)+x.m);
 const del=S.projects.filter(p=>p.deliveredAt>=w0).length,paid=sum(S.projects.filter(p=>p.paidAt>=w0),p=>p.fee);
 const byDay=days.map(d=>sum(sesIn(ds(d),ds(d)+DAY),x=>x.m)),mx=Math.max(60,...byDay),top=Object.entries(bs).sort((a,b)=>b[1]-a[1]),bmx=top[0]?.[1]||1;
 const fin=S.projects.filter(p=>p.stage>=5&&p.est>0&&tracked(p.id)>0),acc=fin.length?sum(fin,p=>tracked(p.id)/60/p.est)/fin.length:0;
 const cl={};S.projects.filter(p=>p.stage===6).forEach(p=>cl[p.client]=(cl[p.client]||0)+(+p.fee||0));const tot=sum(Object.values(cl),x=>x),bc=Object.entries(cl).sort((a,b)=>b[1]-a[1])[0];
 const rv={};S.projects.forEach(p=>rv[p.client]=(rv[p.client]||0)+(+p.revUsed||0));const rc=Object.entries(rv).sort((a,b)=>b[1]-a[1])[0];
 const adh=days.map(d=>adherence(d).p).filter(x=>x!=null),adAvg=adh.length?sum(adh,x=>x)/adh.length:null,cm=sum(ws.filter(x=>isCourse(x.s)),x=>x.m);
 const wk=dk(new Date(weekStart())),r=S.reviews[wk]||{};
 const tabs=`<div class="seg tabbar" role="tablist"><button role="tab" data-a="rtab" data-v="day" aria-pressed="${rTab==='day'}">${ic('ok',15)} আজকের শাটডাউন ও অভ্যাস</button><button role="tab" data-a="rtab" data-v="week" aria-pressed="${rTab==='week'}">${ic('chart',15)} সাপ্তাহিক রিপোর্ট ও রিভিউ</button><button role="tab" data-a="rtab" data-v="month" aria-pressed="${rTab==='month'}">${ic('book',15)} মাসিক রিপোর্ট</button></div>`;
 const H=`<div class="pg-h"><div><h1>রিভিউ</h1><div class="sub">দিন শেষে ৫ মিনিট, সপ্তাহ শেষে ২০ মিনিট। এই অভ্যাসটাই বাকি সবকিছু ঠিক রাখে।</div></div></div>`+tabs;
 const DAYV=`<div class="cols eq"><section class="card"><div class="ch"><h2><span class="hi">${ic('ok',16)}</span>দিন শেষের শাটডাউন</h2><span class="sm mut">৫ মিনিট</span></div><div class="steps">
  <div class="st"><div><b>আজ যা হলো</b><div class="sm mut">${fm(min)} ফোকাস · ${bn(done.length)}টা কাজ শেষ · রুটিন ${adherence(td).p==null?'—':bn(pct(adherence(td).p))+'%'}</div>${done.map(k=>`<div class="sm">✓ ${esc(k.text)}</div>`).join('')}</div></div>
  <div class="st"><div><b>কালকের টপ ৩ বাছো (Ivy Lee)</b><div class="sm mut">তারা দিয়ে বাছো, সবচেয়ে কঠিনটাকে ফ্রগ বানাও। সকালে অ্যাপ খুললেই এগুলো সামনে থাকবে।</div>${opn.slice(0,8).map(k=>taskRow(k)).join('')||'<div class="sm mut">খোলা কাজ নেই</div>'}</div></div>
  <div class="st"><div><label class="chk"><input type="checkbox" data-f="hab1" data-h="h2" ${ht.includes('h2')?'checked':''}> আজকের প্রজেক্ট ফাইল ব্যাকআপ হয়েছে</label><label class="chk"><input type="checkbox" data-f="hab1" data-h="h3" ${ht.includes('h3')?'checked':''}> সব ক্লায়েন্ট মেসেজের উত্তর দেওয়া হয়েছে</label></div></div>
  <div class="st"><div><b>ইনবক্স</b><div class="sm mut">${inb?`${bn(inb)}টা কাজ সাজানো বাকি · <a href="#tasks">সাজাও</a>`:'ফাঁকা। দারুণ!'}</div></div></div></div>
  <button class="btn pri" data-a="shut" style="width:100%;margin-top:12px">${S.shut[td]?'আজকের শাটডাউন হয়ে গেছে ✓':'দিন শেষ, ল্যাপটপ বন্ধ'}</button></section>
 <section class="card"><div class="ch"><h2><span class="hi">${ic('flame',16)}</span>অভ্যাস</h2><span class="sm mut">শেষ ৭ দিন · স্ট্রিক</span></div>
  <div class="hg"><span></span>${days.map(d=>`<span class="d">${pd(d).toLocaleDateString('bn-BD',{weekday:'narrow'})}</span>`).join('')}<span class="d">স্ট্রিক</span>
  ${S.habits.map(h=>`<span class="sm" style="display:flex;align-items:center;gap:2px"><span style="flex:1">${esc(h.n)}</span><button class="ib" data-a="hdel" data-id="${esc(h.id)}" aria-label="অভ্যাস মুছো" style="width:24px;height:24px">${ic('x',13)}</button></span>${days.map(d=>{const on=(S.hlog[d]||[]).includes(h.id);return`<button class="c${on?' on':''}" data-a="hab" data-h="${esc(h.id)}" data-d="${d}" aria-label="${esc(h.n)} ${d}" aria-pressed="${on}"></button>`}).join('')}<b class="d" style="color:var(--ink)">${bn(hStreak(h.id))}</b>`).join('')}</div>
  <form class="inline" data-form="hab" style="margin-top:12px"><input name="n" placeholder="নতুন অভ্যাস" aria-label="নতুন অভ্যাস"><button class="btn sm">যোগ</button></form></section></div>`;
 return H+(rTab==='day'?DAYV:rTab==='month'?monthHTML():`<div class="cols eq"><section class="card"><div class="ch"><h2><span class="hi">${ic('chart',16)}</span>সাপ্তাহিক রিপোর্ট</h2><span class="sm mut">শেষ ৭ দিন</span></div>
  <div class="kp"><div><b>${fm(wm)}</b><span class="sm mut">মোট ফোকাস</span></div><div><b>${bn(del)}টা</b><span class="sm mut">ডেলিভারি</span></div><div><b>${money(paid)}</b><span class="sm mut">পেমেন্ট এসেছে</span></div><div><b>${wm?money(paid/(wm/60)):'—'}</b><span class="sm mut">প্রতি ঘণ্টায় আয়</span></div><div><b>${adAvg==null?'—':bn(pct(adAvg))+'%'}</b><span class="sm mut">গড় রুটিন মানা</span></div><div><b>${fm(cm)}</b><span class="sm mut">কোর্সে সময়</span></div></div>
  <div class="vb">${days.map((d,i)=>`<div><i style="height:${byDay[i]/mx*100}%" title="${fm(byDay[i])}"></i><span>${pd(d).toLocaleDateString('bn-BD',{weekday:'short'})}</span></div>`).join('')}</div>
  <h3 style="margin-top:18px">কোন কাজে সময় গেল</h3><div class="bars">${top.length?top.map(([k,m])=>`<div class="br"><span>${esc(W(k)[0])}</span><i style="width:${m/bmx*100}%;background:${W(k)[1]}"></i><span class="nw">${fm(m)}</span></div>`).join(''):'<div class="sm mut">এই সপ্তাহে সেশন নেই</div>'}</div>
  <h3 style="margin-top:18px">যা শেখার আছে</h3><ul class="ins">${top[0]?`<li>সবচেয়ে বেশি সময় যায় <b>${esc(W(top[0][0])[0])}</b>-এ। এই কাজে প্রিসেট, টেমপ্লেট বা শর্টকাট শিখলে সবচেয়ে বেশি সময় বাঁচবে।</li>`:''}
  ${fin.length?`<li>শেষ হওয়া প্রজেক্টে এস্টিমেটের <b>${bn(Math.round(acc*100))}%</b> সময় লেগেছে। ${acc>1.15?'এস্টিমেট আর দাম দুটোই বাড়াও।':acc<.85?'তুমি দ্রুত, ডেডলাইন আরেকটু আগে দিতে পারো।':'এস্টিমেট ভালোই মিলছে।'}</li>`:''}
  ${bc&&tot?`<li>৮০/২০: <b>${esc(bc[0])}</b> থেকে মোট আয়ের ${bn(Math.round(bc[1]/tot*100))}% এসেছে। এমন ক্লায়েন্ট আরও খোঁজো।</li>`:''}
  ${rc&&rc[1]>=2?`<li>সবচেয়ে বেশি রিভিশন চায় <b>${esc(rc[0])}</b> (${bn(rc[1])}টা)। পরের বার ব্রিফ আরও পরিষ্কার করে নাও।</li>`:''}
  ${adAvg!=null&&adAvg<.7?'<li>রুটিন ৭০%-এর কম মানা হচ্ছে। রুটিনটা হয়তো বেশি টাইট, কয়েকটা ব্লক ছোট বা বাস্তবসম্মত করো।</li>':''}</ul></section>
 <section class="card"><div class="ch"><h2><span class="hi">${ic('edit',16)}</span>সাপ্তাহিক রিভিউ</h2><span class="sm mut">${bnDate(wk)} থেকে শুরু হওয়া সপ্তাহ</span></div>
  ${[['g','এই সপ্তাহে কী ভালো গেল?'],['w','কোথায় সময় নষ্ট হলো, কেন?'],['c','কোর্স থেকে কী শিখলাম, কোথায় কাজে লাগালাম?'],['n','আগামী সপ্তাহের প্রধান ৩টা লক্ষ্য']].map(([k,q])=>`<label class="f" style="margin-bottom:12px">${q}<textarea data-f="wr" data-wk="${wk}" data-k="${k}">${esc(r[k])}</textarea></label>`).join('')}<div class="sm mut">লেখা নিজে থেকেই সেভ হয়।</div></section></div>`)}

function autoPlan(){const act=S.projects.filter(p=>p.stage<=4).sort((a,b)=>(a.deadline||'9999').localeCompare(b.deadline||'9999')),rank=k=>{const p=P(k.pid);return p&&p.stage<=4?act.indexOf(p):99};
 let picks=S.tasks.filter(k=>!k.done&&k.q==='do').sort((a,b)=>rank(a)-rank(b)).slice(0,3);
 for(const p of act){if(picks.length>=3)break;const st=(p.steps||[]).find(x=>!x.done);if(!st)continue;let k=S.tasks.find(x=>!x.done&&x.sid===st.id);if(!k){k={id:uid(),text:`${p.title}: ${st.t}`,q:'do',pid:p.id,sid:st.id,post:0,created:Date.now()};S.tasks.push(k)}if(!picks.includes(k))picks.push(k)}
 if(picks.length<3)picks=picks.concat(S.tasks.filter(k=>!k.done&&k.q==='plan'&&!picks.includes(k))).slice(0,3);
 S.tasks.forEach(k=>{if(!k.done){k.top=false;k.frog=false}});picks.forEach(k=>{k.top=true;if(k.q==='inbox')k.q='do'});if(picks[0])picks[0].frog=true;
 toast(picks.length?`আজকের টপ ${bn(picks.length)} সাজানো হলো। সবচেয়ে জরুরিটা ফ্রগ।`:'সাজানোর মতো কাজ নেই। আগে প্রজেক্ট বা কাজ যোগ করো।')}
/* ================= v6: areas, goals, content, monthly report, library ================= */
const A_=id=>(S.areas||[]).find(a=>a.id===id);
const sesArea=x=>x.a||P(x.p)?.area||(isCourse(x.s)?'a-course':(x.p?'a-client':''));
const monthStart=()=>{const x=new Date();x.setDate(1);x.setHours(0,0,0,0);return x.getTime()};
const mKey=()=>dk().slice(0,7),wKey=()=>dk(new Date(weekStart()));
let gPer='m';
function goalCur(g){if(!g.src)return+g.cur||0;const from=g.p==='w'?weekStart():monthStart();
 if(g.src==='hours')return Math.floor(sum(sesIn(from).filter(x=>sesArea(x)===g.area),x=>x.m)/60);
 const ch=S.channels.filter(c=>c.area===g.area).map(c=>c.id);return S.posts.filter(p=>ch.includes(p.ch)&&p.st===3&&ds(p.date)>=from&&p.date<=dk()).length}
function vGoals(){const from=gPer==='m'?monthStart():weekStart(),ses=sesIn(from),tot=sum(ses,x=>x.m),byA={};ses.forEach(x=>{const a=sesArea(x)||'none';byA[a]=(byA[a]||0)+x.m});
 const priMin=sum(ses.filter(x=>A_(sesArea(x))?.pri==='p'),x=>x.m),key=gPer==='m'?mKey():wKey(),gs=S.goals.filter(g=>g.p===gPer&&g.k===key),gd=gs.filter(g=>goalCur(g)>=g.target).length;
 const pk=gPer==='m'?(()=>{const d=new Date(monthStart());d.setMonth(d.getMonth()-1);return dk(d).slice(0,7)})():dk(new Date(weekStart()-7*DAY)),prev=S.goals.filter(g=>g.p===gPer&&g.k===pk);
 const per=gPer==='m'?'এই মাসে':'এই সপ্তাহে';
 return`<div class="pg-h"><div><h1>লক্ষ্য ও কাজের ক্ষেত্র</h1><div class="sub">প্রতিটা ক্ষেত্রের ${gPer==='m'?'মাসিক':'সাপ্তাহিক'} লক্ষ্য আর কোন কাজে কত সময় যাচ্ছে। প্রাইমারি কাজ দিনের সেরা সময়ে, সেকেন্ডারি তার পরে।</div></div>
 <div class="acts"><div class="seg" role="group" aria-label="সময়কাল"><button data-a="gper" data-v="m" aria-pressed="${gPer==='m'}">এই মাস</button><button data-a="gper" data-v="w" aria-pressed="${gPer==='w'}">এই সপ্তাহ</button></div>${!gs.length&&prev.length?`<button class="btn" data-a="gcopy">${ic('copy',15)} আগের ${gPer==='m'?'মাসের':'সপ্তাহের'} লক্ষ্য আনো</button>`:''}<button class="btn" data-a="areaedit">${ic('edit',15)} ক্ষেত্র এডিট</button></div></div>
 <div class="kpis">${kpi('মোট ফোকাস',fm(tot),per,Math.min(1,tot/((+S.set.cap||5)*60*(gPer==='m'?26:6))),'var(--clip)','timer')}${kpi('প্রাইমারি কাজে',tot?bn(pct(priMin/tot))+'%':'—','সময়ের ভাগ · লক্ষ্য ৬০%+',tot?priMin/tot:0,'var(--acc)','target')}${kpi('লক্ষ্য পূরণ',`${bn(gd)}/${bn(gs.length)}`,gs.length?'পুরো হওয়া লক্ষ্য':'এখনো লক্ষ্য যোগ করা হয়নি',gs.length?gd/gs.length:0,'var(--ok)','ok')}${kpi('কাজের ক্ষেত্র',bn(S.areas.length)+'টা',`প্রাইমারি ${bn(S.areas.filter(a=>a.pri==='p').length)}টা`,1,'var(--warn)','kanban')}</div>
 ${tot?`<section class="card" style="margin-bottom:16px"><div class="th"><span>${ic('chart',15)} ${per} কোন ক্ষেত্রে সময় গেল</span></div><div class="split" style="height:14px">${S.areas.map(a=>byA[a.id]?`<i style="width:${byA[a.id]/tot*100}%;background:${a.c}" title="${esc(a.n)}"></i>`:'').join('')}${byA.none?`<i style="width:${byA.none/tot*100}%;background:var(--ln2)"></i>`:''}</div><div class="lg">${S.areas.map(a=>`<span><i style="background:${a.c}"></i>${esc(a.n)} · ${fm(byA[a.id]||0)}</span>`).join('')}${byA.none?`<span><i style="background:var(--ln2)"></i>ক্ষেত্র ছাড়া · ${fm(byA.none)}</span>`:''}</div></section>`:''}
 <div class="bento">${S.areas.map(a=>{const ag=gs.filter(g=>g.area===a.id),pj=S.projects.filter(p=>p.area===a.id&&p.stage<=4).length,ch=S.channels.filter(c=>c.area===a.id),posted=S.posts.filter(p=>ch.some(c=>c.id===p.ch)&&p.st===3&&ds(p.date)>=from&&p.date<=dk()).length;
  return`<section class="t s6" style="background:radial-gradient(80% 90% at 100% 0%,${a.c}30,transparent 60%),var(--glass)"><div class="th"><span><i style="width:10px;height:10px;border-radius:3px;background:${a.c};display:inline-block"></i> ${esc(a.n)}</span><button class="chip ${a.pri==='p'?'acc':''}" data-a="apri" data-id="${a.id}" style="border:0;cursor:pointer" title="প্রাইমারি / সেকেন্ডারি বদলাও">${a.pri==='p'?'প্রাইমারি':'সেকেন্ডারি'}</button></div>
  <div class="big">${fm(byA[a.id]||0)}</div><div class="sm mut">${per} ফোকাস${pj?` · ${bn(pj)}টা চলমান প্রজেক্ট`:''}${ch.length?` · ${bn(posted)}টা পোস্ট হয়েছে`:''}</div>
  <div style="margin-top:14px">${ag.map(g=>{const cur=goalCur(g);return`<div class="goal"><div class="gh"><span>${esc(g.t)}${g.src?` <span class="chip blue">${g.src==='hours'?'ঘণ্টা নিজে গোনে':'পোস্ট নিজে গোনে'}</span>`:''}</span><b>${bn(cur)}/${bn(g.target)}</b></div><div class="bar" style="--kc:${cur>=g.target?'var(--ok)':a.c};margin-top:6px"><i style="width:${pct(cur/Math.max(1,g.target))}%"></i></div><div class="acts" style="margin-top:6px">${g.src?'':`<button class="ib" data-a="ginc" data-id="${g.id}" data-d="-1" aria-label="এক কমাও">−</button><button class="btn sm" data-a="ginc" data-id="${g.id}" data-d="1">${ic('plus',13)} ১ যোগ</button>`}<button class="ib" data-a="gdel" data-id="${g.id}" aria-label="লক্ষ্য মুছো" style="margin-left:auto">${ic('trash',14)}</button></div></div>`}).join('')||`<div class="sm mut">${per} কোনো লক্ষ্য নেই। নিচে একটা যোগ করো।</div>`}</div>
  <form class="glf" data-form="goal" data-area="${a.id}"><input name="t" placeholder="${a.id==='a-qafila'?'যেমন: দৈনিক পোস্টার':'নতুন লক্ষ্য'}" aria-label="নতুন লক্ষ্য" required autocomplete="off"><input name="n" type="number" min="1" value="${gPer==='m'?10:3}" aria-label="সংখ্যা"><select name="src" aria-label="কীভাবে গুনবে"><option value="">হাতে গুনব</option>${ch.length?'<option value="posts">পোস্ট নিজে গুনবে</option>':''}<option value="hours">ফোকাস ঘণ্টা নিজে গুনবে</option></select><button class="btn sm">যোগ</button></form></section>`}).join('')}</div>`}

let cWeek=0;
function vContent(){apAuto();const ws=weekStart()+cWeek*7*DAY,d0=dk(new Date(ws)),days=[...Array(7)].map((_,i)=>addD(d0,i)),ms=monthStart();
 const wk=S.posts.filter(p=>days.includes(p.date)),done=wk.filter(p=>p.st===3).length,appr=S.posts.filter(p=>p.st===2).length,mon=S.posts.filter(p=>p.st===3&&ds(p.date)>=ms&&p.date<=dk()).length,tgt=sum(S.channels,c=>c.per);
 const daily=S.channels.filter(c=>c.per>=7),streak=daily.length?Math.min(...daily.map(c=>streakOf(k=>S.posts.some(p=>p.ch===c.id&&p.date===k&&p.st===3)))):0;
 const up=S.posts.filter(p=>p.st<3&&dUntil(p.date)<=3).sort((a,b)=>a.date.localeCompare(b.date));
 return`<div class="pg-h"><div><h1>কনটেন্ট</h1><div class="sub">প্রতিটা পেজ ও চ্যানেলের পোস্ট এক ক্যালেন্ডারে: আইডিয়া → ডিজাইন → অনুমোদন → পোস্ট। ধারাবাহিকতা ভাঙলে আগে থেকে জানাবে।</div></div>
 <div class="acts"><button class="btn" data-a="series">${ic('routine',15)} মাসের সিরিজ বানাও</button><button class="btn pri" data-a="postnew">${ic('plus',16)} নতুন পোস্ট</button></div></div>
 <div class="kpis">${kpi('এই সপ্তাহে পোস্ট',`${bn(done)}/${bn(tgt)}`,`পরিকল্পনায় ${bn(wk.length)}টা`,tgt?done/tgt:0,'var(--ok)','send')}${kpi('দৈনিক ধারাবাহিকতা',bn(streak)+' দিন',daily.length?'দৈনিক চ্যানেলে টানা পোস্ট':'কোনো দৈনিক চ্যানেল নেই',Math.min(1,streak/30),'var(--warn)','flame')}${kpi('অনুমোদন বাকি',bn(appr)+'টা','দেখে সবুজ সংকেত দাও',appr?1:0,'var(--acc)','bell')}${kpi('এই মাসে প্রকাশিত',bn(mon)+'টা','সব চ্যানেল মিলিয়ে',Math.min(1,mon/Math.max(1,tgt*4)),'var(--clip)','chart')}</div>
 <section class="card"><div class="ch"><div class="acts"><button class="ib" data-a="cweek" data-d="-1" aria-label="আগের সপ্তাহ">${ic('arrowl')}</button><b>${bnDate(days[0])} – ${bnDate(days[6])}</b><button class="ib" data-a="cweek" data-d="1" aria-label="পরের সপ্তাহ">${ic('arrowr')}</button>${cWeek?`<button class="btn sm gh" data-a="cweek" data-d="0">এই সপ্তাহ</button>`:''}</div><div class="acts"><span class="lg">${PST.map(([n,c])=>`<span><i style="background:${c};border-radius:50%"></i>${n}</span>`).join('')}</span><button class="btn sm" data-a="chedit">${ic('edit',13)} চ্যানেল</button></div></div>
 ${S.channels.length?`<div class="calw"><div class="cal"><div class="cal-h"><span></span>${days.map(d=>`<span class="${d===dk()?'td':''}">${pd(d).toLocaleDateString('bn-BD',{weekday:'short'})}<b>${bn(pd(d).getDate())}</b></span>`).join('')}</div>
 ${S.channels.map(c=>{const a=A_(c.area),cw=wk.filter(p=>p.ch===c.id),cd=cw.filter(p=>p.st===3).length;return`<div class="cal-r"><div class="cal-c"><b>${esc(c.n)}</b><small>${bn(cd)}/${bn(c.per)} এই সপ্তাহে${a?' · '+esc(a.n):''}</small><span class="bar" style="--kc:${a?.c||'var(--clip)'};margin-top:6px"><i style="width:${pct(cd/Math.max(1,c.per))}%"></i></span></div>
  ${days.map(d=>`<div class="cell${d===dk()?' td':''}">${cw.filter(p=>p.date===d).map(p=>`<button class="pchip" data-a="postopen" data-id="${p.id}" style="--pc:${PST[p.st][1]}" title="${esc(PST[p.st][0])}"><i></i><span>${apMark(p)}${esc(p.title||PT[p.type])}</span></button>`).join('')}<button class="padd" data-a="postnew" data-ch="${c.id}" data-d="${d}" aria-label="${esc(c.n)}, ${d}-এ পোস্ট যোগ">+</button></div>`).join('')}</div>`}).join('')}</div></div>`:empty('send','প্রথমে তোমার পেজ বা চ্যানেল যোগ করো।')}</section>
 ${apCard()}
 <section class="card mt"><div class="ch"><h2><span class="hi">${ic('clock',16)}</span>সামনের ৩ দিনে যা এগোতে হবে</h2></div>
 ${up.length?up.map(p=>{const c=S.channels.find(x=>x.id===p.ch);return`<div class="row"><span class="dot" style="background:${PST[p.st][1]};border-radius:50%"></span><div class="tx"><button class="lt" data-a="postopen" data-id="${p.id}"><b>${esc(p.title||PT[p.type])}</b></button><div class="sm mut">${esc(c?.n||'')} · ${esc(PT[p.type]||'')} · ${dUntil(p.date)<0?`<span style="color:var(--bad)">${bn(-dUntil(p.date))} দিন পেছনে</span>`:dUntil(p.date)===0?'আজ':dUntil(p.date)===1?'কাল':bnDay(p.date)}</div></div><select class="rsel" data-f="pst" data-id="${p.id}" aria-label="অবস্থা">${PST.map(([n],i)=>`<option value="${i}"${i===p.st?' selected':''}>${n}</option>`).join('')}</select></div>`}).join(''):empty('ok','সামনের ৩ দিনে কিছু বাকি নেই।')}</section>`}
function openPost(id,pre={}){const p=id?S.posts.find(x=>x.id===id):null,v=p||{ch:S.channels[0]?.id||'',date:dk(),type:'poster',title:'',st:0,cap:'',link:'',reach:'',eng:'',...pre};
 modal(`<form data-form="post" data-id="${esc(id||'')}"><h2>${p?'পোস্ট':'নতুন পোস্ট'}</h2>
 <label class="f" style="margin-top:12px">বিষয় / শিরোনাম<input name="title" value="${esc(v.title)}" required autofocus placeholder="যেমন: মাকামে ইবরাহিমের ফজিলত"></label>
 <div class="fgrid" style="margin-top:12px"><label class="f">চ্যানেল<select name="ch">${S.channels.map(c=>`<option value="${c.id}"${c.id===v.ch?' selected':''}>${esc(c.n)}</option>`).join('')}</select></label><label class="f">তারিখ<input type="date" name="date" value="${esc(v.date)}" required></label>
 <label class="f">ধরন<select name="type">${Object.entries(PT).map(([k,n])=>`<option value="${k}"${k===v.type?' selected':''}>${n}</option>`).join('')}</select></label><label class="f">অবস্থা<select name="st">${PST.map(([n],i)=>`<option value="${i}"${i===+v.st?' selected':''}>${n}</option>`).join('')}</select></label></div>
 <label class="f" style="margin-top:12px">ক্যাপশন<textarea name="cap" rows="5" placeholder="ক্যাপশন এখানে রাখো। নিচের বাটন দিয়ে Claude-এর জন্য প্রম্পট কপি করতে পারো।">${esc(v.cap)}</textarea></label>
 <div class="fgrid" style="margin-top:12px"><label class="f">পোস্টের সময়<input type="time" name="time" value="${esc(v.time||'')}"></label><label class="f">ছবির লিংক (Google Drive বা সরাসরি ছবি)<input name="img" type="url" value="${esc(v.img||'')}" placeholder="https://drive.google.com/..."></label></div>
 ${apPostBox(p,v)}<input type="hidden" name="apgo" value="">
 <div class="fgrid" style="margin-top:12px"><label class="f">পোস্টের লিংক<input name="link" type="url" value="${esc(v.link)}" placeholder="https://"></label><div class="fgrid" style="gap:10px"><label class="f">রিচ<input name="reach" type="number" min="0" value="${esc(v.reach)}"></label><label class="f">এনগেজমেন্ট<input name="eng" type="number" min="0" value="${esc(v.eng)}"></label></div></div>
 <div class="fbtns"><button class="btn pri" type="submit">সেভ</button><button class="btn" type="button" data-a="postprompt">${ic('copy',15)} ক্যাপশনের প্রম্পট কপি</button>${p?`<button class="btn gh" type="button" data-a="postdel" data-id="${p.id}">${ic('trash',15)} মুছো</button>`:''}</div></form>`)}
function postPrompt(f){const ch=S.channels.find(c=>c.id===f.ch.value),a=A_(ch?.area),t=f.title.value.trim()||'{বিষয়}',ty=PT[f.type.value]||'';
 return`তুমি ${a?a.n:'আমার প্রতিষ্ঠানের'}-এর সোশ্যাল মিডিয়া কনটেন্ট রাইটার।\nপ্ল্যাটফর্ম: ${ch?.n||''}\nধরন: ${ty}\nবিষয়: ${t}\n\nবাংলায় ৩টা ভিন্ন ক্যাপশন লেখো। প্রতিটায়: প্রথম লাইনে মনোযোগ কাড়া হুক, মাঝে ২-৩ লাইনের মূল কথা, শেষে একটা স্পষ্ট CTA।\nধর্মীয় তথ্য বা উদ্ধৃতি থাকলে নির্ভুল রাখো আর সূত্র দাও; নিশ্চিত না হলে উদ্ধৃতি দিয়ো না।\nশেষে ৮টা প্রাসঙ্গিক হ্যাশট্যাগ দাও।${ty==='রিল / শর্টস'||ty==='ভিডিও'?'\nসাথে ৩টা হুক আইডিয়া আর অন-স্ক্রিন টেক্সট দাও।':''}`}
function openSeries(){modal(`<form data-form="series"><h2>মাসের সিরিজ বানাও</h2><p class="sm mut">যেমন Qafila-র ৩০ দিনের পোস্টার। প্রতি লাইনে একটা বিষয় লেখো, প্রতিটা বিষয় আলাদা দিনে বসে যাবে।</p>
 <div class="fgrid" style="margin-top:12px"><label class="f">চ্যানেল<select name="ch">${S.channels.map(c=>`<option value="${c.id}">${esc(c.n)}</option>`).join('')}</select></label><label class="f">ধরন<select name="type">${Object.entries(PT).map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select></label>
 <label class="f">শুরুর তারিখ<input type="date" name="date" value="${dk()}" required></label><label class="f">কত দিন পরপর<select name="gap"><option value="1">প্রতিদিন</option><option value="2">একদিন পরপর</option><option value="3">৩ দিন পরপর</option><option value="7">সপ্তাহে একবার</option></select></label></div>
 <label class="f" style="margin-top:12px">বিষয়গুলো (প্রতি লাইনে একটা)<textarea name="topics" rows="9" required placeholder="মাকামে ইবরাহিমের ফজিলত&#10;তাওয়াফের সুন্নত&#10;জমজমের পানির বরকত"></textarea></label>
 <p class="sm mut">বিষয় নিজে ঠিক করতে না পারলে Claude-কে বলো: “Qafila পেজের জন্য ৩০টা দৈনিক পোস্টারের বিষয় দাও”, তারপর এখানে পেস্ট করো।</p>
 <div class="fbtns"><button class="btn pri">সিরিজ বানাও</button><button class="btn gh" type="button" data-a="close">বাতিল</button></div></form>`)}
const chRow=(c={n:'',area:'',per:3})=>`<div class="chr"><input class="n" value="${esc(c.n)}" placeholder="যেমন: Qafila · Facebook" aria-label="চ্যানেলের নাম" required><select class="a" aria-label="ক্ষেত্র">${S.areas.map(a=>`<option value="${a.id}"${a.id===c.area?' selected':''}>${esc(a.n)}</option>`).join('')}</select><input class="p" type="number" min="1" max="28" value="${c.per}" aria-label="সপ্তাহে কয়টা পোস্ট"><input type="hidden" class="id" value="${esc(c.id||'')}"><button type="button" class="ib" data-a="rrdel" aria-label="মুছো">${ic('trash',16)}</button></div>`;
function openChannels(){modal(`<form data-form="channels"><h2>পেজ ও চ্যানেল</h2><p class="sm mut">নাম, কোন ক্ষেত্রের, আর সপ্তাহে কয়টা পোস্টের লক্ষ্য। দৈনিক হলে ৭ দাও।</p><div class="chh sm mut"><span>নাম</span><span>ক্ষেত্র</span><span>সপ্তাহে</span><span></span></div><div id="chrows">${S.channels.map(chRow).join('')}</div>
 <button type="button" class="btn sm" data-a="chadd">${ic('plus',14)} চ্যানেল যোগ</button><div class="fbtns"><button class="btn pri">সেভ</button><button class="btn gh" type="button" data-a="close">বাতিল</button></div></form>`,true)}
const arRow=(a={n:'',pri:'s',c:'#4b57ff'})=>`<div class="chr ar"><input class="n" value="${esc(a.n)}" placeholder="ক্ষেত্রের নাম" aria-label="ক্ষেত্রের নাম" required><select class="pr" aria-label="গুরুত্ব"><option value="p"${a.pri==='p'?' selected':''}>প্রাইমারি</option><option value="s"${a.pri!=='p'?' selected':''}>সেকেন্ডারি</option></select><input class="c" type="color" value="${esc(a.c)}" aria-label="রং"><input type="hidden" class="id" value="${esc(a.id||'')}"><button type="button" class="ib" data-a="rrdel" aria-label="মুছো">${ic('trash',16)}</button></div>`;
function openAreas(){modal(`<form data-form="areas"><h2>কাজের ক্ষেত্র</h2><p class="sm mut">যে কাজ থেকে আয় আসে বা যার নির্দিষ্ট প্রতিশ্রুতি আছে, সেটা প্রাইমারি। লম্বা সময়ের উন্নতির কাজ সেকেন্ডারি।</p><div id="arrows">${S.areas.map(arRow).join('')}</div>
 <button type="button" class="btn sm" data-a="aradd">${ic('plus',14)} ক্ষেত্র যোগ</button><div class="fbtns"><button class="btn pri">সেভ</button><button class="btn gh" type="button" data-a="close">বাতিল</button></div></form>`,true)}
function monthData(){const ms=monthStart(),ses=sesIn(ms),tot=sum(ses,x=>x.m),byA={};ses.forEach(x=>{const a=sesArea(x)||'none';byA[a]=(byA[a]||0)+x.m});
 const days=[];for(let d=dk(new Date(ms));d<=dk();d=addD(d,1))days.push(d);
 const adh=days.map(d=>adherence(d).p).filter(x=>x!=null),adAvg=adh.length?sum(adh,x=>x)/adh.length:null;
 const rc={};days.forEach(d=>Object.values(S.rreason[d]||{}).forEach(r=>{if(r)rc[r]=(rc[r]||0)+1}));
 const missed=sum(days.filter(d=>d<dk()&&d>=(S.since||'')),d=>blocksFor(d).filter(b=>b.k!=='brk'&&['miss','skip'].includes(bState(d,b))).length);
 const del=S.projects.filter(p=>p.deliveredAt>=ms).length,inc=sum(S.projects.filter(p=>p.paidAt>=ms),p=>p.fee)+sum(C().earn.filter(e=>e.at>=ms),e=>e.amt);
 const wks=Math.max(1,days.length/7),chs=S.channels.map(c=>{const ps=S.posts.filter(p=>p.ch===c.id&&p.st===3&&ds(p.date)>=ms&&p.date<=dk());return{c,n:ps.length,t:Math.round(c.per*wks),reach:sum(ps,p=>p.reach)}});
 const gs=S.goals.filter(g=>g.p==='m'&&g.k===mKey()),pri=sum(ses.filter(x=>A_(sesArea(x))?.pri==='p'),x=>x.m),cm=sum(ses.filter(x=>isCourse(x.s)),x=>x.m);
 return{ms,tot,byA,adAvg,rc,missed,del,inc,chs,gs,pri,cm,days}}
function monthHTML(){const m=monthData(),rcs=Object.entries(m.rc).sort((a,b)=>b[1]-a[1]),rmx=rcs[0]?.[1]||1,mx=Math.max(1,...S.areas.map(a=>m.byA[a.id]||0)),mn=new Date().toLocaleDateString('bn-BD',{month:'long',year:'numeric'});
 return`<div class="kpis">${kpi('মোট ফোকাস',fm(m.tot),`${mn} · প্রাইমারিতে ${m.tot?bn(pct(m.pri/m.tot))+'%':'—'}`,Math.min(1,m.tot/((+S.set.cap||5)*60*26)),'var(--clip)','timer')}${kpi('গড় রুটিন মানা',m.adAvg==null?'—':bn(pct(m.adAvg))+'%',`${bn(m.missed)}টা ব্লক মিস বা বাদ`,m.adAvg||0,'var(--acc)','routine')}${kpi('আয় ও ডেলিভারি',money(m.inc),`${bn(m.del)}টা প্রজেক্ট ডেলিভার্ড`,C().inc?Math.min(1,m.inc/C().inc):0,'var(--ok)','money')}${kpi('প্রকাশিত পোস্ট',bn(sum(m.chs,x=>x.n))+'টা',`লক্ষ্য ছিল ${bn(sum(m.chs,x=>x.t))}টা`,sum(m.chs,x=>x.t)?sum(m.chs,x=>x.n)/sum(m.chs,x=>x.t):0,'var(--warn)','send')}</div>
 <div class="cols eq"><section class="card"><div class="ch"><h2><span class="hi">${ic('chart',16)}</span>কোন ক্ষেত্রে সময় গেল</h2><button class="btn sm pri" data-a="mreport">${ic('copy',14)} পুরো রিপোর্ট কপি</button></div>
  <div class="bars">${S.areas.map(a=>`<div class="br"><span>${esc(a.n)}${a.pri==='p'?' ★':''}</span><i style="width:${(m.byA[a.id]||0)/mx*100}%;background:${a.c}"></i><span class="nw">${fm(m.byA[a.id]||0)}</span></div>`).join('')}</div>
  <h3 style="margin-top:20px">কেন কাজ হলো না</h3>${rcs.length?`<div class="bars">${rcs.map(([k,n])=>`<div class="br"><span>${esc(REASONS[k]||k)}</span><i style="width:${n/rmx*100}%;background:var(--acc)"></i><span class="nw">${bn(n)} বার</span></div>`).join('')}</div><p class="sm" style="margin:10px 0 0;color:var(--ink2)">${({client:'জরুরি ক্লায়েন্টের কাজ বেশি ঢুকছে। রুটিনে প্রতিদিন ১ ঘণ্টা “বাফার” ব্লক রাখো।',sudden:'হঠাৎ আসা কাজ বেশি। দিনে দুবার মেসেজ দেখো, বাকি সময় ফোকাস।',tired:'ক্লান্তি বড় কারণ। ঘুম আর বিরতির সময় ঠিক রাখো, কঠিন কাজ সকালে।',phone:'ফোন বড় বাধা। ফোকাস সেশনে ফোন অন্য ঘরে বা Do Not Disturb-এ রাখো।',tight:'রুটিন বাস্তবের চেয়ে বেশি টাইট। ব্লকগুলো ছোট করো বা সংখ্যা কমাও।',family:'পারিবারিক দায়িত্ব রুটিনে আগে থেকে জায়গা দাও।',other:'“অন্যান্য” কারণ বেশি। পরের মাসে কারণগুলো আরও নির্দিষ্ট করে লেখো।'})[rcs[0][0]]}</p>`:'<p class="sm mut">মিস হওয়া ব্লকে “কেন হলো না” বাছলে এখানে কারণের হিসাব দেখাবে।</p>'}</section>
 <section class="card"><div class="ch"><h2><span class="hi">${ic('send',16)}</span>কনটেন্ট ও লক্ষ্য</h2></div>
  ${m.chs.length?m.chs.map(x=>`<div class="goal"><div class="gh"><span>${esc(x.c.n)}</span><b>${bn(x.n)}/${bn(x.t)}${x.reach?` · রিচ ${bn(x.reach.toLocaleString('en-IN'))}`:''}</b></div><div class="bar" style="--kc:${A_(x.c.area)?.c||'var(--clip)'};margin-top:6px"><i style="width:${pct(x.n/Math.max(1,x.t))}%"></i></div></div>`).join(''):'<p class="sm mut">কোনো চ্যানেল নেই।</p>'}
  <h3 style="margin-top:20px">মাসিক লক্ষ্য</h3>${m.gs.length?m.gs.map(g=>{const cur=goalCur(g);return`<div class="kv"><span>${esc(g.t)} <span class="sm mut">· ${esc(A_(g.area)?.n||'')}</span></span><b style="color:${cur>=g.target?'var(--ok)':'inherit'}">${bn(cur)}/${bn(g.target)}${cur>=g.target?' ✓':''}</b></div>`}).join(''):'<p class="sm mut">এই মাসে কোনো লক্ষ্য নেই। “লক্ষ্য” পেজ থেকে যোগ করো।</p>'}
  <div class="kv" style="margin-top:12px"><span>কোর্সে সময়</span><b>${fm(m.cm)}</b></div></section></div>`}
function monthText(){const m=monthData(),mn=new Date().toLocaleDateString('bn-BD',{month:'long',year:'numeric'}),L=[`Edit Flow মাসিক রিপোর্ট · ${mn}`,'',`মোট ফোকাস: ${fm(m.tot)} (প্রাইমারি কাজে ${m.tot?bn(pct(m.pri/m.tot))+'%':'—'})`,`গড় রুটিন মানা: ${m.adAvg==null?'—':bn(pct(m.adAvg))+'%'} · মিস/বাদ ব্লক: ${bn(m.missed)}টা`,`আয়: ${money(m.inc)} · ডেলিভার্ড প্রজেক্ট: ${bn(m.del)}টা`,`কোর্সে সময়: ${fm(m.cm)}`,'','ক্ষেত্র অনুযায়ী সময়:'];
 S.areas.forEach(a=>L.push(`• ${a.n}${a.pri==='p'?' (প্রাইমারি)':''}: ${fm(m.byA[a.id]||0)}`));L.push('','কনটেন্ট:');m.chs.forEach(x=>L.push(`• ${x.c.n}: ${bn(x.n)}/${bn(x.t)} পোস্ট${x.reach?`, রিচ ${bn(x.reach)}`:''}`));
 const rc=Object.entries(m.rc).sort((a,b)=>b[1]-a[1]);if(rc.length){L.push('','কাজ না হওয়ার কারণ:');rc.forEach(([k,n])=>L.push(`• ${REASONS[k]||k}: ${bn(n)} বার`))}
 if(m.gs.length){L.push('','মাসিক লক্ষ্য:');m.gs.forEach(g=>{const c=goalCur(g);L.push(`• ${g.t} (${A_(g.area)?.n||''}): ${bn(c)}/${bn(g.target)}${c>=g.target?' ✓':''}`)})}
 return L.join('\n')}
let lT='all';
function libHTML(){const L=S.lib.filter(x=>lT==='all'||x.type===lT),TY={prompt:'AI প্রম্পট',sop:'SOP',idea:'আইডিয়া'};
 return`<section class="card"><div class="ch"><div class="seg" role="tablist">${[['all','সব'],['prompt','AI প্রম্পট'],['sop','SOP'],['idea','আইডিয়া']].map(([k,n])=>`<button data-a="ltype" data-v="${k}" aria-pressed="${k===lT}">${n} <span class="mut">${bn(k==='all'?S.lib.length:S.lib.filter(x=>x.type===k).length)}</span></button>`).join('')}</div><div class="acts"><input id="lsearch" placeholder="লাইব্রেরিতে খোঁজো" style="width:220px" aria-label="লাইব্রেরিতে খোঁজো"><button class="btn sm pri" data-a="libnew">${ic('plus',14)} নতুন</button></div></div>
 <div class="libg">${L.map(x=>`<article class="libc" data-q="${esc((x.t+' '+x.b).toLowerCase())}"><div class="th" style="margin-bottom:10px"><span class="chip ${x.type==='prompt'?'blue':x.type==='sop'?'teal':'warn'}">${TY[x.type]}</span>${A_(x.area)?`<span class="sm mut">${esc(A_(x.area).n)}</span>`:''}</div><h3 style="margin-bottom:8px">${esc(x.t)}</h3><p class="sm mut libb">${esc(x.b)}</p><div class="acts"><button class="btn sm" data-a="libcopy" data-id="${x.id}">${ic('copy',13)} কপি</button><button class="btn sm gh" data-a="libedit" data-id="${x.id}">খোলো / এডিট</button></div></article>`).join('')||empty('book','এখানে এখনো কিছু নেই।')}</div>
 <p class="sm mut" style="margin:0">প্রম্পটের {বিষয়} এর মতো অংশ বদলে Claude-কে দাও। যে প্রম্পট ভালো ফল দেয় সেটা এখানে জমিয়ে রাখো, প্রতিবার নতুন করে লিখতে হবে না।</p></section>`}
function openLib(id){const x=id?S.lib.find(y=>y.id===id):null,v=x||{type:'prompt',t:'',b:'',area:''};
 modal(`<form data-form="lib" data-id="${esc(id||'')}"><h2>${x?'লাইব্রেরি':'লাইব্রেরিতে যোগ করো'}</h2><div class="fgrid" style="margin-top:12px"><label class="f">ধরন<select name="type"><option value="prompt"${v.type==='prompt'?' selected':''}>AI প্রম্পট</option><option value="sop"${v.type==='sop'?' selected':''}>SOP (কাজের ধাপ)</option><option value="idea"${v.type==='idea'?' selected':''}>আইডিয়া</option></select></label><label class="f">ক্ষেত্র<select name="area"><option value="">সব ক্ষেত্র</option>${S.areas.map(a=>`<option value="${a.id}"${a.id===v.area?' selected':''}>${esc(a.n)}</option>`).join('')}</select></label></div>
 <label class="f" style="margin-top:12px">শিরোনাম<input name="t" value="${esc(v.t)}" required autofocus></label><label class="f" style="margin-top:12px">লেখা<textarea name="b" rows="10" required>${esc(v.b)}</textarea></label>
 <div class="fbtns"><button class="btn pri">সেভ</button>${x?`<button class="btn" type="button" data-a="libcopy" data-id="${x.id}">${ic('copy',15)} কপি</button><button class="btn gh" type="button" data-a="libdel" data-id="${x.id}">${ic('trash',15)} মুছো</button>`:''}</div></form>`,true)}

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
function pside(p){const st=p.steps||[],sd=st.filter(x=>x.done).length,fb=(p.fb||[]).slice().sort((a,b)=>tcs(a.tc)-tcs(b.tc)),fo=fb.filter(f=>!f.done).length;
 return`<h3 style="display:flex;justify-content:space-between">কাজের ধাপ <span class="sm mut">${bn(sd)}/${bn(st.length)}</span></h3><div class="bar" style="--kc:var(--ok);margin:8px 0 6px"><i style="width:${st.length?sd/st.length*100:0}%"></i></div>
 ${st.map(x=>`<label class="row${x.done?' done':''}" style="cursor:pointer"><input type="checkbox" data-f="pstep" data-pid="${p.id}" data-id="${x.id}" ${x.done?'checked':''}><span class="tx"><span>${esc(x.t)}</span></span><button type="button" class="ib" data-a="pstepdel" data-pid="${p.id}" data-id="${x.id}" aria-label="ধাপ মুছো">${ic('x',13)}</button></label>`).join('')||'<div class="sm mut">এখনো কোনো ধাপ নেই।</div>'}
 <form class="inline" data-form="padd" data-pid="${p.id}" style="margin-top:8px"><input name="t" placeholder="নতুন ধাপ যোগ করো" aria-label="নতুন ধাপ" autocomplete="off"><button class="btn sm">যোগ</button></form>
 ${st.length?'':`<button class="btn sm gh" data-a="pstepauto" data-pid="${p.id}" style="margin-top:6px">${ic('star',14)} প্ল্যাটফর্ম অনুযায়ী ধাপ বানাও</button>`}
 <h3 style="margin-top:22px;display:flex;justify-content:space-between">ক্লায়েন্টের ফিডব্যাক ${fb.length?`<span class="sm mut">${bn(fb.length-fo)}/${bn(fb.length)} শেষ</span>`:''}</h3>
 <p class="sm mut" style="margin:6px 0 8px">ক্লায়েন্টের মেসেজ যেমন আছে পেস্ট করো। টাইমকোড (যেমন 0:15, 1:02:30) ধরে চেকলিস্ট বানিয়ে দেবো।</p>
 <form data-form="pfb" data-pid="${p.id}"><textarea name="t" rows="4" placeholder="0:15 logo ta aro boro koro&#10;1:02 ei part ta kete dao&#10;music ta ektu kom"></textarea><button class="btn sm" style="margin-top:8px">${ic('check',14)} চেকলিস্ট বানাও</button></form>
 ${fb.map(f=>`<label class="row${f.done?' done':''}" style="cursor:pointer"><input type="checkbox" data-f="pfbd" data-pid="${p.id}" data-id="${f.id}" ${f.done?'checked':''}><span class="tx"><span>${f.tc?`<b class="chip blue" style="font-family:var(--fm)">${esc(f.tc)}</b> `:''}${esc(f.t)}</span></span></label>`).join('')}
 ${fb.length?`<div class="acts" style="margin-top:10px"><button type="button" class="btn sm" data-a="fbcopy" data-pid="${p.id}">${ic('copy',14)} “সব ঠিক করেছি” মেসেজ কপি</button><button type="button" class="btn sm gh" data-a="fbclear" data-pid="${p.id}">শেষগুলো মুছো</button></div>`:''}`}
const tcs=t=>{if(!t)return 1e9;return t.split(':').map(Number).reduce((a,b)=>a*60+b,0)};
function parseFb(txt){return txt.split(/\n+/).map(l=>l.trim()).filter(Boolean).map(l=>{const m=l.match(/\b(\d{1,2}:\d{2}(?::\d{2})?)\b/),tc=m?m[1]:'';let t=(m?l.replace(m[0],''):l).replace(/^[\s\-–—•*:,.@)(]+|[\s\-–—:,]+$/g,'').trim();return{id:uid(),tc,t:(t||l).slice(0,300),done:false}})}
function openProj(id,pre={}){const p=id?P(id):null,v=p||{title:'',client:'',platform:PLAT[0],deadline:addD(dk(),7),est:6,fee:0,revUsed:0,revMax:2,stage:0,notes:'',rv:{},...pre},rv=v.rv||{};
 modal(`<div class="pgrid${p?'':' one'}"><form data-form="proj" data-id="${esc(id||'')}"><div class="eyebrow">${p?`${esc(STAGES[p.stage])} · ট্র্যাক করা সময় ${fm(tracked(p.id))}`:'নতুন প্রজেক্ট'}</div><h2>${p?esc(p.title):'নতুন প্রজেক্ট'}</h2>
 <label class="f" style="margin-top:14px">প্রজেক্টের নাম<input name="title" required value="${esc(v.title)}" autofocus></label>
 <div class="fgrid" style="margin-top:12px"><label class="f">কাজের ক্ষেত্র<select name="area">${S.areas.map(a=>`<option value="${a.id}"${a.id===(v.area||'a-client')?' selected':''}>${esc(a.n)}</option>`).join('')}</select></label><label class="f">ক্লায়েন্ট<input name="client" value="${esc(v.client)}"></label><label class="f">প্ল্যাটফর্ম<select name="platform">${PLAT.map(x=>`<option${x===v.platform?' selected':''}>${esc(x)}</option>`).join('')}</select></label>
 <label class="f">ডেডলাইন<input type="date" name="deadline" value="${esc(v.deadline||'')}"></label><label class="f">ধাপ<select name="stage">${STAGES.map((s,i)=>`<option value="${i}"${i===v.stage?' selected':''}>${s}</option>`).join('')}</select></label>
 <label class="f">আনুমানিক সময় (ঘণ্টা)<input type="number" min="0" step="0.5" name="est" value="${esc(v.est)}"></label><label class="f">ফি (৳)<input type="number" min="0" step="100" name="fee" value="${esc(v.fee)}"></label>
 <label class="f">ফ্রি রিভিশন<input type="number" min="0" name="revMax" value="${esc(v.revMax)}"></label><label class="f">রিভিশন হয়েছে<input type="number" min="0" name="revUsed" value="${esc(v.revUsed)}"></label></div>
 <label class="f" style="margin-top:12px">নোট (ক্লায়েন্টের পছন্দ, স্টাইল, রেফারেন্স)<textarea name="notes">${esc(v.notes)}</textarea></label>
 ${p?'':`<label class="chk" style="margin-top:8px"><input type="checkbox" name="auto" ${auto()?'checked':''}> প্ল্যাটফর্ম অনুযায়ী ধাপের চেকলিস্ট আর ফুটেজের ফলো-আপ নিজে থেকে বানাও</label>`}
 ${p&&p.stage>=4?`<h3 style="margin-top:16px">সেলফ-রিভিউ</h3><label class="f" style="margin-top:8px">কী শিখলাম<textarea name="rl">${esc(rv.l)}</textarea></label><label class="f" style="margin-top:8px">কোথায় সময় নষ্ট হলো<textarea name="rs">${esc(rv.s)}</textarea></label><label class="f" style="margin-top:8px">পরের বার কী আলাদা করব<textarea name="rn">${esc(rv.n)}</textarea></label>`:''}
 <div class="fbtns"><button class="btn pri" type="submit">সেভ</button>${p?`<button class="btn" type="button" data-a="pdel" data-id="${p.id}">${ic('trash',16)} মুছো</button>`:''}<button class="btn gh" type="button" data-a="close">বন্ধ</button></div></form>
 ${p?`<aside class="pside" id="pside">${pside(p)}</aside>`:''}</div>`,!!p)}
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
 <h3 style="margin-top:16px">তুমি ও লক্ষ্য</h3><div class="fgrid" style="margin-top:8px"><label class="f">তোমার নাম<input name="name" value="${esc(s.name)}"></label><label class="f">দৈনিক ফোকাস লক্ষ্য (ঘণ্টা)<input type="number" min="1" max="14" step="0.5" name="cap" value="${esc(s.cap)}"></label><label class="f">একসাথে সর্বোচ্চ চলমান প্রজেক্ট (WIP)<input type="number" min="1" max="10" name="wip" value="${esc(s.wip)}"></label><label class="f">বাড়তি রিভিশনের চার্জ (৳)<input type="number" min="0" step="100" name="rate" value="${esc(s.rate)}"></label><label class="f">তোমার ঘণ্টাপ্রতি রেট (কোটেশনের জন্য, ৳)<input type="number" min="100" step="50" name="hourly" value="${esc(s.hourly||800)}"></label></div>
 <label class="chk"><input type="checkbox" name="soft" ${s.soft?'checked':''}> সফট ব্রেক (সময় শেষে টাইমার থামবে না, শুধু জানাবে)</label><label class="chk"><input type="checkbox" name="rnotif" ${s.rnotif?'checked':''}> রুটিনের প্রতিটা ব্লক শুরুর সময় জানাও</label><label class="chk"><input type="checkbox" name="auto" ${auto()?'checked':''}> অটোমেশন: প্রজেক্টের ধাপ বদলালে চেকলিস্ট, অপেক্ষার লিস্ট আর ফলো-আপ নিজে থেকে আপডেট</label>
 <h3 style="margin-top:16px" id="set-course">কোর্স</h3><div class="fgrid" style="margin-top:8px"><label class="f">কোর্সের নাম<input name="cname" value="${esc(c.name)}"></label><label class="f">কার কোর্স<input name="cby" value="${esc(c.by)}"></label><label class="f">শুরুর তারিখ<input type="date" name="cstart" value="${esc(c.start)}"></label><label class="f">সাপ্তাহিক সময়ের লক্ষ্য (ঘণ্টা)<input type="number" min="1" max="60" name="cgoal" value="${esc(c.goal)}"></label><label class="f">আয়ের লক্ষ্য (৳)<input type="number" min="0" step="1000" name="cinc" value="${esc(c.inc)}"></label><label class="f">দৈনিক পিচের লক্ষ্য<input type="number" min="0" max="50" name="cpitch" value="${esc(c.pitch)}"></label></div>
 ${apSettings()}
 <div class="fbtns"><button class="btn pri" type="submit">সেভ</button><button class="btn" type="button" data-a="redit">রুটিন এডিট</button></div></form>
 <h3 style="margin-top:20px">Mac অ্যাপ</h3>${inApp?`<p class="sm mut">মেনু বারে টাইমার, নোটিফিকেশন আর অফলাইন ব্যাকআপ।</p><div class="acts"><button class="btn sm" data-a="perm">মেনু বার ও নোটিফিকেশন চালু করো</button><button class="btn sm" data-a="permman">অনুমতি দেখো</button></div>
  <label class="chk" style="margin-top:10px"><input type="checkbox" data-f="macbk" ${s.macBackup?'checked':''}> প্রতিদিন Mac-এ ব্যাকআপ রাখো (Documents › Edit Flow Backups, শেষ ৩০টা)</label><div class="acts"><button class="btn sm" data-a="bknow">এখনই Mac-এ ব্যাকআপ</button><button class="btn sm gh" data-a="bkrestore">Mac ব্যাকআপ থেকে ফেরত আনো</button></div>${s.lastBackup?`<p class="sm mut">শেষ ব্যাকআপ: ${bnDate(s.lastBackup)}</p>`:''}`
  :INCLAUDE?`<p class="sm mut">Claude ডেস্কটপ অ্যাপে এই পেজ খুলে বাম পাশের “অ্যাপ হিসেবে ইনস্টল” চাপলে নিজের উইন্ডো, Dock আইকন, মেনু বারে টাইমার, নোটিফিকেশন আর Mac-এ অটো ব্যাকআপ পাবে।</p>`:`<p class="sm mut">${STANDALONE_UI()?'অ্যাপ হিসেবে চলছে।':'ব্রাউজার থেকে অ্যাপ হিসেবে ইনস্টল করলে নিজের উইন্ডো আর Dock আইকন পাবে।'} নোটিফিকেশন: ${'Notification' in window?({granted:'চালু',denied:'বন্ধ (ব্রাউজার সেটিংস থেকে চালু করো)',default:'এখনো অনুমতি দাওনি'})[Notification.permission]:'সমর্থিত নয়'}।</p><div class="acts">${STANDALONE_UI()?'':`<button class="btn sm" data-a="install">${ic('down',14)} ইনস্টল করো</button>`}${'Notification' in window&&Notification.permission==='default'?`<button class="btn sm" data-a="wnotif">নোটিফিকেশন চালু করো</button>`:''}</div>`}
 ${INCLAUDE?'':csSettings()}
 <h3 style="margin-top:20px">ডেটা</h3><p class="sm mut">${INCLAUDE?'সব কিছু আগে এই ডিভাইসে সেভ হয়, তাই ইন্টারনেট ছাড়াও কাজ চলে। নেট এলে তোমার Claude অ্যাকাউন্টে সিঙ্ক হয়, যা শুধু তুমি দেখতে পাও।':`${S.set.csync&&AP().url?'সব ডেটা এই ডিভাইসে থাকে, আর অনলাইন সিঙ্ক চালু থাকায় তোমার Google শিটেও জমা থাকে। চাইলে বাড়তি নিরাপত্তার জন্য ব্যাকআপ ফাইলও রাখতে পারো।':'সব ডেটা এই ডিভাইসেই থাকে, কোনো সার্ভারে যায় না। অন্য ডিভাইসে নিতে বা নিরাপদ রাখতে উপরের অনলাইন সিঙ্ক চালু করো, অথবা ব্যাকআপ ফাইল ডাউনলোড করে iCloud Drive-এ রাখো।'}${S.set.lastExport?` শেষ ব্যাকআপ: ${bnDate(S.set.lastExport)}।`:''}`}</p>
 <div class="acts">${INCLAUDE?'':`<button class="btn sm" data-a="dlbk">${ic('down',14)} ব্যাকআপ ফাইল ডাউনলোড</button>`}<button class="btn sm" data-a="impfile">${ic('file',14)} ব্যাকআপ ফাইল থেকে ফেরত আনো</button><input type="file" id="impfile" accept=".json,application/json" data-f="impfile" hidden><button class="btn sm" data-a="export">${ic('copy',14)} JSON কপি</button><button class="btn sm gh" data-a="import">JSON পেস্ট করে ফেরত আনো</button><button class="btn sm gh" data-a="wipe">${ic('trash',14)} সব মুছে নতুন শুরু</button></div>`,true);
 if(sec==='course')setTimeout(()=>$('#set-course')?.scrollIntoView({block:'start'}),60);if(sec==='ap')setTimeout(()=>$('#set-ap')?.scrollIntoView({block:'start'}),60)}
function openOnb(){const c=C();
 modal(`<form data-form="onb"><div class="eyebrow">Edit Flow</div><h2>স্বাগতম! ১ মিনিটে সাজিয়ে নাও</h2><p class="mut" style="margin:6px 0 0">এগুলো পরে সেটিংস থেকে বদলানো যাবে।</p>
 <div class="fgrid" style="margin-top:16px"><label class="f">তোমার নাম<input name="name" value="${esc(S.set.name)}" autofocus></label><label class="f">দৈনিক ফোকাস লক্ষ্য (ঘণ্টা)<input type="number" min="1" max="14" step="0.5" name="cap" value="${esc(S.set.cap)}"></label>
 <label class="f">Skills to Bills কবে শুরু করেছ<input type="date" name="cstart" value="${esc(c.start)}"></label><label class="f">কোর্সে সপ্তাহে কত ঘণ্টা দেবে<input type="number" min="1" max="60" name="cgoal" value="${esc(c.goal)}"></label>
 <label class="f">কোর্স শেষে আয়ের লক্ষ্য (৳)<input type="number" min="0" step="1000" name="cinc" value="${esc(c.inc)}"></label><label class="f">দিনে কয়টা পিচ পাঠাবে<input type="number" min="0" max="50" name="cpitch" value="${esc(c.pitch)}"></label></div>
 <h3 style="margin-top:16px">ছুটির দিন</h3><div class="days" style="margin-top:8px">${WD.map((d,i)=>`<label><input type="checkbox" name="off" value="${i}" ${(S.routine.off||[]).includes(i)?'checked':''}> ${d}</label>`).join('')}</div>
 <p class="sm mut" style="margin-top:12px">একটা ভালো ডিফল্ট রুটিন সেট করা আছে: সকালে ডিপ ওয়ার্ক, দিনে দুইবার মেসেজ, বিকেলে আউটরিচ, রাতে কোর্স। পরে “রুটিন” সেকশন থেকে বদলাতে পারবে।</p>
 
 <div class="fbtns"><button class="btn pri" type="submit">শুরু করি</button></div></form>`)}
let qType='task';
function openQuick(t){qType=t||qType;const T={task:['কাজ','কী করতে হবে?'],proj:['প্রজেক্ট','প্রজেক্টের নাম'],wait:['অপেক্ষা','কী আসার কথা?'],post:['কনটেন্ট পোস্ট','পোস্টের বিষয়'],q:['কোর্সের প্রশ্ন','কোথায় আটকে আছ?'],win:['উইন','আজকের সাফল্য']};
 modal(`<form data-form="qadd"><h2>দ্রুত যোগ করো</h2><div class="seg" role="group" aria-label="কী যোগ করবে" style="margin:12px 0">${Object.entries(T).map(([k,v])=>`<button type="button" data-a="qtype" data-t="${k}" aria-pressed="${k===qType}">${v[0]}</button>`).join('')}</div>
 <input name="t" placeholder="${T[qType][1]}" aria-label="${T[qType][1]}" autocomplete="off" required autofocus>${qType==='wait'?'<input name="who" placeholder="কার কাছ থেকে" aria-label="কার কাছ থেকে" style="margin-top:8px">':''}
 <div class="fbtns"><button class="btn pri" type="submit">যোগ করো</button><button class="btn gh" type="button" data-a="close">বাতিল</button></div><p class="sm mut">যেকোনো জায়গা থেকে <kbd>N</kbd> চাপলে এটা খোলে।</p></form>`)}
function openKeys(){modal(`<h2>কিবোর্ড শর্টকাট</h2><table style="margin-top:12px"><tbody>${[['⌘K / Ctrl K','খোঁজো বা কমান্ড দাও'],['N','দ্রুত যোগ করো'],['Space','ফোকাস টাইমার শুরু / থামাও'],['১–৯, ০','সেকশন বদলাও'],['Z','জেন মোড'],['?','এই তালিকা'],['Esc','বন্ধ করো']].map(([k,v])=>`<tr><td><kbd>${k}</kbd></td><td>${v}</td></tr>`).join('')}</tbody></table><p class="sm mut">Mac অ্যাপে ⌘N নতুন কাজ, ⌘1–⌘8 সেকশন, ⌘⇧F টাইমার।</p><div class="fbtns"><button class="btn" data-a="close">ঠিক আছে</button></div>`)}
function openZen(){const z=$('#zen'),t=S.timer,p=P(t.pid);z.innerHTML=`<div><div style="opacity:.7">${esc(W(t.sg)[0])}${p?' · '+esc(p.title):''} · ${esc(M[t.m]?.n)}</div><div class="tc" id="ztc"></div><div class="acts" style="justify-content:center"><button class="btn pri" data-a="tgo">${ic(t.run?'pause':'play',16)} ${t.run?'থামাও':'শুরু'}</button><button class="btn" data-a="tfin">${ic('ok',16)} সেশন শেষ</button><button class="btn" data-a="zclose">বের হও (Esc)</button></div></div>`;z.hidden=false;document.documentElement.requestFullscreen?.().catch(()=>{});tick()}
function closeZen(){$('#zen').hidden=true;if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{})}

/* ================= command palette ================= */
let cmdSel=0,cmdList=[];
function cmdItems(){const it=[],A=(g,l,i,run,k,sub)=>it.push({g,l,i,run,k,sub});
 VIEWS.forEach(([id,n,i],x)=>A('যাও',n,i,()=>go(id),String(x+1)));
 A('কাজ',S.timer.run?'টাইমার থামাও':'ফোকাস টাইমার শুরু করো','play',tgo,'Space');A('কাজ','নতুন কাজ যোগ করো','plus',()=>openQuick('task'),'N');A('কাজ','নতুন প্রজেক্ট','kanban',()=>openProj());
 A('কাজ','কোর্স: ক্লাস দেখা শুরু','course',()=>startFocus({sg:'cwatch',m:'p50',pid:''}));A('কাজ','কোর্স: প্র্যাকটিস শুরু','course',()=>startFocus({sg:'cprac',m:'p50',pid:''}));
 A('কাজ','জেন মোড (ফুলস্ক্রিন টাইমার)','expand',openZen,'Z');A('কাজ','রুটিন এডিট','routine',openRoutine);A('কাজ','আজকের পিচ +১','send',()=>{outDay(dk()).p++;persist();render();toast('পিচ যোগ হলো')});
 A('কাজ','নতুন কনটেন্ট পোস্ট','send',()=>openPost());A('কাজ','মাসিক রিপোর্ট','book',()=>{rTab='month';go('review')});A('কাজ','প্রম্পট ও SOP লাইব্রেরি','book',()=>{tTab='lib';go('tools')});A('কাজ','সেটিংস ও ডেটা','gear',()=>openSettings());A('কাজ','কিবোর্ড শর্টকাট','key',openKeys,'?');
 S.projects.forEach(p=>A('প্রজেক্ট',p.title,'kanban',()=>{go('projects');openProj(p.id)},'',`${p.client} · ${STAGES[p.stage]}`));
 S.tasks.filter(k=>!k.done).forEach(k=>A('কাজের লিস্ট',k.text,'check',()=>go('tasks'),'',QN[k.q]?.[0]||'ইনবক্স'));
 (S.lib||[]).forEach(x=>A('লাইব্রেরি',x.t,'book',()=>openLib(x.id),'',{prompt:'AI প্রম্পট',sop:'SOP',idea:'আইডিয়া'}[x.type]));
 (S.posts||[]).filter(p=>p.st<3).forEach(p=>A('কনটেন্ট',p.title||PT[p.type],'send',()=>{go('content');openPost(p.id)},'',`${bnDate(p.date)} · ${PST[p.st][0]}`));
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
const VIEWS=[['today','আজ','home',vToday,'প্রতিদিন'],['routine','রুটিন','routine',vRoutine,'প্রতিদিন'],['focus','ফোকাস','timer',vFocus,'প্রতিদিন'],['projects','প্রজেক্ট','kanban',vProjects,'ক্লায়েন্টের কাজ'],['content','কনটেন্ট','send',vContent,'ক্লায়েন্টের কাজ'],['tasks','কাজ','check',vTasks,'ক্লায়েন্টের কাজ'],['adm','ভর্তি','inbox',vAdm,'আল হিকমাহ'],['goals','লক্ষ্য','target',vGoals,'গ্রোথ'],['course','কোর্স','course',vCourse,'গ্রোথ'],['review','রিভিউ','chart',vReview,'গ্রোথ'],['tools','টুলস','tool',vTools,'রিসোর্স']];
let cur='today',lastView='';
const go=id=>{if(location.hash!=='#'+id)location.hash=id;else route()};
function route(){const h=location.hash.slice(1);cur=VIEWS.some(v=>v[0]===h)?h:'today';render()}
function nav(){const b={today:AL.filter(a=>a.l!=='info').length,tasks:S.tasks.filter(k=>!k.done&&k.q==='inbox').length,course:dueRev().length};
 $('#nav').innerHTML=VIEWS.map(([id,n,i],x)=>`<a href="#${id}" class="np"${id===cur?' aria-current="page"':''} title="${n} · ${x+1}">${ic(i,17)}<span>${n}</span>${b[id]?`<em class="${id==='today'?'u':''}">${bn(b[id])}</em>`:''}</a>`).join('');
 const nm=(S.set.name||'').trim();$('#av').textContent=nm?[...nm][0]:'E';
 const mob=['today','routine','focus','content'];$('#bnav').innerHTML=mob.map(id=>{const v=VIEWS.find(x=>x[0]===id);return`<a href="#${id}"${id===cur?' aria-current="page"':''}>${ic(v[2],22)}<span>${v[1]}</span>${b[id]?`<em>${bn(b[id])}</em>`:''}</a>`}).join('')+`<button data-a="more"${mob.includes(cur)?'':' aria-current="page"'}>${ic('more',22)}<span>আরো</span></button>`}
const ro=new ResizeObserver(()=>drawDay());
function render(){AL=alerts();const v=VIEWS.find(x=>x[0]===cur),el=$('#view');el.innerHTML=v[3]();
 if(lastView!==cur){el.classList.remove('vin');void el.offsetWidth;el.classList.add('vin');scrollTo(0,0);lastView=cur;baseTitle=v[1]==='আজ'?'Edit Flow':`${v[1]} · Edit Flow`;document.title=baseTitle}
 ro.disconnect();const f=$('#dayfig');if(f){ro.observe(f);drawDay()}
 for(const c of $$('.stack td')){let i=0,q=c;while(q=q.previousElementSibling)i++;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}
 if(cur==='projects'&&pq){const q=pq.trim().toLowerCase();$$('.pc').forEach(c=>c.hidden=!!q&&!c.dataset.q.includes(q))}
 nav();badge();tick()}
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
 case 'rrdel':b.closest('.rr,.chr').remove();return;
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
 case 'gper':gPer=b.dataset.v;render();return;
 case 'areaedit':openAreas();return;
 case 'aradd':$('#arrows').insertAdjacentHTML('beforeend',arRow());return;
 case 'apri':{const a=A_(id);a.pri=a.pri==='p'?'s':'p';break}
 case 'ginc':{const g=S.goals.find(x=>x.id===id);g.cur=Math.max(0,(+g.cur||0)+(+b.dataset.d));if(g.cur===g.target&&+b.dataset.d>0)toast('লক্ষ্য পূরণ হয়েছে! দারুণ।');break}
 case 'gdel':snap();S.goals=S.goals.filter(x=>x.id!==id);persist();render();undoToast('লক্ষ্য মুছে ফেলা হয়েছে');return;
 case 'gcopy':{const key=gPer==='m'?mKey():wKey(),pk=gPer==='m'?(()=>{const d=new Date(monthStart());d.setMonth(d.getMonth()-1);return dk(d).slice(0,7)})():dk(new Date(weekStart()-7*DAY));S.goals.filter(g=>g.p===gPer&&g.k===pk).forEach(g=>S.goals.push({...g,id:uid(),k:key,cur:0}));toast('আগের লক্ষ্যগুলো আনা হলো');break}
 case 'cweek':cWeek=+b.dataset.d===0?0:cWeek+(+b.dataset.d);render();return;
 case 'chedit':openChannels();return;
 case 'apgo':{const f=b.closest('form');if(f){f.apgo.value=b.dataset.v;f.requestSubmit()}return}
 case 'apsync':apSync(true);return;
 case 'admsrc':admSrc=+b.dataset.v;admLoad(false);render();return;
 case 'admflt':admFlt=b.dataset.v;render();return;
 case 'admload':admLoad(true);return;
 case 'admv':admMark(id,'v');return;
 case 'admc':admMark(id,'c');return;
 case 'admopen':admOpen(id);return;
 case 'apstats':apStats(true);return;
 case 'csnow':csWait=false;csPull(true);return;
 case 'csrestore':csRestoreList();return;
 case 'csrs':csRestore(id);return;
 case 'cskeepr':csChoose(true);return;
 case 'cskeepl':csChoose(false);return;
 case 'aprun':apRun();return;
 case 'aptest':apTest(b.closest('form'));return;
 case 'apretry':{const p=S.posts.find(x=>x.id===id);if(p)apSend(p,true);return}
 case 'apset':close();openSettings('ap');return;
 case 'chadd':$('#chrows').insertAdjacentHTML('beforeend',chRow({n:'',area:S.areas[0]?.id,per:3}));$('#chrows .chr:last-child .n').focus();return;
 case 'series':if(!S.channels.length){toast('আগে একটা চ্যানেল যোগ করো');openChannels();return}openSeries();return;
 case 'postnew':if(!S.channels.length){toast('আগে একটা চ্যানেল যোগ করো');openChannels();return}openPost(null,{ch:b.dataset.ch||S.channels[0].id,date:b.dataset.d||dk()});return;
 case 'postopen':openPost(id);return;
 case 'postprompt':{const f=b.closest('form');copy(postPrompt(f));return}
 case 'postdel':snap();apForget(S.posts.find(x=>x.id===id));S.posts=S.posts.filter(x=>x.id!==id);close();persist();render();undoToast('পোস্ট মুছে ফেলা হয়েছে');return;
 case 'mreport':copy(monthText());return;
 case 'ltype':lT=b.dataset.v;render();return;
 case 'libnew':openLib();return;case 'libedit':openLib(id);return;
 case 'libcopy':{const x=S.lib.find(y=>y.id===id);copy(x.b);return}
 case 'libdel':snap();S.lib=S.lib.filter(x=>x.id!==id);close();persist();render();undoToast('মুছে ফেলা হয়েছে');return;
 case 'pview':S.set.pview=b.dataset.v;break;
 case 'ptab':pTab=b.dataset.v;render();return;
 case 'ttab':tTab=b.dataset.v;render();return;
 case 'rtab':rTab=b.dataset.v;render();return;
 case 'qcx':qv.cx=b.dataset.v;render();return;
 case 'qcopy':copy(quoteMsg(quote()));return;
 case 'qproj':{const q=quote();openProj(null,{platform:qv.type,est:q.hrs,fee:q.price,deadline:addD(dk(),q.days)});return}
 case 'autoplan':autoPlan();break;
 case 'pstepdel':{const p=P(b.dataset.pid);p.steps=(p.steps||[]).filter(x=>x.id!==id);persist();$('#pside').innerHTML=pside(p);render();return}
 case 'pstepauto':{const p=P(b.dataset.pid);p.steps=mkSteps(p.platform);persist();$('#pside').innerHTML=pside(p);render();return}
 case 'fbcopy':{const p=P(b.dataset.pid),fb=(p.fb||[]).slice().sort((a,b)=>tcs(a.tc)-tcs(b.tc));copy(`Hi ${p.client||'there'}, all your notes for "${p.title}" are done:\n${fb.map(f=>`✓ ${f.tc?f.tc+' – ':''}${f.t}`).join('\n')}\nThe new version is ready. Let me know if anything else needs a tweak!`);return}
 case 'fbclear':{const p=P(b.dataset.pid);p.fb=(p.fb||[]).filter(f=>!f.done);persist();$('#pside').innerHTML=pside(p);render();return}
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

document.addEventListener('change',e=>{const t=e.target,f=t.dataset.f;if(t.dataset.pg){t.dataset.touched='1';return}
 if(t.name==='ch'&&t.form?.dataset.form==='post'&&t.form.page&&!t.form.page.dataset.touched){const c=S.channels.find(c=>c.id===t.value),want=c&&c.area==='a-hikmah'?'Al Hikmah Academy':'';if([...t.form.page.options].some(o=>o.value===want))t.form.page.value=want;return}
 if(!f)return;const id=t.dataset.id,k=S.tasks.find(x=>x.id===id);
 switch(f){
 case 'tdone':k.done=t.checked;k.doneAt=t.checked?Date.now():0;if(k.sid){const p=P(k.pid),x=p?.steps?.find(y=>y.id===k.sid);if(x)x.done=t.checked}if(t.checked&&k.frog)toast('ফ্রগ শেষ! বাকি দিনটা এখন সহজ।');break;
 case 'tpid':S.timer.pid=t.value;break;
 case 'tarea':S.timer.area=t.value;break;
 case 'rreason':{const l=S.rreason[dk()]||(S.rreason[dk()]={});if(t.value)l[id]=t.value;else delete l[id];persist();toast(t.value?'কারণ লিখে রাখা হলো। মাসিক রিপোর্টে দেখাবে।':'কারণ সরানো হলো');return}
 case 'pst':{const p=S.posts.find(x=>x.id===id);if(p){p.st=+t.value;if(p.st===3)toast('পোস্ট হয়েছে! ধারাবাহিকতা বজায় থাকল।')}break}
 case 'pstage':{const p=P(id);if(p)setStage(p,+t.value);break}
 case 'pstep':{const p=P(t.dataset.pid),x=p?.steps?.find(y=>y.id===id);if(x){x.done=t.checked;persist();const ps=$('#pside');if(ps)ps.innerHTML=pside(p);render()}return}
 case 'pfbd':{const p=P(t.dataset.pid),x=p?.fb?.find(y=>y.id===id);if(x){x.done=t.checked;persist();const ps=$('#pside');if(ps)ps.innerHTML=pside(p);render()}return}
 case 'qv':{const kk=t.dataset.k;qv[kk]=t.type==='checkbox'?t.checked:t.value;render();return}case 'tsg':S.timer.sg=t.value;break;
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
 case 'csync':S.set.csync=t.checked;persist();if(t.checked){csWait=false;toast('অনলাইন সিঙ্ক চালু হচ্ছে…');setTimeout(()=>csPull(true),300)}else status();return;
 default:return}
 persist();render()});
document.addEventListener('input',e=>{const t=e.target;
 if(t.dataset.g){gv[t.dataset.g]=t.value;const g=genOut();$('#g-tree').textContent=g.tree;$('#g-cmd').textContent=g.cmd;$('#g-file').textContent=g.file}
 if(t.id==='lsearch'){const q=t.value.trim().toLowerCase();$$('.libc').forEach(c=>c.hidden=!!q&&!c.dataset.q.includes(q))}
 if(t.id==='admq'){admQ=t.value;const q=admQ.trim().toLowerCase();$$('.admr').forEach(c=>c.hidden=!!q&&!c.dataset.q.includes(q))}
 if(t.id==='psearch'){pq=t.value;const q=pq.trim().toLowerCase();$$('.pc').forEach(c=>c.hidden=!!q&&!c.dataset.q.includes(q))}});
document.addEventListener('toggle',e=>{const d=e.target;if(d.dataset?.mod){const m=C().modules.find(x=>x.id===d.dataset.mod);if(m&&m.open!==d.open){m.open=d.open;S.updatedAt=Date.now();dirty=true;saveLocal()}}},true);

document.addEventListener('submit',e=>{const f=e.target,k=f.dataset.form;if(!k)return;e.preventDefault();const d=new FormData(f),c=C(),str=n=>String(d.get(n)||'').trim(),lines=n=>str(n).split('\n').map(s=>s.replace(/^[-*•\d.)\s]+/,'').trim()).filter(Boolean);
 if(k==='cap'){const t=str('t');if(!t)return;S.tasks.push({id:uid(),text:t.slice(0,200),q:'inbox',post:0,created:Date.now()});f.reset();toast('ইনবক্সে রাখা হলো')}
 else if(k==='wait'){const w=str('what');if(!w)return;S.waiting.push({id:uid(),what:w.slice(0,160),who:str('who').slice(0,80),since:Date.now()});f.reset()}
 else if(k==='hab'){const n=str('n');if(!n)return;S.habits.push({id:'h'+uid(),n:n.slice(0,60)});f.reset()}
 else if(k==='proj'){const id=f.dataset.id,p=id?P(id):{id:uid(),created:Date.now(),stage:0,stageAt:Date.now(),revUsed:0};
  Object.assign(p,{area:String(d.get('area')||'a-client'),title:str('title').slice(0,120),client:str('client').slice(0,80),platform:String(d.get('platform')),deadline:str('deadline'),est:Math.max(0,+d.get('est')||0),fee:Math.max(0,+d.get('fee')||0),revMax:Math.max(0,+d.get('revMax')||0),notes:String(d.get('notes')||'').slice(0,3000)});
  const ns=+d.get('stage'),ru=Math.max(0,+d.get('revUsed')||0);if(!id){p.stage=ns;p.revUsed=ru;S.projects.push(p);if(ns>=5)p.deliveredAt=Date.now();if(ns===6)p.paidAt=Date.now();if(d.has('auto')){p.steps=mkSteps(p.platform);if(ns===0)S.waiting.push({id:'af-'+p.id,what:`ফুটেজ: ${p.title}`,who:p.client,since:Date.now(),pid:p.id})}toast(d.has('auto')?`প্রজেক্ট যোগ হলো · ${bn((p.steps||[]).length)}টা ধাপ${ns===0?' আর ফুটেজের ফলো-আপ':''} তৈরি`:'প্রজেক্ট যোগ হলো')}else{const old=+p.revUsed||0;setStage(p,ns);if(ru!==old)p.revUsed=ru}
  if(d.has('rl'))p.rv={l:String(d.get('rl')),s:String(d.get('rs')),n:String(d.get('rn'))};close()}
 else if(k==='padd'){const p=P(f.dataset.pid),t=str('t');if(!p||!t)return;(p.steps||(p.steps=[])).push({id:uid(),t:t.slice(0,160),done:false});persist();$('#pside').innerHTML=pside(p);render();setTimeout(()=>$('#pside [name=t]')?.focus(),30);return}
 else if(k==='pfb'){const p=P(f.dataset.pid),items=parseFb(String(d.get('t')||''));if(!p||!items.length)return;(p.fb||(p.fb=[])).push(...items);persist();$('#pside').innerHTML=pside(p);render();toast(`${bn(items.length)}টা ফিডব্যাক চেকলিস্টে যোগ হলো`);return}
 else if(k==='goal'){const t=str('t');if(!t)return;S.goals.push({id:uid(),area:f.dataset.area,t:t.slice(0,120),target:Math.max(1,+d.get('n')||1),cur:0,src:String(d.get('src')||''),p:gPer,k:gPer==='m'?mKey():wKey()});toast('লক্ষ্য যোগ হলো')}
 else if(k==='post'){const id=f.dataset.id,p=id?S.posts.find(x=>x.id===id):{id:uid(),created:Date.now()};Object.assign(p,{title:str('title').slice(0,160),ch:String(d.get('ch')),date:str('date')||dk(),type:String(d.get('type')),st:+d.get('st')||0,cap:String(d.get('cap')||'').slice(0,5000),link:str('link').slice(0,500),reach:Math.max(0,+d.get('reach')||0),eng:Math.max(0,+d.get('eng')||0),img:str('img').slice(0,500),time:str('time').slice(0,5)});if(d.has('page'))p.page=String(d.get('page')||'').slice(0,120);if(!id)S.posts.push(p);close();const apgo=str('apgo');if(apgo)setTimeout(()=>apSend(p,apgo==='1'),0);else toast(id?'সেভ হয়েছে':'পোস্ট ক্যালেন্ডারে যোগ হলো')}
 else if(k==='series'){const ts=lines('topics');if(!ts.length)return;const gap=Math.max(1,+d.get('gap')||1);let dd=str('date')||dk();ts.forEach(t=>{S.posts.push({id:uid(),title:t.slice(0,160),ch:String(d.get('ch')),date:dd,type:String(d.get('type')),st:0,cap:'',link:'',reach:0,eng:0,created:Date.now()});dd=addD(dd,gap)});close();toast(`${bn(ts.length)}টা পোস্ট ক্যালেন্ডারে বসানো হলো`)}
 else if(k==='channels'){const rows=$$('#chrows .chr').map(r=>({id:$('.id',r).value||'c-'+uid(),n:$('.n',r).value.trim().slice(0,60),area:$('.a',r).value,per:Math.max(1,Math.min(28,+$('.p',r).value||1))})).filter(c=>c.n);S.channels=rows;close();toast('চ্যানেল সেভ হয়েছে')}
 else if(k==='areas'){const rows=$$('#arrows .chr').map(r=>({id:$('.id',r).value||'a-'+uid(),n:$('.n',r).value.trim().slice(0,60),pri:$('.pr',r).value,c:$('.c',r).value||'#4b57ff'})).filter(a=>a.n);if(!rows.length){toast('অন্তত একটা ক্ষেত্র রাখো');return}S.areas=rows;close();toast('ক্ষেত্র সেভ হয়েছে')}
 else if(k==='lib'){const id=f.dataset.id,x=id?S.lib.find(y=>y.id===id):{id:uid()};Object.assign(x,{type:String(d.get('type')),area:String(d.get('area')||''),t:str('t').slice(0,120),b:String(d.get('b')||'').slice(0,8000)});if(!id)S.lib.push(x);close();toast('লাইব্রেরিতে সেভ হয়েছে')}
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
 else if(k==='settings'){const s=S.set;s.name=str('name').slice(0,40);s.cap=Math.max(1,+d.get('cap')||5);s.wip=Math.max(1,+d.get('wip')||3);s.rate=Math.max(0,+d.get('rate')||0);s.soft=d.has('soft');s.rnotif=d.has('rnotif');s.auto=d.has('auto');s.hourly=Math.max(100,+d.get('hourly')||800);if(d.has('apch')){const a=AP(),sid=str('apsheet'),m=sid.match(/\/d\/([\w-]{20,})/);a.ch=String(d.get('apch'));a.sheet=(m?m[1]:sid)||AP_SHEET;a.url=str('apurl').slice(0,300);a.key=str('apkey').slice(0,100);a.try=0}
  c.name=str('cname').slice(0,60)||'Skills to Bills';c.by=str('cby').slice(0,60);c.start=str('cstart')||c.start;c.goal=Math.max(1,+d.get('cgoal')||6);c.inc=Math.max(0,+d.get('cinc')||0);c.pitch=Math.max(0,+d.get('cpitch')||0);close();toast('সেভ হয়েছে')}
 else if(k==='onb'){
  S.onb=true;S.set.name=str('name').slice(0,40);S.set.cap=Math.max(1,+d.get('cap')||5);S.routine.off=d.getAll('off').map(Number);
  C().start=str('cstart')||dk();C().goal=Math.max(1,+d.get('cgoal')||6);C().inc=Math.max(0,+d.get('cinc')||0);C().pitch=Math.max(0,+d.get('cpitch')||0);close();toast('সব প্রস্তুত! প্রথম প্রজেক্ট বা কাজ যোগ করো।')}
 else if(k==='qadd'){const t=str('t');if(!t)return;
  if(qType==='task'){S.tasks.push({id:uid(),text:t.slice(0,200),q:'inbox',post:0,created:Date.now()});toast('ইনবক্সে রাখা হলো')}
  else if(qType==='wait'){S.waiting.push({id:uid(),what:t.slice(0,160),who:str('who').slice(0,80),since:Date.now()});toast('অপেক্ষার লিস্টে রাখা হলো')}
  else if(qType==='q'){c.qs.push({id:uid(),q:t.slice(0,300),done:false,at:Date.now()});toast('প্রশ্নের খাতায় রাখা হলো')}
  else if(qType==='win'){c.wins.push({id:uid(),t:t.slice(0,200),at:Date.now()});toast('উইন জার্নালে রাখা হলো')}
  else if(qType==='proj'){close();openProj();$('#md [name=title]').value=t;return}
  else if(qType==='post'){close();openPost(null,{title:t});return}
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
 else if(/^[0-9]$/.test(e.key)){const v=VIEWS[e.key==='0'?9:+e.key-1];if(v)go(v[0])}});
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
if(demoStripped){dirty=true;saveLocal()}
route();status();setInterval(tick,1000);
if(!S.onb)setTimeout(openOnb,300);else if(demoStripped)setTimeout(()=>toast('নমুনা ডেটা সরিয়ে দেওয়া হয়েছে। এখন শুধু তোমার নিজের ডেটা আছে।'),600);
connect().catch(()=>status());initDesk().catch(()=>{});
/* ================= auto-post: Google Sheet ⇄ Facebook + Instagram =================
   শিটের ভেতরের Apps Script নির্ধারিত সময়ে পোস্ট করে। Edit Flow শুধু শিটে পোস্ট পাঠায় আর ফলাফল পড়ে।
   Claude-এর ভেতরে: Google Sheets কানেক্টর (mcp)। বাইরে: শিটের Web App (URL + কী)। */
const AP_SHEET='1LFbsTp-etsJok_moDDFyINcJiVRJyjEdkFDnX5nzOj8';
const AP_H={date:'তারিখ',text:'পোস্টের লেখা',img:'ছবির লিংক',note:'নোট',st:'অবস্থা',ok:'অনুমোদন',time:'সময়',links:'লিংক',id:'EF-ID',page:'পেজ'};
const AP=()=>S.set.ap||(S.set.ap={sheet:AP_SHEET,ch:'c-qfb',url:'',key:'',last:0,try:0,err:'',gone:[]});
let apMcp,apBusy=false;
async function apBack(){if(INCLAUDE){if(apMcp===undefined)apMcp=await claude.use('mcp').catch(()=>null);if(apMcp)return'mcp'}const a=AP();return a.url&&a.key?'web':''}
const apReady=()=>INCLAUDE||!!(AP().url&&AP().key);
/* শিটের স্ক্রিপ্ট প্রতি ৫ মিনিটে এই ফোল্ডার দেখে: "14-12" নামের ছবি ১৪ ডিসেম্বরের পোস্টের খালি "ছবির লিংক" ঘরে বসে যায়। একই দিনে একাধিক পোস্ট হলে নামে পোস্টের কোড লাগে। */
const AP_POSTER='https://drive.google.com/drive/folders/1pZgsdpg8qkWn9htFdS74faT3dgA5MDQt';
const apPosterName=p=>{const d=String(p?.date||'');if(!/^\d{4}-\d\d-\d\d$/.test(d))return'';const k=d.slice(8,10)+'-'+d.slice(5,7);
 const same=S.posts.filter(x=>x!==p&&x.date===p.date&&!x.img&&!x.ap?.fb&&x.ap).length;return same?k+' '+p.id:k};
const apPosterHint=p=>`Drive-এর <a href="${AP_POSTER}" target="_blank" rel="noopener">Edit Flow পোস্টার</a> ফোল্ডারে <b>${esc(apPosterName(p))}</b> নামে ছবি রাখলে নিজে বসে যাবে`;
/* খালি = মূল পেজ (Qafila)। অন্য নাম দিলে শিটের স্ক্রিপ্ট সেই পেজে পোস্ট করে — পেজটা শিটের মেনু থেকে যুক্ত করা থাকতে হয়, নইলে পোস্ট হয় না, ❌ দেখায়। */
const AP_PAGES=[['','Hikmah Hajj-Umrah Kafela (মূল পেজ)'],['Al Hikmah Academy','Al Hikmah Academy'],['Al Hikmah Foundation','Al Hikmah Foundation']];
function apPageDef(v){if(v&&typeof v.page==='string')return v.page;const c=S.channels.find(c=>c.id===v?.ch);return c&&c.area==='a-hikmah'?'Al Hikmah Academy':''}
const apPageName=pg=>pg?pg:'মূল পেজ';
function apPageSel(v){const cur=apPageDef(v),opts=AP_PAGES.some(([k])=>k===cur)?AP_PAGES:[...AP_PAGES,[cur,cur]];
 return`<label class="f" style="margin-top:10px">কোন পেজে যাবে<select name="page" data-pg="1">${opts.map(([k,n])=>`<option value="${esc(k)}"${k===cur?' selected':''}>${esc(n)}</option>`).join('')}</select></label>`}
function apErrMsg(e){const c=e?.code,m={needs_reauth:'Google Sheets কানেক্টরের সংযোগ শেষ হয়ে গেছে — claude.ai Settings → Connectors থেকে আবার সংযোগ দাও',server_not_connected:'Google Sheets কানেক্টর যুক্ত নেই — claude.ai Settings → Connectors থেকে যোগ করো',selection_required:'একাধিক Google Sheets কানেক্টর আছে — কোনটা ব্যবহার হবে বেছে দাও',not_in_manifest:'এই পেজে Google Sheets ব্যবহারের অনুমতি বন্ধ আছে',approval_required:'Google Sheets ব্যবহারের অনুমতি দরকার — আবার চেষ্টা করে Allow চাপো',blocked_by_policy:'প্রতিষ্ঠানের নিয়মে Google Sheets এখানে বন্ধ',not_granted:'এই ভিউতে কানেক্টর চলে না',capability_disabled:'এই ভিউতে কানেক্টর চলে না'};return m[c]||String(e?.message||e||'অজানা সমস্যা').slice(0,160)}
async function apCall(tool,input){const r=await apMcp.callTool('Google Sheets',tool,input,{cache:false});let p=r?.payload??r;if(typeof p==='string'){try{p=JSON.parse(p)}catch(e){}}if(p&&p.content&&!Array.isArray(p.content))p=p.content;return p}
async function apWeb(action,data={}){const a=AP();let r;try{r=await fetch(a.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({key:a.key,action,...data})})}catch(e){throw new Error(navigator.onLine?'শিটের Web App-এ পৌঁছানো যায়নি — URL ঠিক আছে কিনা দেখো':'ইন্টারনেট নেই')}
 let j;try{j=await r.json()}catch(e){throw new Error('Web App থেকে ঠিক উত্তর আসেনি — Deploy করার সময় “Who has access: Anyone” দেওয়া হয়েছিল কিনা দেখো')}if(!j.ok)throw new Error(j.error||'অজানা সমস্যা');return j}
async function apRead(){const b=await apBack();if(!b)throw new Error(INCLAUDE?'Google Sheets কানেক্টর পাওয়া যায়নি':'সেটিংসে শিটের Web App URL আর কী দাও');
 if(b==='mcp')return(await apCall('get_values',{spreadsheetId:AP().sheet,range:'A1:Z2000'}))?.values||[];return(await apWeb('read')).values||[]}
async function apWrite(range,values){const b=await apBack();if(b==='mcp'){await apCall('update_values',{spreadsheetId:AP().sheet,range,values});return}if(!b)throw new Error('শিটের সংযোগ নেই');await apWeb('write',{range,values})}
const apCol=n=>{let s='';while(n>0){const m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=Math.floor((n-1)/26)}return s};
const apEn=s=>String(s).replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
function apDate(s){s=apEn(s||'').trim();let m=s.match(/^(\d{4})-(\d{2})-(\d{2})/);if(m)return m[0];m=s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})/);if(!m)return'';const y=m[3].length===2?'20'+m[3]:m[3];return`${y}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`}
const apSheetDate=d=>d?`${d.slice(8,10)}/${d.slice(5,7)}/${d.slice(0,4)}`:'';
function apTime(s){s=apEn(s||'').trim().toLowerCase();const m=s.match(/^(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?/);if(!m)return'';let h=+m[1];if(m[3]==='pm'&&h<12)h+=12;if(m[3]==='am'&&h===12)h=0;return`${String(h).padStart(2,'0')}:${m[2]||'00'}`}
function apTitle(t){const l=String(t).split('\n').map(x=>x.replace(/^[^\p{L}\p{N}]+/u,'').trim()).find(Boolean)||'পোস্ট';return l.slice(0,80)}
const apLink=(s,host)=>{const m=String(s||'').match(new RegExp('https://www\\.'+host+'\\.com/\\S+'));return m?m[0]:''};
function apModel(values){const h=(values[0]||[]).map(x=>String(x).trim()),I={};for(const k in AP_H)I[k]=h.indexOf(AP_H[k]);
 const rows=[];let free=0;for(let r=1;r<values.length;r++){const v=values[r]||[],g=k=>I[k]<0?'':String(v[I[k]]??'');const text=g('text').trim(),id=g('id').trim(),links=g('links');
  if(!text&&!id&&!links.trim()){if(!free)free=r+1;continue}
  rows.push({row:r+1,id,date:apDate(g('date')),time:apTime(g('time')),text,img:g('img').trim(),st:g('st'),ok:/^(true|হ্যাঁ|yes)$/i.test(g('ok').trim()),fb:apLink(links,'facebook'),ig:apLink(links,'instagram'),page:g('page').trim()})}
 return{h,I,rows,free:free||Math.max(values.length+1,2)}}
async function apLoad(){let M=apModel(await apRead());if(!M.h.length||M.I.text<0)throw new Error('শিটে “পোস্টের লেখা” কলাম পাওয়া যায়নি — ঠিক শিট দেওয়া হয়েছে কিনা দেখো');
 if(M.I.id<0){await apWrite(`${apCol(M.h.length+1)}1`,[[AP_H.id]]);M=apModel(await apRead())}return M}
function apApply(p,r){p.ap={row:r.row,ok:r.ok,s:r.st,fb:r.fb,ig:r.ig};if(r.img&&!p.img)p.img=r.img;if(typeof p.page!=='string'&&r.page)p.page=r.page;if(r.fb){p.st=3;if(!p.link)p.link=r.fb}else if(r.ok&&p.st<2)p.st=2}
async function apSync(manual){if(apBusy)return;apBusy=true;const a=AP();a.try=Date.now();if(manual)toast('শিটের সাথে সিঙ্ক হচ্ছে…');
 try{const M=await apLoad(),gone=new Set(a.gone||[]),byId=new Map(S.posts.map(p=>[p.id,p])),seen=new Set(),tags=[];let imp=0,done=0;
  for(const r of M.rows){if(r.id&&gone.has(r.id))continue;let p=r.id?byId.get(r.id):null;
   if(!p){if(!r.text)continue;p={id:r.id||uid(),created:Date.now(),ch:a.ch,date:r.date||dk(),type:'poster',title:apTitle(r.text),st:0,cap:r.text,link:'',reach:0,eng:0,img:r.img,time:r.time,page:r.page||''};S.posts.push(p);byId.set(p.id,p);imp++;if(!r.id)tags.push([r.row,p.id])}
   const was=p.st;apApply(p,r);if(was<3&&p.st===3)done++;seen.add(p.id)}
  for(const p of S.posts)if(p.ap&&!seen.has(p.id))delete p.ap;
  for(const[row,id]of tags)await apWrite(`${apCol(M.I.id+1)}${row}`,[[id]]);
  a.last=Date.now();a.err='';persist();render();if(!INCLAUDE)setTimeout(()=>apStats(false),900);if(manual)toast(`সিঙ্ক হয়েছে${imp?` · শিট থেকে ${bn(imp)}টা পোস্ট এল`:''}${done?` · ${bn(done)}টা প্রকাশিত`:''}`)}
 catch(e){a.err=apErrMsg(e);persist();render();if(manual)toast('সিঙ্ক হয়নি: '+a.err)}
 finally{apBusy=false}}
function apAuto(){if(!apReady()||apBusy||!navigator.onLine)return;if(Date.now()-(AP().try||0)<5*60e3)return;AP().try=Date.now();setTimeout(()=>apSync(false),600)}
async function apSend(p,ok){if(!p)return;if(!String(p.cap||'').trim()){toast('আগে ক্যাপশন লেখো — শিটে ক্যাপশনটাই পোস্ট হয়');openPost(p.id);return}
 if(p.ap?.fb){toast('এই পোস্টটা আগেই প্রকাশ হয়ে গেছে');return}
 if(!apReady()){toast('আগে অটো-পোস্টের সংযোগ সেট করো','সেটিংস',()=>openSettings('ap'));return}
 toast(ok?'শিডিউল করা হচ্ছে…':'শিটে পাঠানো হচ্ছে…');
 try{let M=await apLoad();if(p.page&&M.I.page<0){await apWrite(`${apCol(M.h.length+1)}1`,[[AP_H.page]]);M=apModel(await apRead())}
  const r=M.rows.find(x=>x.id===p.id);if(r?.fb){apApply(p,r);persist();render();toast('এই পোস্টটা আগেই প্রকাশ হয়ে গেছে');return}
  const row=r?r.row:M.free,arr=Array(M.h.length).fill(null),set=(k,v)=>{if(M.I[k]>=0)arr[M.I[k]]=v};
  set('date',apSheetDate(p.date));set('text',p.cap);set('img',p.img||r?.img||'');set('note',r?null:(p.title||''));set('st','');set('ok',!!ok);set('time',p.time||'');set('id',p.id);set('page',p.page||'');
  await apWrite(`A${row}:${apCol(M.h.length)}${row}`,[arr]);
  AP().gone=(AP().gone||[]).filter(x=>x!==p.id);p.ap={row,ok:!!ok,s:'',fb:'',ig:''};if(p.st<2)p.st=2;persist();render();
  toast(ok?`শিডিউল হয়েছে · ${bnDate(p.date)}${p.time?' '+p.time:''} থেকে ১০ মিনিটের মধ্যে ${p.page?esc(p.page)+' পেজের ':''}Facebook${p.img?' + Instagram':''}-এ যাবে`:'শিটে পাঠানো হয়েছে · অনুমোদনের অপেক্ষায়')}
 catch(e){toast('পাঠানো যায়নি: '+apErrMsg(e))}}
async function apForget(p){if(!p?.ap||p.ap.fb)return;const a=AP();a.gone=[...(a.gone||[]),p.id].slice(-200);
 try{const M=await apLoad(),r=M.rows.find(x=>x.id===p.id);if(r&&!r.fb&&M.I.ok>=0)await apWrite(`${apCol(M.I.ok+1)}${r.row}`,[[false]])}catch(e){toast('শিটে অনুমোদন তোলা যায়নি: '+apErrMsg(e))}}
async function apRun(){try{toast('শিট এখনই চেক করছে…');const j=await apWeb('run'),r=j.result||{};toast(r.busy?'আরেকটা চেক চলছে, একটু পরে দেখো':`চেক শেষ · পোস্ট হয়েছে ${bn(r.posted||0)} · অপেক্ষায় ${bn(r.waiting||0)}${r.failed?` · সমস্যা ${bn(r.failed)}`:''}`);setTimeout(()=>apSync(false),400)}catch(e){toast('চালানো যায়নি: '+apErrMsg(e))}}
async function apTest(f){const a=AP();if(f){const sid=String(f.apsheet?.value||'').trim(),m=sid.match(/\/d\/([\w-]{20,})/);a.sheet=(m?m[1]:sid)||AP_SHEET;a.url=String(f.apurl?.value||'').trim();a.key=String(f.apkey?.value||'').trim();if(f.apch)a.ch=f.apch.value}
 try{toast('সংযোগ পরীক্ষা হচ্ছে…');const M=await apLoad();a.err='';persist();toast(`সংযোগ ঠিক আছে ✅ · শিটে ${bn(M.rows.length)}টা পোস্ট${(await apBack())==='mcp'?' · Google Sheets কানেক্টর দিয়ে':' · Web App দিয়ে'}`)}catch(e){a.err=apErrMsg(e);persist();toast('সংযোগ হয়নি: '+a.err)}}
function apMark(p){if(!p.ap||p.ap.fb)return'';return/❌/.test(p.ap.s||'')?'⚠️ ':p.ap.ok?'⏰ ':'📤 '}
function apState(p){const x=p.ap;if(!x)return'';if(x.fb)return'প্রকাশিত ✅'+(p.stat?' · '+apStatLine(p):'');if(/❌/.test(x.s||''))return x.s;if(x.s)return x.s;return x.ok?'⏰ শিডিউলে আছে — নির্ধারিত সময়ে যাবে':'📤 শিটে আছে, অনুমোদন বাকি'}
const apA=(u,t)=>/^https:\/\//.test(u||'')?`<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`:'';
function apPostBox(p,v){if(!apReady())return`<div class="apbox"><span class="sm mut">${ic('send',14)} Facebook + Instagram-এ অটো-পোস্ট চালু করতে <button class="lt" type="button" data-a="apset">সেটিংসে সংযোগ দাও</button>।</span></div>`;
 const x=p?.ap;return`<div class="apbox"><div class="sm"><b>অটো-পোস্ট (Facebook + Instagram)</b>${x?`<div class="mut" style="margin-top:2px">${esc(apState(p))}${x.fb?` · ${apA(x.fb,'Facebook')}${x.ig?' · '+apA(x.ig,'Instagram'):''}`:''}</div>`:`<div class="mut" style="margin-top:2px">ক্যাপশন, ছবি আর সময় দিয়ে শিডিউল করো। ছবি না দিলে শুধু Facebook-এ যাবে।</div>`}${x?.fb&&p.page?`<div class="mut">পেজ: ${esc(p.page)}</div>`:''}${!x?.fb&&!(v||p)?.img&&apPosterName(v||p)?`<div class="mut" style="margin-top:4px">ছবির লিংক নেই? ${apPosterHint(v||p)}।</div>`:''}</div>
 ${x?.fb?'':apPageSel(v||p)}${x?.fb?'':`<div class="acts" style="margin-top:8px"><button class="btn sm pri" type="button" data-a="apgo" data-v="1">${ic('send',14)} ${x?.ok?'আপডেট করে শিডিউল রাখো':'অনুমোদন দিয়ে শিডিউল করো'}</button><button class="btn sm gh" type="button" data-a="apgo" data-v="0">${x?.ok?'অনুমোদন তুলে নাও':'শুধু শিটে পাঠাও'}</button></div>`}</div>`}
function apCard(){const a=AP();
 if(!apReady())return`<section class="card mt"><div class="ch"><h2><span class="hi">${ic('send',16)}</span>অটো-পোস্ট · Facebook + Instagram</h2></div><p class="sm mut">শিডিউল করা পোস্ট নির্ধারিত সময়ে নিজে থেকে পেজে যাবে, আর প্রকাশ হলে এখানে নিজে থেকেই “পোস্ট হয়েছে” হবে।</p><div class="acts"><button class="btn sm pri" data-a="apset">সংযোগ দাও</button></div></section>`;
 const ps=S.posts.filter(p=>p.ap),err=ps.filter(p=>/❌/.test(p.ap.s||'')),sch=ps.filter(p=>p.ap.ok&&!p.ap.fb&&!/❌/.test(p.ap.s||'')).sort((x,y)=>(x.date+(x.time||'')).localeCompare(y.date+(y.time||''))),wait=ps.filter(p=>!p.ap.ok&&!p.ap.fb),ms=monthStart(),pub=ps.filter(p=>p.ap.fb&&ds(p.date)>=ms).length;
 const when=a.last?new Date(a.last).toLocaleString('bn-BD',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}):'এখনো হয়নি';
 const row=p=>`<div class="row"><span class="dot" style="background:${/❌/.test(p.ap.s||'')?'var(--bad)':p.ap.ok?'var(--ok)':'var(--warn)'};border-radius:50%"></span><div class="tx"><button class="lt" data-a="postopen" data-id="${p.id}"><b>${esc(p.title||PT[p.type])}</b></button><div class="sm mut">${bnDate(p.date)}${p.time?' · '+esc(p.time):''}${p.page?' · '+esc(p.page):''} · ${esc(apState(p))}</div></div>${/❌/.test(p.ap.s||'')?`<button class="btn sm" data-a="apretry" data-id="${p.id}">আবার চেষ্টা</button>`:!p.ap.ok&&!p.ap.fb?`<button class="btn sm pri" data-a="apretry" data-id="${p.id}">${ic('send',13)} অনুমোদন দাও</button>`:''}</div>`;
 return`<section class="card mt"><div class="ch"><h2><span class="hi">${ic('send',16)}</span>অটো-পোস্ট · Facebook + Instagram</h2><div class="acts">${!INCLAUDE&&a.url?`<button class="btn sm" data-a="aprun">${ic('play',13)} এখনই চেক</button><button class="btn sm" data-a="apstats">${ic('chart',13)} ফলাফল</button>`:''}<button class="btn sm" data-a="apsync">${ic('cloud',13)} সিঙ্ক</button></div></div>
 <div class="kpis" style="margin:4px 0 8px">${kpi('শিডিউলে',bn(sch.length)+'টা','সময় হলে নিজে থেকে যাবে',sch.length?1:0,'var(--ok)','clock')}${kpi('অনুমোদন বাকি',bn(wait.length)+'টা','শিটে আছে, টিক দেওয়া নেই',wait.length?1:0,'var(--warn)','bell')}${kpi('এই মাসে প্রকাশিত',bn(pub)+'টা','অটো-পোস্টে',Math.min(1,pub/30),'var(--clip)','send')}${kpi('সমস্যা',bn(err.length)+'টা',err.length?'নিচে কারণ দেখো':'সব ঠিক আছে',err.length?1:0,'var(--bad)','alert')}</div>
 ${err.map(row).join('')}${sch.slice(0,5).map(row).join('')}${wait.filter(p=>dUntil(p.date)>=0).sort((x,y)=>(x.date+(x.time||'')).localeCompare(y.date+(y.time||''))).slice(0,5).map(row).join('')}<p class="sm mut" style="margin-top:6px">${ic('cloud',13)} পোস্টার: <a href="${AP_POSTER}" target="_blank" rel="noopener">Edit Flow পোস্টার</a> ফোল্ডারে তারিখের নামে ছবি রাখো (যেমন ১৪ ডিসেম্বরের জন্য 14-12)। ৫ মিনিটের মধ্যে শিটে বসে যায়।</p>${!err.length&&!sch.length&&!wait.length?`<p class="sm mut">শিডিউলে কিছু নেই। পোস্ট খুলে “অনুমোদন দিয়ে শিডিউল করো” চাপো।</p>`:''}
 ${apResults(ps)}
 <p class="sm mut" style="margin-top:8px">শেষ সিঙ্ক: ${esc(when)}${a.err?` · <span style="color:var(--bad)">${esc(a.err)}</span>`:''}</p></section>`}
function apSettings(){const a=AP();return`<h3 style="margin-top:16px" id="set-ap">অটো-পোস্ট (Facebook + Instagram)</h3>
 <p class="sm mut">“Qafila কনটেন্ট ক্যালেন্ডার” শিটের সাথে সংযোগ। ${INCLAUDE?'Claude-এর ভেতরে তোমার Google Sheets কানেক্টর দিয়ে চলে, প্রথমবার অনুমতি চাইবে।':'Claude-এর বাইরে চালাতে শিটের মেনু “🔗 Edit Flow অ্যাপের সাথে সংযোগ” থেকে Web App URL আর কী নিয়ে এখানে বসাও।'}</p>
 <div class="fgrid" style="margin-top:8px"><label class="f">কোন চ্যানেলের পোস্ট শিটে যাবে<select name="apch">${S.channels.map(c=>`<option value="${c.id}"${c.id===a.ch?' selected':''}>${esc(c.n)}</option>`).join('')}</select></label><label class="f">Google Sheet (লিংক বা ID)<input name="apsheet" value="${esc(a.sheet||AP_SHEET)}"></label>
 <label class="f">Web App URL${INCLAUDE?' (Claude-এর বাইরের জন্য)':''}<input name="apurl" type="url" value="${esc(a.url)}" placeholder="https://script.google.com/macros/s/.../exec"></label><label class="f">Web App কী<input name="apkey" type="password" autocomplete="off" value="${esc(a.key)}"></label></div>
 <div class="acts" style="margin-top:8px"><button class="btn sm" type="button" data-a="aptest">${ic('ok',14)} সংযোগ পরীক্ষা</button></div>`}
setTimeout(()=>{try{apAuto()}catch(e){}},4000);
/* ================= ভর্তি: আল হিকমাহ একাডেমী আর অনলাইন মাদরাসার আবেদন =================
   আবেদনের তথ্য শুধু মেমরিতে থাকে (শিট থেকে প্রতিবার পড়া হয়)। এই অ্যাপে জমা থাকে শুধু “যাচাই করেছি” আর “ফোন করেছি” চিহ্ন। */
const ADM_SRC=[{id:'1YfE412PzyL3o6mAvA90ZKy99DOUPwPI5QLTkEmNHSR8',n:'আল হিকমাহ একাডেমী'},{id:'1uRGroPIYrL8CQeyJGEc-ApcSOtVZZO8D8a0dquxuens',n:'অনলাইন মাদরাসা'}];
const ADM_MON=['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
var admSrc=0,admFlt='all',admQ='',admData={},admBusy={};
const ADM=()=>S.adm&&typeof S.adm==='object'?S.adm:(S.adm={});
function admParse(v){if(!v||!v.length)return[];const h=v[0].map(x=>String(x||'').trim()),f=t=>h.findIndex(x=>t(x));
 const c={ts:f(x=>/^timestamp$/i.test(x)),name:f(x=>/^নাম/.test(x)),father:f(x=>/^পিতা/.test(x)),age:f(x=>/^বয়স/.test(x)),job:f(x=>/^পেশা/.test(x)),phone:f(x=>/মোবাইল/.test(x)),addr:f(x=>/বর্তমান ঠিকানা/.test(x)),home:f(x=>/স্থায়ী ঠিকানা/.test(x)),course:f(x=>/^কোর্স/.test(x)),via:f(x=>/মাধ্যমে/.test(x)),from:f(x=>/^যে নাম্বার/.test(x)),txn:f(x=>/ট্রানজেকশন/.test(x)),email:f(x=>/email/i.test(x))};
 const mons=h.map((x,i)=>ADM_MON.includes(x)?i:-1).filter(i=>i>=0);
 return v.slice(1).map(r=>{const g=i=>i>=0?String(r[i]??'').trim():'';const ts=g(c.ts);if(!ts)return null;
  const m=ts.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/),d=m?new Date(+m[3],+m[2]-1,+m[1],+(m[4]||0),+(m[5]||0)):null;
  const txn=g(c.txn),t2=txn.replace(/[\s-]/g,''),bad=!txn?'ট্রানজেকশন আইডি নেই':/^(\+?88)?01\d{9}$/.test(t2)?'ট্রানজেকশন আইডির জায়গায় ফোন নাম্বার':'';
  return{k:ts,d,name:g(c.name)||'(নাম নেই)',father:g(c.father),age:g(c.age),job:g(c.job),phone:g(c.phone),addr:g(c.addr),home:g(c.home),course:g(c.course).replace(/\s*\(.*\)\s*$/,''),courseFull:g(c.course),via:g(c.via).replace(/\s*\(.*\)\s*$/,''),from:g(c.from),txn,bad,email:g(c.email),fees:mons.map(i=>[h[i],g(i)]).filter(x=>x[1])}}).filter(Boolean).sort((a,b)=>(b.d||0)-(a.d||0))}
async function admLoad(manual){const src=ADM_SRC[admSrc],id=src.id,o=admData[id];if(admBusy[id])return;if(!manual&&o&&Date.now()-o.at<10*60e3)return;
 const b=await apBack();if(!b){admData[id]={at:0,err:INCLAUDE?'Google Sheets কানেক্টর পাওয়া যায়নি':'সেটিংসে অটো-পোস্টের Web App URL আর কী দিলে এখানে আবেদন দেখা যাবে',rows:o?.rows||[]};if(cur==='adm')render();return}
 admBusy[id]=true;if(manual)toast('আবেদন আনা হচ্ছে…');
 try{const v=b==='mcp'?((await apCall('get_values',{spreadsheetId:id,range:'A1:AZ3000'}))?.values||[]):((await apWeb('adm_read',{id})).values||[]);
  admData[id]={at:Date.now(),err:'',rows:admParse(v)};if(manual)toast(`${src.n}: ${bn(admData[id].rows.length)}টা আবেদন`)}
 catch(e){const m=apErrMsg(e);admData[id]={at:0,err:/অজানা কাজ/.test(m)?'শিটের স্ক্রিপ্ট এখনো আপডেট হয়নি — Web App-এর নতুন ভার্সন ডেপ্লয় দরকার':m,rows:o?.rows||[]};if(manual)toast('আনা যায়নি: '+admData[id].err)}
 finally{admBusy[id]=false;if(cur==='adm'&&$('#ov').hidden)render()}}
const admKey=(i,k)=>ADM_SRC[i].id.slice(0,6)+'|'+k;
function admMark(key,f){const A=ADM(),x=A[key]||(A[key]={});if(f==='v')x.v=x.v?0:Date.now();else x.c=x.c?0:Date.now();if(!x.v&&!x.c&&!x.n)delete A[key];persist();if($('#ov').hidden)render();else{const r=admFind(key);if(r)admOpen(key)}}
function admFind(key){const i=ADM_SRC.findIndex(s=>key.startsWith(s.id.slice(0,6)+'|'));if(i<0)return null;const k=key.slice(key.indexOf('|')+1);return(admData[ADM_SRC[i].id]?.rows||[]).find(r=>r.k===k)}
const admDate=d=>d?d.toLocaleDateString('bn-BD',{day:'numeric',month:'short',year:'numeric'}):'';
const admTel=p=>{const d=String(p).replace(/[^\d+]/g,'');return d};
const admWa=p=>{let d=String(p).replace(/\D/g,'');if(/^01\d{9}$/.test(d))d='88'+d;return d.length>=10?'https://wa.me/'+d:''};
function admOpen(key){const r=admFind(key);if(!r)return;const x=ADM()[key]||{},wa=admWa(r.phone),L=(l,v)=>v?`<div class="row"><div class="tx"><span class="sm mut">${l}</span><div>${esc(v)}</div></div></div>`:'';
 modal(`<h2>${esc(r.name)}</h2><p class="sm mut">${admDate(r.d)} · ${esc(ADM_SRC.find(s=>key.startsWith(s.id.slice(0,6)))?.n||'')}</p>
 ${r.bad?`<p class="chip warn">${esc(r.bad)}</p>`:''}
 <div class="list">${L('কোর্স',r.courseFull)}${L('পিতার নাম',r.father)}${L('বয়স',r.age)}${L('পেশা',r.job)}${L('মোবাইল',r.phone)}${L('বর্তমান ঠিকানা',r.addr)}${L('স্থায়ী ঠিকানা',r.home)}${L('টাকা পাঠিয়েছেন',[r.via,r.from&&('নাম্বার '+r.from)].filter(Boolean).join(' · '))}${L('ট্রানজেকশন আইডি',r.txn)}${r.fees.length?L('মাসিক ফি',r.fees.map(([m,v])=>m+' '+v).join(' · ')):''}</div>
 <div class="fbtns"><button class="btn${x.v?'':' pri'}" data-a="admv" data-id="${esc(key)}">${ic('ok',14)} ${x.v?'যাচাই তুলে দাও':'পেমেন্ট যাচাই করেছি'}</button><button class="btn" data-a="admc" data-id="${esc(key)}">${ic('bell',14)} ${x.c?'ফোনের চিহ্ন তুলে দাও':'ফোন করেছি'}</button>
 ${r.phone?`<a class="btn" href="tel:${esc(admTel(r.phone))}">কল</a>`:''}${wa?`<a class="btn" href="${esc(wa)}" target="_blank" rel="noopener">WhatsApp</a>`:''}</div>`)}
function vAdm(){const src=ADM_SRC[admSrc],o=admData[src.id];if(!o||(!o.at&&!o.err))setTimeout(()=>admLoad(false),0);
 const rows=o?.rows||[],A=ADM(),st=r=>A[admKey(admSrc,r.k)]||{},m30=Date.now()-30*DAY;
 const nNew=rows.filter(r=>r.d&&r.d>=m30).length,nPend=rows.filter(r=>!st(r).v).length,nBad=rows.filter(r=>r.bad&&!st(r).v).length,nCall=rows.filter(r=>!st(r).c).length;
 const F={all:['সব',()=>true],pend:['যাচাই বাকি',r=>!st(r).v],new:['নতুন (৩০ দিন)',r=>r.d&&r.d>=m30],call:['ফোন বাকি',r=>!st(r).c]},L=rows.filter(F[admFlt]?.[1]||F.all[1]);
 const head=`<div class="pg-h"><div><h1>ভর্তি</h1><div class="sub">আল হিকমাহর দুই ফর্মের আবেদন এক জায়গায়। পেমেন্ট যাচাই আর কাকে ফোন করা হয়েছে, এখানে টিক দিয়ে রাখো।</div></div>
 <div class="acts"><div class="seg" role="tablist">${ADM_SRC.map((x,i)=>`<button role="tab" data-a="admsrc" data-v="${i}" aria-pressed="${i===admSrc}">${esc(x.n)}</button>`).join('')}</div><button class="btn" data-a="admload">${ic('cloud',15)} রিফ্রেশ</button></div></div>
 <div class="kpis">${kpi('মোট আবেদন',bn(rows.length),esc(src.n),rows.length?1:0,'var(--clip)','inbox')}${kpi('নতুন আবেদন',bn(nNew),'শেষ ৩০ দিনে',rows.length?nNew/rows.length:0,'var(--acc)','clock')}${kpi('পেমেন্ট যাচাই বাকি',bn(nPend),nBad?`${bn(nBad)}টায় ট্রানজেকশন আইডিতে সমস্যা`:'টিক দিলে এখান থেকে কমবে',rows.length?nPend/rows.length:0,nBad?'var(--warn)':'var(--ok)','money')}${kpi('ফোন বাকি',bn(nCall),'যাদের এখনো ফোন করা হয়নি',rows.length?nCall/rows.length:0,'var(--ok)','bell')}</div>`;
 const busy=admBusy[src.id],err=o?.err;
 const list=L.map(r=>{const key=admKey(admSrc,r.k),x=st(r),q=[r.name,r.phone,r.course,r.txn].join(' ').toLowerCase();
  return`<div class="row admr" data-q="${esc(q)}"><span class="dot" style="background:${x.v?'var(--ok)':r.bad?'var(--warn)':'var(--mut)'};border-radius:50%"></span><div class="tx"><button class="lt" data-a="admopen" data-id="${esc(key)}"><b>${esc(r.name)}</b></button><div class="sm mut">${admDate(r.d)}${r.course?' · '+esc(r.course):''}${r.via?' · '+esc(r.via):''}${r.fees.length?' · ফি: '+esc(r.fees.map(f=>f[0]).join(', ')):''}</div>${r.bad&&!x.v?`<div class="sm" style="color:var(--warn)">${esc(r.bad)}</div>`:''}</div>
  <div class="ra"><button class="btn sm${x.v?' pri':''}" data-a="admv" data-id="${esc(key)}" aria-pressed="${!!x.v}" title="পেমেন্ট যাচাই">${ic('ok',13)} ${x.v?'যাচাই হয়েছে':'যাচাই'}</button><button class="btn sm${x.c?' pri':''}" data-a="admc" data-id="${esc(key)}" aria-pressed="${!!x.c}" title="ফোন করা হয়েছে">${ic('bell',13)} ${x.c?'ফোন হয়েছে':'ফোন'}</button></div></div>`}).join('');
 return head+`<section class="card"><div class="ch"><div class="seg" role="tablist">${Object.entries(F).map(([k,[n,f]])=>`<button role="tab" data-a="admflt" data-v="${k}" aria-pressed="${k===admFlt}">${n} <span class="mut">${bn(rows.filter(f).length)}</span></button>`).join('')}</div><input id="admq" placeholder="নাম, ফোন বা কোর্স খোঁজো" value="${esc(admQ)}" style="max-width:260px" aria-label="আবেদন খোঁজো"></div>
 ${err?`<p class="sm" style="color:var(--warn)">${esc(err)}</p>`:''}
 ${busy&&!rows.length?empty('inbox','আবেদন আনা হচ্ছে…'):list?`<div class="list">${list}</div>`:empty('inbox',rows.length?'এই তালিকায় কেউ নেই।':err?'আবেদন দেখানো যাচ্ছে না।':'এখনো কোনো আবেদন নেই।')}
 ${o?.at?`<p class="sm mut" style="margin-top:8px">শেষ আনা হয়েছে: ${esc(new Date(o.at).toLocaleTimeString('bn-BD',{hour:'numeric',minute:'2-digit'}))} · আবেদনের তথ্য শুধু দেখার জন্য আনা হয়, এই অ্যাপে জমা থাকে না।</p>`:''}</section>`}
/* ================= পোস্টের ফলাফল (Claude-এর বাইরে, শিটের Web App দিয়ে Facebook/Instagram থেকে) ================= */
var apStatAt=0;
const apFbId=u=>{const m=String(u||'').match(/^https:\/\/www\.facebook\.com\/(\d+(?:_\d+)?)(?:[\/?#]|$)/);return m?m[1]:''};
function apStatLine(p){const s=p.stat;if(!s)return'';const a=[`রিঅ্যাকশন ${bn(s.r)}`,`কমেন্ট ${bn(s.c)}`];if(s.s)a.push(`শেয়ার ${bn(s.s)}`);if(p.ap?.ig)a.push(`IG লাইক ${bn(s.l)}`+(s.ic?`, কমেন্ট ${bn(s.ic)}`:''));return a.join(' · ')}
async function apStats(manual){if(INCLAUDE||!(AP().url&&AP().key)||!navigator.onLine)return;if(!manual&&Date.now()-apStatAt<30*60e3)return;apStatAt=Date.now();
 const lim=dk(new Date(Date.now()-60*DAY)),ps=S.posts.filter(p=>p.ap?.fb&&p.date>=lim);
 const fb=[...new Set(ps.map(p=>apFbId(p.ap.fb)).filter(Boolean))].slice(0,40),ig=[...new Set(ps.map(p=>p.ap.ig).filter(Boolean))];
 if(!fb.length&&!ig.length){if(manual)toast('ফলাফল দেখানোর মতো প্রকাশিত পোস্ট এখনো নেই');return}
 if(manual)toast('পোস্টের ফলাফল আনা হচ্ছে…');
 try{const j=await apWeb('stats',{fb,ig});let n=0;
  for(const p of ps){const f=j.fb?.[apFbId(p.ap.fb)],ok=f&&!f.err,g=p.ap.ig?j.ig?.[p.ap.ig]:null,o=p.stat||{};if(!ok&&!g)continue;
   p.stat={r:ok?f.r:(o.r||0),c:ok?f.c:(o.c||0),s:ok?f.s:(o.s||0),l:g?g.l:(o.l||0),ic:g?g.c:(o.ic||0),at:Date.now()};p.eng=p.stat.r+p.stat.c+p.stat.s+p.stat.l+p.stat.ic;n++}
  saveLocal();if($('#ov').hidden)render();if(manual)toast(n?`${bn(n)}টা পোস্টের ফলাফল আপডেট হয়েছে`:`ফলাফল পাওয়া যায়নি${j.igErr?' · '+j.igErr:''}`)}
 catch(e){if(manual)toast('ফলাফল আনা যায়নি: '+apErrMsg(e))}}
function apResults(ps){if(INCLAUDE||!AP().url)return'';const lim=dk(new Date(Date.now()-30*DAY)),L=ps.filter(p=>p.ap.fb&&p.date>=lim).sort((x,y)=>(y.stat?(y.eng||0):-1)-(x.stat?(x.eng||0):-1)||y.date.localeCompare(x.date)).slice(0,5);if(!L.length)return'';
 return`<h3 style="margin-top:14px">সাম্প্রতিক পোস্টের ফলাফল <small class="mut">শেষ ৩০ দিন · বেশি সাড়া পাওয়া আগে</small></h3>${L.map(p=>`<div class="row"><span class="dot" style="background:var(--clip);border-radius:50%"></span><div class="tx"><button class="lt" data-a="postopen" data-id="${p.id}"><b>${esc(p.title||PT[p.type])}</b></button><div class="sm mut">${bnDate(p.date)} · ${p.stat?esc(apStatLine(p)):'ফলাফল এখনো আনা হয়নি'}</div></div>${apA(p.ap.fb,'দেখো')}</div>`).join('')}`}

/* ================= অনলাইন সিঙ্ক + অটো-ব্যাকআপ (Claude-এর বাইরে, Qafila শিটের লুকোনো ট্যাবে) =================
   Claude-এর ভেতরে ডেটা আগে থেকেই Claude অ্যাকাউন্টে সিঙ্ক হয়, তাই এটা শুধু GitHub ভার্সনের জন্য। */
var csT=0,csBusy=false,csErr='',csPend=false,csWait=false;
function csMeta(){try{return JSON.parse(localStorage.getItem(LS+'.cs')||'{}')}catch(e){return{}}}
function csSave(m){try{localStorage.setItem(LS+'.cs',JSON.stringify(m))}catch(e){}}
function csOn(){return!INCLAUDE&&!!S.set.csync&&!!(AP().url&&AP().key)}
function csDev(){const u=navigator.userAgent;return/iPad/.test(u)?'iPad':/iPhone/.test(u)?'iPhone':/Android/i.test(u)?'Android ফোন':/Mac/.test(u)?'Mac':/Windows/.test(u)?'Windows':'কম্পিউটার'}
function csHash(o){const st=o.set||{},ap=st.ap;
 const s=JSON.stringify(o,function(k,v){if(this===o&&k==='updatedAt')return;if(this===ap&&(k==='try'||k==='last'||k==='err'))return;if(this===st&&(k==='lastBackup'||k==='lastExport'))return;if((k==='stat'||k==='eng')&&this&&this.stat&&this.cap!==undefined)return;return v});
 let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)+':'+s.length}
function csDirty(){return csHash(S)!==csMeta().h}
function csFresh(){return!!S.demo||(!S.projects.length&&!S.posts.length&&!S.tasks.length)}
function csStatus(){if(!navigator.onLine)return syncUI('off','অফলাইন · এই ডিভাইসে সেভড, নেট এলে সিঙ্ক হবে');if(csWait)return syncUI('off','সিঙ্ক থেমে আছে · কোনটা রাখবে বেছে দাও');
 if(csErr)return syncUI('off','অনলাইন সিঙ্ক হয়নি · '+csErr);if(csBusy)return syncUI('wait','সিঙ্ক হচ্ছে…');return syncUI('','অনলাইনে সিঙ্কড'+(swOK?' · অফলাইন রেডি':''))}
function csQueue(){if(!csOn()||csWait)return;clearTimeout(csT);csT=setTimeout(()=>csPush(false),4000)}
function csKeep(){return{url:AP().url,key:AP().key,timer:S.timer?.run?S.timer:null}}
function csKeepApply(k){const a=AP();if(!a.url&&k.url){a.url=k.url;a.key=k.key}if(k.timer)S.timer=k.timer}
async function csPush(force){if(!csOn()||!navigator.onLine||(csWait&&!force))return;if(csBusy){csPend=true;return}
 const m=csMeta(),h=csHash(S);if(!force&&h===m.h)return;csBusy=true;status();let conf=null;
 try{const j=await apWeb('state_put',{data:JSON.stringify(S),ts:S.updatedAt||Date.now(),base:m.base||0,device:csDev(),force:!!force});
  if(j.conflict)conf=j;else{csSave({base:j.ts,h,at:Date.now()});csErr=''}}
 catch(e){csErr=apErrMsg(e)}
 finally{csBusy=false;status()}
 if(conf)return csAsk(conf);if(csPend){csPend=false;csQueue()}}
async function csPull(manual){if(!csOn()||!navigator.onLine||csBusy||csWait){if(manual&&!csOn())toast('আগে অটো-পোস্টের Web App সংযোগ দিয়ে অনলাইন সিঙ্ক চালু করো');return}
 const m=csMeta();csBusy=true;status();let next=null;
 try{const j=await apWeb('state_get',{since:m.base||0});csErr='';
  if(!j.ts)next=()=>csPush(true).then(()=>{if(manual&&!csErr)toast('অনলাইনে প্রথম কপি রাখা হলো ✅ এবার অন্য ডিভাইসে একই সংযোগ দিয়ে সিঙ্ক চালু করো')});
  else if(j.same||!j.data){if(csDirty())next=()=>csPush(false).then(()=>{if(manual&&!csErr)toast('অনলাইনে সিঙ্ক হয়েছে ✅')});else if(manual)toast('সব ঠিক আছে · সর্বশেষ ডেটা এই ডিভাইসেই আছে ✅')}
  else if(!m.h&&csFresh())csAdopt(j,false);
  else if(csDirty())next=()=>csAsk(j);
  else csAdopt(j,false)}
 catch(e){csErr=apErrMsg(e);if(manual)toast('সিঙ্ক হয়নি: '+csErr)}
 finally{csBusy=false;status()}
 if(next)return next();if(csPend){csPend=false;csQueue()}}
function csAdopt(j,undo){let o=null;try{o=JSON.parse(j.data)}catch(e){}if(!o||!Array.isArray(o.projects)){csErr='অনলাইনের ডেটা পড়া গেল না';status();return}
 if(undo)snap();const k=csKeep();S=fix(o);csKeepApply(k);saveLocal();csSave({base:j.ts,h:csHash(S),at:Date.now()});csErr='';
 if($('#ov').hidden)render();else{needRender=true;nav()}status();
 const who=j.device||'অন্য ডিভাইস';if(undo)undoToast(`${who}-এর ডেটা রাখা হলো`);else toast(`${who} থেকে সর্বশেষ ডেটা এসেছে`)}
function csAsk(j){csWait=true;status();const who=esc(j.device||'অন্য ডিভাইস');
 modal(`<h2>দুই জায়গাতেই নতুন বদল আছে</h2><p class="mut">${who}-এ${j.at?` (${esc(j.at)})`:''} কিছু বদল অনলাইনে সেভ হয়েছে, আর এই ডিভাইসেও এমন বদল আছে যা এখনো অনলাইনে যায়নি। কোনটা রাখবে?</p>
 <p class="sm mut">${who}-এরটা রাখলে এই ডিভাইসের বদল সাথে সাথে “ফিরিয়ে আনো” চেপে ফেরত আনা যাবে। এই ডিভাইসেরটা রাখলে ${who}-এরটা অনলাইন ব্যাকআপে “আগের ভার্সন” হিসেবে থেকে যাবে।</p>
 <div class="fbtns"><button class="btn pri" data-a="cskeepr">${who}-এরটা রাখো</button><button class="btn" data-a="cskeepl">এই ডিভাইসেরটা রাখো</button></div>`)}
async function csChoose(remote){csWait=false;close();status();
 if(!remote){await csPush(true);if(!csErr)toast('এই ডিভাইসেরটা রাখা হলো · অন্যটা অনলাইন ব্যাকআপে “আগের ভার্সন” হিসেবে আছে');return}
 try{const j=await apWeb('state_get',{since:0});if(j.data)csAdopt(j,true)}catch(e){toast('আনা যায়নি: '+apErrMsg(e))}}
function csSettings(){const a=AP(),m=csMeta(),ready=!!(a.url&&a.key);
 return`<h3 style="margin-top:20px" id="set-cs">ফোন আর Mac-এ একই ডেটা</h3><p class="sm mut">চালু করলে তোমার সব ডেটা Qafila শিটের একটা লুকোনো ট্যাবে অনলাইনেও থাকবে। যে ডিভাইসেই খোলো, সর্বশেষ ডেটা পাবে। প্রতিদিন একটা করে অটো-ব্যাকআপ জমা থাকে, শেষ ১৪ দিনের।${ready?'':' আগে উপরের অটো-পোস্ট অংশে Web App URL আর কী বসিয়ে সেভ করো।'}</p>
 <label class="chk" style="margin-top:8px"><input type="checkbox" data-f="csync" ${S.set.csync?'checked':''} ${ready?'':'disabled'}> অনলাইন সিঙ্ক ও অটো-ব্যাকআপ চালু</label>
 ${S.set.csync&&ready?`<p class="sm mut">${m.at?`শেষ সিঙ্ক: ${esc(new Date(m.at).toLocaleString('bn-BD',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}))}`:'এখনো সিঙ্ক হয়নি'}${csErr?` · <span style="color:var(--bad)">${esc(csErr)}</span>`:''}</p><div class="acts"><button class="btn sm" type="button" data-a="csnow">${ic('cloud',14)} এখনই সিঙ্ক</button><button class="btn sm gh" type="button" data-a="csrestore">অনলাইন ব্যাকআপ থেকে ফেরত আনো</button></div>`:''}`}
async function csRestoreList(){if(!(AP().url&&AP().key)){toast('আগে Web App সংযোগ দাও');return}
 try{toast('অনলাইন ব্যাকআপের তালিকা আনা হচ্ছে…');const j=await apWeb('state_list'),L=j.list||[];
  const row=(d,lbl,x)=>`<div class="row"><div class="tx"><b>${lbl}</b><div class="sm mut">${esc(x.device||'')}${x.at?' · '+esc(x.at):''}${x.size?' · '+bn(Math.max(1,Math.round(x.size/1024)))+' KB':''}</div></div><button class="btn sm" data-a="csrs" data-id="${esc(d)}">ফেরত আনো</button></div>`;
  modal(`<h2>অনলাইন ব্যাকআপ থেকে ফেরত আনো</h2><p class="sm mut">যেটা বাছবে, এখনকার ডেটা সেটা দিয়ে বদলে যাবে। ভুল হলে সাথে সাথে “ফিরিয়ে আনো” চাপা যাবে।</p>
  ${j.prev?row('prev','আগের ভার্সন <small class="mut">শেষ বদলের ঠিক আগেরটা</small>',j.prev):''}${L.map(x=>row(x.day,esc(bnDate(x.day)),x)).join('')||'<p class="sm mut">এখনো কোনো ব্যাকআপ নেই। সিঙ্ক চালু থাকলে আজ থেকেই জমা শুরু হবে।</p>'}`)}
 catch(e){toast('তালিকা আনা যায়নি: '+apErrMsg(e))}}
async function csRestore(day){try{toast('ফেরত আনা হচ্ছে…');const j=await apWeb('state_snap',{day});let o=null;try{o=JSON.parse(j.data)}catch(e){}if(!o||!Array.isArray(o.projects))throw new Error('ব্যাকআপটা পড়া গেল না');
 snap();const k=csKeep();S=fix(o);csKeepApply(k);close();persist();render();undoToast('অনলাইন ব্যাকআপ থেকে ফেরত আনা হয়েছে')}catch(e){toast('ফেরত আনা যায়নি: '+apErrMsg(e))}}
setTimeout(()=>{try{csPull(false)}catch(e){}},2500);
document.addEventListener('visibilitychange',()=>{try{if(!document.hidden)csPull(false);else if(csOn()&&csDirty()){clearTimeout(csT);csPush(false)}}catch(e){}});
addEventListener('online',()=>{try{csPull(false)}catch(e){}});
setInterval(()=>{try{if(!document.hidden)csPull(false)}catch(e){}},3*60e3);
if(/[?&]eftest\b/.test(location.search))window.__ef={admLoad,admParse,admMark,go,S:()=>S,openPost,openSettings,apSync,apSend,apForget,AP,persist,render,alerts,apStats,csPull,csPush,csMeta,csDirty,csHash,csRestoreList,csRestore,setS:o=>{S=o}};
}
