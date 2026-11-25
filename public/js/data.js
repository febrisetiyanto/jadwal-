/* Data, penyimpanan, dan perhitungan jadwal */
const BL=['JANUARI','FEBRUARI','MARET','APRIL','MEI','JUNI','JULI','AGUSTUS','SEPTEMBER','OKTOBER','NOVEMBER','DESEMBER'];
const HR=['MG','SN','SL','RB','KM','JM','SB'];
const KEY='jadwal-bulanan-v1';
const $=id=>document.getElementById(id);
const pad=n=>String(n).padStart(2,'0');
const dk=(y,m,d)=>y+'-'+pad(m+1)+'-'+pad(d);
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

function seed(){
  const mk=t=>{const d={};t.split(' ').forEach((v,i)=>{if(v!=='-')d[dk(2026,11,i+1)]=v});return d};
  return{title:'JADWAL CIMB MESEN',loc:'CIMB NIAGA MESEN',addr:'JL URIP SUMOHARJO',m:11,y:2026,
    ov:{'2026-12-24':true,'2026-12-25':true},
    codes:[
      {k:'P34',l:'P',n:'PAGI 8 JAM',t:'07:00 - 15:00',g:'P'},
      {k:'P48',l:'S',n:'SIANG 8 JAM',t:'15:00 - 23:00',g:'S'},
      {k:'M17',l:'M',n:'MALAM 8 JAM',t:'23:00 - 07:00',g:'M'},
      {k:'P2',l:'P1',n:'PAGI 12 JAM',t:'07:00 - 19:00',g:'P'},
      {k:'M',l:'M1',n:'MALAM 12 JAM',t:'19:00 - 07:00',g:'M'}],
    emp:[
      {n:'ANGGORO NUR',j:'SOLO MESEN',lem:'',ltm:'',pt:'',d:mk('M17 P48 P48 P48 M17 - P34 P34 P48 P48 P48 P34 M17 P48 P48 P48 P48 P48 M17 - P34 P34 P34 P34 M17 M17 M17 M17 M17 P48 P48')},
      {n:'FIKRI TRI',j:'SOLO MESEN',lem:'',ltm:'',pt:'',d:mk('P34 P34 P34 P34 P34 M17 M17 M17 M17 M17 M17 M17 - P34 P34 P34 P34 P34 P34 M17 P48 P48 P34 M17 - P34 - P34 P34 P34 P34')}],
    sigL:'KORWIL BANK',sigR:'DANRU MESEN',buat:'YANG BUAT',nmL:'',nmR:''};
}
/* Rapikan data tersimpan agar tidak error bila formatnya lama atau rusak */
function norm(o){
  const d=seed(),s=Object.assign({},d,o&&typeof o==='object'?o:{});
  if(!Array.isArray(s.codes))s.codes=d.codes;
  if(!Array.isArray(s.emp))s.emp=d.emp;
  if(!s.ov||typeof s.ov!=='object')s.ov={};
  s.m=Math.min(11,Math.max(0,+s.m||0));s.y=+s.y||d.y;
  s.codes.forEach(c=>{if(!['P','S','M'].includes(c.g))c.g='P';['k','l','n','t'].forEach(f=>{if(c[f]==null)c[f]=''})});
  s.emp.forEach(e=>{e.d=e.d&&typeof e.d==='object'?e.d:{};['n','j','lem','ltm','pt'].forEach(f=>{if(e[f]==null)e[f]=''})});
  return s;
}
let S;
try{const j=localStorage.getItem(KEY);S=norm(j?JSON.parse(j):null)}catch(e){S=norm(null)}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}

const nd=()=>new Date(S.y,S.m+1,0).getDate();
const isRed=d=>{const k=dk(S.y,S.m,d);if(k in S.ov)return S.ov[k];const w=new Date(S.y,S.m,d).getDay();return w===0||w===6};
const code=k=>S.codes.find(c=>c.k===k);
function stat(e){
  const n=nd(),r={P:0,S:0,M:0,h:0,l:0};
  for(let d=1;d<=n;d++){const v=e.d[dk(S.y,S.m,d)];if(v){r.h++;const c=code(v);if(c)r[c.g]++}}
  r.l=n-r.h;return r;
}
