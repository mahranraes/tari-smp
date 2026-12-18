/* Kunci PIN (opsional) dan Tutup aplikasi.
   PIN disimpan terpisah dari data utama, sehingga tidak ikut ke file cadangan.
   PIN hanya mengunci layar; data tidak dienkripsi. */
(function(){
const KK=K+'-kunci', JEDA_KUNCI=60000;
const baca=()=>{try{return JSON.parse(localStorage.getItem(KK))}catch(e){return null}};
const tulis=o=>{try{localStorage.setItem(KK,JSON.stringify(o));return true}catch(e){alert('Pengaturan PIN gagal disimpan. Penyimpanan penuh atau diblokir.');return false}};
const adaPin=()=>!!(baca()||{}).h;
const plugin=()=>{const C=window.Capacitor;return C&&C.isNativePlatform&&C.isNativePlatform()&&C.Plugins&&C.Plugins.App||null};
const acak=()=>crypto.getRandomValues(new Uint32Array(1))[0];
function sidik(t,garam){let a=0x811c9dc5,b=0x1000193;const s=garam+':'+t;
  for(let r=0;r<3000;r++)for(let i=0;i<s.length;i++){a=Math.imul(a^s.charCodeAt(i),16777619);b=Math.imul(b^(a>>>7),2246822519)}
  return (a>>>0).toString(16)+'-'+(b>>>0).toString(16)}

const css=document.createElement('style');
css.textContent=`#kc{position:fixed;inset:0;z-index:9999;overflow:auto;display:none;background:linear-gradient(180deg,#374151,var(--s,#d9822b));color:#fff;padding:calc(24px + env(safe-area-inset-top,0px)) 20px calc(24px + env(safe-area-inset-bottom,0px))}
#kc .in{max-width:300px;margin:0 auto;min-height:100%;display:flex;flex-direction:column;justify-content:center;align-items:stretch;text-align:center;gap:12px}
#kc img{width:72px;height:72px;margin:0 auto}#kc h2{margin:0;padding:0;border:0;font-size:21px;font-style:normal;text-transform:none;color:#fff}#kc p{margin:0;font-size:13px;line-height:1.5;color:#cbd5e1}
#kc button{font:inherit;cursor:pointer;border:0;border-radius:12px;padding:13px;background:#ffffff1a;color:#fff;font-weight:700}
#kc button.u{background:var(--y,#ffd400);color:#111827}#kc button.t{background:none;color:#cbd5e1;text-decoration:underline;font-weight:400;padding:8px}
#kc button:focus-visible{outline:3px solid var(--y,#ffd400);outline-offset:2px}#kc button:disabled{opacity:.4;cursor:default}
#kc .dt{display:flex;justify-content:center;gap:12px;min-height:16px}#kc .dt i{width:14px;height:14px;border-radius:50%;border:2px solid #fff}#kc .dt i.on{background:var(--y,#ffd400);border-color:var(--y,#ffd400)}
#kc .pad{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}#kc .pad button{font-size:22px;padding:14px 0}#kc .pad button.kcil{font-size:13px}
#kc .er{color:#fca5a5;min-height:20px;font-weight:700}#kc .kode{font-size:30px;font-weight:900;letter-spacing:4px;color:var(--y,#ffd400);user-select:all}
@media print{body.terkunci>*{display:none!important}}`;
document.head.appendChild(css);
const kc=document.createElement('div');kc.id='kc';kc.setAttribute('role','dialog');kc.setAttribute('aria-modal','true');kc.setAttribute('aria-label','Kunci aplikasi');document.body.appendChild(kc);

let m='',isi='',pertama='',pesan='',lanjut=null,kode='';
const terbuka=()=>kc.style.display=='block';
function latar(kunci){['app','foot'].forEach(i=>{const e=document.getElementById(i);if(e)e.inert=kunci});document.body.classList.toggle('terkunci',kunci);document.body.style.overflow=kunci?'hidden':''}
function buka(mode){m=mode;isi='';pesan='';if(document.activeElement)document.activeElement.blur();kc.style.display='block';latar(true);gambar()}
function selesai(){kc.style.display='none';kc.innerHTML='';m='';isi='';pertama='';kode='';latar(false)}
const sisaTunggu=()=>Math.max(0,Math.ceil((((baca()||{}).tunggu||0)-Date.now())/1000));

const JUDUL={buka:'Masukkan PIN',lama:'Masukkan PIN saat ini',baru:'Buat PIN baru',ulang:'Ulangi PIN baru',pulih:'Masukkan kode pemulihan'};
function gambar(){
  let h=`<img src="${ICON}" alt="">`;
  const tmb=(a,t,c='')=>`<button type="button" class="${c}" data-a="${a}">${t}</button>`;
  if(m=='awal')h+=`<h2>Seni Tari Guru SMP</h2><p>Mau melindungi aplikasi dengan PIN? Pilihan ini bisa diubah kapan saja di menu Keamanan PIN.</p>${tmb('buat','Buat PIN','u')}${tmb('tanpa','Masuk tanpa PIN')}`;
  else if(m=='kode')h+=`<h2>Simpan kode pemulihan</h2><p>Catat kode ini di tempat aman. Dipakai bila Anda lupa PIN, dan hanya ditampilkan sekali.</p><div class="kode">${kode}</div>${tmb('dicatat','Sudah saya catat','u')}`;
  else if(m=='tutup')h+=`<h2>Aplikasi ditutup</h2><p>Data Anda sudah tersimpan. Tutup tab atau jendela ini.</p>${tmb('lagi','Buka lagi')}`;
  else{
    const maks=m=='pulih'?8:(m=='buka'||m=='lama')?baca().n:6;
    h+=`<h2>${JUDUL[m]}</h2>${m=='baru'?'<p>4 sampai 6 angka, lalu tekan OK.</p>':''}<div class="dt" aria-label="${isi.length} angka dimasukkan">${Array.from({length:m=='baru'?Math.max(4,isi.length):maks},(_,i)=>`<i class="${i<isi.length?'on':''}"></i>`).join('')}</div><p class="er" aria-live="polite">${pesan}</p><div class="pad">${[1,2,3,4,5,6,7,8,9].map(n=>tmb(n,n)).join('')}${m=='baru'?`<button type="button" class="u kcil" data-a="ok"${isi.length<4?' disabled':''}>OK</button>`:'<span></span>'}${tmb(0,0)}<button type="button" class="kcil" data-a="hapus" aria-label="Hapus angka">⌫</button></div>`;
    if(m=='buka')h+=tmb('lupa','Lupa PIN?','t')+tmb('keluar','Tutup aplikasi','t');
    else h+=tmb('batal','Batal','t');
  }
  kc.innerHTML=`<div class="in">${h}</div>`;
}

function salah(teks){const d=baca();d.gagal=(d.gagal||0)+1;
  if(d.gagal>=5){d.tunggu=Date.now()+30000;d.gagal=0;pesan='Terlalu banyak salah. Tunggu 30 detik.'}else pesan=teks;
  tulis(d);isi='';gambar()}
function benar(){const d=baca();d.gagal=0;d.tunggu=0;tulis(d)}

function proses(){
  if(m=='buka'||m=='lama'||m=='pulih'){
    const s=sisaTunggu();if(s){pesan=`Tunggu ${s} detik lagi.`;isi='';return gambar()}
    const d=baca();
    if(m=='pulih'){if(sidik(isi,d.g)!==d.r)return salah('Kode pemulihan salah.');
      if(!tulis({}))return;selesai();alert('PIN dihapus. Data Anda tetap utuh. Anda bisa membuat PIN baru di menu Keamanan PIN.');return go('kunci')}
    if(sidik(isi,d.g)!==d.h)return salah('PIN salah.');
    benar();const f=m=='lama'?lanjut:null;selesai();if(f)f();
  }else if(m=='baru'){pertama=isi;buka('ulang')}
  else if(m=='ulang'){
    if(isi!==pertama){buka('baru');pesan='PIN tidak sama. Buat ulang.';return gambar()}
    const g=String(acak());kode=String(acak()%1e8).padStart(8,'0');
    if(!tulis({h:sidik(isi,g),r:sidik(kode,g),g,n:isi.length}))return;
    buka('kode');
  }
}

function tekan(a){
  if(/^\d$/.test(a)){
    const maks=m=='pulih'?8:(m=='buka'||m=='lama')?baca().n:m=='baru'?6:m=='ulang'?pertama.length:0;
    if(isi.length>=maks)return;isi+=a;pesan='';gambar();
    if(m!='baru'&&isi.length==maks){const mode=m,v=isi;setTimeout(()=>{if(m==mode&&isi==v)proses()},120)}
  }
  else if(a=='hapus'){isi=isi.slice(0,-1);gambar()}
  else if(a=='ok'){if(m=='baru'&&isi.length>=4)proses()}
  else if(a=='buat')buka('baru');
  else if(a=='tanpa'){tulis({});selesai()}
  else if(a=='batal'){if(m=='pulih')return buka('buka');if(!baca()){buka('awal')}else selesai()}
  else if(a=='dicatat'){selesai();go(cur,1)}
  else if(a=='lupa')buka('pulih');
  else if(a=='keluar')keluar();
  else if(a=='lagi'){if(adaPin())buka('buka');else if(!baca())buka('awal');else selesai()}
}
kc.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(b)tekan(b.dataset.a)});
addEventListener('keydown',e=>{if(!terbuka()||e.ctrlKey||e.metaKey||e.altKey)return;
  if(/^\d$/.test(e.key)){e.preventDefault();if(!['awal','kode','tutup'].includes(m))tekan(e.key)}
  else if(e.key=='Backspace'){e.preventDefault();if(!['awal','kode','tutup'].includes(m))tekan('hapus')}
  else if(e.key=='Enter'&&m=='baru'){e.preventDefault();tekan('ok')}});

/* ---- Tutup aplikasi ---- */
function keluar(){
  const a=plugin();if(a){a.exitApp();return}
  window.close();
  setTimeout(()=>{if(!window.closed)buka('tutup')},300);
}
window.closeApp=function(){
  const belum=VW&&VW.dirty;
  if(!confirm(belum?'Perubahan manual belum disimpan dan bisa hilang. Tetap tutup aplikasi?':'Tutup aplikasi?'))return;
  keluar();
};
/* Tombol Kembali Android */
const ap=plugin();
if(ap)ap.addListener('backButton',()=>{
  if(terbuka()){if(m=='buka'||m=='tutup'||m=='awal')keluar();else if(m!='kode')tekan('batal');return}
  if(cur!='home'){history.state&&history.state.p?history.back():go('home',1)}else closeApp();
});

/* ---- Menu Keamanan PIN ---- */
const minta=f=>{lanjut=f;buka('lama')};
window.pinBuat=()=>buka('baru');
window.pinGanti=()=>minta(()=>buka('baru'));
window.pinHapus=()=>minta(()=>{if(tulis({})){alert('PIN dihapus. Aplikasi sekarang dibuka tanpa PIN.');go('kunci')}});
window.pinKunci=()=>{if(adaPin())buka('buka')};
P.kunci=()=>`<h2>Keamanan PIN</h2><div class="card">${adaPin()
  ?`<p><b>PIN aktif.</b> Diminta saat aplikasi dibuka, dan setelah ditinggalkan lebih dari 1 menit.</p><button class="pb" onclick="pinKunci()">🔒 Kunci sekarang</button> <button onclick="pinGanti()">Ganti PIN</button> <button onclick="pinHapus()">Hapus PIN</button>`
  :`<p><b>Tanpa PIN.</b> Aplikasi langsung terbuka.</p><button class="pb" onclick="pinBuat()">Buat PIN</button>`}<p><small>PIN mencegah orang lain membuka aplikasi di perangkat ini. File cadangan tidak dilindungi PIN, jadi simpan di tempat aman.</small></p></div>`;

let pergi=0;
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)pergi=Date.now();
  else if(pergi&&Date.now()-pergi>JEDA_KUNCI&&adaPin()&&m!='buka'&&m!='pulih')buka('buka');
});

if(!baca())buka('awal');else if(adaPin())buka('buka');
})();
