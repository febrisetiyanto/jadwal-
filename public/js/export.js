/* Ekspor Excel dan PDF (tata letak bersama) */
/* ---- model tata letak bersama (Excel dan PDF) ---- */
function colL(n){let s='';while(n>0){s=String.fromCharCode(65+(n-1)%26)+s;n=Math.floor((n-1)/26)}return s}
const nv=v=>v===''||v==null?'':(isNaN(+v)?v:+v);
function model(){
  const n=nd(),W=[3.71,28,24.85],H={1:21.82,3:23.25,4:24.95,5:20.25},C=[];
  for(let i=0;i<n;i++)W.push(4.71);
  W.push(3.71,3.71,3.71,3.71,3.71,6.71,6.14,6.42,9.14,9.71);
  const sc=4+n,ec=sc+5,mn=BL[S.m],GR='FFBFBFBF',WH='FFFFFFFF',RD='FFFF0000';
  const add=(r,c,v,o)=>C.push(Object.assign({r,c,v},o));
  add(1,1,S.title,{m:[1,3],f:'Calibri',z:16,b:1,u:1,fill:GR,a:'left'});
  add(3,1,`PERIODE : 01-${pad(n)} ${mn} ${S.y}`,{m:[3,3],f:'Calibri',z:14,b:1,a:'left',bd:1,fill:WH});
  add(3,4,`PERIODE : ${mn} ${S.y}`,{m:[3,3+n],f:'Calibri',z:14,b:1,bd:1,fill:WH});
  add(4,1,S.loc,{m:[4,3],f:'Calibri',z:18,b:1,a:'left',bd:1,fill:GR});
  add(5,1,S.addr,{m:[5,3],f:'Arial',z:12,b:1,a:'left',bd:1,fill:GR});
  for(let d=1;d<=n;d++){
    const fl=isRed(d)?RD:WH;
    add(4,3+d,d,{f:'Cambria',z:10,b:1,bd:1,fill:fl});
    add(5,3+d,HR[new Date(S.y,S.m,d).getDay()],{f:'Cambria',z:10,b:1,bd:1,fill:fl});
  }
  add(4,sc,'SHIFT',{m:[4,sc+4],f:'Calibri',z:12,b:1,bd:1,fill:WH});
  add(5,sc,'',{bd:1,fill:WH});add(5,sc+4,'',{bd:1,fill:WH});
  ['P','S','M'].forEach((x,i)=>add(5,sc+1+i,x,{f:'Calibri',z:11,b:1,bd:1,fill:WH}));
  ['HADIR','LIBUR','LEMBUR','LEMBUR TGL MERAH','POINT'].forEach((x,i)=>add(4,ec+i,x,{m:[5,ec+i],f:'Arial',z:10,b:1,bd:1,wrap:1,fill:WH}));
  S.emp.forEach((e,i)=>{
    const r=6+i,s=stat(e);H[r]=24.95;
    add(r,1,i+1,{f:'Calibri',z:10,b:1,bd:1});
    add(r,2,e.n,{f:'Calibri',z:16,b:1,a:'left',bd:1});
    add(r,3,e.j,{f:'Calibri',z:10,b:1,bd:1});
    for(let d=1;d<=n;d++)add(r,3+d,e.d[dk(S.y,S.m,d)]||'',{f:'Cambria',z:10,b:1,bd:1,fill:isRed(d)?RD:WH});
    add(r,sc,'',{bd:1,fill:WH});add(r,sc+4,'',{bd:1,fill:WH});
    [s.P,s.S,s.M].forEach((v,j)=>add(r,sc+1+j,v,{f:'Calibri',z:11,b:1,bd:1,fill:WH}));
    [s.h,s.l,nv(e.lem),nv(e.ltm),nv(e.pt)].forEach((v,j)=>add(r,ec+j,v,{f:'Arial',z:10,b:1,bd:1,fill:WH}));
  });
  const s0=6+S.emp.length+1,k=S.codes.length,sr=s0+Math.max(8,k+3),dots='.'.repeat(34);
  add(s0,2,'KETERANGAN :',{f:'Arial Narrow',z:11,b:1,a:'left'});
  S.codes.forEach((c,i)=>add(s0+1+i,2,`${c.l} = ${c.n}`,{f:'Arial Narrow',z:11,b:1,a:'left'}));
  add(sr-4,12,S.buat,{m:[sr-4,18],f:'Calibri',z:11,b:1});
  add(sr,4,`(${S.nmL||dots})`,{m:[sr,10],f:'Calibri',z:11,b:1});
  add(sr,12,`(${S.nmR||dots})`,{m:[sr,18],f:'Calibri',z:11,b:1});
  add(sr+1,4,S.sigL,{m:[sr+1,10],f:'Calibri',z:11,b:1});
  add(sr+1,12,S.sigR,{m:[sr+1,18],f:'Calibri',z:11,b:1});
  return{W,H,C,last:sr+1,cols:W.length};
}

async function mkXlsx(){
  const m=model(),wb=new ExcelJS.Workbook();
  const ws=wb.addWorksheet(BL[S.m]+' '+S.y,{views:[{showGridLines:false}],pageSetup:{paperSize:9,orientation:'landscape',fitToPage:true,fitToWidth:1,fitToHeight:0,horizontalCentered:true,margins:{left:.4,right:.4,top:.5,bottom:.5,header:.3,footer:.3}}});
  m.W.forEach((w,i)=>{ws.getColumn(i+1).width=w});
  for(let r=1;r<=m.last;r++)ws.getRow(r).height=m.H[r]||15;
  m.C.forEach(o=>{
    const r2=o.m?o.m[0]:o.r,c2=o.m?o.m[1]:o.c;
    for(let r=o.r;r<=r2;r++)for(let c=o.c;c<=c2;c++){
      const x=ws.getCell(r,c);
      if(r===o.r&&c===o.c&&o.v!=='')x.value=o.v;
      x.font={name:o.f||'Calibri',size:o.z||11,bold:!!o.b,underline:!!o.u};
      x.alignment={horizontal:o.a||'center',vertical:'middle',wrapText:!!o.wrap};
      if(o.fill)x.fill={type:'pattern',pattern:'solid',fgColor:{argb:o.fill}};
      if(o.bd){const b={style:'thin'};x.border={top:b,left:b,bottom:b,right:b}}
    }
    if(o.m)ws.mergeCells(o.r,o.c,r2,c2);
  });
  ws.pageSetup.printArea='A1:'+colL(m.cols)+m.last;
  return wb.xlsx.writeBuffer();
}
function mkPdf(){
  const m=model(),doc=new window.jspdf.jsPDF({orientation:'landscape',unit:'mm',format:'a4'});
  const xs=[0];m.W.forEach(w=>xs.push(xs[xs.length-1]+(w*7+5)*.2646));
  const ys=[0];for(let r=1;r<=m.last;r++)ys.push(ys[r-1]+(m.H[r]||15)*.3528);
  const k=Math.min(277/xs[xs.length-1],190/ys[m.last]),ox=10,oy=10;
  doc.setLineWidth(.15);doc.setDrawColor(0);
  m.C.forEach(o=>{
    const r2=o.m?o.m[0]:o.r,c2=o.m?o.m[1]:o.c;
    const x=ox+xs[o.c-1]*k,y=oy+ys[o.r-1]*k,w=(xs[c2]-xs[o.c-1])*k,h=(ys[r2]-ys[o.r-1])*k;
    if(o.fill){doc.setFillColor('#'+o.fill.slice(2));doc.rect(x,y,w,h,'F')}
    if(o.bd)doc.rect(x,y,w,h,'S');
    if(o.v===''||o.v==null)return;
    const t=String(o.v),fs=(o.z||11)*k;
    doc.setFont(o.f==='Cambria'?'times':'helvetica','bold');doc.setFontSize(fs);doc.setTextColor(0);
    const ls=o.wrap?doc.splitTextToSize(t,w-1):[t],lh=fs*.3528*1.15,ty=y+h/2-(ls.length-1)*lh/2;
    const al=o.a||'center',tx=al==='left'?x+1:x+w/2;
    ls.forEach((l,i)=>doc.text(l,tx,ty+i*lh,{align:al,baseline:'middle'}));
    if(o.u){const tw=doc.getTextWidth(t);doc.setLineWidth(.2);doc.line(tx,ty+fs*.2,tx+tw,ty+fs*.2);doc.setLineWidth(.15)}
  });
  return doc.output('arraybuffer');
}
async function saveFile(name,data,mime){
  const url=URL.createObjectURL(new Blob([data],{type:mime}));
  const a=document.createElement('a');a.href=url;a.download=name;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),2000);
}
const fname=()=>'JADWAL_'+(String(S.loc).replace(/[^A-Za-z0-9]+/g,'_').replace(/^_+|_+$/g,'')||'UNIT')+'_'+BL[S.m]+'_'+S.y;
async function out(kind){
  const btns=[$('bx'),$('bp')];btns.forEach(b=>{b.disabled=true});
  try{
    if(kind==='x'){
      if(typeof ExcelJS==='undefined')throw new Error('Pustaka Excel belum termuat. Jalankan npm install lalu muat ulang halaman.');
      await saveFile(fname()+'.xlsx',await mkXlsx(),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    }else{
      if(!window.jspdf)throw new Error('Pustaka PDF belum termuat. Jalankan npm install lalu muat ulang halaman.');
      await saveFile(fname()+'.pdf',mkPdf(),'application/pdf');
    }
    tip('Berkas diunduh: '+fname()+(kind==='x'?'.xlsx':'.pdf'));
  }catch(e){tip('Gagal membuat berkas: '+((e&&e.message)||e))}
  finally{btns.forEach(b=>{b.disabled=false})}
}
$('bx').onclick=()=>out('x');
$('bp').onclick=()=>out('p');

/* ---- cadangan data ---- */
$('bk').onclick=()=>{saveFile('CADANGAN_'+fname()+'.json',JSON.stringify(S,null,2),'application/json');tip('Cadangan data diunduh.')};
$('rs').onclick=()=>$('rf').click();
$('rf').onchange=async()=>{
  const f=$('rf').files[0];$('rf').value='';if(!f)return;
  try{
    const o=JSON.parse(await f.text());
    if(!o||!Array.isArray(o.emp)||!Array.isArray(o.codes))throw new Error('format salah');
    localStorage.setItem(KEY,JSON.stringify(o));location.reload();
  }catch(e){tip('Berkas cadangan tidak valid.')}
};
