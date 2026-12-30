'use strict';
const $ = id => document.getElementById(id);
const fmt = (n,d=2) => Number(n).toLocaleString('vi-VN',{maximumFractionDigits:d});
const rangeText = (a,b,d=2) => fmt(a,d)+(Math.abs(a-b)<1e-8?'':'–'+fmt(b,d));
const values=(r,unit)=>unit==='total'?[r.min,r.max]:[r.min*1000/r.area,r.max*1000/r.area];
function aggregate(year,group,unit){
 const rows=dataset.filter(r=>r.date.startsWith(year)&&r.group===group);
 if(!rows.length)return null;
 const v=rows.map(r=>values(r,unit));
 return {min:Math.min(...v.map(x=>x[0])),max:Math.max(...v.map(x=>x[1])),n:rows.length};
}
const years=['2024','2025','2026'];
function renderChart(){
 const unit=$('chartUnit').value,key=$('chartGroup').value;
 const keys=Object.keys(groups).filter(k=>key==='all'||key===k);
 const unitLabel=unit==='total'?'tỷ/căn':'tr/m²';
 const data=years.flatMap(year=>keys.map(group=>({year,group,range:aggregate(year,group,unit)}))).filter(x=>x.range);
 const step=unit==='total'?2:20, max=Math.ceil(Math.max(...data.map(d=>d.range.max))/step)*step;
 $('legend').innerHTML=keys.map(k=>'<span><i class="dot" style="background:'+groups[k].color+'"></i>'+groups[k].label+'</span>').join('');
 $('axis').replaceChildren();$('plot').replaceChildren();
 for(let tick=0;tick<=max;tick+=step){
   const pct=tick/max*100;
   const t=document.createElement('span');t.style.bottom=pct+'%';t.textContent=fmt(tick);$('axis').append(t);
   const l=document.createElement('div');l.className='gridline';l.style.bottom=pct+'%';$('plot').append(l);
 }
 const detail=(x)=>{const r=x.range;$('chartDetail').textContent=x.year+' · '+groups[x.group].label+': '+rangeText(r.min,r.max)+' '+unitLabel+' · '+r.n+' dòng mẫu.'};
 for(const year of years){
   const col=document.createElement('div');col.className='yeargroup';
   for(const group of keys){
     const item=data.find(x=>x.year===year&&x.group===group);if(!item)continue;
     const b=document.createElement('button');b.type='button';b.className='range';
     b.style.setProperty('--c',groups[group].color);
     b.setAttribute('aria-label',year+', '+groups[group].label+', '+rangeText(item.range.min,item.range.max)+' '+unitLabel);
     b.title=b.getAttribute('aria-label');
     const mark=document.createElement('span');mark.className='rangebar';
     mark.style.bottom=item.range.min/max*100+'%';mark.style.height=(item.range.max-item.range.min)/max*100+'%';
     b.append(mark);b.addEventListener('mouseenter',()=>detail(item));b.addEventListener('focus',()=>detail(item));b.addEventListener('click',()=>detail(item));col.append(b);
   }$('plot').append(col);
 }
 $('chartDetail').textContent='Đơn vị: '+unitLabel+'. Chọn một đoạn giá để xem khoảng giá và số dòng mẫu.';
}
function comparison(){
 $('comparisons').innerHTML=Object.keys(groups).map(k=>{
   const a=aggregate('2025',k,'sqm'),b=aggregate('2026',k,'sqm'),mid=x=>(x.min+x.max)/2;
   const delta=(mid(b)/mid(a)-1)*100;
   return '<div class="card compare"><h3><i class="dot" style="background:'+groups[k].color+'"></i> '+groups[k].label+'</h3><div class="change">'+(delta<0?'−':'+')+fmt(Math.abs(delta),1)+'%</div><p class="small">Chênh lệch trung điểm khoảng giá mẫu (tr/m²)</p><div class="flow"><div><span>2025</span><br><b>'+rangeText(a.min,a.max,1)+'</b></div><span>→</span><div style="text-align:right"><span>2026</span><br><b>'+rangeText(b.min,b.max,1)+'</b></div></div></div>';
 }).join('');
}
function filtered(){
 return dataset.filter(r=>($('filterYear').value==='all'||r.date.startsWith($('filterYear').value))&&($('filterGroup').value==='all'||r.group===$('filterGroup').value)).sort((a,b)=>b.date.localeCompare(a.date));
}
function renderTable(){
 const records=filtered();$('recordCount').textContent=records.length+' / '+dataset.length+' dòng mẫu · Mỗi dòng có liên kết đến nguồn.';
 $('rows').replaceChildren();
 for(const r of records){
   const tr=document.createElement('tr');const unit=values(r,'sqm');
   const fields=[r.date.split('-').reverse().join('/'),groups[r.group].label,fmt(r.area),rangeText(r.min,r.max),rangeText(...unit),r.type];
   for(let i=0;i<fields.length;i++){
     const td=document.createElement('td');if(i>=2&&i<=4)td.className='num';
     if(i===5){const span=document.createElement('span');span.className='tag'+(r.type==='Tin rao chụp'?' snapshot':'');span.textContent=fields[i];td.append(span)}
     else td.textContent=fields[i];tr.append(td);
   }
   const td=document.createElement('td');td.className='source';const a=document.createElement('a');a.href=sources[r.source][1];a.textContent=sources[r.source][0];a.target='_blank';a.rel='noopener';td.append(a);tr.append(td);$('rows').append(tr);
 }
}
function exportCsv(){
 const q=x=>'"'+String(x).replace(/"/g,'""')+'"';
 const headers=['date','group','area_m2','ask_min_billion_vnd','ask_max_billion_vnd','min_million_vnd_per_m2','max_million_vnd_per_m2','type','source','source_url'];
 const data=filtered().map(r=>[r.date,groups[r.group].label,r.area,r.min,r.max,...values(r,'sqm').map(v=>v.toFixed(2)),r.type,...sources[r.source]]);
 const csv='\uFEFF'+[headers,...data].map(row=>row.map(q).join(',')).join('\r\n');
 const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='iris-garden-gia-rao.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
$('chartUnit').addEventListener('change',renderChart);$('chartGroup').addEventListener('change',renderChart);
$('filterYear').addEventListener('change',renderTable);$('filterGroup').addEventListener('change',renderTable);$('download').addEventListener('click',exportCsv);
renderChart();comparison();renderTable();
