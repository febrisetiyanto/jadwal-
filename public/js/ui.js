/* Tampilan dan interaksi: tabel, kuas kode, pengaturan */
let br=S.codes[0]?S.codes[0].k:'';
function chips(){
  $('chips').innerHTML=S.codes.map((c,i)=>`<button class="chip g${c.g}${br===c.k?' on':''}" data-k="${esc(c.k)}" title="Tombol ${i+1}">${esc(c.k)}<small>${esc(c.t)}</small></button>`).join('')+
    `<button class="chip${br===''?' on':''}" data-k="" title="Tombol 0">Kosong<small>libur</small></button>`;
}
function ced(){
  $('ced').innerHTML=S.codes.map((c,i)=>`<div class="cr" data-i="${i}"><input data-c="k" value="${esc(c.k)}"><input data-c="l" value="${esc(c.l)}"><input data-c="n" value="${esc(c.n)}"><input data-c="t" value="${esc(c.t)}"><select data-c="g">${['P','S','M'].map(g=>`<option${g===c.g?' selected':''}>${g}</option>`).join('')}</select><button data-x="${i}" aria-label="Hapus kode">×</button></div>`).join('');
}

function rowHTML(e,i,n){
  const s=stat(e);
  let t=`<tr data-i="${i}"><td class="st0">${i+1}</td><td class="st1"><input class="nm" data-f="n" value="${esc(e.n)}" placeholder="Nama pegawai"></td><td><input class="nj" data-f="j" value="${esc(e.j)}"></td>`;
  for(let d=1;d<=n;d++){const v=e.d[dk(S.y,S.m,d)]||'',c=v&&code(v);
    t+=`<td class="c${isRed(d)?' red':''}${c?' g'+c.g:''}" data-d="${d}">${esc(v)}</td>`}
  ['P','S','M','h','l'].forEach(k=>t+=`<td class="s" data-st="${k}">${s[k]}</td>`);
  ['lem','ltm','pt'].forEach(k=>t+=`<td><input class="sm" data-f="${k}" value="${esc(e[k])}"></td>`);
  return t+`<td style="white-space:nowrap"><button data-a="fill" title="Isi semua hari dengan kuas">Isi</button><button data-a="del" title="Hapus pegawai">×</button></td></tr>`;
}
function grid(){
  const n=nd();
  let a='<tr><th rowspan="2" class="st0">No</th><th rowspan="2" class="st1">Nama</th><th rowspan="2">Penempatan</th>',b='<tr>';
  for(let d=1;d<=n;d++){
    a+=`<th class="dn${isRed(d)?' red':''}" data-d="${d}" title="Klik untuk tandai tanggal merah">${d}</th>`;
    b+=`<th class="dw${isRed(d)?' red':''}" data-d="${d}">${HR[new Date(S.y,S.m,d).getDay()]}</th>`;
  }
  a+='<th colspan="3">Shift</th><th rowspan="2">Hadir</th><th rowspan="2">Libur</th><th rowspan="2">Lembur</th><th rowspan="2">Lembur Tgl Merah</th><th rowspan="2">Point</th><th rowspan="2"></th></tr>';
  b+='<th>P</th><th>S</th><th>M</th></tr>';
  $('grid').innerHTML=`<thead>${a}${b}</thead><tbody>${S.emp.map((e,i)=>rowHTML(e,i,n)).join('')}</tbody>`;
}

/* ---- interaksi ---- */
const G=$('grid');let pa=false;
function paint(td){
  const tr=td.parentNode,e=S.emp[tr.dataset.i],d=+td.dataset.d,k=dk(S.y,S.m,d);
  if(br)e.d[k]=br;else delete e.d[k];
  const c=br&&code(br);
  td.textContent=br;td.className='c'+(isRed(d)?' red':'')+(c?' g'+c.g:'');
  const s=stat(e);['P','S','M','h','l'].forEach(x=>{tr.querySelector(`[data-st="${x}"]`).textContent=s[x]});
  save();
}
G.addEventListener('pointerdown',ev=>{const td=ev.target.closest('td.c');if(!td)return;pa=ev.pointerType==='mouse';paint(td);if(pa)ev.preventDefault()});
G.addEventListener('pointerover',ev=>{if(!pa)return;const td=ev.target.closest('td.c');if(td)paint(td)});
addEventListener('pointerup',()=>{pa=false});
addEventListener('pointercancel',()=>{pa=false});
G.addEventListener('input',ev=>{const f=ev.target.dataset.f;if(!f)return;S.emp[ev.target.closest('tr').dataset.i][f]=ev.target.value;save()});
G.addEventListener('click',ev=>{
  const th=ev.target.closest('th[data-d]');
  if(th){const d=+th.dataset.d;S.ov[dk(S.y,S.m,d)]=!isRed(d);save();grid();return}
  const bt=ev.target.closest('button[data-a]');if(!bt)return;
  const i=+bt.closest('tr').dataset.i;
  if(bt.dataset.a==='del'){if(bt.dataset.sure){S.emp.splice(i,1);save();grid()}else{bt.dataset.sure=1;bt.textContent='Hapus?';setTimeout(()=>{bt.dataset.sure='';bt.textContent='×'},2500)}}
  else{for(let d=1;d<=nd();d++){const k=dk(S.y,S.m,d);if(br)S.emp[i].d[k]=br;else delete S.emp[i].d[k]}save();grid()}
});
$('chips').addEventListener('click',ev=>{const b=ev.target.closest('.chip');if(!b)return;br=b.dataset.k;chips()});
addEventListener('keydown',ev=>{
  if(/INPUT|SELECT|TEXTAREA/.test(ev.target.tagName)||ev.ctrlKey||ev.metaKey)return;
  if(/^[0-9]$/.test(ev.key)){const n=+ev.key;br=n===0?'':(S.codes[n-1]?S.codes[n-1].k:br);chips()}
});
$('add').onclick=()=>{
  const l=S.emp[S.emp.length-1];
  S.emp.push({n:'',j:l?l.j:'',lem:'',ltm:'',pt:'',d:{}});save();grid();
  const ins=G.querySelectorAll('input.nm');ins[ins.length-1].focus();
};
let sure=0;
$('clr').onclick=function(){
  if(!sure){sure=1;this.textContent='Klik lagi untuk mengosongkan';setTimeout(()=>{sure=0;this.textContent='Kosongkan jadwal bulan ini'},3000);return}
  sure=0;this.textContent='Kosongkan jadwal bulan ini';
  const n=nd();S.emp.forEach(e=>{for(let d=1;d<=n;d++)delete e.d[dk(S.y,S.m,d)]});save();grid();
};
document.querySelectorAll('[data-s]').forEach(el=>{
  el.value=S[el.dataset.s];
  el.addEventListener('input',()=>{
    const k=el.dataset.s;
    if(k==='y'){const v=+el.value;if(v>=2000&&v<=2100&&v!==S.y){S.y=v;save();grid()}return}
    S[k]=el.value;save();
  });
  if(el.dataset.s==='y')el.addEventListener('change',()=>{el.value=S.y});
});
$('mo').innerHTML=BL.map((m,i)=>`<option value="${i}">${m}</option>`).join('');
$('mo').value=S.m;
$('mo').onchange=()=>{S.m=+$('mo').value;save();grid()};
$('ced').addEventListener('change',ev=>{
  const t=ev.target,f=t.dataset.c;if(!f)return;
  const c=S.codes[t.closest('.cr').dataset.i];
  if(f==='k'){const val=t.value.trim();if(!val||S.codes.some(x=>x!==c&&x.k===val)){t.value=c.k;return}
    S.emp.forEach(e=>{for(const k in e.d)if(e.d[k]===c.k)e.d[k]=val});if(br===c.k)br=val;c.k=val}
  else c[f]=t.value;
  save();chips();grid();
});
$('ced').addEventListener('click',ev=>{
  const b=ev.target.closest('button[data-x]');if(!b)return;
  const c=S.codes[+b.dataset.x];
  if(S.emp.some(e=>Object.values(e.d).includes(c.k))){tip('Kode '+c.k+' masih dipakai di jadwal, kosongkan dulu sel yang memakainya.');return}
  S.codes.splice(+b.dataset.x,1);if(br===c.k)br='';save();ced();chips();grid();
});
$('addc').onclick=()=>{let k='X1',i=1;while(code(k))k='X'+(++i);S.codes.push({k,l:k,n:'SHIFT BARU',t:'00:00 - 00:00',g:'P'});save();ced();chips()};

let tt;function tip(t){$('msg').textContent=t;clearTimeout(tt);tt=setTimeout(()=>{$('msg').textContent=''},6000)}
