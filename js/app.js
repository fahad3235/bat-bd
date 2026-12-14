"use strict";
/* Bat BD — offline bilingual field guide. Pure logic exported for node tests. */
const FACTS=[
 {big:"31",en:"Confirmed species",bn:"নিশ্চিত প্রজাতি",src:"Ul Hasan & Kingston 2022 review",
  den:"A 2022 systematic review confirmed 31 bat species from 8 families in Bangladesh (22 from voucher specimens, 9 from photos/observation), with many more rated probable from neighbouring countries.",
  dbn:"২০২২ সালের পর্যালোচনায় বাংলাদেশে ৮ পরিবারের ৩১টি বাদুড় প্রজাতি নিশ্চিত হয়েছে (২২টি নমুনা থেকে, ৯টি ছবি/পর্যবেক্ষণ থেকে)।"},
 {big:"35",en:"Listed, half data-deficient",bn:"তালিকাভুক্ত, অর্ধেক তথ্যঘাটতি",src:"IUCN Bangladesh Red List",
  den:"IUCN Bangladesh listed 35 species; about 51% were assessed Data Deficient and 17% Not Evaluated, and a quarter had been recorded only once. Counts differ by checklist and year — this app shows them separately, never merged.",
  dbn:"আইইউসিএন বাংলাদেশ ৩৫টি প্রজাতি তালিকাভুক্ত করেছে; প্রায় ৫১% তথ্যঘাটতি (Data Deficient)। তালিকা ও বছর অনুযায়ী সংখ্যা আলাদা — এখানে আলাদাভাবেই দেখানো হয়েছে।"},
 {big:"3",en:"Fruit-bat species",bn:"ফলখেকো প্রজাতি",src:"Khan 2001 / Zoos' Print 2001",
  den:"Only three of Bangladesh's bats are fruit bats: the Indian flying fox, Leschenault's rousette and the greater short-nosed fruit bat. The rest mostly hunt insects at night.",
  dbn:"বাংলাদেশের বাদুড়ের মধ্যে মাত্র তিনটি ফলখেকো: বড় বাদুড়, কলা বাদুড় ও ছোটনাক কলা বাদুড়। বাকিরা বেশিরভাগ রাতে পোকা ধরে।"},
 {big:"1.2–1.5 m",en:"Flying-fox wingspan",bn:"বড় বাদুড়ের ডানার বিস্তার",src:"Nature Study Society / Banglapedia",
  den:"The Indian flying fox is Bangladesh's largest bat, wingspan about 1.2–1.5 m, roosting by day in colonies from a dozen to over a thousand in banyan, fig, mango and palm trees.",
  dbn:"বড় বাদুড় বাংলাদেশের সবচেয়ে বড় বাদুড়, ডানার বিস্তার প্রায় ১.২–১.৫ মিটার; দিনে বট, ডুমুর, আম ও তালগাছে দল বেঁধে থাকে।"},
 {big:"4.5 cm",en:"Smallest mammal",bn:"সবচেয়ে ছোট স্তন্যপায়ী",src:"Banglapedia",
  den:"The Indian pipistrelle (chamchika) measures about 4.5 cm head-and-body — described by Banglapedia as not only the smallest bat but the smallest mammal of Bangladesh.",
  dbn:"চামচিকা মাত্র প্রায় ৪.৫ সেমি — বাংলাপিডিয়ার মতে এটি বাংলাদেশের সবচেয়ে ছোট বাদুড়ই নয়, সবচেয়ে ছোট স্তন্যপায়ী।"},
 {big:"~80%",en:"Flying-fox roosts lost (est.)",bn:"বড় বাদুড়ের আশ্রয় হারিয়েছে (আনুমানিক)",src:"Zoos' Print 2001 estimate",
  den:"A 2001 status paper estimated about 80% of known flying-fox roosts had been lost in the previous three decades, as big roost trees were felled. Treat it as an old estimate, not a current census.",
  dbn:"২০০১ সালের একটি গবেষণায় অনুমান করা হয়েছিল আগের তিন দশকে বড় বাদুড়ের পরিচিত আশ্রয়ের প্রায় ৮০% হারিয়ে গেছে। এটি পুরনো অনুমান, বর্তমান গণনা নয়।"}
];
const SPECIES=[
 {id:"flying-fox",en:"Indian Flying Fox",bn:"বড় বাদুড় / চম্পা বাদুড়",sci:"Pteropus medius (older books: P. giganteus)",diet:"fruit",roost:"tree",size:"large",noteEn:"Largest bat in Bangladesh; dog-like face, no tail, daytime tree colonies. Pollinates and disperses seeds.",noteBn:"বাংলাদেশের সবচেয়ে বড় বাদুড়; কুকুরের মতো মুখ, লেজ নেই, দিনে গাছে দল বাঁধে। পরাগায়ন ও বীজ ছড়ায়।"},
 {id:"short-nosed",en:"Greater Short-nosed Fruit Bat",bn:"ছোটনাক কলা বাদুড়",sci:"Cynopterus sphinx",diet:"fruit",roost:"tree",size:"medium",noteEn:"Common around towns and markets; important disperser of date-palm seed and night-flower pollinator.",noteBn:"শহর ও বাজারের আশেপাশে সাধারণ; খেজুরের বীজ ছড়ায় ও রাতের ফুলে পরাগায়ন করে।"},
 {id:"rousette",en:"Leschenault's Rousette",bn:"কলা বাদুড় / লালচে কলা বাদুড়",sci:"Rousettus leschenaultii",diet:"fruit",roost:"cave",size:"medium",noteEn:"Second-largest fruit bat; roosts in caves, tunnels and old buildings, uses simple tongue-click echolocation.",noteBn:"দ্বিতীয় বড় ফলখেকো বাদুড়; গুহা ও পুরনো ভবনে থাকে, জিভের ক্লিক শব্দে পথ চেনে।"},
 {id:"false-vampire",en:"Greater False Vampire Bat",bn:"দৈত্য বাদুড়",sci:"Lyroderma lyra (older: Megaderma lyra)",diet:"carnivore",roost:"building",size:"medium",noteEn:"Possibly the largest insect-eating bat here; also takes small vertebrates. Big ears, no tail. Not a blood drinker despite the name.",noteBn:"সম্ভবত সবচেয়ে বড় পোকাখেকো বাদুড়; ছোট প্রাণীও ধরে। বড় কান, লেজ নেই। নাম সত্ত্বেও রক্ত খায় না।"},
 {id:"pipistrelle",en:"Indian Pipistrelle",bn:"চামচিকা",sci:"Pipistrellus coromandra",diet:"insect",roost:"building",size:"tiny",noteEn:"Commonest small bat; flutters around street lights at dusk snapping up moths and mosquitoes.",noteBn:"সবচেয়ে সাধারণ ছোট বাদুড়; সন্ধ্যায় বাতির চারপাশে উড়ে পোকা ধরে।"},
 {id:"least-pip",en:"Least Pipistrelle",bn:"ছোট চামচিকা",sci:"Pipistrellus tenuis",diet:"insect",roost:"building",size:"tiny",noteEn:"Among the tiniest bats recorded here (about 39 mm in a Jahangirnagar University study).",noteBn:"এখানে পাওয়া সবচেয়ে ছোটদের একটি (জাহাঙ্গীরনগর গবেষণায় প্রায় ৩৯ মিমি)।"},
 {id:"lesser-yellow",en:"Lesser Asiatic Yellow House Bat",bn:"হলদে ঘর-বাদুড়",sci:"Scotophilus kuhlii",diet:"insect",roost:"building",size:"small",noteEn:"Yellowish belly, roosts in roof spaces and palm crowns; a familiar house bat.",noteBn:"হলদে পেট, ছাদের ফাঁক ও তালের মাথায় থাকে; পরিচিত ঘর-বাদুড়।"},
 {id:"greater-yellow",en:"Greater Asiatic Yellow House Bat",bn:"বড় হলদে ঘর-বাদুড়",sci:"Scotophilus heathi",diet:"insect",roost:"building",size:"small",noteEn:"Larger cousin of the lesser yellow house bat; recorded on the Jahangirnagar campus.",noteBn:"হলদে ঘর-বাদুড়ের বড় আত্মীয়; জাহাঙ্গীরনগর ক্যাম্পাসে পাওয়া গেছে।"},
 {id:"dormer",en:"Dormer's Pipistrelle",bn:"ডরমারের চামচিকা",sci:"Scotozous dormeri",diet:"insect",roost:"building",size:"tiny",noteEn:"Pale, almost white belly; hides in cracks, thatch and palm fronds by day.",noteBn:"ফ্যাকাশে প্রায় সাদা পেট; দিনে ফাটল ও খড়ের চালে লুকিয়ে থাকে।"},
 {id:"bamboo",en:"Lesser Bamboo Bat",bn:"বাঁশ-বাদুড়",sci:"Tylonycteris pachypus",diet:"insect",roost:"bamboo",size:"tiny",noteEn:"Flattened head and sticky thumb pads let it squeeze inside hollow bamboo stems.",noteBn:"চ্যাপ্টা মাথা ও আঠালো বুড়ো আঙুলে ফাঁপা বাঁশের ভেতরে ঢুকে থাকতে পারে।"},
 {id:"tomb-long",en:"Long-winged Tomb Bat",bn:"সমাধি বাদুড়",sci:"Taphozous longimanus",diet:"insect",roost:"building",size:"small",noteEn:"Fast, high flier over open ground; roosts in old buildings, wells and tombs.",noteBn:"খোলা জায়গায় দ্রুত ও উঁচুতে ওড়ে; পুরনো ভবন ও কুয়োতে থাকে।"},
 {id:"tomb-pouched",en:"Pouched Tomb Bat",bn:"থলি-সমাধি বাদুড়",sci:"Saccolaimus saccolaimus",diet:"insect",roost:"tree",size:"small",noteEn:"Naked rump and a throat pouch (males); first Bangladesh records came from Jahangirnagar University.",noteBn:"খালি পেছন ও গলায় থলি (পুরুষের); বাংলাদেশে প্রথম জাহাঙ্গীরনগরে পাওয়া যায়।"}
];
const QUIZ=[
 {qEn:"How many bat species did the 2022 review confirm in Bangladesh?",qBn:"২০২২ সালের পর্যালোচনায় বাংলাদেশে কতটি বাদুড় প্রজাতি নিশ্চিত হয়েছে?",opts:["17","31","81"],ans:1,whyEn:"31 confirmed from 8 families; 81 more were rated probable/possible, not confirmed.",whyBn:"৮ পরিবারের ৩১টি নিশ্চিত; আরও ৮১টি সম্ভাব্য, নিশ্চিত নয়।"},
 {qEn:"How many of Bangladesh's bats are fruit bats?",qBn:"বাংলাদেশের বাদুড়ের কয়টি ফলখেকো?",opts:["Three","Half of them","All of them"],ans:0,whyEn:"Flying fox, rousette and short-nosed fruit bat; the rest mostly eat insects.",whyBn:"বড় বাদুড়, কলা বাদুড় ও ছোটনাক কলা বাদুড়; বাকিরা বেশিরভাগ পোকা খায়।"},
 {qEn:"What is the safest rule for date-palm sap (khejur rosh)?",qBn:"খেজুরের রসের ক্ষেত্রে সবচেয়ে নিরাপদ নিয়ম কোনটি?",opts:["Drink it raw if fresh","Never drink it raw — boil first","Raw is fine from a covered pot"],ans:1,whyEn:"WHO/IEDCR: do not drink raw sap; boiling makes it safe, and gur is safe. A covered pot does not make raw sap safe.",whyBn:"কাঁচা রস খাবেন না; ফুটিয়ে খান, গুড় নিরাপদ। ঢাকা পাত্রও কাঁচা রসকে নিরাপদ করে না।"},
 {qEn:"Which is Bangladesh's smallest mammal (Banglapedia)?",qBn:"বাংলাপিডিয়ার মতে বাংলাদেশের সবচেয়ে ছোট স্তন্যপায়ী কোনটি?",opts:["Flying fox","Indian pipistrelle (chamchika)","False vampire bat"],ans:1,whyEn:"About 4.5 cm head-and-body.",whyBn:"মাথা-শরীর প্রায় ৪.৫ সেমি।"},
 {qEn:"Does the greater false vampire bat drink blood?",qBn:"দৈত্য বাদুড় কি রক্ত খায়?",opts:["Yes, nightly","No — insects and small vertebrates","Only in winter"],ans:1,whyEn:"Despite the name it hunts insects and small vertebrates.",whyBn:"নাম সত্ত্বেও এটি পোকা ও ছোট প্রাণী ধরে।"},
 {qEn:"Where does the lesser bamboo bat roost?",qBn:"বাঁশ-বাদুড় কোথায় থাকে?",opts:["Inside hollow bamboo","Under water","In bird nests"],ans:0,whyEn:"Its flattened head fits inside bamboo stems.",whyBn:"চ্যাপ্টা মাথা বাঁশের ভেতরে ঢুকতে পারে।"},
 {qEn:"About what share of listed species were Data Deficient (IUCN BD)?",qBn:"তালিকাভুক্ত প্রজাতির কত অংশ তথ্যঘাটতি ছিল?",opts:["About 5%","About 51%","None"],ans:1,whyEn:"About 51% Data Deficient and 17% Not Evaluated — bats here are under-studied.",whyBn:"প্রায় ৫১% তথ্যঘাটতি — এখানে বাদুড় নিয়ে গবেষণা কম।"},
 {qEn:"Why protect flying-fox roost trees?",qBn:"বড় বাদুড়ের আশ্রয়-গাছ রক্ষা করা উচিত কেন?",opts:["They pollinate and disperse seeds","They scare birds away","No reason"],ans:0,whyEn:"Fruit bats pollinate night flowers and spread seeds of many trees.",whyBn:"ফলখেকো বাদুড় রাতের ফুলে পরাগায়ন করে ও বীজ ছড়ায়।"}
];
const BN_DIGITS="০১২৩৪৫৬৭৮৯";
function bnNum(s){return String(s).replace(/[0-9]/g,d=>BN_DIGITS[+d]);}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function searchSpecies(q,diet){
 q=(q||"").trim().toLowerCase();
 return SPECIES.filter(s=>(!diet||diet==="all"||s.diet===diet)&&(!q||s.en.toLowerCase().includes(q)||s.bn.includes(q)||s.sci.toLowerCase().includes(q)));
}
function identify(size,roost,face){
 return SPECIES.map(s=>{let score=0;
  if(s.size===size)score+=4;
  if(s.roost===roost)score+=3;
  if(face==="dog"&&s.diet==="fruit")score+=3;
  if(face==="bigears"&&s.id==="false-vampire")score+=3;
  if(face==="tiny"&&s.size==="tiny")score+=2;
  return {id:s.id,score};}).sort((a,b)=>b.score-a.score);
}
function sapVerdict(raw,boiled,bitten){
 if(raw)return {level:"danger",en:"STOP — do not drink raw date-palm sap or tari. Fruit bats can contaminate sap pots at night with Nipah virus. Boil sap first; gur/molasses made by heating is safe.",bn:"থামুন — কাঁচা খেজুরের রস বা তাড়ি খাবেন না। রাতে ফলখেকো বাদুড় রসের পাত্রে নিপা ভাইরাস ছড়াতে পারে। রস ফুটিয়ে খান; গুড় নিরাপদ।"};
 if(bitten)return {level:"danger",en:"Throw away fruit with bat-bite marks — do not eat it or feed it to children.",bn:"বাদুড়ের কামড়ের দাগ থাকা ফল ফেলে দিন — নিজে খাবেন না, শিশুদেরও দেবেন না।"};
 if(boiled)return {level:"good",en:"Boiled sap and gur are the safe way to enjoy the season. Keep bats out of pots with a bamboo skirt (bana) — but a skirt alone never makes raw sap safe.",bn:"ফোটানো রস ও গুড়ই নিরাপদ উপায়। বাঁশের বানা দিয়ে পাত্র ঢাকুন — তবে বানা থাকলেও কাঁচা রস নিরাপদ নয়।"};
 return {level:"warn",en:"Answer the questions above. The standing rule: never raw sap, boil first, discard bitten fruit, never handle a bat.",bn:"উপরের প্রশ্নগুলোর উত্তর দিন। নিয়ম: কাঁচা রস নয়, ফুটিয়ে খান, কামড়ানো ফল ফেলুন, বাদুড় ধরবেন না।"};
}
function validateSighting(place,date,count,today){
 if(!place||!place.trim())return "place";
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date||""))return "date";
 const d=new Date(date+"T00:00:00Z");if(isNaN(d)||d.toISOString().slice(0,10)!==date)return "date";
 if(date>today)return "future";
 const n=Number(count);if(!Number.isInteger(n)||n<1||n>5000)return "count";
 return null;
}
function scoreQuiz(answers){let s=0;QUIZ.forEach((q,i)=>{if(answers[i]===q.ans)s++;});return s;}
if(typeof module!=="undefined"&&module.exports){module.exports={FACTS,SPECIES,QUIZ,bnNum,esc,searchSpecies,identify,sapVerdict,validateSighting,scoreQuiz};}

if(typeof document!=="undefined"){
let lang=localStorage.getItem("batbd-lang")||"en";
let favs=JSON.parse(localStorage.getItem("batbd-favs")||"[]");
let sightings=JSON.parse(localStorage.getItem("batbd-sightings")||"[]");
let best=Number(localStorage.getItem("batbd-best")||0);
const T={
 en:{sub:"Bats of Bangladesh — a dusk field guide (offline, bilingual)",tabs:["Guide","Species","Identify","Sap Safety","Sightings","Quiz"],
  guideH:"Why bats matter",guideP:"Bats are roughly a quarter of Bangladesh's mammals. Fruit bats pollinate night-blooming flowers and plant tomorrow's trees; insect bats patrol rice fields and street lights. They are also wild animals: never handle one, and never drink raw date-palm sap.",
  spH:"12 species to know",search:"Search English / বাংলা / scientific name…",all:"All diets",fruit:"Fruit",insect:"Insects",carnivore:"Insects + small prey",fav:"★ favourite",
  idH:"Identify what you saw",idP:"Pick what you noticed. This ranks likely matches — it is a guide, not a certain ID; many small bats need an expert and a licence to handle.",
  size:"Size",roost:"Where was it?",face:"Face / ears",go:"Rank matches",tiny:"Tiny (thumb-sized)",small:"Small (sparrow-sized)",medium:"Medium (pigeon-sized)",large:"Large (crow-sized or bigger)",
  tree:"Tree / palm crown",building:"Building / roof",cave:"Cave / tunnel",bamboo:"Bamboo clump",dog:"Dog-like face, eats fruit",bigears:"Very big ears",tinyclue:"Tiny fluttering at a light",unsure:"Not sure",
  sapH:"Date-palm sap safety (Nipah)",sapRaw:"I am about to drink raw sap / tari",sapBoiled:"The sap has been boiled (or it is gur)",sapBitten:"This fruit has bat-bite marks",sapGo:"Check",
  sapRules:"Standing rules (WHO / IEDCR guidance): never drink raw date-palm sap or tari, even from a covered pot; boil fresh sap before drinking; gur and patali made by heating are safe; discard fruit with bite marks; sap collectors should skirt pots with bamboo (bana); never handle a bat — if bitten or scratched, wash with soap and running water for 15 minutes and go to hospital the same day. Fever or confusion after raw sap: go to hospital immediately. This is awareness, not medical advice.",
  siH:"My sightings (private, on this device)",place:"Place (required)",date:"Date",count:"How many? (1–5000)",species:"Species / description",add:"Add sighting",
  exp:"Export JSON",imp:"Import JSON",erase:"Erase all (type DELETE)",none:"No sightings yet. Watch a big roost tree at dusk and log the fly-out.",
  qH:"Quiz",qGo:"Score my answers",best:"Best score",foot:"Bat BD · offline · no accounts, no tracking, zero network requests. Facts labelled with sources; checklists differ by year and are shown separately. Never handle bats."},
 bn:{sub:"বাংলাদেশের বাদুড় — সন্ধ্যার মাঠ-গাইড (অফলাইন, দ্বিভাষিক)",tabs:["গাইড","প্রজাতি","শনাক্ত","রসের নিরাপত্তা","দেখা","কুইজ"],
  guideH:"বাদুড় কেন গুরুত্বপূর্ণ",guideP:"বাংলাদেশের স্তন্যপায়ীর প্রায় এক-চতুর্থাংশই বাদুড়। ফলখেকো বাদুড় রাতের ফুলে পরাগায়ন করে ও আগামীর গাছ লাগায়; পোকাখেকো বাদুড় ধানক্ষেত ও বাতির চারপাশ পাহারা দেয়। তবে এরা বন্য প্রাণী: কখনো ধরবেন না, কাঁচা খেজুরের রস খাবেন না।",
  spH:"চেনার মতো ১২টি প্রজাতি",search:"ইংরেজি / বাংলা / বৈজ্ঞানিক নাম খুঁজুন…",all:"সব খাদ্য",fruit:"ফল",insect:"পোকা",carnivore:"পোকা + ছোট প্রাণী",fav:"★ প্রিয়",
  idH:"যা দেখলেন শনাক্ত করুন",idP:"যা লক্ষ্য করেছেন বাছুন। এটি সম্ভাব্য মিল সাজায় — নিশ্চিত শনাক্ত নয়; অনেক ছোট বাদুড় চিনতে বিশেষজ্ঞ লাগে।",
  size:"আকার",roost:"কোথায় ছিল?",face:"মুখ / কান",go:"মিল সাজান",tiny:"অতি ছোট (বুড়ো আঙুলের মতো)",small:"ছোট (চড়ুইয়ের মতো)",medium:"মাঝারি (কবুতরের মতো)",large:"বড় (কাকের মতো বা বড়)",
  tree:"গাছ / তালের মাথা",building:"ভবন / ছাদ",cave:"গুহা / সুড়ঙ্গ",bamboo:"বাঁশঝাড়",dog:"কুকুরের মতো মুখ, ফল খায়",bigears:"খুব বড় কান",tinyclue:"বাতির কাছে ছোট্ট ওড়াউড়ি",unsure:"নিশ্চিত নই",
  sapH:"খেজুরের রসের নিরাপত্তা (নিপা)",sapRaw:"আমি কাঁচা রস / তাড়ি খেতে যাচ্ছি",sapBoiled:"রস ফোটানো হয়েছে (বা এটি গুড়)",sapBitten:"এই ফলে বাদুড়ের কামড়ের দাগ আছে",sapGo:"যাচাই করুন",
  sapRules:"নিয়ম (WHO / IEDCR নির্দেশনা): কাঁচা খেজুরের রস বা তাড়ি কখনো খাবেন না, ঢাকা পাত্রের হলেও নয়; রস ফুটিয়ে খান; গুড় ও পাটালি নিরাপদ; কামড়ানো ফল ফেলে দিন; গাছিরা বাঁশের বানা দিয়ে পাত্র ঢাকুন; বাদুড় ধরবেন না — কামড় বা আঁচড় লাগলে সাবান ও চলমান পানিতে ১৫ মিনিট ধুয়ে সেদিনই হাসপাতালে যান। কাঁচা রসের পর জ্বর বা বিভ্রান্তি হলে সঙ্গে সঙ্গে হাসপাতালে যান। এটি সচেতনতা, চিকিৎসা পরামর্শ নয়।",
  siH:"আমার দেখা (ব্যক্তিগত, এই ডিভাইসে)",place:"জায়গা (আবশ্যক)",date:"তারিখ",count:"কয়টি? (১–৫০০০)",species:"প্রজাতি / বিবরণ",add:"যোগ করুন",
  exp:"JSON রপ্তানি",imp:"JSON আমদানি",erase:"সব মুছুন (DELETE লিখুন)",none:"এখনো কিছু নেই। সন্ধ্যায় বড় আশ্রয়-গাছের দিকে তাকিয়ে উড়ে যাওয়া দেখুন ও লিখুন।",
  qH:"কুইজ",qGo:"উত্তর যাচাই করুন",best:"সেরা স্কোর",foot:"Bat BD · অফলাইন · অ্যাকাউন্ট নেই, ট্র্যাকিং নেই, নেটওয়ার্ক অনুরোধ শূন্য। তথ্যে উৎস দেওয়া; তালিকা বছরভেদে আলাদা। বাদুড় ধরবেন না।"}
};
const $=id=>document.getElementById(id);
const num=s=>lang==="bn"?bnNum(s):String(s);
function render(){
 const t=T[lang];document.documentElement.lang=lang;
 $("subtitle").textContent=t.sub;$("foot").textContent=t.foot;
 $("langBtn").textContent=lang==="en"?"বাংলা":"English";
 $("tabs").innerHTML=t.tabs.map((x,i)=>`<button type="button" role="tab" data-tab="${i}" aria-selected="${i===0}">${x}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{
  document.querySelectorAll("#tabs button").forEach(x=>x.setAttribute("aria-selected","false"));
  b.setAttribute("aria-selected","true");
  ["guide","species","identify","sap","sightings","quiz"].forEach((n,i)=>$("tab-"+n).hidden=i!==+b.dataset.tab);});
 $("tab-guide").innerHTML=`<h2>${t.guideH}</h2><p>${t.guideP}</p><div class="grid">`+
  FACTS.map(f=>`<div class="card"><div class="big">${num(f.big)}</div><h3>${lang==="bn"?f.bn:f.en}</h3><p>${lang==="bn"?f.dbn:f.den}</p><p class="muted">${esc(f.src)}</p></div>`).join("")+"</div>";
 $("tab-species").innerHTML=`<h2>${t.spH}</h2><input id="q" type="search" placeholder="${t.search}">
  <select id="diet"><option value="all">${t.all}</option><option value="fruit">${t.fruit}</option><option value="insect">${t.insect}</option><option value="carnivore">${t.carnivore}</option></select>
  <div id="spList" class="grid"></div>`;
 const drawSpecies=()=>{const list=searchSpecies($("q").value,$("diet").value);
  $("spList").innerHTML=list.length?list.map(s=>`<div class="card"><h3>${lang==="bn"?s.bn:s.en}</h3>
   <p class="muted"><i>${esc(s.sci)}</i></p><span class="tag">${t[s.diet]}</span><span class="tag">${t[s.roost]}</span><span class="tag">${t[s.size]}</span>
   <p>${lang==="bn"?s.noteBn:s.noteEn}</p>
   <button type="button" class="ghost" data-fav="${s.id}">${favs.includes(s.id)?"★":"☆"} ${t.fav}</button></div>`).join("")
   :`<p class="muted">—</p>`;
  document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{const id=b.dataset.fav;
   favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];
   localStorage.setItem("batbd-favs",JSON.stringify(favs));drawSpecies();});};
 $("q").oninput=drawSpecies;$("diet").onchange=drawSpecies;drawSpecies();
 $("tab-identify").innerHTML=`<h2>${t.idH}</h2><p>${t.idP}</p>
  <label>${t.size}</label><select id="iSize"><option value="tiny">${t.tiny}</option><option value="small">${t.small}</option><option value="medium">${t.medium}</option><option value="large">${t.large}</option></select>
  <label>${t.roost}</label><select id="iRoost"><option value="tree">${t.tree}</option><option value="building">${t.building}</option><option value="cave">${t.cave}</option><option value="bamboo">${t.bamboo}</option></select>
  <label>${t.face}</label><select id="iFace"><option value="dog">${t.dog}</option><option value="bigears">${t.bigears}</option><option value="tiny">${t.tinyclue}</option><option value="unsure">${t.unsure}</option></select>
  <button type="button" class="act" id="iBtn">${t.go}</button><div id="iOut"></div>`;
 $("iBtn").onclick=()=>{const r=identify($("iSize").value,$("iRoost").value,$("iFace").value).slice(0,3);
  $("iOut").innerHTML=r.map(x=>{const s=SPECIES.find(y=>y.id===x.id);
   return `<div class="card"><h3>${lang==="bn"?s.bn:s.en}</h3><div class="bar"><i style="width:${x.score*10}%"></i></div><p class="muted">${num(x.score)}/10</p></div>`;}).join("");};
 $("tab-sap").innerHTML=`<h2>${t.sapH}</h2><div class="safety"><p>${t.sapRules}</p></div>
  <label><input type="checkbox" id="sapRaw" style="width:auto"> ${t.sapRaw}</label><br>
  <label><input type="checkbox" id="sapBoiled" style="width:auto"> ${t.sapBoiled}</label><br>
  <label><input type="checkbox" id="sapBitten" style="width:auto"> ${t.sapBitten}</label><br>
  <button type="button" class="act" id="sapBtn">${t.sapGo}</button><div id="sapOut"></div>`;
 $("sapBtn").onclick=()=>{const v=sapVerdict($("sapRaw").checked,$("sapBoiled").checked,$("sapBitten").checked);
  $("sapOut").innerHTML=`<div class="card"><span class="tag ${v.level==="danger"?"danger":v.level==="good"?"good":"warn"}">${v.level}</span><p>${lang==="bn"?v.bn:v.en}</p></div>`;};
 const today=new Date().toISOString().slice(0,10);
 $("tab-sightings").innerHTML=`<h2>${t.siH}</h2>
  <label>${t.place}</label><input id="sPlace"><label>${t.date}</label><input id="sDate" type="date" value="${today}">
  <label>${t.count}</label><input id="sCount" type="number" min="1" max="5000" value="1">
  <label>${t.species}</label><input id="sSpecies">
  <button type="button" class="act" id="sAdd">${t.add}</button><p id="sMsg"></p><div id="sList"></div>
  <button type="button" class="ghost" id="sExp">${t.exp}</button>
  <textarea id="sJson" rows="4" placeholder="JSON"></textarea>
  <button type="button" class="ghost" id="sImp">${t.imp}</button>
  <input id="sDel" placeholder="DELETE"><button type="button" class="ghost" id="sErase">${t.erase}</button>`;
 const drawSightings=()=>{$("sList").innerHTML=sightings.length?sightings.map(s=>
   `<div class="card"><h3>${esc(s.place)}</h3><p>${num(s.date)} · ×${num(s.count)} · ${esc(s.species||"")}</p></div>`).join("")
   :`<p class="muted">${t.none}</p>`;};
 drawSightings();
 $("sAdd").onclick=()=>{const err=validateSighting($("sPlace").value,$("sDate").value,$("sCount").value,today);
  if(err){$("sMsg").className="err";$("sMsg").textContent="✗ "+err;return;}
  sightings.push({place:$("sPlace").value.trim(),date:$("sDate").value,count:Number($("sCount").value),species:$("sSpecies").value.trim()});
  localStorage.setItem("batbd-sightings",JSON.stringify(sightings));$("sMsg").className="ok";$("sMsg").textContent="✓";drawSightings();};
 $("sExp").onclick=()=>{$("sJson").value=JSON.stringify(sightings);};
 $("sImp").onclick=()=>{try{const v=JSON.parse($("sJson").value);
   if(!Array.isArray(v)||v.some(s=>validateSighting(s.place,s.date,s.count,today)))throw new Error("bad");
   sightings=v;localStorage.setItem("batbd-sightings",JSON.stringify(sightings));drawSightings();
   $("sMsg").className="ok";$("sMsg").textContent="✓";}
  catch(e){$("sMsg").className="err";$("sMsg").textContent="✗ JSON";}};
 $("sErase").onclick=()=>{if($("sDel").value!=="DELETE"){$("sMsg").className="err";$("sMsg").textContent="✗ DELETE";return;}
  sightings=[];localStorage.setItem("batbd-sightings","[]");drawSightings();};
 $("tab-quiz").innerHTML=`<h2>${t.qH}</h2><p class="muted">${t.best}: ${num(best)}/${num(QUIZ.length)}</p>`+
  QUIZ.map((q,i)=>`<div class="card"><h3>${num(i+1)}. ${lang==="bn"?q.qBn:q.qEn}</h3>`+
   q.opts.map((o,j)=>`<label style="display:block;font-weight:400"><input type="radio" name="q${i}" value="${j}" style="width:auto"> ${esc(o)}</label>`).join("")+
   `<p class="muted" id="why${i}"></p></div>`).join("")+
  `<button type="button" class="act" id="qBtn">${t.qGo}</button><p id="qOut"></p>`;
 $("qBtn").onclick=()=>{const ans=QUIZ.map((q,i)=>{const el=document.querySelector(`input[name=q${i}]:checked`);return el?+el.value:-1;});
  const s=scoreQuiz(ans);if(s>best){best=s;localStorage.setItem("batbd-best",String(best));}
  QUIZ.forEach((q,i)=>$("why"+i).textContent=(ans[i]===q.ans?"✓ ":"✗ ")+(lang==="bn"?q.whyBn:q.whyEn));
  $("qOut").textContent=`${num(s)}/${num(QUIZ.length)}`;};
}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("batbd-lang",lang);render();};
render();
}
