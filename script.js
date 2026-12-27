const BANK={
"Umum":"BUKU:Kumpulan kertas berjilid untuk dibaca;MEJA:Perabot untuk menulis atau makan;KURSI:Tempat duduk berkaki;PINTU:Jalan masuk ke ruangan;JENDELA:Lubang berdaun kaca pada dinding;SEPEDA:Kendaraan roda dua yang dikayuh;PAYUNG:Pelindung dari hujan;CERMIN:Kaca pemantul bayangan;LEMARI:Tempat menyimpan pakaian;BANTAL:Alas kepala saat tidur;SENDOK:Alat makan untuk menyuap kuah;GUNTING:Alat pemotong kertas;LAMPU:Penerang ruangan;SAPU:Alat membersihkan lantai;KUNCI:Alat pembuka gembok;TOPI:Penutup kepala",
"Indonesia":"SOEKARNO:Presiden pertama Indonesia;HATTA:Wakil presiden pertama Indonesia;PANCASILA:Dasar negara Indonesia;GARUDA:Burung lambang negara;JAKARTA:Tempat proklamasi 1945 dibacakan;BOROBUDUR:Candi Buddha besar di Magelang;PRAMBANAN:Candi Hindu di dekat Yogyakarta;KARTINI:Pelopor emansipasi wanita;DIPONEGORO:Pangeran pemimpin Perang Jawa;MAJAPAHIT:Kerajaan dengan patih Gajah Mada;SRIWIJAYA:Kerajaan maritim di Sumatra;ANGKLUNG:Alat musik bambu yang digoyang;BATIK:Kain bermotif dibuat dengan malam;RENDANG:Masakan daging khas Minang;TOBA:Danau vulkanik di Sumatra Utara;WAYANG:Seni pertunjukan dengan dalang",
"Dunia":"TOKYO:Ibu kota Jepang;PARIS:Kota Menara Eiffel;LONDON:Ibu kota Inggris;ROMA:Ibu kota Italia;KAIRO:Ibu kota Mesir;BEIJING:Ibu kota Tiongkok;ASIA:Benua terluas;AFRIKA:Benua tempat Gurun Sahara;EROPA:Benua tempat Jerman berada;PASIFIK:Samudra terluas;NIL:Sungai panjang yang melintasi Mesir;AMAZON:Sungai besar di Amerika Selatan;EVEREST:Puncak tertinggi di dunia;BRASIL:Negara terluas di Amerika Selatan;KANADA:Negara berlambang daun maple;INDIA:Negara tempat Taj Mahal",
"Islami":"SUBUH:Salat wajib saat fajar;ZUHUR:Salat wajib tengah hari;ASAR:Salat wajib sore hari;MAGRIB:Salat wajib setelah matahari terbenam;ISYA:Salat wajib malam hari;RAMADAN:Bulan wajib berpuasa;ZAKAT:Harta wajib untuk yang berhak;HAJI:Ibadah ke Baitullah pada Zulhijah;KABAH:Kiblat umat Islam;WUDU:Bersuci sebelum salat;MEKAH:Kota kelahiran Nabi Muhammad;MADINAH:Kota tujuan hijrah Nabi;ADAM:Nabi pertama;NUH:Nabi yang membuat bahtera;MUSA:Nabi yang membelah laut;MASJID:Tempat ibadah umat Islam",
"Sains dan Alam":"OKSIGEN:Gas yang kita hirup untuk bernapas;MATAHARI:Bintang pusat tata surya;BULAN:Satelit alami Bumi;MARS:Planet merah;JUPITER:Planet terbesar;GRAVITASI:Gaya tarik Bumi;JANTUNG:Organ pemompa darah;PARU:Organ pertukaran udara;AKAR:Penyerap air pada tumbuhan;DAUN:Tempat utama fotosintesis;GAJAH:Hewan darat berbelalai;JERAPAH:Hewan berleher sangat panjang;KOMODO:Kadal raksasa asli Indonesia;LEBAH:Serangga penghasil madu;PAUS:Mamalia laut raksasa;ATOM:Partikel penyusun unsur",
"Basa Jawa":"SEGA:Beras sing wis mateng;BANYU:Sing diombe saben dina;OMAH:Papan kanggo manggon;SEGARA:Banyu asin sing jembar;GENI:Sing panas lan murub;PITIK:Kewan sing kluruk utawa petok;ASU:Kewan sing njegog;KEBO:Kewan sing ngluku sawah;GEDHANG:Woh kuning sing dawa;KLAPA:Woh sing ana santene;SRENGENGE:Sumunar ing wayah awan;REMBULAN:Sumunar ing wayah bengi;SIRAH:Perangan awak paling dhuwur;SIKIL:Kanggo mlaku;MRIPAT:Kanggo ndeleng;KUPING:Kanggo ngrungokake",
"English":"APPLE:A red or green fruit;WATER:You drink it every day;HOUSE:A place to live in;SCHOOL:A place where students learn;TEACHER:A person who teaches;BOOK:You read it;CHAIR:You sit on it;TABLE:Furniture with a flat top;SUN:It shines in the daytime;MOON:It shines at night;FISH:An animal that swims with fins;BIRD:An animal with feathers;RAIN:Water falling from clouds;GREEN:The color of grass;MOTHER:A female parent;EYE:You see with it"};
const pairs=t=>t.split(' ').map(x=>x.split(':'));
const NUM=['','SATU','DUA','TIGA','EMPAT','LIMA','ENAM','TUJUH','DELAPAN','SEMBILAN','SEPULUH','SEBELAS'];
const eja=n=>n<12?NUM[n]:n<20?NUM[n-10]+'BELAS':NUM[n/10|0]+'PULUH'+NUM[n%10];
const EXTRA={'Kosakata':[],'Ibu Kota':[],'Matematika':[]};
for(const[e,i]of pairs("cat:KUCING dog:ANJING cow:SAPI goat:KAMBING sheep:DOMBA horse:KUDA chicken:AYAM duck:BEBEK fish:IKAN bird:BURUNG snake:ULAR frog:KATAK ant:SEMUT bee:LEBAH mosquito:NYAMUK elephant:GAJAH tiger:HARIMAU lion:SINGA monkey:MONYET rabbit:KELINCI mouse:TIKUS crocodile:BUAYA turtle:PENYU deer:RUSA bear:BERUANG wolf:SERIGALA butterfly:KUPUKUPU spider:LABALABA whale:PAUS shark:HIU rice:NASI water:AIR milk:SUSU salt:GARAM sugar:GULA egg:TELUR meat:DAGING bread:ROTI banana:PISANG mango:MANGGA coconut:KELAPA orange:JERUK grape:ANGGUR watermelon:SEMANGKA pineapple:NANAS onion:BAWANG chili:CABAI corn:JAGUNG potato:KENTANG carrot:WORTEL spinach:BAYAM cucumber:MENTIMUN eggplant:TERONG head:KEPALA hair:RAMBUT eye:MATA nose:HIDUNG ear:TELINGA mouth:MULUT tooth:GIGI tongue:LIDAH neck:LEHER shoulder:BAHU hand:TANGAN finger:JARI foot:KAKI knee:LUTUT stomach:PERUT back:PUNGGUNG heart:JANTUNG blood:DARAH bone:TULANG skin:KULIT sky:LANGIT sun:MATAHARI moon:BULAN star:BINTANG cloud:AWAN rain:HUJAN wind:ANGIN mountain:GUNUNG river:SUNGAI sea:LAUT lake:DANAU forest:HUTAN tree:POHON leaf:DAUN flower:BUNGA root:AKAR stone:BATU sand:PASIR soil:TANAH fire:API house:RUMAH door:PINTU window:JENDELA roof:ATAP floor:LANTAI wall:DINDING table:MEJA chair:KURSI bed:RANJANG pillow:BANTAL blanket:SELIMUT mirror:CERMIN cupboard:LEMARI plate:PIRING spoon:SENDOK fork:GARPU knife:PISAU glass:GELAS broom:SAPU umbrella:PAYUNG bag:TAS shoe:SEPATU shirt:KEMEJA hat:TOPI book:BUKU paper:KERTAS ruler:PENGGARIS teacher:GURU student:MURID doctor:DOKTER farmer:PETANI fisherman:NELAYAN trader:PEDAGANG mother:IBU father:AYAH child:ANAK friend:TEMAN morning:PAGI night:MALAM yesterday:KEMARIN tomorrow:BESOK week:MINGGU year:TAHUN red:MERAH blue:BIRU green:HIJAU yellow:KUNING black:HITAM white:PUTIH big:BESAR small:KECIL long:PANJANG short:PENDEK hot:PANAS cold:DINGIN new:BARU old:LAMA fast:CEPAT slow:LAMBAT happy:SENANG sad:SEDIH eat:MAKAN drink:MINUM sleep:TIDUR walk:BERJALAN read:MEMBACA write:MENULIS")){EXTRA.Kosakata.push({a:i,h:'Bahasa Indonesia dari "'+e+'"'});EXTRA.Kosakata.push({a:e.toUpperCase(),h:'Bahasa Inggris dari "'+i.toLowerCase()+'"'})}
for(const[n,k]of pairs("Jepang:Tokyo Prancis:Paris Inggris:London Italia:Roma Mesir:Kairo Tiongkok:Beijing Thailand:Bangkok Malaysia:KualaLumpur Filipina:Manila Vietnam:Hanoi Kamboja:PhnomPenh Laos:Vientiane Korea_Selatan:Seoul India:NewDelhi Pakistan:Islamabad Nepal:Kathmandu Iran:Teheran Irak:Baghdad Arab_Saudi:Riyadh Yordania:Amman Lebanon:Beirut Qatar:Doha Turki:Ankara Rusia:Moskow Jerman:Berlin Spanyol:Madrid Portugal:Lisbon Belanda:Amsterdam Belgia:Brussel Swiss:Bern Austria:Wina Yunani:Athena Polandia:Warsawa Swedia:Stockholm Norwegia:Oslo Finlandia:Helsinki Denmark:Kopenhagen Irlandia:Dublin Ceko:Praha Hungaria:Budapest Rumania:Bukares Ukraina:Kyiv Kanada:Ottawa Meksiko:MexicoCity Kuba:Havana Peru:Lima Cile:Santiago Argentina:BuenosAires Kolombia:Bogota Venezuela:Caracas Ekuador:Quito Australia:Canberra Selandia_Baru:Wellington Maroko:Rabat Kenya:Nairobi Ethiopia:AddisAbaba Ghana:Accra Senegal:Dakar Sudan:Khartoum Tunisia:Tunis Uzbekistan:Tashkent Mongolia:Ulanbator Bangladesh:Dhaka")){const neg=n.replace('_',' ');EXTRA['Ibu Kota'].push({a:k.toUpperCase(),h:'Ibu kota '+neg});EXTRA['Ibu Kota'].push({a:n.replace('_','').toUpperCase(),h:'Negara beribu kota '+k.replace(/([a-z])([A-Z])/g,'$1 $2')})}
for(let x=2;x<=90;x++)for(let y=2;y<=12;y++)for(const[s,v]of[['+',x+y],['-',x-y],['×',x*y]])if(v>0&&v<100&&eja(v).length<=11)EXTRA.Matematika.push({a:eja(v),h:x+' '+s+' '+y+' = ? (huruf)'});
const CATS=[...Object.keys(BANK),...Object.keys(EXTRA)],words=c=>(EXTRA[c]||BANK[c].split(';').map(s=>{const[a,h]=s.split(':');return{a,h}})).filter(w=>w.a.length>1&&w.a.length<=11);
function rng(s){return()=>(s=(s*48271)%2147483647)/2147483647}
function shuffle(a,r=Math.random){a=[...a];for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
function fits(g,w,r,c,d){const dr=d,dc=1-d;let cross=0;
 if(g[[r-dr,c-dc]]||g[[r+dr*w.length,c+dc*w.length]])return 0;
 for(let i=0;i<w.length;i++){const y=r+dr*i,x=c+dc*i,o=g[[y,x]];
  if(o){if(o!==w[i]||g['d'+d+[y,x]])return 0;cross++}
  else if(g[[y+dc,x+dr]]||g[[y-dc,x-dr]])return 0}
 return cross}
function generate(cat,level){
 const r=rng((CATS.indexOf(cat)+1)*1000+level*7919);let best=[];
 for(let t=0;t<30&&best.length<7;t++){
  const g={},placed=[];
  const put=(w,y,x,d)=>{for(let i=0;i<w.a.length;i++){const p=[y+d*i,x+(1-d)*i];g[p]=w.a[i];g['d'+d+p]=1}placed.push({...w,r:y,c:x,d})};
  for(const w of shuffle(words(cat),r)){
   if(placed.length>=7)break;
   if(placed.some(p=>p.a===w.a))continue;
   if(!placed.length){put(w,0,0,0);continue}
   const opts=[];
   for(const p of placed)for(let i=0;i<p.a.length;i++)for(let j=0;j<w.a.length;j++)if(p.a[i]===w.a[j]){
    const d=1-p.d,y=p.r+p.d*i-d*j,x=p.c+(1-p.d)*i-(1-d)*j;
    const q=[...placed,{r:y,c:x,d,a:w.a}];
    const W=Math.max(...q.map(k=>k.c+(k.d?1:k.a.length)))-Math.min(...q.map(k=>k.c));
    if(W<=11&&fits(g,w.a,y,x,d))opts.push([y,x,d])}
   if(opts.length)put(w,...opts[r()*opts.length|0])}
  if(placed.length>best.length)best=placed}
 const mr=Math.min(...best.map(w=>w.r)),mc=Math.min(...best.map(w=>w.c));
 best.forEach(w=>{w.r-=mr;w.c-=mc});
 best.sort((a,b)=>a.r-b.r||a.c-b.c);let n=0,last='';
 best.forEach(w=>{const k=w.r+','+w.c;if(k!==last){n++;last=k}w.n=n});
 return best}
if(typeof module!=='undefined')module.exports={generate,CATS,words};
else{
const VER='03';let S={name:'Pemain',coin:100,xp:0,done:{},fill:{},sound:1,dark:0,quiz:0};
try{Object.assign(S,JSON.parse(localStorage.ktp||'{}'))}catch(e){}
const save=()=>{try{localStorage.ktp=JSON.stringify(S)}catch(e){}document.body.className=S.dark?'dark':''};
const app=document.getElementById('app');let ac,G;
function beep(f){if(!S.sound)return;ac=ac||new AudioContext();const o=ac.createOscillator(),v=ac.createGain();o.frequency.value=f;v.gain.value=.08;o.connect(v);v.connect(ac.destination);o.start();o.stop(ac.currentTime+.18)}
function el(html,keep){app.innerHTML=html;if(!keep)scrollTo(0,0)}
function on(sel,fn){app.querySelectorAll(sel).forEach((b,i)=>b.onclick=()=>fn(b,i))}
const head=(t,back)=>`<header><button id="back">Kembali</button><h2>${t}</h2><b>🪙 ${S.coin}</b></header>`;
const back=fn=>app.querySelector('#back').onclick=()=>{G=null;fn()};
function home(){save();const n=Object.keys(S.done).length;
 el(`<h1>KIRANA TTS PINTAR</h1><img class="hero" src="assets/kirana-character.png" alt="Kirana">
 <p class="info"><b id="nm"></b> · Level ${1+(S.xp/100|0)} · 🪙 ${S.coin}<br>${n} dari ${CATS.length*30} level selesai</p><progress style="width:100%" max="${CATS.length*30}" value="${n}"></progress>
 <div class="grid2">${CATS.map(c=>`<button class="cat">TTS ${c}</button>`).join('')}<button id="quiz">Kuis Pintar</button></div>
 <div class="grid2"><button id="ren">Ganti nama</button><button id="snd">Suara ${S.sound?'ON':'OFF'}</button><button id="drk">Mode ${S.dark?'terang':'gelap'}</button><button id="rst">Reset data</button><button id="x1">Catatan Kirana</button><button id="x2">Suara Kirana</button><button id="x3">Pilihan lagu</button><button id="x4">Sinkron Gist</button><button id="x5">Info Game</button></div>
 <p class="info">Creator: KIRANA CANTIK · Versi ${VER}</p>`);
 app.querySelector('#nm').textContent=S.name;extras();
 on('.cat',(b,i)=>levels(CATS[i]));on('#quiz',quiz);
 on('#ren',()=>{const v=prompt('Nama pemain',S.name);if(v&&v.trim())S.name=v.trim().slice(0,20);home()});
 on('#snd',()=>{S.sound^=1;home()});on('#drk',()=>{S.dark^=1;home()});
 on('#rst',()=>{if(confirm('Hapus semua progres?')){try{['ktp','ktpRec','ktpTok'].forEach(k=>localStorage.removeItem(k))}catch(e){}location.reload()}})}
function levels(c){el(head('TTS '+c)+`<div class="grid2">${Array.from({length:30},(_,i)=>`<button class="lv">Level ${i+1}${S.done[c+i]?' ✅':''}</button>`).join('')}</div>`);
 back(home);on('.lv',(b,i)=>play(c,i))}
function play(c,l){
 const ws=generate(c,l+1),cells={};let H=0,W=0;
 ws.forEach((w,k)=>{for(let i=0;i<w.a.length;i++){const y=w.r+w.d*i,x=w.c+(1-w.d)*i,p=y+'_'+x;cells[p]=cells[p]||{s:w.a[i],ws:[]};cells[p].ws.push(k);if(!i)cells[p].n=w.n;H=Math.max(H,y+1);W=Math.max(W,x+1)}});
 const keyOf=w=>Array.from({length:w.a.length},(_,i)=>(w.r+w.d*i)+'_'+(w.c+(1-w.d)*i));
 G={c,l,ws,cells,H,W,keyOf,a:0,i:0,id:c+l};S.fill[G.id]=S.fill[G.id]||{};draw();say('mulai')}
function draw(){const{ws,cells,H,W,keyOf,id}=G,f=S.fill[id],w=ws[G.a],ks=keyOf(w);
 let b='';for(let y=0;y<H;y++)for(let x=0;x<W;x++){const p=y+'_'+x,q=cells[p];
  if(!q){b+='<div class="c x"></div>';continue}
  const good=q.ws.some(k=>keyOf(ws[k]).every(z=>f[z]===cells[z].s));
  b+=`<div class="c ${p===ks[G.i]?'cur':good?'ok':ks.includes(p)?'hl':''}" data-p="${p}"><small>${q.n||''}</small>${f[p]||''}</div>`}
 el(head(`${G.c} ${G.l+1}`)+`<div class="board" style="grid-template-columns:repeat(${W},1fr);max-width:${W*44}px">${b}</div>
 <div class="clue"><button id="prev">‹</button><p>${w.n} ${w.d?'Menurun':'Mendatar'}: ${w.h} (${w.a.length})</p><button id="next">›</button></div>
 <div class="row"><button class="h">Huruf 🪙10</button><button class="h">Hapus salah 🪙5</button><button class="h">Jawab 🪙30</button></div>
 ${['QWERTYUIOP','ASDFGHJKL','ZXCVBNM⌫'].map(r=>`<div class="row">${[...r].map(k=>`<button class="key">${k}</button>`).join('')}</div>`).join('')}`,true);
 const G_c=G.c;
 app.querySelector('#back').onclick=()=>{G=null;levels(G_c)};
 on('[data-p]',d=>{const p=d.dataset.p,l=cells[p].ws;if(p===ks[G.i]&&l.length>1)G.a=l.find(k=>k!==G.a);else if(!l.includes(G.a))G.a=l[0];G.i=keyOf(ws[G.a]).indexOf(p);draw()});
 on('#prev',()=>move(-1));on('#next',()=>move(1));on('.key',k=>type(k.textContent));on('.h',(x,i)=>help(i))}
function move(s){G.a=(G.a+s+G.ws.length)%G.ws.length;G.i=0;draw()}
function type(k){const f=S.fill[G.id],ks=G.keyOf(G.ws[G.a]);
 if(k==='⌫'){if(!f[ks[G.i]]&&G.i)G.i--;delete f[ks[G.i]]}
 else{f[ks[G.i]]=k;if(G.i<ks.length-1)G.i++}
 after()}
function help(t){const f=S.fill[G.id],ks=G.keyOf(G.ws[G.a]),cost=[10,5,30][t];
 const wrong=ks.filter(p=>f[p]&&f[p]!==G.cells[p].s),need=ks.filter(p=>f[p]!==G.cells[p].s);
 const target=t===0?need.slice(0,1):t===1?wrong:need;
 if(!target.length)return alert('Tidak ada yang perlu dibantu.');
 if(S.coin<cost)return alert('Koin belum cukup.');
 if(!confirm(`Pakai ${cost} koin?`))return;
 S.coin-=cost;target.forEach(p=>t===1?delete f[p]:f[p]=G.cells[p].s);after()}
function after(){const f=S.fill[G.id],win=Object.keys(G.cells).every(p=>f[p]===G.cells[p].s);
 save();draw();
 if(win){beep(880);say('menang');const first=!S.done[G.id];if(first){S.done[G.id]=1;S.coin+=20;S.xp+=25;save()}
  const c=G.c;G=null;el(`<h1>Hebat, level selesai!</h1><img class="hero" src="assets/kirana-character.png" alt="Kirana senang"><p class="info">${first?'+20 koin dan +25 XP':'Level ini sudah pernah selesai'}</p><button class="opt" id="ok">Pilih level lain</button>`);on('#ok',()=>levels(c))}
 else if(G.keyOf(G.ws[G.a]).every(p=>f[p]===G.cells[p].s)){beep(660);say('benar')}}
function quiz(){const c=CATS[Math.random()*CATS.length|0],four=[...new Map(shuffle(words(c)).map(w=>[w.a,w])).values()].slice(0,4),q=four[0],o=shuffle(four);
 el(head('Kuis '+c)+`<p class="clue">${q.h}</p>${o.map(x=>`<button class="opt a">${x.a}</button>`).join('')}<p class="info" id="res">Skor benar: ${S.quiz}</p>`);
 back(home);let done=0;
 on('.a',(b,i)=>{if(done)return;done=1;const ok=o[i]===q;if(ok){S.quiz++;S.coin+=2;beep(660)}else beep(200);save();
  app.querySelector('#res').innerHTML=`${ok?'Benar! +2 koin':'Salah. Jawabannya '+q.a}<br><button id="nx">Soal berikutnya</button>`;on('#nx',quiz)})}
const DEF={mulai:'Semangat, ayo belajar!;Halo, ayo main bersama Kirana!',benar:'Kamu hebat!;Pintar sekali!',menang:'Selamat, kamu juara!'};
const rec=()=>{try{return JSON.parse(localStorage.ktpRec||'{}')}catch(e){return{}}};
function say(k){if(!S.sound)return;const a=rec()[k];if(a){new Audio(a).play().catch(()=>{});return}
 if(!window.speechSynthesis)return;const t=((S.voice||{})[k]||DEF[k]).split(';'),u=new SpeechSynthesisUtterance(t[Math.random()*t.length|0]);u.lang='id-ID';u.pitch=1.5;speechSynthesis.cancel();speechSynthesis.speak(u)}
const SONGS={'Ceria':[523,659,784,659,880,784,659,587],'Santai':[392,440,523,440,392,330,294,330],'Semangat':[523,523,784,784,698,659,587,784]};
let timer,step=0,file;
function music(){clearInterval(timer);if(file)file.pause();
 if(S.song==='File saya'&&file){file.play().catch(()=>{});return}
 const m=SONGS[S.song];if(!m)return;ac=ac||new AudioContext();ac.resume();
 timer=setInterval(()=>{const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime;o.type='triangle';o.frequency.value=m[step++%m.length];v.gain.setValueAtTime(.05,t);v.gain.exponentialRampToValueAtTime(.001,t+.35);o.connect(v);v.connect(ac.destination);o.start();o.stop(t+.36)},380)}
addEventListener('pointerdown',music,{once:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearInterval(timer);if(file)file.pause()}else music()});
function page(t,h){el(head(t)+h);back(home)}
function songs(){page('Pilihan lagu',['Mati',...Object.keys(SONGS),'File saya'].map(n=>`<button class="opt s">${n}${(S.song||'Mati')===n?' ✅':''}</button>`).join('')+'<p class="info">Lagu dari HP (berlaku sampai game ditutup):</p><input type="file" id="f" accept="audio/*">');
 on('.s',b=>{const n=b.textContent.replace(' ✅','');if(n==='File saya'&&!file)return alert('Pilih file lagu dulu.');S.song=n;save();music();songs()});
 app.querySelector('#f').onchange=e=>{const x=e.target.files[0];if(!x)return;if(file)file.pause();file=new Audio(URL.createObjectURL(x));file.loop=true;S.song='File saya';save();music();songs()}}
function notes(){page('Catatan Kirana','<textarea id="n" rows="14" placeholder="Tulis catatanmu di sini"></textarea><p class="info">Tersimpan otomatis</p>');
 const n=app.querySelector('#n');n.value=S.notes||'';n.oninput=()=>{S.notes=n.value;save()}}
function info(){page('Info Game',`<img class="hero" src="assets/kirana-character.png" alt="Kirana"><p class="info">KIRANA TTS PINTAR versi ${VER}<br>Game dibuat oleh <b>KIRANA CANTIK</b><br><br>Kritik dan saran: 085604987866</p><a class="opt" href="https://wa.me/6285604987866" target="_blank" rel="noopener">Kirim lewat WhatsApp</a>`)}
function voice(){const L={mulai:'Saat mulai level',benar:'Saat kata benar',menang:'Saat menang'},r=rec();
 page('Suara Kirana','<p class="info">Edit kalimat (pisahkan dengan ;) atau rekam suaramu, maksimal 4 detik. Rekaman menggantikan kalimat.</p>'+Object.keys(L).map(k=>`<p><b>${L[k]}</b>${r[k]?' (pakai rekaman)':''}</p><textarea data-k="${k}" rows="2"></textarea><div class="row"><button class="t" value="${k}">Coba</button><button class="m" value="${k}">Rekam</button><button class="d" value="${k}">Hapus rekaman</button></div>`).join(''));
 app.querySelectorAll('[data-k]').forEach(a=>{const k=a.dataset.k;a.value=(S.voice||{})[k]||DEF[k];a.oninput=()=>{(S.voice=S.voice||{})[k]=a.value.trim();save()}});
 on('.t',b=>S.sound?say(b.value):alert('Suara sedang OFF.'));
 on('.d',b=>{const x=rec();delete x[b.value];localStorage.ktpRec=JSON.stringify(x);voice()});
 on('.m',async b=>{try{const st=await navigator.mediaDevices.getUserMedia({audio:true}),m=new MediaRecorder(st),c=[];b.textContent='Merekam...';b.disabled=true;
  m.ondataavailable=e=>c.push(e.data);m.onstop=()=>{st.getTracks().forEach(t=>t.stop());const fr=new FileReader();fr.onload=()=>{try{const x=rec();x[b.value]=fr.result;localStorage.ktpRec=JSON.stringify(x)}catch(e){alert('Penyimpanan penuh.')}if(b.isConnected)voice()};fr.readAsDataURL(new Blob(c,{type:m.mimeType}))};
  m.start();setTimeout(()=>m.stop(),4000)}catch(e){alert('Mikrofon tidak bisa dipakai. Izinkan mikrofon dan buka lewat HTTPS.')}})}
const FN='kirana-tts.json';
async function api(path,opt={}){const r=await fetch('https://api.github.com/gists'+path,{...opt,cache:'no-store',headers:{Authorization:'Bearer '+localStorage.ktpTok,Accept:'application/vnd.github+json'}});if(!r.ok)throw Error(r.status===401?'Token salah atau kedaluwarsa':'GitHub menolak ('+r.status+')');return r.json()}
const findId=async()=>((await api('?per_page=100')).find(g=>g.files[FN])||{}).id;
function sync(){page('Sinkron GitHub Gist','<p class="info">Isi token GitHub dengan izin <b>gist</b> saja. Token hanya disimpan di HP ini.</p><input type="password" id="tk" placeholder="Token GitHub" style="width:100%;padding:12px"><button class="opt g">Simpan ke Gist</button><button class="opt g">Ambil dari Gist</button><button class="opt g">Hapus token</button><p class="info" id="st"></p>');
 const tk=app.querySelector('#tk'),st=app.querySelector('#st');tk.value=localStorage.ktpTok||'';
 on('.g',async(b,i)=>{if(i===2){delete localStorage.ktpTok;tk.value='';st.textContent='Token dihapus.';return}
  if(!tk.value.trim())return st.textContent='Isi token dulu.';localStorage.ktpTok=tk.value.trim();st.textContent='Memproses...';
  try{const id=await findId();
   if(i===0){await api(id?'/'+id:'',{method:id?'PATCH':'POST',body:JSON.stringify({description:'Data KIRANA TTS PINTAR',public:false,files:{[FN]:{content:JSON.stringify(S)}}})});st.textContent='Data tersimpan di Gist.'}
   else{if(!id)return st.textContent='Belum ada data di Gist.';const d=JSON.parse((await api('/'+id)).files[FN].content);if(!confirm('Ganti data di HP ini dengan data Gist?'))return st.textContent='Dibatalkan.';Object.assign(S,d);save();music();st.textContent='Data berhasil diambil.'}
  }catch(e){st.textContent='Gagal: '+e.message}})}
function extras(){on('#x1',notes);on('#x2',voice);on('#x3',songs);on('#x4',sync);on('#x5',info)}
addEventListener('keydown',e=>{if(!G)return;if(e.key==='Backspace')type('⌫');else if(/^[a-z]$/i.test(e.key))type(e.key.toUpperCase())});
home();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{});
}
