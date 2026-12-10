const D=JSON.parse(document.getElementById("sc-data").textContent);
const AIL={restrictive:"! Restricts AI",open:"Welcomes AI",silent:"Says nothing"};
const PO={open:4,conditional:3,unstated:2,restricted:1}, XO={api:3,web:2,locked:1}, AO={open:3,silent:2,restrictive:1};
const esc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const meter=s=>'<span class="meter" aria-hidden="true">'+[1,2,3,4,5].map(i=>'<i'+(i<=s?' class="on"':'')+'></i>').join('')+'</span><span class="sn">'+s+'</span><span class="vh"> out of 5</span>';
let sortK="s",dir=-1;
const $=id=>document.getElementById(id);
function row(o){
  const src=o.src?'<a class="src" href="'+esc(o.src)+'">Terms source</a>':'';
  const asrc=o.as?'<a class="src" href="'+esc(o.as)+'">Where it says so</a>':'';
  return '<tr>'+
   '<td class="sc" data-l="Score">'+meter(o.s)+'</td>'+
   '<td class="nm" data-l="Repository"><a href="'+esc(o.u)+'">'+esc(o.n)+'</a><span class="sub2">'+esc(o.b)+' · '+esc(o.g)+'</span><span class="tag ty">'+esc(o.t)+'</span><span class="what">'+esc(o.w)+'</span></td>'+
   '<td data-l="Open on paper"><span class="tag '+o.pk+'">'+esc(o.p)+'</span><span class="tx">'+esc(o.tr)+'</span>'+(o.bk&&o.bk!=="none stated"?'<span class="tx"><strong>Bulk rule:</strong> '+esc(o.bk)+'</span>':'')+src+'</td>'+
   '<td data-l="Open in practice"><span class="tag '+o.xk+'">'+esc(o.x)+'</span><span class="tx">'+esc(o.ac)+'</span></td>'+
   '<td data-l="AI"><span class="ai '+o.a+'">'+AIL[o.a]+'</span><span class="tx">'+esc(o.ad)+'</span>'+asrc+'</td>'+
   '<td class="why" data-l="Why this score">'+esc(o.y)+'<span class="stt">'+esc(o.st)+'</span></td></tr>';
}
function render(){
  const q=$("f-q").value.trim().toLowerCase(),t=$("f-t").value,g=$("f-g").value,s=$("f-s").value,x=$("f-x").value,a=$("f-a").value;
  let L=D.filter(o=>(!t||o.t===t)&&(!g||o.g===g)&&(!x||o.xk===x)&&(!a||o.a===a)&&
    (!s||(s==="5"?o.s===5:s==="-2"?o.s<=2:o.s>=+s))&&
    (!q||(o.n+" "+o.b+" "+o.w+" "+o.tr+" "+o.g+" "+o.t).toLowerCase().includes(q)));
  const val=o=>sortK==="pk"?PO[o.pk]:sortK==="xk"?XO[o.xk]:sortK==="a"?AO[o.a]:o[sortK];
  L.sort((p,r)=>{const A=val(p),B=val(r);let c=typeof A==="number"?A-B:String(A).localeCompare(String(B));if(!c)c=r.s-p.s||p.n.localeCompare(r.n);return c*dir;});
  $("rows").innerHTML=L.map(row).join("");
  $("count").textContent="Showing "+L.length+" of "+D.length+" repositories";
}
document.querySelectorAll("#tbl thead th[data-k] button").forEach(b=>b.addEventListener("click",()=>{
  const th=b.parentElement,k=th.dataset.k;
  if(sortK===k)dir=-dir;else{sortK=k;dir=(k==="n"||k==="t")?1:-1;}
  document.querySelectorAll("#tbl thead th").forEach(h=>h.removeAttribute("aria-sort"));
  th.setAttribute("aria-sort",dir===1?"ascending":"descending");render();
}));
["f-q","f-t","f-g","f-s","f-x","f-a"].forEach(id=>$(id).addEventListener("input",render));
render();
