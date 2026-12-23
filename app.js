
{
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>(+n||0).toLocaleString('es-PE',{minimumFractionDigits:2,maximumFractionDigits:2});
const fi=n=>(+n||0).toLocaleString('es-PE',{maximumFractionDigits:2});
const UP=s=>String(s??'').toUpperCase().replace(/Ñ/g,'\u0001').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\u0001/g,'Ñ').replace(/\s+/g,' ');
const num=v=>{const x=parseFloat(String(v).replace(',','.'));return isFinite(x)?x:0};
const NORMAS={
 NTS113:{t:'NTS N° 113-MINSA/DGIEM-V.01',d:'Infraestructura y equipamiento de los establecimientos de salud del primer nivel de atención',rm:'R.M. N° 045-2015/MINSA',cats:['I-1','I-2','I-3','I-4'],s:'Primer nivel'},
 NTS110:{t:'NTS N° 110-MINSA/DGIEM-V.01',d:'Infraestructura y equipamiento de los establecimientos de salud del segundo nivel de atención',rm:'R.M. N° 660-2014/MINSA',cats:['II-1','II-2','II-E'],s:'Segundo nivel'},
 NTS119:{t:'NTS N° 119-MINSA/DGIEM-V.01',d:'Infraestructura y equipamiento de los establecimientos de salud del tercer nivel de atención',rm:'R.M. N° 862-2015/MINSA',cats:['III-1','III-2','III-E'],s:'Tercer nivel'}};
const GGC={B:'#7b4fa8',C:'#2f8f9d',INST:'#3d8b4f',INF:'#3f63c2',E:'#c08a1e',MC:'#b5527c',MA:'#7a7f8a',V:'#8a5a3c',OC:'#d0642a'};
const ggChip=g=>`<span class="gg" style="--g:${GGC[g]||'#888'}" title="${esc(GGL[g]||g)}">${esc(g)}</span>`;
const GGL={OC:'Obra civil (Arquitectura / Instalaciones Sanitarias)',B:'Equipo biomédico',C:'Equipo complementario',INST:'Instrumental',INF:'Equipo informático',E:'Equipo electromecánico',MC:'Mobiliario clínico',MA:'Mobiliario administrativo',V:'Vehículo'};
const PV={EQ:'EQ · Equipamiento',OC:'OC · Obra civil'};const pvN=v=>v==='OC'||v==='O'||v==='OCk'?'OC':'EQ';
const ggPv=g=>{const p=P&&P.ggpv&&P.ggpv[g];if(p==='X')return'';if(p)return p;return(L.ggpv&&L.ggpv[g])||''};
const CG=`1. Los equipos serán nuevos, sin uso, del año de fabricación vigente o del inmediato anterior a la fecha de entrega.
2. Los dispositivos médicos contarán con registro sanitario vigente emitido por la DIGEMID, conforme a la Ley N° 29459.
3. Se entregarán manuales de operación y de servicio técnico en idioma español, en versión impresa y digital.
4. Garantía comercial mínima de 24 meses contados desde la conformidad de la instalación y puesta en marcha.
5. El proveedor realizará la instalación, las pruebas y la puesta en marcha, y presentará el acta correspondiente.
6. Capacitación al personal usuario y al personal de mantenimiento, con constancia de asistencia.
7. Mantenimiento preventivo durante el periodo de garantía según el protocolo del fabricante.
8. Disponibilidad de repuestos y accesorios por un periodo mínimo de 5 años.`;
const CRONO=[['Elaboración y aprobación de especificaciones técnicas',0,3],['Indagación de mercado y valor estimado',3,3],['Procedimiento de selección',6,6],['Perfeccionamiento del contrato',12,1],['Fabricación, importación y entrega',13,10],['Instalación',23,3],['Pruebas y puesta en marcha',25,2],['Capacitación',26,2],['Conformidad y recepción',28,1]];

let EE=null,EEp=null;
function loadEE(){return EEp||(EEp=fetch('eett.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{EE=j;return j}).catch(()=>{EEp=null;return null}))}
const refOf=c=>EE&&EE.fichas[c]?EE.fichas[c][0]:null;
let CMP=null,CMPp=null;function loadCMP(){return CMPp||(CMPp=fetch('eett_comp.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{CMP=j;return j}).catch(()=>{CMPp=null;CMP={};return CMP}))}
const cmpOf=c=>{const o=OPT&&OPT[c];if(o&&o.comp)return{den:o.den,brands:o.comp.brands,rows:o.comp.rows,nota:o.nota};return CMP&&CMP[c]||null};
let OPT=null,OPTp=null,NRM=null,NRMp=null;
function loadNRM(){return NRMp||(NRMp=fetch('eett_norm.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{NRM=j;return j}).catch(()=>{NRMp=null;NRM={};return NRM}))}
const nrmOf=c=>NRM&&NRM[c]||null;
function loadOPT(){return OPTp||(OPTp=fetch('eett_opt.json?v=19',{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{OPT=j;return j}).catch(()=>{OPTp=null;OPT={};return OPT}))}
const optOf=c=>OPT&&OPT[c]||null;
function stOf(c){return optOf(c)?'opt':(L.sp[c]&&L.sp[c].car)?'pro':nrmOf(c)?'nrm':refOf(c)?'base':'sin'}
const STL={opt:'Optimizada (marcas)',pro:'Texto propio',nrm:'Normalizada (reglas)',base:'Base Piura 2025',sin:'Sin ficha'};
function refTxt(r){return r.s.map(([t,it])=>t.toUpperCase()+'\n'+it.map((x,i)=>(i+1)+'. '+x).join('\n')).join('\n\n')}
let B=null,N=null,byAmb=[],P=null,L={pu:{},gg:{},sp:{},po:{},cot:{},ggpv:{}},db=null,uid=null,dl=null,R=[];
const UI={tab:'proyecto',vm:'a',lim:300,eeCode:null};

/* ---------- almacenamiento ---------- */
const LS={get(k){try{return JSON.parse(localStorage.getItem('eqx:'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('eqx:'+k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem('eqx:'+k)}catch(e){}}};
const dref=id=>db.doc('data/users/'+uid+'/'+id);
async function putDoc(id,o){if(CL)return cPut(id,o);if(db&&uid)return dref(id).set(o);LS.set(id,o);if(id.startsWith('p_')){const ids=LS.get('ids')||[];if(!ids.includes(id)){ids.push(id);LS.set('ids',ids)}}}
async function getDoc(id){if(CL)return cGet(id);if(db&&uid){const s=await dref(id).get();return s.exists?JSON.parse(JSON.stringify(s.data())):null}return LS.get(id)}
async function delDoc(id){if(CL)return cDel(id);if(db&&uid)return dref(id).delete();LS.del(id);LS.set('ids',(LS.get('ids')||[]).filter(x=>x!==id))}
async function listP(){if(CL)return cList();if(db&&uid){const s=await db.collection('data/users/'+uid).where('t','==','proj').get();return s.docs.map(d=>JSON.parse(JSON.stringify(d.data())))}return(LS.get('ids')||[]).map(id=>LS.get(id)).filter(Boolean)}
const Q={};
let ST='';function stat(t){ST=t;$('#stat')&&($('#stat').textContent=t)}
function save(id,obj){if(CL&&RO){stat('Solo lectura');return}const q=Q[id]||(Q[id]={t:0,busy:0,again:0});q.obj=obj;clearTimeout(q.t);stat('Guardando…');q.t=setTimeout(()=>flush(id),900)}
async function flush(id){const q=Q[id];if(q.busy){q.again=1;return}q.busy=1;try{await putDoc(id,JSON.parse(JSON.stringify(q.obj)));stat(CL?'Guardado en la nube':db&&uid?'Guardado en tu cuenta':'Guardado en este navegador')}catch(e){stat(e&&e.conflict?'Otro usuario guardó cambios en este proyecto. Ábrelo de nuevo desde Proyectos.':e&&e.code==='quota_exceeded'?'Sin espacio para guardar':'No se pudo guardar')}q.busy=0;if(q.again){q.again=0;flush(id)}}
const touchP=()=>{P.upd=Date.now();save('p_'+P.id,P);head()};
const touchL=()=>save('lib',L);

/* ---------- modelo ---------- */
function setN(){N=B.normas[P.norma];if(!N._by){N._by=N.amb.map(()=>[]);N.items.forEach((it,i)=>N._by[it[0]].push(i))}byAmb=N._by}
function ggOf(code,desc){if(L.gg[code])return L.gg[code];if(/^AS-/.test(code))return'OC';const p=code.split('-')[0],d=(desc||B.cat[code]||'').toUpperCase();
 if(p==='D')return'B';if(p==='I')return'INST';if(p==='E')return'E';if(p==='T')return'INF';if(p==='V')return'V';
 if(p==='M')return/INOXIDABLE|CL[IÍ]NIC|CAMA |CAMILLA|CUNA|BIOMBO|CHATA|VITRINA|TABURETE|DIV[AÁ]N|COCHE|PORTA|SOPORTE|RODABLE PARA|SILLA DE RUEDAS|LAVATORIO|BALDE|RIÑ/.test(d)?'MC':'MA';return'C'}
function newP(norma,ej){const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);
 return{t:'proj',id,v:1,nombre:ej?'Centro de Salud — ejemplo':'Proyecto nuevo',entidad:'',ubic:'',cui:'',cat:NORMAS[norma].cats[ej?2:0],norma,resp:'',fecha:new Date().toLocaleDateString('es-PE'),sel:{},ov:{},extra:[],pct:{gg:0,ut:0,igv:18},crono:CRONO.map(c=>({n:c[0],i:c[1],d:c[2]})),mem:{},cg:CG,ej:!!ej,upd:Date.now()}}
const aiOf=k=>parseInt(k);
const keysSorted=()=>Object.keys(P.sel).sort((a,b)=>aiOf(a)-aiOf(b)||(+(a.split('~')[1]||0))-(+(b.split('~')[1]||0)));
const instOf=ai=>keysSorted().filter(k=>aiOf(k)===ai);
function newKey(ai){let m=0;for(const k of Object.keys(P.sel))if(aiOf(k)===ai)m=Math.max(m,+(k.split('~')[1]||1));return P.sel[ai]?ai+'~'+(m+1):String(ai)}
function dropKey(k){delete P.sel[k];for(const o in P.ov)if(o.startsWith(k+'|'))delete P.ov[o];P.extra=P.extra.filter(x=>String(x.ai)!==k)}
function splitSel(){for(const k of Object.keys(P.sel)){const s=P.sel[k],n=Math.max(1,parseInt(num(s.n))||1);if(n<2){s.n=1;continue}
 const ov=Object.keys(P.ov).filter(o=>o.startsWith(k+'|'));ov.forEach(o=>{if(P.ov[o].qd!=null)P.ov[o].qd=Math.round(num(P.ov[o].qd)/n*100)/100});s.n=1;
 for(let j=1;j<n;j++){const nk=newKey(aiOf(k));P.sel[nk]={n:1,cod:'',sec:s.sec||''};ov.forEach(o=>{P.ov[nk+'|'+o.split('|')[1]]={...P.ov[o]}})}}}
function seedEj(){const pick=['CONSULTORIO DE MEDICINA GENERAL','CONSULTORIO DE PEDIATRIA','TÓPICO DE URGENCIAS Y EMERGENCIAS','SALA DE DILATACIÓN','ESTADÍSTICA','DISPENSACIÓN Y EXPENDIO EN UPSS CONSULTA EXTERNA'];
 N.amb.forEach((a,i)=>{const k=pick.findIndex(p=>a[1].startsWith(p));if(k>=0&&!Object.values(P.sel).some(s=>s.k===k))P.sel[i]={n:k===0?2:1,cod:'',sec:k<2?'Bloque A':'Bloque B',k}});
 for(const i in P.sel)delete P.sel[i].k;splitSel();let c=1;for(const i of keysSorted())P.sel[i].cod='AMB-'+String(c++).padStart(2,'0')}
function sanRows(key,ai,s,a,names,nm,n){if(P.noSan)return;const m=new Map();for(const x of names)for(const[c,q]of sanFor(x))m.set(c,Math.max(m.get(c)||0,q));
 for(const[code,q]of m){const k=key+'|s'+code,o=P.ov[k]||{};R.push({k,ai,u:N.upss[a[0]],amb:nm,cod:s.cod||'',sec:s.sec||'',code,desc:B.cat[code]||'',gg:'OC',qn:0,qd:o.qd??q*n,pv:pvN(o.pv||'OC'),com:o.com??COM_OC,san:1})}}
function build(){R=[];
 for(const key of keysSorted()){const ai=aiOf(key),s=P.sel[key],a=N.amb[ai];if(!a)continue;const n=Math.max(1,num(s.n)||1);
  const mix=(s.mix||[]).filter(m=>N.amb[m]&&m!==ai);
  if(!mix.length){for(const ii of byAmb[ai]){const it=N.items[ii],code=it[1],k=key+'|'+ii,o=P.ov[k]||{},qn=it[2]*n;
   const ru=ruleFor(code,a[1]),rq=ru&&ru.qd!==''&&ru.qd!=null?num(ru.qd)*n:null;R.push({k,ai,u:N.upss[a[0]],amb:a[1],cod:s.cod||'',sec:s.sec||'',code,desc:B.cat[code]||'',gg:ru&&ru.pv==='OC'?'OC':ggOf(code),qn,qd:o.qd??rq??qn,pv:pvN(o.pv||(ru&&ru.pv)||ggPv(ggOf(code))),com:o.com||(ru&&ru.com)||'',rl:!!ru&&o.qd==null&&!o.com})}
  sanRows(key,ai,s,a,[a[1]],a[1],n);continue}
  const comp=[ai,...mix],nm=comp.map(i=>N.amb[i][1]).join(' / '),agg=new Map();
  for(const ci of comp)for(const ii of byAmb[ci]){const it=N.items[ii];let g=agg.get(it[1]);if(!g)agg.set(it[1],g={sum:0,max:0,src:[]});
   g.sum+=it[2];g.max=Math.max(g.max,it[2]);if(!g.src.includes(ci))g.src.push(ci)}
  for(const[code,g]of agg){const k=key+'|c'+code,o=P.ov[k]||{},qn=g.max*n,ru=ruleFor(code,nm),rq=ru&&ru.qd!==''&&ru.qd!=null?num(ru.qd)*n:null;
   R.push({k,ai,u:N.upss[a[0]],amb:nm,cod:s.cod||'',sec:s.sec||'',code,desc:B.cat[code]||'',gg:ru&&ru.pv==='OC'?'OC':ggOf(code),qn,qd:o.qd??rq??qn,pv:pvN(o.pv||(ru&&ru.pv)||ggPv(ggOf(code))),com:o.com||(ru&&ru.com)||'',rl:!!ru&&o.qd==null&&!o.com,fu:g.src.length<comp.length?N.amb[g.src[0]][1]:'',cm:g.src.length>1})}
  sanRows(key,ai,s,a,comp.map(i=>N.amb[i][1]),nm,n)}
 for(const x of P.extra){const s=P.sel[x.ai],a=N.amb[aiOf(x.ai)];if(!a||!s)continue;R.push({k:'x|'+x.id,x:1,ik:String(x.ai),ai:aiOf(x.ai),u:N.upss[a[0]],amb:[aiOf(x.ai),...(s.mix||[])].filter(i=>N.amb[i]).map(i=>N.amb[i][1]).join(' / '),cod:s.cod||'',sec:s.sec||'',code:x.code,desc:x.desc,gg:ggOf(x.code,x.desc),qn:0,qd:x.qd,pv:pvN(x.pv||ggPv(ggOf(x.code,x.desc))),com:x.com||''})}}
function bud(){const m=new Map();for(const r of R){if(r.pv!=='EQ'||!(r.qd>0))continue;let e=m.get(r.code);if(!e)m.set(r.code,e={code:r.code,desc:r.desc,gg:r.gg,q:0});e.q+=num(r.qd)}
 const L2=[...m.values()].map(e=>({...e,pu:num(L.pu[e.code]),p:num(L.pu[e.code])*e.q}));
 const cd=L2.reduce((s,e)=>s+e.p,0),gg=cd*num(P.pct.gg)/100,ut=cd*num(P.pct.ut)/100,sub=cd+gg+ut,igv=sub*num(P.pct.igv)/100;
 return{L:L2,cd,gg,ut,sub,igv,tot:sub+igv,sin:L2.filter(e=>!e.pu).length}}
const UPS_SOP=/^(ADMINISTRACI|GESTI[OÓ]N DE LA INFORMACI|TRANSPORTE|CASA DE FUERZA|CADENA DE FR|CENTRAL DE GASES|ALMAC[EÉ]N|LAVANDER|TALLERES|SALUD AMBIENTAL|SALA DE USO M|CASA MATERNA|RESIDENCIA)/;
function tipoU(n){let t=UP(n).replace(/\s*-\s*(EQUIPAMIENTO|EQUIPO)\s+COMPLEMENTARIO.*$/,'').replace(/^EQUIPAMIENTO COMPLEMENTARIO\s*-\s*/,'').replace(/\s*-.*$/,'').trim();
 if(/^ACTIVIDAD/.test(t))return['ACT',t];if(/^UPSS\s/.test(t))return['UPSS',t.slice(5)];if(/^UPS\s/.test(t))return['UPS',t.slice(4)];return[UPS_SOP.test(t)?'UPS':'UPSS',t]}
function cuentaU(){const m={UPSS:new Set(),UPS:new Set(),ACT:new Set()};for(const k in P.sel){const a=N.amb[aiOf(k)];if(!a)continue;const[t,b]=tipoU(N.upss[a[0]]);m[t].add(b.normalize('NFD').replace(/[\u0300-\u036f]/g,''))}return{upss:m.UPSS.size,ups:m.UPS.size,act:m.ACT.size}}
function stats(){const u=new Set(),c=new Set();let und=0,EQ=0,OC=0;for(const r of R){u.add(r.u);c.add(r.code);const q=num(r.qd);und+=q;if(r.pv==='EQ')EQ+=q;else OC+=q}
 let amb=0;for(const i in P.sel)amb+=Math.max(1,num(P.sel[i].n)||1);const cu=cuentaU();return{upss:u.size,nUPSS:cu.upss,nUPS:cu.ups,nACT:cu.act,amb,items:R.length,codes:c.size,und,EQ,OC}}
function sp(code){return L.sp[code]||{}}
function hasSp(code){const s=L.sp[code];return!!(s&&(s.car||s.w||s.v))}
function weeks(){return P.crono.reduce((m,c)=>Math.max(m,num(c.i)+num(c.d)),0)}

/* ---------- cabecera ---------- */
function head(){const st=stats(),b=bud(),nm=NORMAS[P.norma];
 $('#pnom').textContent=P.nombre||'Proyecto sin nombre';
 $('#psub').innerHTML=esc(nm.t+' · '+nm.s+' · '+(P.cat||''))+(P.ej?' · <b>datos de ejemplo</b>':'')+' · <span id="stat">'+esc(ST||(CL?'Guardado en la nube':db&&uid?'Guardado en tu cuenta':'Guardado en este navegador'))+'</span>';
 $('#k1').textContent=fi(st.amb);$('#k2').textContent=fi(st.und);$('#k3').textContent=fi(st.codes);$('#k4').textContent='S/ '+fmt(b.tot);
 const bd=(id,t,w)=>{const e=$('#bd-'+id);if(e){e.textContent=t||'';e.className=w?'w':''}};
 bd('pma',st.amb?fi(st.amb):'');const nj=R.filter(r=>num(r.qd)<r.qn&&!r.com).length;bd('equipos',nj?String(nj):'',1);
 const cE=new Set(R.filter(r=>r.pv==='EQ'&&num(r.qd)>0).map(r=>r.code)),sp=[...cE].filter(c=>!(num(L.pu[c])>0)).length;bd('presupuesto',sp?String(sp):'',1);
 if(EE&&OPT&&NRM){const sn=codes().filter(c=>stOf(c.code)==='sin').length;bd('eett',sn?String(sn):'',1)}
 const pf=PF.length-PF.filter(([k])=>String(P[k]||'').trim()).length;bd('proyecto',pf?String(pf):'',1);
 $('#sbfoot').textContent=(CL?ENTN+' · '+ROLN[ROL]+' · ':'')+NORMAS[P.norma].t.split('-')[0]+' · '+(P.cat||'')}

/* ---------- 1 proyecto ---------- */
const PF=[['nombre','Nombre del proyecto',''],['entidad','Entidad / unidad ejecutora',''],['ubic','Ubicación','Distrito, provincia, departamento'],['cui','CUI',''],['resp','Especialista responsable',''],['alt','Altitud del establecimiento (msnm)','Desde 2000 msnm se agrega el requisito de altitud a las fichas que lo necesitan'],['fecha','Fecha','']];
function vProy(){const nm=NORMAS[P.norma];
 $('#fproy').innerHTML=PF.map(([k,l,h])=>`<label class="f">${l}${h?`<span>${h}</span>`:''}<input data-k="${k}" value="${esc(P[k])}"></label>`).join('')+
 `<label class="f">Norma técnica<select id="snorma">${Object.entries(NORMAS).map(([k,v])=>`<option value="${k}"${k===P.norma?' selected':''}>${v.t.split('-')[0]} · ${v.s}</option>`).join('')}</select></label>
  <label class="f">Categoría<select data-k="cat">${nm.cats.map(c=>`<option${c===P.cat?' selected':''}>${c}</option>`).join('')}</select></label>`;
 $('#tnorm').innerHTML='<thead><tr><th>Norma</th><th>Aprobada por</th><th>Alcance</th><th class="r">UPSS/UPS</th><th class="r">Ambientes</th><th class="r">Registros</th></tr></thead><tbody>'+
 Object.entries(NORMAS).map(([k,v])=>{const n=B.normas[k];return`<tr><td><b>${esc(v.t)}</b></td><td>${esc(v.rm)}</td><td>${esc(v.d)}</td><td class="r">${n.upss.length}</td><td class="r">${n.amb.length}</td><td class="r">${fi(n.items.length)}</td></tr>`}).join('')+'</tbody>'}
$('#fproy').addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;P[k]=e.target.value;touchP()});
$('#fproy').addEventListener('change',e=>{if(e.target.id!=='snorma')return;const v=e.target.value;
 if(!Object.keys(P.sel).length){chNorma(v);return}
 $('#nwarn').innerHTML=`<div class="msg">Cambiar a ${esc(NORMAS[v].t)} borra la selección del PMA y los ajustes de cantidades de este proyecto. <button class="b s w" id="okN">Cambiar norma</button> <button class="b s" id="noN">Cancelar</button></div>`;
 $('#okN').onclick=()=>{chNorma(v);$('#nwarn').innerHTML=''};$('#noN').onclick=()=>{$('#nwarn').innerHTML='';vProy()}});
function chNorma(v){P.norma=v;P.cat=NORMAS[v].cats[0];P.sel={};P.ov={};P.extra=[];P.ej=false;setN();build();touchP();vProy()}

/* ---------- 2 PMA ---------- */
function amRow(ai){const a=N.amb[ai],ks=instOf(ai),on=ks.length>0,n=byAmb[ai].length;
 return`<div class="am${on?' sel':''}" data-ai="${ai}"><label class="ck"><input type="checkbox" data-c="${ai}"${on?' checked':''}><span>${esc(a[1])} <small class="n">· ${n} equipos${ks.length>1?' · '+ks.length+' ambientes':''}</small></span></label>${on?ks.map((k,j)=>`<div class="ff" data-k="${k}"><input data-f="cod" value="${esc(P.sel[k].cod)}" placeholder="Código de ambiente" aria-label="Código de ambiente"><input data-f="sec" value="${esc(P.sel[k].sec)}" placeholder="Sector / bloque / piso" aria-label="Sector"><span>${j?`<button class="b s" data-delk="${k}" title="Quitar este ambiente">Quitar</button>`:''}</span></div><div class="fu" data-k="${k}">${(P.sel[k].mix||[]).filter(m=>N.amb[m]).map(m=>`<span class="chip">Fusionado con: ${esc(N.amb[m][1])} <button class="b s" data-unmix="${m}" aria-label="Quitar fusión">×</button></span>`).join('')}<button class="b s" data-mixk="${k}">Fusionar con otro ambiente…</button></div>`).join('')+`<div class="ffa"><button class="b s" data-add="${ai}">+ Otro ambiente con código propio</button></div>`:''}</div>`}
function vPMA(){const q=UP($('#qpma').value.trim()),only=$('#fpma').value==='s';const g=N.upss.map(()=>[]);
 N.amb.forEach((a,i)=>{if(only&&!instOf(i).length)return;if(q&&!UP(a[1]).includes(q))return;g[a[0]].push(i)});
 const h=N.upss.map((u,ui)=>{if(!g[ui].length)return'';const tot=N.amb.filter(a=>a[0]===ui).length,ns=N.amb.reduce((s,a,i)=>s+(a[0]===ui&&instOf(i).length?1:0),0);
  return`<details class="up" data-u="${ui}"${q||only||UI.open===ui?' open':''}><summary>${esc(u)}<span class="c${ns?' has':''}">${ns} / ${tot}</span></summary>${g[ui].map(amRow).join('')}<div class="upx"><button class="b s" data-all="${ui}">${ns===tot?'Desmarcar todos':'Marcar todos'}</button></div></details>`}).join('');
 $('#pma').innerHTML=h||'<div class="empty">Ningún ambiente coincide con la búsqueda.</div>'}
let tq;$('#qpma').addEventListener('input',()=>{clearTimeout(tq);tq=setTimeout(vPMA,200)});$('#fpma').addEventListener('change',vPMA);
$('#pma').addEventListener('change',e=>{const c=e.target.dataset.c;if(c==null)return;const ai=+c;
 if(e.target.checked)P.sel[ai]={n:1,cod:'',sec:''};else instOf(ai).forEach(dropKey);
 build();touchP();const el=e.target.closest('.am');el.outerHTML=amRow(ai);updSum(N.amb[ai][0])});
$('#pma').addEventListener('input',e=>{const f=e.target.dataset.f;if(!f)return;const k=e.target.closest('[data-k]').dataset.k;P.sel[k][f]=e.target.value;build();touchP()});
function mixDlg(k){const s=P.sel[k],ai=aiOf(k),cur=new Set([ai,...(s.mix||[])]);
 dlg(`<h2>Fusionar ambiente</h2><p>${esc(N.amb[ai][1])}${s.cod?' · '+esc(s.cod):''}. Elige el ambiente de la norma que comparte este mismo espacio. Se tratará como un solo ambiente con un solo código; el equipamiento se combina y los equipos que se repiten se consideran una sola vez, con su cantidad normativa, sin sumarse.</p>
 <label class="f">Ambiente de la norma<select id="mxs">${N.upss.map((u,ui)=>`<optgroup label="${esc(u)}">`+N.amb.map((a,i)=>a[0]===ui&&!cur.has(i)?`<option value="${i}"${a[0]===N.amb[ai][0]&&!UI.mxd?(UI.mxd=1,' selected'):''}>${esc(a[1])}</option>`:'').join('')+'</optgroup>').join('')}</select></label>
 <div class="bar" style="margin-top:12px"><button class="b p" id="mxok">Fusionar</button><button class="b" data-x>Cancelar</button></div>`);UI.mxd=0;
 $('#mxok').onclick=()=>{const m=+$('#mxs').value;s.mix=[...(s.mix||[]),m];for(const o in P.ov)if(o.startsWith(k+'|')&&!o.startsWith(k+'|c'))delete P.ov[o];build();touchP();closeD();vPMA()}}
$('#pma').addEventListener('click',e=>{const ad=e.target.dataset.add,dk=e.target.dataset.delk;
 if(e.target.dataset.mixk){mixDlg(e.target.dataset.mixk);return}
 if(e.target.dataset.unmix!=null){const k=e.target.closest('.fu').dataset.k,s=P.sel[k];s.mix=(s.mix||[]).filter(m=>m!==+e.target.dataset.unmix);if(!s.mix.length){delete s.mix;for(const o in P.ov)if(o.startsWith(k+'|c'))delete P.ov[o]}build();touchP();const ai=aiOf(k);e.target.closest('.am').outerHTML=amRow(ai);return}
 if(ad!=null||dk){const ai=ad!=null?+ad:aiOf(dk);if(ad!=null){const ks=instOf(ai),last=P.sel[ks[ks.length-1]];P.sel[newKey(ai)]={n:1,cod:'',sec:last?last.sec:''}}else dropKey(dk);
  build();touchP();const el=e.target.closest('.am');el.outerHTML=amRow(ai);updSum(N.amb[ai][0]);if(ad!=null){const r=[...document.querySelectorAll(`.am[data-ai="${ai}"] .ff`)].pop();r&&r.querySelector('input').focus()}return}
 const u=e.target.dataset.all;if(u==null)return;const ui=+u,ids=N.amb.map((a,i)=>a[0]===ui?i:-1).filter(i=>i>=0),all=ids.every(i=>instOf(i).length);
 for(const i of ids){if(all){instOf(i).forEach(dropKey)}else if(!instOf(i).length)P.sel[i]={n:1,cod:'',sec:''}}UI.open=ui;build();touchP();vPMA()});
$('#pma').addEventListener('toggle',e=>{if(e.target.open)UI.open=+e.target.dataset.u},true);
/* ---------- cargar PMA desde Excel ---------- */
const XL='lib/xlsx.full.min.js';
const wds=t=>UP(t).replace(/[^A-ZÑ0-9 ]/g,' ').split(' ').filter(w=>w.length>1&&!['DE','DEL','LA','EL','LOS','LAS','Y','PARA','CON','EN','O','A'].includes(w));
const wEq=(x,y)=>x===y||(x.length>=6&&y.length>=6&&x.slice(0,6)===y.slice(0,6));
function simA(a,b){const A=[...new Set(wds(a))],B2=[...new Set(wds(b))];if(!A.length||!B2.length)return 0;let c=0;A.forEach(w=>{if(B2.some(v=>wEq(w,v)))c++});return 2*c/(A.length+B2.length)}
function matchAmb(amb,ups){const ua=UP(amb).trim(),uu=UP(ups).trim();
 const inU=i=>!uu||UP(N.upss[N.amb[i][0]]).includes(uu)||uu.includes(UP(N.upss[N.amb[i][0]]));
 let ex=N.amb.map((a,i)=>UP(a[1]).trim()===ua?i:-1).filter(i=>i>=0);
 if(ex.length){const e2=ex.filter(inU);return{ai:(e2[0]??ex[0]),st:'ok'}}
 let best=-1,bs=0;N.amb.forEach((a,i)=>{const v=simA(amb,a[1])+(uu&&inU(i)?.08:0);if(v>bs){bs=v;best=i}});
 return bs>=.6?{ai:best,st:'aprox',sc:bs}:{ai:-1,st:'no'}}
function matchRow(amb,ups){const m=matchAmb(amb,ups);if(m.st==='ok')return m;
 const parts=amb.split(/\s*[\/+]\s*|\s+-\s+/).map(x=>x.trim()).filter(Boolean);if(parts.length<2)return m;
 const fw=wds(parts[0])[0]||'',got=[];
 if(parts.slice(1).some(isSH))return m;
 for(const p of parts){let b=matchAmb(p,ups);if(fw&&!wds(p).some(w=>wEq(w,fw))){const b2=matchAmb(fw+' '+p,ups);if(b2.st==='ok'||(b2.st==='aprox'&&(b.st==='no'||b2.sc>(b.sc||0))))b=b2}
  if(b.st==='no')return m;if(!got.includes(b.ai))got.push(b.ai)}
 return got.length>1?{ai:got[0],mix:got.slice(1),st:'fus'}:m}
function readPMA(rows){let h=rows.findIndex(r=>r.some(c=>/AMBIENTE/.test(UP(c))));if(h<0)return null;
 const H=rows[h].map(c=>UP(c)),col=f=>H.findIndex(f);
 const cA=col(x=>/AMBIENTE/.test(x)&&!/COD/.test(x)&&!/CANT/.test(x)),cU=col(x=>/UPSS|UPS|UNIDAD/.test(x)),cC=col(x=>/COD/.test(x)),cS=col(x=>/SECTOR|BLOQUE|PISO|NIVEL/.test(x)),cN=col(x=>/CANT|N[°º]|NUMERO/.test(x)&&!/EQUIPO/.test(x));
 if(cA<0)return null;const out=[];
 for(const r of rows.slice(h+1)){const amb=String(r[cA]??'').trim();if(!amb)continue;
  out.push({amb,ups:cU>=0?String(r[cU]??'').trim():'',cod:cC>=0?String(r[cC]??'').trim():'',sec:cS>=0?String(r[cS]??'').trim():'',n:cN>=0?Math.max(1,parseInt(num(r[cN]))||1):1})}
 return out}
$('#bLoadPMA').onclick=()=>{$('#fPMA').value='';$('#fPMA').click()};
$('#fPMA').onchange=async e=>{const f=e.target.files[0];if(!f)return;
 try{await lib(XL);const wb=XLSX.read(await f.arrayBuffer(),{type:'array'});
  const sn=wb.SheetNames.find(n=>/PMA/i.test(n))||wb.SheetNames[0];
  const L2=readPMA(XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,defval:''}));
  if(!L2||!L2.length){dlg('<h2>Cargar PMA</h2><p>No encontré una columna «Ambiente» con datos. Usa la plantilla: columnas UPSS/UPS, Ambiente, Código ambiente y Sector (una fila por ambiente).</p><button class="b" data-x>Cerrar</button>');return}
  L2.forEach(r=>Object.assign(r,matchRow(r.amb,r.ups)));UI.imp=L2;previewPMA(f.name)}
 catch(x){dlg('<h2>Cargar PMA</h2><p>No se pudo leer el archivo. Verifica que sea un Excel (.xlsx o .xls) o CSV.</p><button class="b" data-x>Cerrar</button>')}};
function previewPMA(fn){const L2=UI.imp,c={ok:0,aprox:0,no:0,fus:0};L2.forEach(r=>c[r.st]++);
 const opts=sel=>'<option value="-1">— No cargar —</option>'+N.upss.map((u,ui)=>`<optgroup label="${esc(u)}">`+N.amb.map((a,i)=>a[0]===ui?`<option value="${i}"${i===sel?' selected':''}>${esc(a[1])}</option>`:'').join('')+'</optgroup>').join('');
 const ST={ok:'Coincide',aprox:'Aproximado',no:'Sin coincidencia',fus:'Fusionado'};
 dlg(`<h2>Cargar PMA</h2><p><b>${esc(fn)}</b> · ${L2.length} filas: ${c.ok} coinciden con la ${esc(NORMAS[P.norma].t)}, ${c.fus?c.fus+' fusionadas (dos o más ambientes en un mismo espacio), ':''}${c.aprox} aproximadas y ${c.no} sin coincidencia. Revisa las aproximadas y asigna las demás, o déjalas sin cargar.</p>
 <div style="max-height:52vh;overflow:auto;border:1px solid var(--line);border-radius:10px"><table style="width:100%;border-collapse:collapse;font-size:13px"><thead><tr style="position:sticky;top:0;background:var(--card)"><th style="padding:6px">Ambiente del archivo</th><th style="padding:6px">Cant.</th><th style="padding:6px">Estado</th><th style="padding:6px">Ambiente de la norma</th></tr></thead><tbody>
 ${L2.map((r,j)=>`<tr style="border-top:1px solid var(--line)"><td style="padding:6px">${esc(r.amb)}${r.ups?`<br><small>${esc(r.ups)}</small>`:''}${r.cod?`<br><small>${esc(r.cod)}${r.sec?' · '+esc(r.sec):''}</small>`:''}</td><td style="padding:6px">${r.n}</td><td style="padding:6px;color:${r.st==='ok'?'inherit':'var(--acc)'}">${ST[r.st]}</td><td style="padding:6px">${r.st==='ok'?esc(N.amb[r.ai][1]):r.st==='fus'?[r.ai,...r.mix].map((ai,m)=>`<select data-j="${j}" data-m="${m}" style="max-width:300px;display:block;margin:2px auto">${opts(ai)}</select>`).join(''):`<select data-j="${j}" style="max-width:300px">${opts(r.ai)}</select>`}</td></tr>`).join('')}
 </tbody></table></div>
 <div style="display:flex;gap:18px;flex-wrap:wrap;margin:12px 0 4px"><label style="display:flex;align-items:center;gap:8px"><input type="radio" name="imode" value="r" checked style="width:18px;height:18px;min-height:0;margin:0;flex:none">Reemplazar el PMA actual</label><label style="display:flex;align-items:center;gap:8px"><input type="radio" name="imode" value="a" style="width:18px;height:18px;min-height:0;margin:0;flex:none">Agregar al PMA actual</label></div>
 <p class="note">Cada fila se carga como un ambiente independiente con su código. Las filas fusionadas (nombres unidos con «/» o «+») se cargan como un solo ambiente con el equipamiento de ambos; los equipos que se repiten van una sola vez con su cantidad normativa, sin sumarse. Si una fila indica una cantidad mayor a 1, se crean esos ambientes y los adicionales quedan sin código para que lo completes.</p>
 <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="b p" id="bImpOk">Cargar al PMA</button><button class="b" data-x>Cancelar</button></div>`);
 $('#dbx').onchange=e=>{const j=e.target.dataset.j,m=e.target.dataset.m;if(j==null)return;const r=UI.imp[+j],v=+e.target.value;if(m==null||+m===0)r.ai=v;else r.mix[+m-1]=v};
 $('#bImpOk').onclick=()=>{const rep=$('#dbx').querySelector('input[name=imode]:checked').value==='r';
  if(rep){P.sel={};P.ov={};P.extra=[]}let n=0,sk=0,amb=0;
  for(const r of UI.imp){if(r.ai<0&&!(r.mix||[]).some(m=>m>=0)){sk++;continue}n++;
   const mx=[...new Set((r.mix||[]).filter(m=>m>=0&&m!==r.ai))],ai0=r.ai>=0?r.ai:mx.shift();if(ai0==null){n--;sk++;continue}
   for(let j=0;j<r.n;j++){const k=newKey(ai0);P.sel[k]={n:1,cod:j?'':r.cod,sec:r.sec};if(mx.length)P.sel[k].mix=[...mx];amb++}}
  UI.imp=null;build();touchP();closeD();$('#fpma').value='s';vPMA();
  dlg(`<h2>PMA cargado</h2><p>${n} ${n===1?'fila cargada':'filas cargadas'}: ${amb} ${amb===1?'ambiente agregado':'ambientes agregados'}, cada uno con su código${sk?`; ${sk} ${sk===1?'fila quedó':'filas quedaron'} sin cargar`:''}. El listado y metrado ya se actualizó.</p><button class="b p" data-x>Aceptar</button>`)}}
$('#bTplPMA').onclick=()=>{dlg(`<h2>Plantilla de PMA</h2><p>Excel con las columnas que lee «Cargar PMA» y una hoja con los ${N.amb.length} ambientes de la ${esc(NORMAS[P.norma].t)} para copiar los nombres exactos.</p><div id="tmsg"></div><div style="display:flex;gap:8px"><button class="b p" id="bTpl">Descargar .xlsx</button><button class="b" data-x>Cerrar</button></div>`);
 $('#bTpl').onclick=async()=>{const msg=t=>{$('#tmsg').innerHTML='<div class="msg">'+esc(t)+'</div>'};msg('Preparando archivo…');
  try{await lib(XL);const wb=XLSX.utils.book_new();const ex=N.amb.slice(0,3);
   const s1=XLSX.utils.aoa_to_sheet([['UPSS/UPS','Ambiente','Código ambiente','Sector'],...ex.map((a,i)=>[N.upss[a[0]],a[1],'AMB-'+String(i+1).padStart(2,'0'),'Bloque A']),[N.upss[ex[0][0]],ex[0][1],'AMB-04','Bloque B']]);s1['!cols']=[{wch:34},{wch:60},{wch:16},{wch:16}];
   const s2=XLSX.utils.aoa_to_sheet([['UPSS/UPS','Ambiente'],...N.amb.map(a=>[N.upss[a[0]],a[1]])]);s2['!cols']=[{wch:40},{wch:70}];
   XLSX.utils.book_append_sheet(wb,s1,'PMA');XLSX.utils.book_append_sheet(wb,s2,'Ambientes de la norma');
   await saveF('Plantilla PMA - '+NORMAS[P.norma].t.replace(/[^\p{L}\p{N} _.-]/gu,'')+'.xlsx',new Uint8Array(XLSX.write(wb,{type:'array',bookType:'xlsx'})),msg)}catch(x){msg('No se pudo preparar la plantilla.')}}};
function updSum(ui){const d=$(`details[data-u="${ui}"]`);if(!d)return;const tot=N.amb.filter(a=>a[0]===ui).length,ns=N.amb.reduce((s,a,i)=>s+(a[0]===ui&&instOf(i).length?1:0),0);const c=d.querySelector('.c');c.textContent=ns+' / '+tot;c.classList.toggle('has',ns>0);d.querySelector('[data-all]').textContent=ns===tot?'Desmarcar todos':'Marcar todos'}

/* ---------- 3 equipos ---------- */
function fillF(){const us=[...new Set(R.map(r=>r.u))];const fu=$('#feu').value,fg=$('#feg').value;
 $('#feu').innerHTML='<option value="">Todas las UPSS/UPS</option>'+us.map(u=>`<option${u===fu?' selected':''}>${esc(u)}</option>`).join('');
 $('#feg').innerHTML='<option value="">Todos los grupos</option>'+Object.entries(GGL).map(([k,v])=>`<option value="${k}"${k===fg?' selected':''}>${k} · ${v}</option>`).join('')}
function filt(){const fu=$('#feu').value,fg=$('#feg').value,fp=$('#fep').value,q=UP($('#qeq').value.trim());
 return R.filter(r=>(!fu||r.u===fu)&&(!fg||r.gg===fg)&&(!fp||r.pv===fp)&&(!q||r.code.includes(q)||UP(r.desc).includes(q)||UP(r.amb).includes(q)))}
/* vista previa PDF de las especificaciones técnicas */
const PVE={c:'*',o:'v',g:1,i:1,n:1};
async function prevEE(){const el=$('#pv'),C=codes();if(!C.length){alert('Aún no hay equipos con especificaciones (solo se incluyen los que provee EQ).');return}
 el.innerHTML='<div class="tb"><b>Vista PDF · Especificaciones técnicas</b><button class="b s" id="pvX">Cerrar</button></div><div class="sheet v"><p>Cargando fichas…</p></div>';el.classList.add('on');$('#pvX').onclick=()=>{el.classList.remove('on');el.innerHTML=''};
 await Promise.all([loadEE(),loadOPT(),loadNRM()]);if(!el.classList.contains('on'))return;
 if(PVE.c!=='*'&&!C.some(c=>c.code===PVE.c))PVE.c='*';
 const ck=(id,t)=>`<label style="display:flex;gap:6px;align-items:center;font-size:14px"><input type="checkbox" id="${id}" style="width:18px;min-height:0">${t}</label>`;
 el.innerHTML=`<div class="tb"><b>Vista PDF · Especificaciones técnicas</b>
 <select id="pec" style="max-width:320px"><option value="*">Todas las fichas (${C.length})</option>${C.map(c=>`<option value="${esc(c.code)}">${esc(c.code)} · ${esc(c.desc)}</option>`).join('')}</select>
 <select id="peo"><option value="v">A4 vertical</option><option value="h">A4 horizontal</option></select>
 ${ck('peg','Condiciones generales')}${ck('pei','Imagen referencial')}${ck('pen','Nota de cantidad y ubicación')}
 <button class="b s p" id="pvPr">Imprimir / Guardar PDF</button><button class="b s" id="pvX">Cerrar</button></div><div id="pvs"></div>`;
 $('#pec').value=PVE.c;$('#peo').value=PVE.o;$('#peg').checked=!!PVE.g;$('#pei').checked=!!PVE.i;$('#pen').checked=!!PVE.n;
 const draw=()=>{PVE.c=$('#pec').value;PVE.o=$('#peo').value;PVE.g=$('#peg').checked;PVE.i=$('#pei').checked;PVE.n=$('#pen').checked;
  $('#pvpg').textContent=`@media print{@page{size:A4 ${PVE.o==='h'?'landscape':'portrait'};margin:12mm 12mm 14mm}}`;
  const nm=NORMAS[P.norma],cls='sheet '+PVE.o,L1=PVE.c==='*'?C:C.filter(c=>c.code===PVE.c);
  const hd=t=>`<div class="ph"><h1>${t}</h1><div><b>Proyecto:</b> ${esc(P.nombre||'—')}${P.cui?' · <b>CUI:</b> '+esc(P.cui):''}<br><b>Entidad:</b> ${esc(P.entidad||'—')}${P.ubic?' · <b>Ubicación:</b> '+esc(P.ubic):''}</div><div style="text-align:right"><b>Norma:</b> ${esc(nm.t)}<br><b>Categoría:</b> ${esc(P.cat||'—')} · <b>Fecha:</b> ${esc(P.fecha||new Date().toLocaleDateString('es-PE'))}</div></div>`;
  let h='';
  if(PVE.g)h+=`<div class="${cls}">${hd('ESPECIFICACIONES TÉCNICAS DE EQUIPAMIENTO')}<h2 class="fh">CONDICIONES GENERALES</h2><div class="cgx">${esc(P.cg||'—')}</div>${PVE.c==='*'?`<h2 class="fh" style="margin-top:14px">RELACIÓN DE FICHAS</h2><table><thead><tr><th style="width:6%">N°</th><th style="width:12%">Código</th><th>Denominación</th><th style="width:12%">Cantidad</th></tr></thead><tbody>${C.map((c,i)=>`<tr><td>${i+1}</td><td>${esc(c.code)}</td><td class="l">${esc(ucase(secsFor(c).den||c.desc))}</td><td>${fi(c.q)}</td></tr>`).join('')}</tbody></table>`:''}</div>`;
  for(const c of L1){const F=secsFor(c);let rows='';
   for(const[k,v]of[['GRUPO GENÉRICO',F.fam],['DENOMINACIÓN DEL EQUIPAMIENTO',ucase(F.den||c.desc)],['CÓDIGO',c.code]])rows+=`<tr><td class="k">${k}</td><td colspan="2"><b>${esc(v||'—')}</b></td></tr>`;
   let r2='';
   for(const[lbl,Lt,items]of F.secs)items.forEach((x,i)=>{r2+=`<tr>${i===0?`<td class="k" rowspan="${items.length}">${esc(lbl)}</td>`:''}<td class="n">${esc(Lt+String(i+1).padStart(2,'0'))}</td><td>${esc(x)}</td></tr>`});
   if(PVE.i)r2+=`<tr><td class="k">H. IMAGEN REFERENCIAL</td><td class="n">H01</td><td class="im">${F.img?`<img src="${esc(F.img)}" alt="Imagen referencial"><small>IMAGEN REFERENCIAL. NO CORRESPONDE A MARCA NI MODELO ESPECÍFICO.</small>`:'-'}</td></tr>`;
   h+=`<div class="${cls}">${hd('ESPECIFICACIONES TÉCNICAS DE EQUIPAMIENTO')}<h2 class="fh">${esc(c.code)} · ${esc(ucase(F.den||c.desc))}</h2><div class="fb fhd">CARACTERÍSTICAS TÉCNICAS</div><table class="ft">${rows}</table><div class="fb fsb">ESPECIFICACIONES TÉCNICAS MÍNIMAS REQUERIDAS</div><table class="ft">${r2}</table>${PVE.n?`<div class="fn">Nota: denominación y código según ${esc(nm.t)}. Cantidad: ${fi(c.q)}. Ubicación: ${esc([...c.amb].map(([a,q])=>a+' ('+fi(q)+')').join('; '))}.</div>`:''}</div>`}
  $('#pvs').innerHTML=h};
 draw();el.scrollTop=0;el.onchange=e=>{if(e&&e.target&&e.target.id==='pec')$('#peg').checked=e.target.value==='*';draw()};$('#pvX').onclick=()=>{el.classList.remove('on');el.innerHTML=''};
 $('#pvPr').onclick=()=>{const t=document.title;document.title='Especificaciones tecnicas - '+(P.nombre||'proyecto');window.print();setTimeout(()=>document.title=t,500)}}
/* vista previa PDF del listado y metrado */
const PVO={m:'a',p:'',o:'h',z:0,c:1,qn:1,qd:1};
function prevMet(){const el=$('#pv'),ck=(id,t)=>`<label style="display:flex;gap:6px;align-items:center;font-size:14px"><input type="checkbox" id="${id}" style="width:18px;min-height:0">${t}</label>`;
 el.innerHTML=`<div class="tb"><b>Vista PDF · Listado y metrado</b>
 <select id="pvm"><option value="a">Por ambiente</option><option value="c">Consolidado por código</option></select>
 <select id="pvp"><option value="">Provee: todos</option><option value="EQ">Solo EQ · Equipamiento</option><option value="OC">Solo OC · Obra civil</option></select>
 <select id="pvo"><option value="h">A4 horizontal</option><option value="v">A4 vertical</option></select>
 ${ck('pvn','Cant. normativa')}${ck('pvd','Cant. diseño')}${ck('pvc','Comentarios')}${ck('pvz','Incluir cantidad 0')}
 <button class="b s p" id="pvPr">Imprimir / Guardar PDF</button><button class="b s" id="pvX">Cerrar</button></div><div class="sheet" id="pvs"></div>`;
 $('#pvm').value=PVO.m;$('#pvp').value=PVO.p;$('#pvo').value=PVO.o;$('#pvz').checked=!!PVO.z;$('#pvc').checked=!!PVO.c;$('#pvn').checked=!!PVO.qn;$('#pvd').checked=!!PVO.qd;
 const draw=e=>{if(e&&e.target&&(e.target.id==='pvn'||e.target.id==='pvd')&&!$('#pvn').checked&&!$('#pvd').checked)(e.target.id==='pvn'?$('#pvd'):$('#pvn')).checked=true;
  PVO.m=$('#pvm').value;PVO.p=$('#pvp').value;PVO.o=$('#pvo').value;PVO.z=$('#pvz').checked;PVO.c=$('#pvc').checked;PVO.qn=$('#pvn').checked;PVO.qd=$('#pvd').checked;
  $('#pvpg').textContent=`@media print{@page{size:A4 ${PVO.o==='h'?'landscape':'portrait'};margin:12mm 10mm 14mm}}`;
  const sh=$('#pvs');sh.className='sheet '+PVO.o;const nm=NORMAS[P.norma],QN=PVO.qn,QD=PVO.qd,cm=PVO.c;
  const F=R.filter(r=>(!PVO.p||r.pv===PVO.p)&&(PVO.z||(QD&&num(r.qd)>0)||(QN&&num(r.qn)>0)));
  const hd=`<div class="ph"><h1>LISTADO Y METRADO DE EQUIPAMIENTO${PVO.m==='c'?' — CONSOLIDADO':''}${PVO.p?' — '+(PVO.p==='EQ'?'EQUIPAMIENTO (EQ)':'OBRA CIVIL (OC)'):''}</h1>
   <div><b>Proyecto:</b> ${esc(P.nombre||'—')}${P.cui?' · <b>CUI:</b> '+esc(P.cui):''}<br><b>Entidad:</b> ${esc(P.entidad||'—')}${P.ubic?' · <b>Ubicación:</b> '+esc(P.ubic):''}</div>
   <div style="text-align:right"><b>Norma:</b> ${esc(nm.t)}<br><b>Categoría:</b> ${esc(P.cat||'—')} · <b>Fecha:</b> ${esc(P.fecha||new Date().toLocaleDateString('es-PE'))}</div></div>`;
  const qh=(QN?'<th style="width:7%">Cant. normativa</th>':'')+(QD?'<th style="width:7%">Cant. diseño</th>':''),qc=(QN?1:0)+(QD?1:0);
  let body='';
  if(PVO.m==='a'){let n=0,lastU=null,tn=0,td=0;const groups=[];let g=null;
   for(const r of F){const key=r.k.split('|')[0]+'#'+r.amb;if(!g||g.key!==key){g={key,u:r.u,amb:r.amb,cod:r.cod,sec:r.sec,rows:[]};groups.push(g)}g.rows.push(r)}
   const cols=4+qc+1+(cm?1:0),tail=1+(cm?1:0);
   body=`<table><thead><tr><th style="width:5%">N°</th><th style="width:9%">Código</th><th>Descripción</th><th style="width:6%">GG</th>${qh}<th style="width:7%">Provee</th>${cm?'<th style="width:24%">Comentario</th>':''}</tr></thead>`+
    groups.map(g=>{let sn=0,sd=0;const up=g.u!==lastU?`<tr class="up"><td colspan="${cols}">${esc(g.u)}</td></tr>`:'';lastU=g.u;
     const rows=g.rows.map(r=>{const a=num(r.qn),b=num(r.qd);sn+=a;sd+=b;const dif=QN&&QD&&a!==b;return`<tr><td>${++n}</td><td>${esc(r.code)}</td><td class="l">${esc(r.desc)}</td><td>${esc(r.gg)}</td>${QN?`<td>${fi(a)}</td>`:''}${QD?`<td${dif?' style="font-weight:700"':''}>${fi(b)}</td>`:''}<td>${r.pv}</td>${cm?`<td class="l">${esc(r.com||'')}</td>`:''}</tr>`}).join('');tn+=sn;td+=sd;
     return`<tbody>${up}<tr class="am"><td colspan="${cols}">${g.cod?esc(g.cod)+' · ':''}${esc(g.amb)}${g.sec?' · '+esc(g.sec):''}</td></tr>${rows}<tr class="st"><td colspan="4" style="text-align:right">Subtotal del ambiente</td>${QN?`<td>${fi(sn)}</td>`:''}${QD?`<td>${fi(sd)}</td>`:''}<td colspan="${tail}"></td></tr></tbody>`}).join('')+
    `<tbody><tr class="tt"><td colspan="4" style="text-align:right">TOTAL DE UNIDADES</td>${QN?`<td>${fi(tn)}</td>`:''}${QD?`<td>${fi(td)}</td>`:''}<td colspan="${tail}"></td></tr></tbody></table>`}
  else{const m=new Map();for(const r of F){let e=m.get(r.code);if(!e)m.set(r.code,e={code:r.code,desc:r.desc,gg:r.gg,qn:0,eq:0,oc:0});e.qn+=num(r.qn);if(r.pv==='EQ')e.eq+=num(r.qd);else e.oc+=num(r.qd)}
   const L2=[...m.values()].sort((a,b)=>a.gg.localeCompare(b.gg)||a.code.localeCompare(b.code,'es',{numeric:true}));let tn=0,te=0,to=0,n=0;
   body=`<table><thead><tr><th style="width:5%">N°</th><th style="width:10%">Código</th><th>Descripción</th><th style="width:7%">GG</th>${QN?'<th style="width:9%">Cant. normativa</th>':''}${QD?'<th style="width:9%">Diseño EQ</th><th style="width:9%">Diseño OC</th><th style="width:9%">Total diseño</th>':''}</tr></thead><tbody>`+
    L2.map(e=>{tn+=e.qn;te+=e.eq;to+=e.oc;return`<tr><td>${++n}</td><td>${esc(e.code)}</td><td class="l">${esc(e.desc)}</td><td>${esc(e.gg)}</td>${QN?`<td>${fi(e.qn)}</td>`:''}${QD?`<td>${fi(e.eq)}</td><td>${fi(e.oc)}</td><td${QN&&e.qn!==e.eq+e.oc?' style="font-weight:700"':''}>${fi(e.eq+e.oc)}</td>`:''}</tr>`}).join('')+
    `<tr class="tt"><td colspan="4" style="text-align:right">TOTAL (${L2.length} códigos)</td>${QN?`<td>${fi(tn)}</td>`:''}${QD?`<td>${fi(te)}</td><td>${fi(to)}</td><td>${fi(te+to)}</td>`:''}</tr></tbody></table>`}
  const nota=QN&&QD?'Cant. normativa: según '+esc(nm.t)+' · Cant. diseño: cantidad adoptada en el proyecto (en negrita cuando difiere de la normativa).':QN?'Cant. normativa: según '+esc(nm.t)+'.':'Cant. diseño: cantidad adoptada en el proyecto.';
  sh.innerHTML=hd+(F.length?body:'<p>No hay partidas con el filtro elegido.</p>')+`<div class="pf"><span>${nota}<br>EQ: especialidad de Equipamiento · OC: Obra Civil (Arquitectura / Instalaciones Sanitarias)</span><span>${P.resp?'Responsable: '+esc(P.resp):''}</span></div>`};
 draw();el.classList.add('on');el.scrollTop=0;
 el.onchange=draw;$('#pvX').onclick=()=>{el.classList.remove('on');el.innerHTML=''};$('#pvPr').onclick=()=>{const t=document.title;document.title='Listado y metrado - '+(P.nombre||'proyecto');window.print();setTimeout(()=>document.title=t,500)}}
function vEq(){fillF();const F=filt(),T=$('#teq');
 if(!R.length){T.className='';T.innerHTML='';$('#eqinfo').innerHTML='<div class="empty">Aún no hay ambientes en el PMA. <a href="#pma">Selecciona ambientes</a> para generar el equipamiento.</div>';$('#bMore').hidden=true;return}
 if(UI.vm==='c'){const m=new Map();for(const r of F){let e=m.get(r.code);if(!e)m.set(r.code,e={code:r.code,desc:r.desc,gg:r.gg,n:0,EQ:0,OC:0});e.n+=num(r.qn);e[r.pv]+=num(r.qd)}
  const A=[...m.values()].sort((a,b)=>a.code.localeCompare(b.code,'es',{numeric:true}));T.className='stack';
  T.innerHTML='<thead><tr><th>Código</th><th>Descripción</th><th>GG</th><th class="r">Normativa</th><th class="r">EQ</th><th class="r">OC</th><th class="r">Total diseño</th></tr></thead><tbody>'+
  A.map(e=>`<tr><td><span class="tag">${esc(e.code)}</span></td><td>${esc(e.desc)}</td><td>${ggChip(e.gg)}</td><td class="r">${fi(e.n)}</td><td class="r">${fi(e.EQ)}</td><td class="r">${fi(e.OC)}</td><td class="r"><b>${fi(e.EQ+e.OC)}</b></td></tr>`).join('')+'</tbody>';
  $('#eqinfo').textContent=A.length+' códigos · '+fi(A.reduce((s,e)=>s+e.EQ+e.OC,0))+' unidades';$('#bMore').hidden=true;return}
 const ko=new Map(keysSorted().map((k,i)=>[k,i])),ikOf=r=>r.x?r.ik:r.k.split('|')[0];
 const F2=F.map((r,i)=>[r,i]).sort((a,b)=>((ko.get(ikOf(a[0]))??1e9)-(ko.get(ikOf(b[0]))??1e9))||(a[0].x?1:0)-(b[0].x?1:0)||a[1]-b[1]).map(x=>x[0]);
 const S=F2.slice(0,UI.lim);T.className='stack teqg';
 const pvSel=r=>`<select class="pvs pv-${r.pv}" data-pv title="EQ: Equipamiento · OC: Obra civil">${Object.keys(PV).map(k=>`<option value="${k}"${k===r.pv?' selected':''}>${k}</option>`).join('')}</select>`;
 const tags=r=>`${r.fu?` <small class="n">· de ${esc(r.fu)}</small>`:''}${r.cm?' <small class="n">· común (sin duplicar)</small>':''}${r.san?' <small class="n">· aparato sanitario</small>':''}${r.rl?' <small class="n">· criterio de diseño</small>':''}${r.x?' <small>· adicional</small> <button class="b s w" data-del="1">Quitar</button>':''}`;
 let last='',h='';const gk=ikOf;
 for(const r of S){const g=gk(r);if(g!==last){last=g;const n=S.filter(x=>gk(x)===g).length;
   h+=`<tr class="grp"><td colspan="7" data-l=""><span class="tag">${esc(r.cod||'s/c')}</span> <b>${esc(r.amb)}</b> <small>· ${esc(r.u)}${r.sec?' · '+esc(r.sec):''} · ${n} ${n===1?'equipo':'equipos'}</small></td></tr>`}
  h+=`<tr data-k="${esc(r.k)}"><td><span class="tag">${esc(r.code)}</span></td><td class="ds">${esc(r.desc)}${tags(r)}</td><td>${ggChip(r.gg)}</td><td>${pvSel(r)}</td><td class="r">${fi(r.qn)}</td><td class="r"><input class="qd${num(r.qd)!==r.qn?' dif':''}" type="number" min="0" step="1" value="${esc(r.qd)}" data-qd></td><td><textarea rows="2" class="com${num(r.qd)<r.qn&&!r.com?' req':''}" data-com placeholder="${num(r.qd)<r.qn?'Justificar retiro':''}" aria-label="Comentarios">${esc(r.com)}</textarea></td></tr>`}
 T.innerHTML='<thead><tr><th>Código</th><th>Descripción</th><th>GG</th><th>Provee</th><th class="r">Cant. normativa</th><th class="r">Cant. diseño</th><th>Comentarios</th></tr></thead><tbody>'+h+'</tbody>';
 UI.eqi=`${F.length} filas${F.length>S.length?' · se muestran '+S.length:''} · cantidades en naranja difieren de la norma`;eqInfo();$('#bMore').hidden=F.length<=S.length}
function eqInfo(){const nj=R.filter(r=>num(r.qd)<r.qn&&!r.com).length;$('#eqinfo').textContent=UI.eqi+(nj?` · ${nj} ${nj===1?'retiro':'retiros'} sin justificar en Comentarios`:'')}
/* ---------- criterios de diseño: propios (todos los proyectos) y del proyecto ---------- */
const COM_OC='Equipamiento a cargo de la especialidad de Arquitectura/Instalaciones Sanitarias.';
const SANCAT={'AS-1':'INODORO DE LOSA VITRIFICADA CON TANQUE BAJO','AS-2':'INODORO DE LOSA VITRIFICADA PARA PERSONAS CON DISCAPACIDAD','AS-3':'LAVATORIO DE LOSA VITRIFICADA CON GRIFERIA',
 'AS-4':'LAVAMANOS DE ACERO INOXIDABLE CON GRIFERIA DE CONTROL NO MANUAL','AS-5':'URINARIO DE LOSA VITRIFICADA','AS-6':'DUCHA CON MEZCLADORA','AS-7':'ESPEJO DE CRISTAL CON MARCO',
 'AS-8':'BARRA DE APOYO DE ACERO INOXIDABLE','AS-9':'LAVADERO DE ACERO INOXIDABLE DE 1 POZA CON ESCURRIDERO','AS-10':'BOTADERO CLINICO (VERTEDERO) DE ACERO INOXIDABLE',
 'AS-11':'LAVADERO DE SERVICIO PARA LIMPIEZA','AS-12':'LAVADERO QUIRURGICO DE ACERO INOXIDABLE CON CONTROL NO MANUAL'};
const SHC={pure:'Es SS.HH.',incl:'Incluye SS.HH. (p. ej. «+ SH»)',shany:'Es o incluye SS.HH.',notpure:'No es un SS.HH.',nosh:'No es ni incluye SS.HH.','':'Cualquier ambiente'};
const KWC=['CONSULTORIO','TOPICO','PROCEDIMIENTO','TRIAJE','INMUNIZACION','CRED','TOMA DE MUESTRA','SALA DE PARTO','DILATACION','RECUPERACION','ESTACION DE ENFERMER','ESTACION DE OBSTETR','ATENCION INMEDIATA','OBSERVACION','INTERNAMIENTO','HOSPITALIZACION','CUIDADOS INTENSIVOS','UCI'];
const NOADM=['REGISTRO','JEFATURA','ARCHIVO','ESPERA','ALMACEN','OFICINA','SECRETARIA','COORDINACION','DEPOSITO','REUNIONES','RECEPCION'];
const DEF_SAN=[
 {id:'s1',t:'SS.HH.',sh:'pure',kw:[],no:['DISCAPACI','ACCESIBLE'],code:'AS-1',q:1},
 {id:'s2',t:'SS.HH. para personas con discapacidad',sh:'pure',kw:['DISCAPACI','ACCESIBLE'],no:[],code:'AS-2',q:1},
 {id:'s3',t:'SS.HH. para personas con discapacidad',sh:'pure',kw:['DISCAPACI','ACCESIBLE'],no:[],code:'AS-8',q:2},
 {id:'s4',t:'SS.HH.',sh:'pure',kw:[],no:[],code:'AS-3',q:1},
 {id:'s5',t:'SS.HH.',sh:'pure',kw:[],no:[],code:'AS-7',q:1},
 {id:'s6',t:'SS.HH. de hombres o varones',sh:'pure',kw:['HOMBRES','VARONES'],no:['DISCAPACI'],code:'AS-5',q:1},
 {id:'s7',t:'SS.HH. con ducha o vestidor',sh:'shany',kw:['DUCHA','VESTIDOR'],no:[],code:'AS-6',q:1},
 {id:'s8',t:'Ducha (ambiente sin SS.HH.)',sh:'nosh',kw:['DUCHA'],no:['EMERGENCIA','LAVAOJOS'],code:'AS-6',q:1},
 {id:'s9',t:'Ambiente que incluye SS.HH.',sh:'incl',kw:[],no:['OPCIONAL','ARTESA'],code:'AS-1',q:1},
 {id:'s10',t:'Ambiente que incluye SS.HH.',sh:'incl',kw:[],no:['OPCIONAL','ARTESA'],code:'AS-3',q:1},
 {id:'s11',t:'Ambiente que incluye SS.HH.',sh:'incl',kw:[],no:['OPCIONAL','ARTESA'],code:'AS-7',q:1},
 {id:'s12',t:'Sala de internamiento u hospitalización con SS.HH.',sh:'incl',kw:['INTERNAMIENTO','HOSPITALIZACION','HABITACION'],no:['OPCIONAL','ARTESA'],code:'AS-6',q:1},
 {id:'s13',t:'Ambientes clínicos (consultorios, tópicos, procedimientos, partos, internamiento…)',sh:'notpure',kw:KWC,no:['PSICOLOG',...NOADM],code:'AS-4',q:1},
 {id:'s14',t:'Trabajo limpio, laboratorio, cocina, lactario, preparación',sh:'notpure',kw:['TRABAJO LIMPIO','LABORATORIO','COCINA','LACTARIO','PREPARACION','DESCONTAMINACION','LAVADO DE MATERIAL'],no:['MANOS','QUIRURG','EMPAQUE',...NOADM],code:'AS-9',q:1},
 {id:'s15',t:'Trabajo sucio, cuarto séptico',sh:'',kw:['TRABAJO SUCIO','SEPTICO','LAVACHATAS'],no:[],code:'AS-10',q:1},
 {id:'s16',t:'Cuarto de limpieza',sh:'',kw:['CUARTO DE LIMPIEZA','LIMPIEZA'],no:['DESINFECCION','ESTERILIZ','ALMACEN','DEPOSITO'],code:'AS-11',q:1},
 {id:'s17',t:'Lavado de manos quirúrgico',sh:'',kw:['LAVADO DE MANOS','LAVADO QUIRURGICO','ZONA DE LAVADO'],no:[],code:'AS-12',q:1}];
const DEF_RULES={'M-72':{qd:0,com:'Se optimiza la propuesta por cortinas hospitalarias, que estarán a cargo de la especialidad de Arquitectura.'},'T-14':{qd:0,com:'Se optimiza por vigencia tecnológica.'},
 'M-14':{qd:0,com:'Se considera solo en servicios higiénicos (SS.HH.).',amb:'nosh'},
 'E-7':{qd:'',com:COM_OC,pv:'OC',v:2},'O-2':{qd:'',com:COM_OC,pv:'OC',v:2},'O-3':{qd:'',com:COM_OC,pv:'OC',v:2},'O-31':{qd:'',com:COM_OC,pv:'OC',v:2},'E-187':{qd:'',com:COM_OC,pv:'OC',v:2}};
const shKind=n=>{if(!isSH(n))return'';const u=UP(n).trim();return /^(SS\.? ?HH|S\.? ?H\b|SH\b|SERVICIOS? HIGIENICO|BAÑOS?\b|VESTIDOR(ES)? Y (SS|SH|SERVICIO)|HOMBRES$|MUJERES$)/.test(u)?'pure':'incl'};
function sanFor(name){const u=UP(name),k=shKind(name),m=new Map();if(!L.san)return m;
 for(const r of L.san){if(r.off)continue;const c=r.sh;
  if(c==='pure'&&k!=='pure'||c==='incl'&&k!=='incl'||c==='shany'&&!k||c==='notpure'&&k==='pure'||c==='nosh'&&k)continue;
  const hw=w=>new RegExp('(^|[^A-ZÑ])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).test(u);if(r.kw.length&&!r.kw.some(hw))continue;if(r.no.some(hw))continue;
  m.set(r.code,Math.max(m.get(r.code)||0,num(r.q)))}return m}
const isSH=n=>{const u=UP(n).trim();return /(^|[^A-Z])(SS\.? ?HH|S\.? ?H\.?)([^A-Z]|$)|SERVICIOS? HIGIENICO|BAÑO|^(HOMBRES|MUJERES)$/.test(u)};
const PVR={'':'Sin cambio',OC:'OC (grupo pasa a OC)',OCk:'OC (conserva su grupo)',EQ:'EQ'};
const AMBR={'':'Todos los ambientes',nosh:'Solo ambientes que no son SS.HH.',sh:'Solo SS.HH.'};
const ambOk=(r,amb)=>!(r.amb==='nosh'&&isSH(amb))&&!(r.amb==='sh'&&!isSH(amb));
function ruleFor(code,amb){const p=P.rules&&P.rules[code];if(p)return ambOk(p,amb)?p:null;
 const g=L.crit&&L.crit[code];if(g&&!(P.critOff||[]).includes(code))return ambOk(g,amb)?g:null;return null}
const same=(a,b)=>a&&b&&num(a.qd)===num(b.qd)&&String(a.qd)===String(b.qd)&&(a.com||'')===(b.com||'')&&(a.amb||'')===(b.amb||'');
function seedLib(){let ch=0;const cp=x=>{const{v:_,...y}=x;return JSON.parse(JSON.stringify(y))};
 if(!L.crit){L.crit={};for(const[k,r]of Object.entries(DEF_RULES))L.crit[k]=cp(r);L.critV=2;ch=1}
 else if((L.critV||1)<2){for(const[k,r]of Object.entries(DEF_RULES))if((r.v||1)>=2&&!L.crit[k])L.crit[k]=cp(r);L.critV=2;ch=1}
 if(!L.san){L.san=JSON.parse(JSON.stringify(DEF_SAN));ch=1}if(ch)touchL()}
function seedRules(){seedLib();P.rules=P.rules||{};P.critOff=P.critOff||[];
 if((P.rulesV||0)<3){for(const k of Object.keys(P.rules))if(same(P.rules[k],DEF_RULES[k]))delete P.rules[k];P.rulesV=3}}
function clearOvCode(code){for(const r of R){if(r.code!==code||r.x)continue;const o=P.ov[r.k];if(o){delete o.qd;delete o.com;if(!Object.keys(o).length)delete P.ov[r.k]}}}
const qdTxt=r=>r.qd===''||r.qd==null?'Normativa':fi(r.qd);
function stdDlg(){const G=L.crit,PR=P.rules,off=P.critOff;
 const ks=[...new Set([...Object.keys(G),...Object.keys(PR)])].sort((a,b)=>a.localeCompare(b,'es',{numeric:true}));
 const cnt=c=>R.filter(r=>r.code===c&&!r.x&&ruleFor(c,r.amb)).length;
 const row=c=>{const p=PR[c],g=G[c],r=p||g,act=p||!off.includes(c);
  const al=p?(g?'Este proyecto (reemplaza mi criterio)':'Solo este proyecto'):'Mis criterios'+(act?'':' · desactivado aquí');
  return`<tr${act?'':' style="opacity:.55"'}><td><span class="tag">${esc(c)}</span></td><td>${esc(B.cat[c]||'')}</td><td>${qdTxt(r)}</td><td>${AMBR[r.amb||'']}</td><td>${PVR[r.pv||'']}</td><td>${esc(r.com)}</td><td>${esc(al)}</td><td>${act?cnt(c):0}</td><td style="white-space:nowrap"><button class="b s" data-ed="${esc(c)}">Editar</button>
  ${p?`<button class="b s w" data-rmp="${esc(c)}">${g?'Volver a mi criterio':'Quitar'}</button>`:`<button class="b s" data-tog="${esc(c)}">${act?'No aplicar aquí':'Aplicar aquí'}</button> <button class="b s w" data-rmg="${esc(c)}">Borrar de mis criterios</button>`}</td></tr>`};
 const GGK=Object.keys(GGL).filter(g=>g!=='OC'),LG=L.ggpv||(L.ggpv={}),PG=P.ggpv||(P.ggpv={});
 const ggCnt=g=>{let eq=0,oc=0;for(const r of R){if(r.gg!==g||r.san)continue;const q=num(r.qd);if(r.pv==='EQ')eq+=q;else oc+=q}return[eq,oc]};
 const ggRow=g=>{const[eq,oc]=ggCnt(g),ef=ggPv(g);return`<tr><td style="text-align:left">${ggChip(g)} ${esc(GGL[g])}</td><td><select data-ggl="${g}"><option value="">Sin regla (EQ)</option><option value="EQ"${LG[g]==='EQ'?' selected':''}>EQ · Equipamiento</option><option value="OC"${LG[g]==='OC'?' selected':''}>OC · Obra civil</option></select></td>
  <td><select data-ggp="${g}"><option value="">Usar mi criterio</option><option value="EQ"${PG[g]==='EQ'?' selected':''}>EQ · Equipamiento</option><option value="OC"${PG[g]==='OC'?' selected':''}>OC · Obra civil</option><option value="X"${PG[g]==='X'?' selected':''}>Sin regla aquí</option></select></td><td>${ef?'<b>'+ef+'</b>':'EQ'}</td><td class="r">${fi(eq)}</td><td class="r">${fi(oc)}</td></tr>`};
 dlg(`<h2>Criterios de diseño</h2><p class="mu">«Mis criterios» se guardan en tu biblioteca y se aplican a todos tus proyectos, incluidos los que cargues o crees después. También puedes fijar un criterio solo para este proyecto. Si editas una fila a mano en el listado, esa fila conserva tu valor.</p>
 <h3 style="margin-top:4px">Quién provee, por grupo genérico</h3><p class="note" style="margin-top:0">Orden de prioridad: lo editado a mano en el listado → el criterio del código → la regla de su grupo genérico. El equipo conserva su grupo genérico aunque lo provea la Obra Civil.</p>
 <div class="scroll" style="margin-bottom:14px"><table><thead><tr><th>Grupo genérico</th><th>Mis criterios (todos los proyectos)</th><th>Este proyecto</th><th>Regla vigente</th><th class="r">Und. EQ</th><th class="r">Und. OC</th></tr></thead><tbody>${GGK.map(ggRow).join('')}</tbody></table></div>
 <h3>Criterios por código</h3>
 ${ks.length?`<div class="scroll" style="max-height:34vh;overflow:auto;margin-bottom:12px"><table><thead><tr><th>Código</th><th>Descripción</th><th>Cant. diseño por ambiente</th><th>Aplica en</th><th>Provee</th><th>Comentario</th><th>Alcance</th><th>Filas</th><th></th></tr></thead><tbody>${ks.map(row).join('')}</tbody></table></div>`:'<div class="empty" style="margin-bottom:12px">Aún no hay criterios.</div>'}
 <div class="g2"><label class="f">Código del catálogo<span>Código o parte de la descripción</span><input id="sc" list="scl" placeholder="Ej.: M-72"></label><datalist id="scl"></datalist>
 <label class="f">Cantidad de diseño por ambiente<span>Vacío = mantener la normativa</span><input id="sq" type="number" min="0" step="1"></label>
 <label class="f" style="grid-column:1/-1">Descripción<input id="sd" readonly></label>
 <label class="f">Aplica en<select id="sa">${Object.entries(AMBR).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label>
 <label class="f">Provee y grupo genérico<select id="sp2"><option value="">Sin cambio (manda la regla de su grupo genérico, si hay)</option><option value="OC">OC · Obra civil — el grupo pasa a OC</option><option value="OCk">OC · Obra civil — conserva su grupo genérico</option><option value="EQ">EQ · Equipamiento — aunque su grupo vaya a OC</option></select></label>
 <label class="f">Guardar en<select id="sg"><option value="g">Mis criterios (todos los proyectos)</option><option value="p">Solo este proyecto</option></select></label>
 <label class="f" style="grid-column:1/-1">Comentario<textarea id="sm" rows="2" style="font:inherit;padding:8px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:inherit"></textarea></label></div>
 <div id="smsg"></div><div class="bar" style="margin-top:12px"><button class="b p" id="sok">Guardar criterio</button><button class="b s" id="sxo">Exportar mis criterios (.xlsx)</button><button class="b s" id="sxi">Importar criterios</button><input type="file" id="sxf" accept=".xlsx,.xls,.csv" hidden><button class="b" data-x>Cerrar</button></div>`);
 $('#dbx').classList.add('wide');const sc=$('#sc'),msg=t=>{$('#smsg').innerHTML='<div class="msg">'+esc(t)+'</div>'};
 sc.addEventListener('input',()=>{const q=UP(sc.value.trim());$('#sd').value=B.cat[q]||'';if(B.cat[q]||q.length<2)return;
  $('#scl').innerHTML=Object.entries(B.cat).filter(([k,v])=>k.includes(q)||UP(v).includes(q)).slice(0,40).map(([k,v])=>`<option value="${esc(k)}">${esc(v)}</option>`).join('')});
 const done=()=>{build();touchP();touchL();stdDlg();vEq()};
 $('#dbx').onchange=e=>{const t=e.target,g=t.dataset.ggl||t.dataset.ggp;if(!g)return;if(RO){done();return}if(t.dataset.ggl){if(t.value)LG[g]=t.value;else delete LG[g]}else{if(t.value)PG[g]=t.value;else delete PG[g]}done()};
 $('#dbx').onclick=async e=>{const d=e.target.dataset;
  if(d.ed){const c=d.ed,r=PR[c]||G[c];sc.value=c;$('#sd').value=B.cat[c]||'';$('#sq').value=r.qd??'';$('#sa').value=r.amb||'';$('#sp2').value=r.pv||'';$('#sg').value=PR[c]?'p':'g';$('#sm').value=r.com||'';$('#sm').focus()}
  if(d.rmp){delete PR[d.rmp];done()}
  if(d.tog){const i=off.indexOf(d.tog);if(i>=0)off.splice(i,1);else off.push(d.tog);done()}
  if(d.rmg){if(e.target.dataset.sure){delete G[d.rmg];done()}else{e.target.dataset.sure=1;e.target.textContent='¿Borrar de todos los proyectos?'}}
  if(e.target.id==='sxo'){msg('Preparando archivo…');try{await lib(XL);const wb=XLSX.utils.book_new();const sh=XLSX.utils.aoa_to_sheet([['Código','Descripción','Cant. diseño por ambiente','Aplica en','Comentario'],...Object.keys(G).sort((a,b)=>a.localeCompare(b,'es',{numeric:true})).map(c=>[c,B.cat[c]||'',G[c].qd===''?'':num(G[c].qd),AMBR[G[c].amb||''],G[c].com||''])]);
   sh['!cols']=[{wch:10},{wch:50},{wch:14},{wch:30},{wch:70}];XLSX.utils.book_append_sheet(wb,sh,'Criterios');await saveF('Mis criterios de diseño.xlsx',new Uint8Array(XLSX.write(wb,{type:'array',bookType:'xlsx'})),msg)}catch(x){msg('No se pudo preparar el archivo.')}}
  if(e.target.id==='sxi'){$('#sxf').value='';$('#sxf').click()}};
 $('#sxf').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{await lib(XL);const wb=XLSX.read(await f.arrayBuffer(),{type:'array'});
   const rows=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,defval:''});const h=rows.findIndex(r=>r.some(x=>/C[OÓ]DIGO/i.test(x)));if(h<0)throw 0;
   const H=rows[h].map(x=>UP(x)),ci=f=>H.findIndex(f),cC=ci(x=>/CODIGO/.test(x)),cQ=ci(x=>/CANT/.test(x)),cA=ci(x=>/APLICA/.test(x)),cM=ci(x=>/COMENT/.test(x));let n=0,bad=0;
   for(const r of rows.slice(h+1)){const c=UP(String(r[cC]).trim());if(!c)continue;if(!B.cat[c]){bad++;continue}const a=UP(cA>=0?r[cA]:'');
    G[c]={qd:cQ<0||String(r[cQ]).trim()===''?'':Math.max(0,num(r[cQ])),com:cM>=0?String(r[cM]).trim():'',amb:/NO SON/.test(a)?'nosh':/SOLO SS/.test(a)?'sh':''};n++}
   done();msg(`${n} criterios importados a tus criterios${bad?`; ${bad} filas con código fuera del catálogo no se importaron`:''}.`)}catch(x){msg('No se pudo leer el archivo. Usa el formato de «Exportar mis criterios».')}};
 $('#sok').onclick=()=>{const c=UP(sc.value.trim()),q=$('#sq').value.trim(),m=$('#sm').value.trim();
  if(!B.cat[c]){msg('Escribe un código del catálogo.');sc.focus();return}
  if(q===''&&!m&&!$('#sp2').value){msg('Indica la cantidad de diseño, el comentario o el proveedor.');return}
  const r={qd:q===''?'':Math.max(0,num(q)),com:m,amb:$('#sa').value};if($('#sp2').value)r.pv=$('#sp2').value;
  if($('#sg').value==='g'){G[c]=r;delete PR[c];const i=off.indexOf(c);if(i>=0)off.splice(i,1)}else PR[c]=r;
  clearOvCode(c);done()}}
$('#bStd').onclick=stdDlg;$('#bPrev').onclick=prevMet;$('#bPrevE').onclick=prevEE;
function sanDlg(){const S=L.san,ASK=Object.keys(SANCAT);
 const cnt=r=>R.filter(x=>x.san&&x.code===r.code).length;
 dlg(`<h2>Aparatos sanitarios</h2><p class="mu">Las NTS no listan aparatos sanitarios. La app los agrega por tipo de ambiente según estas reglas (tus criterios, válidos para todos los proyectos), con grupo genérico y provee <b>OC</b> y el comentario «${esc(COM_OC)}». No entran en el presupuesto ni en las EE.TT. de equipamiento. Las cantidades son por ambiente; puedes ajustar cada fila en el listado.</p>
 <label style="display:flex;align-items:center;gap:10px;margin:6px 0 12px;font-weight:600"><input type="checkbox" id="sanP"${P.noSan?'':' checked'} style="width:20px;height:20px;min-height:0;margin:0;flex:none">Incluir aparatos sanitarios en este proyecto</label>
 <div class="scroll" style="max-height:40vh;overflow:auto;margin-bottom:12px"><table><thead><tr><th>Activa</th><th>Tipo de ambiente</th><th>Condición SS.HH.</th><th>Palabras clave</th><th>Aparato</th><th>Cant.</th><th>Filas</th><th></th></tr></thead><tbody>
 ${S.map((r,i)=>`<tr${r.off?' style="opacity:.55"':''}><td><input type="checkbox" data-son="${i}"${r.off?'':' checked'} style="width:18px;height:18px;min-height:0"></td><td>${esc(r.t)}</td><td>${SHC[r.sh]}</td><td style="font-size:12px">${r.kw.length?esc(r.kw.join(', ')):'—'}${r.no.length?`<br><small>excepto: ${esc(r.no.join(', '))}</small>`:''}</td><td><span class="tag">${esc(r.code)}</span> ${esc(SANCAT[r.code]||B.cat[r.code]||'')}</td><td><input type="number" min="0" step="1" value="${esc(r.q)}" data-sq="${i}" class="qd"></td><td>${cnt(r)}</td><td><button class="b s w" data-sdel="${i}">Quitar</button></td></tr>`).join('')}</tbody></table></div>
 <h3 style="margin:8px 0">Agregar regla</h3>
 <div class="g2"><label class="f">Tipo de ambiente (nombre de la regla)<input id="nt" placeholder="Ej.: Sala de lactancia"></label>
 <label class="f">Palabras clave del nombre del ambiente<span>Separadas por comas; basta que el nombre contenga una</span><input id="nk" placeholder="Ej.: LACTANCIA, LACTARIO"></label>
 <label class="f">Condición SS.HH.<select id="ns">${Object.entries(SHC).map(([k,v])=>`<option value="${k}"${k===''?' selected':''}>${v}</option>`).join('')}</select></label>
 <label class="f">Aparato<select id="nc">${ASK.map(c=>`<option value="${c}">${c} · ${esc(SANCAT[c])}</option>`).join('')}</select></label>
 <label class="f">Cantidad por ambiente<input id="nq" type="number" min="0" step="1" value="1"></label></div>
 <div id="snm"></div><div class="bar" style="margin-top:12px"><button class="b p" id="sadd">Agregar regla</button><button class="b s w" id="sres">Restablecer reglas base</button><button class="b" data-x>Cerrar</button></div>`);
 $('#dbx').classList.add('wide');
 const done=()=>{touchL();touchP();build();sanDlg();vEq()};
 $('#dbx').onchange=e=>{const d=e.target.dataset;if(e.target.id==='sanP'){P.noSan=!e.target.checked;done();return}
  if(d.son!=null){S[+d.son].off=!e.target.checked;done()}if(d.sq!=null){S[+d.sq].q=Math.max(0,num(e.target.value));done()}};
 $('#dbx').onclick=e=>{const d=e.target.dataset;if(d.sdel!=null){S.splice(+d.sdel,1);done()}
  if(e.target.id==='sres'){if(e.target.dataset.sure){L.san=JSON.parse(JSON.stringify(DEF_SAN));done()}else{e.target.dataset.sure=1;e.target.textContent='¿Restablecer? Se pierden tus cambios'}}
  if(e.target.id==='sadd'){const kw=UP($('#nk').value).split(',').map(x=>x.trim()).filter(Boolean),t=$('#nt').value.trim();
   if(!kw.length&&$('#ns').value===''){$('#snm').innerHTML='<div class="msg">Indica al menos una palabra clave o una condición SS.HH.</div>';return}
   S.push({id:'u'+Date.now().toString(36),t:t||kw.join(', '),sh:$('#ns').value,kw,no:[],code:$('#nc').value,q:Math.max(0,num($('#nq').value))});done()}}}
$('#bSan').onclick=sanDlg;
function setOv(k,f,v){if(k.startsWith('x|')){const x=P.extra.find(x=>'x|'+x.id===k);if(x)x[f]=v}else{const o=P.ov[k]||(P.ov[k]={});o[f]=v}build();touchP()}
$('#teq').addEventListener('change',e=>{const tr=e.target.closest('tr[data-k]');if(!tr)return;const k=tr.dataset.k;
 if('pv' in e.target.dataset)setOv(k,'pv',e.target.value);
 if('qd' in e.target.dataset){const v=Math.max(0,num(e.target.value));setOv(k,'qd',v);const r=R.find(r=>r.k===k);e.target.classList.toggle('dif',r&&v!==r.qn);const c=tr.querySelector('[data-com]');if(c&&r){c.classList.toggle('req',v<r.qn&&!r.com);c.placeholder=v<r.qn?'Justificar retiro':''}eqInfo()}
 if('com' in e.target.dataset){setOv(k,'com',e.target.value.trim());const r=R.find(r=>r.k===k);e.target.classList.toggle('req',!!r&&num(r.qd)<r.qn&&!r.com);eqInfo()}});
$('#teq').addEventListener('click',e=>{if(!e.target.dataset.del)return;const k=e.target.closest('tr').dataset.k;P.extra=P.extra.filter(x=>'x|'+x.id!==k);build();touchP();vEq()});
let te;$('#qeq').addEventListener('input',()=>{clearTimeout(te);te=setTimeout(()=>{UI.lim=300;vEq()},200)});
$('#feu').addEventListener('change',()=>{UI.lim=300;vEq()});$('#feg').addEventListener('change',()=>{UI.lim=300;vEq()});
$('#fep').addEventListener('change',()=>{UI.lim=300;vEq()});
$('#bulk').addEventListener('change',e=>{const v=e.target.value;if(!v)return;const F=filt();for(const r of F){if(r.k.startsWith('x|')){const x=P.extra.find(x=>'x|'+x.id===r.k);if(x)x.pv=v}else{const o=P.ov[r.k]||(P.ov[r.k]={});o.pv=v}}e.target.value='';build();touchP();vEq();$('#eqinfo').textContent=F.length+' filas asignadas a '+PV[v]+'. '+$('#eqinfo').textContent});
$('#bMore').onclick=()=>{UI.lim+=300;vEq()};
$('#vmode').addEventListener('click',e=>{const m=e.target.dataset.m;if(!m)return;UI.vm=m;for(const b of $('#vmode').children)b.classList.toggle('on',b.dataset.m===m);vEq()});
$('#bAdd').onclick=()=>{const ks=Object.keys(P.sel);if(!ks.length){dlg('<h2>Agregar equipo</h2><p>Primero selecciona ambientes en el PMA.</p><button class="b" data-x>Cerrar</button>');return}
 dlg(`<h2>Agregar equipo adicional</h2><p class="mu">Para equipos fuera del listado normativo del ambiente, justificados por la cartera de servicios.</p>
 <div class="g2"><label class="f" style="grid-column:1/-1">Ambiente<select id="xa">${keysSorted().map(i=>`<option value="${i}">${esc((P.sel[i].cod?P.sel[i].cod+' · ':'')+N.amb[aiOf(i)][1])}</option>`).join('')}</select></label>
 <label class="f" style="grid-column:1/-1">Código del catálogo<span>Escribe el código o parte de la descripción</span><input id="xc" list="xcl" placeholder="D-325"></label><datalist id="xcl"></datalist>
 <label class="f" style="grid-column:1/-1">Descripción<input id="xd"></label>
 <label class="f">Cantidad<input id="xq" type="number" min="1" value="1"></label>
 <label class="f">Provee<select id="xp">${Object.entries(PV).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label></div>
 <div class="bar" style="margin-top:14px"><button class="b p" id="xok">Agregar</button><button class="b" data-x>Cancelar</button></div>`);
 const xc=$('#xc');xc.addEventListener('input',()=>{const q=UP(xc.value.trim());if(B.cat[q]){$('#xd').value=B.cat[q];return}
  if(q.length<2)return;$('#xcl').innerHTML=Object.entries(B.cat).filter(([k,v])=>k.includes(q)||UP(v).includes(q)).slice(0,40).map(([k,v])=>`<option value="${esc(k)}">${esc(v)}</option>`).join('')});
 $('#xok').onclick=()=>{const code=UP(xc.value.trim())||'S/C',desc=UP($('#xd').value.trim())||B.cat[code]||'';if(!desc){$('#xd').focus();return}
  P.extra.push({id:Date.now().toString(36),ai:$('#xa').value,code,desc,qd:Math.max(1,num($('#xq').value)),pv:$('#xp').value});build();touchP();closeD();vEq()}};

/* ---------- 4 especificaciones ---------- */
function codes(){const m=new Map();for(const r of R){if(r.pv==='OC')continue;let e=m.get(r.code);if(!e)m.set(r.code,e={code:r.code,desc:r.desc,q:0,amb:new Map()});e.q+=num(r.qd);e.amb.set(r.amb,(e.amb.get(r.amb)||0)+num(r.qd))}return[...m.values()].sort((a,b)=>a.code.localeCompare(b.code,'es',{numeric:true}))}
function vEE(){const C=codes(),q=UP($('#qee').value.trim());$('#cg').value=P.cg;
 if(!C.length){$('#clist').innerHTML='<div class="empty">Sin equipos todavía.</div>';$('#ficha').innerHTML='<p class="mu">Selecciona ambientes en el PMA para generar las fichas.</p>';$('#eeprog').textContent='';$('#tmat').innerHTML='';$('#carga').innerHTML='';return}
 if(!UI.eeCode||!C.some(c=>c.code===UI.eeCode))UI.eeCode=C[0].code;
 $('#clist').innerHTML=C.filter(c=>!q||c.code.includes(q)||UP(c.desc).includes(q)).map(c=>`<button data-cd="${esc(c.code)}"${c.code===UI.eeCode?' class="on"':''}><i class="dot${hasSp(c.code)?' y':''}"></i><span><span class="tag">${esc(c.code)}</span> ${esc(c.desc)}${EE?' <small class="n st-'+stOf(c.code)+'">· '+STL[stOf(c.code)]+'</small>':''}</span></button>`).join('');
 if(EE&&OPT&&NRM){const n={opt:0,pro:0,nrm:0,base:0,sin:0};C.forEach(c=>n[stOf(c.code)]++);$('#eeprog').innerHTML=`${C.length} códigos: <b>${n.opt}</b> optimizadas con marcas · ${n.nrm} normalizadas por reglas · ${n.pro} con texto propio · ${n.sin} sin ficha <button class="b s" id="bPend" style="margin-top:6px">Copiar lista de pendientes de optimizar</button>`}else $('#eeprog').textContent='Cargando base de EE.TT…';
 if(!EE||!OPT||!NRM)Promise.all([loadEE(),loadOPT(),loadNRM()]).then(()=>{if(UI.tab==='eett')vEE()});
 ficha(C.find(c=>c.code===UI.eeCode));mat()}
function optBlock(o){const n=o.secs.reduce((a,x)=>a+x[2].length,0);return`<details class="ref" open><summary>Ficha optimizada · comparada con ${o.comp.brands.filter(b=>b!=='—').length} marcas · ${n} ítems</summary>${o.secs.map(([t,,it])=>`<h4>${esc(t)}</h4><ol>${it.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`).join('')}<h4>H. IMAGEN REFERENCIAL</h4>${o.img?`<img src="${esc(o.img)}" alt="Imagen referencial" style="max-width:220px;display:block;margin:6px 0">`:'<ol><li>(-)</li></ol>'}</details><p class="note">Esta ficha se usa al exportar las especificaciones técnicas. Su control de cambios y el cuadro de marcas salen en el anexo de sustento.</p>`}
function nrmBlock(o){const n=o.secs.reduce((a,x)=>a+x[2].length,0);return`<details class="ref"><summary>Ficha normalizada por reglas · ${esc(o.fuente)} · ${n} ítems · ${(o.ch||[]).length} cambios automáticos</summary>${o.secs.map(([t,,it])=>`<h4>${esc(t)}</h4><ol>${it.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`).join('')}</details>${o.flags.length?`<div class="msg"><b>Revisar:</b><ul style="margin:4px 0 0;padding-left:18px">${o.flags.map(f=>`<li>${esc(f)}</li>`).join('')}</ul></div>`:''}<p class="note">Pendiente de comparación con marcas. Esta versión se usa al exportar mientras no exista una ficha optimizada.</p>`}
function refBlock(code){const o=optOf(code);if(o)return optBlock(o);const nr=nrmOf(code);if(nr)return nrmBlock(nr);if(!EE)return'<p class="note">Cargando base de EE.TT…</p>';const all=EE.fichas[code];if(!all)return'<p class="note">Este código no tiene ficha en la base de EE.TT.</p>';const r=all[0],n=r.s.reduce((a,x)=>a+x[1].length,0);
 return`<details class="ref"><summary>Ficha de la base de EE.TT · ${esc(r.f)} · ${n} ítems${all.length>1?' · '+all.length+' versiones':''}</summary>${r.s.map(([t,it])=>`<h4>${esc(t)}</h4><ol>${it.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`).join('')}</details><div class="bar" style="margin:8px 0 4px"><button class="b s" data-useref>Usar como características técnicas</button></div>`}
function ficha(c){const s=sp(c.code),g=ggOf(c.code,c.desc),ck=(k,l)=>`<label><input type="checkbox" data-s="${k}"${s[k]?' checked':''}>${l}</label>`,inp=(k,l,h)=>`<label class="f">${l}<input data-s="${k}" value="${esc(s[k])}" placeholder="${h||''}"></label>`;
 $('#ficha').innerHTML=`<h3><span class="tag">${esc(c.code)}</span> ${esc(c.desc)}</h3>
${refBlock(c.code)}
 <p class="note">Cantidad de diseño: <b>${fi(c.q)}</b> · Ubicación: ${esc([...c.amb].map(([a,q])=>a+' ('+fi(q)+')').join('; '))}</p>
 <div class="g2"><label class="f">Grupo genérico<select data-gg>${Object.entries(GGL).map(([k,v])=>`<option value="${k}"${k===g?' selected':''}>${k} · ${v}</option>`).join('')}</select></label>
 <label class="f">Precio unitario referencial (S/)<input data-pu type="number" min="0" step="0.01" value="${esc(L.pu[c.code]??'')}"></label></div>
 <label class="f" style="margin-top:12px">Características técnicas mínimas<textarea data-s="car" placeholder="Descripción funcional, componentes, rangos, accesorios…">${esc(s.car)}</textarea></label>
 <h3>Requerimientos de instalación</h3>
 <div class="g3">${inp('v','Tensión','220 V / 60 Hz')}${inp('w','Potencia (W)','1500')}${inp('toma','Tipo de toma','Grado hospitalario')}</div>
 <div class="ck4" style="margin:10px 0">${ck('est','Línea estabilizada')}${ck('ups','Respaldo UPS')}${ck('o2','Oxígeno')}${ck('aire','Aire medicinal')}${ck('vac','Vacío')}${ck('n2o','Óxido nitroso')}${ck('af','Agua fría')}${ck('ac','Agua caliente')}${ck('des','Desagüe')}</div>
 <div class="g3">${inp('dat','Puntos de datos','0')}${inp('peso','Peso (kg)','')}${inp('dim','Dimensiones (cm)','L × A × H')}</div>
 <label class="f" style="margin-top:10px">Otros requerimientos<textarea data-s="ins" style="min-height:70px" placeholder="Anclaje, refuerzo de losa, blindaje, extracción, climatización…">${esc(s.ins)}</textarea></label>`}
$('#ficha').addEventListener('click',e=>{if(!('useref' in e.target.dataset))return;const c=UI.eeCode,r=refOf(c);if(!r)return;const s=L.sp[c]||(L.sp[c]={});
 if(s.car&&!e.target.dataset.sure){e.target.dataset.sure=1;e.target.textContent='Ya hay texto escrito. ¿Reemplazarlo? Confirmar';return}
 s.car=refTxt(r);touchL();ficha(codes().find(x=>x.code===c));const d=$(`#clist [data-cd="${CSS.escape(c)}"] .dot`);d&&d.classList.add('y')});
$('#eeprog').addEventListener('click',async e=>{if(e.target.id!=='bPend')return;const L2=codes().filter(c=>stOf(c.code)!=='opt').map(c=>c.code+'\t'+c.desc+'\t'+STL[stOf(c.code)]+'\t'+fi(c.q));
 const txt='Códigos pendientes de optimizar ('+L2.length+')\n'+L2.join('\n');try{await navigator.clipboard.writeText(txt);e.target.textContent='Lista copiada ('+L2.length+' códigos)'}catch(x){e.target.textContent='No se pudo copiar'}});
$('#clist').addEventListener('click',e=>{const b=e.target.closest('[data-cd]');if(!b)return;UI.eeCode=b.dataset.cd;for(const x of $('#clist').children)x.classList.toggle('on',x===b);ficha(codes().find(c=>c.code===UI.eeCode));if(matchMedia('(max-width:900px)').matches)$('#ficha').scrollIntoView({behavior:'smooth',block:'start'})});
$('#ficha').addEventListener('input',e=>{const t=e.target,c=UI.eeCode;if(!c)return;
 if('pu' in t.dataset){const v=num(t.value);if(t.value==='')delete L.pu[c];else L.pu[c]=v;touchL();head();return}
 if('gg' in t.dataset){L.gg[c]=t.value;build();touchL();return}
 const k=t.dataset.s;if(!k)return;const s=L.sp[c]||(L.sp[c]={});s[k]=t.type==='checkbox'?t.checked:t.value;touchL();
 const b=$(`#clist [data-cd="${CSS.escape(c)}"] .dot`);b&&b.classList.toggle('y',hasSp(c));clearTimeout(tm);tm=setTimeout(mat,500)});
let tm,tg;$('#qee').addEventListener('input',()=>{clearTimeout(tg);tg=setTimeout(vEE,200)});
$('#cg').addEventListener('input',e=>{P.cg=e.target.value;touchP()});
function reqTxt(s){const g=[s.o2&&'O₂',s.aire&&'Aire',s.vac&&'Vacío',s.n2o&&'N₂O'].filter(Boolean).join(', '),a=[s.af&&'AF',s.ac&&'AC',s.des&&'Desagüe'].filter(Boolean).join(', '),
 el=[s.v,s.w&&s.w+' W',s.toma,s.est&&'estabilizada',s.ups&&'UPS'].filter(Boolean).join(' · ');return{el,g,a,d:num(s.dat)?s.dat:''}}
function mat(){const rows=[],ld=new Map();for(const r of R){const s=sp(r.code),w=num(s.w)*num(r.qd);if(w)ld.set(r.u,(ld.get(r.u)||0)+w);const t=reqTxt(s);if(t.el||t.g||t.a||t.d||s.ins)rows.push([r,t,s])}
 const mx=Math.max(1,...ld.values()),tot=[...ld.values()].reduce((a,b)=>a+b,0);
 $('#carga').innerHTML=ld.size?[...ld].sort((a,b)=>b[1]-a[1]).map(([u,w])=>`<div class="ld"><span>${esc(u)}</span><b class="n">${fi(w/1000)} kW</b><div class="lbar"><i style="width:${w/mx*100}%"></i></div></div>`).join('')+`<p class="note">Total instalado estimado: <b>${fi(tot/1000)} kW</b>, sin factor de simultaneidad. Compártelo con la especialidad de instalaciones eléctricas.</p>`:'<p class="note">Registra la potencia en las fichas para calcular la carga.</p>';
 $('#tmat').innerHTML=rows.length?'<thead><tr><th>Ambiente</th><th>Cód. amb.</th><th>Código</th><th>Equipo</th><th class="r">Cant.</th><th>Eléctrico</th><th>Gases</th><th>Agua</th><th class="r">Datos</th><th>Otros</th></tr></thead><tbody>'+
 rows.map(([r,t,s])=>`<tr><td>${esc(r.amb)}</td><td>${esc(r.cod)}</td><td><span class="tag">${esc(r.code)}</span></td><td>${esc(r.desc)}</td><td class="r">${fi(r.qd)}</td><td>${esc(t.el)}</td><td>${esc(t.g)}</td><td>${esc(t.a)}</td><td class="r">${esc(t.d)}</td><td>${esc(s.ins)}</td></tr>`).join('')+'</tbody>':'<tbody><tr><td class="mu">Aún no hay requerimientos registrados en las fichas.</td></tr></tbody>'}

/* ---------- 5 presupuesto ---------- */
function vPres(){const b=bud();$('#pgg_').value=P.pct.gg;$('#put_').value=P.pct.ut;$('#pig_').value=P.pct.igv;
 const gm={};for(const e of b.L){const g=gm[e.gg]||(gm[e.gg]={q:0,p:0});g.q+=e.q;g.p+=e.p}const mx=Math.max(1,...Object.values(gm).map(g=>g.p));
 $('#pgg').innerHTML=Object.keys(gm).length?Object.entries(gm).sort((a,b)=>b[1].p-a[1].p).map(([k,g])=>`<div class="gr"><span>${esc(GGL[k]||k)} <small>· ${fi(g.q)} und</small></span><div class="lbar"><i style="width:${g.p/mx*100}%"></i></div><b class="n">S/ ${fmt(g.p)}</b></div>`).join(''):'<p class="mu">Sin partidas a cargo de Equipamiento.</p>';
 tot(b);
 const q=UP($('#qpr').value.trim()),f=$('#fpr').value,F=b.L.filter(e=>(!q||e.code.includes(q)||UP(e.desc).includes(q))&&(f!=='0'||!e.pu)).sort((a,c)=>a.gg.localeCompare(c.gg)||a.code.localeCompare(c.code,'es',{numeric:true}));
 $('#prinfo').textContent=`${b.L.length} partidas · ${b.sin} sin precio unitario`;
 $('#tpr').innerHTML='<thead><tr><th>Código</th><th>Descripción</th><th>GG</th><th class="r">Cantidad</th><th class="r">P. unitario S/</th><th>Origen</th><th class="r">Parcial S/</th></tr></thead><tbody>'+
 F.map(e=>{const rf=prRef(e.code),po=(L.po||{})[e.code],hp=L.pu[e.code]!=null&&L.pu[e.code]!=='';return`<tr data-c="${esc(e.code)}"><td><span class="tag">${esc(e.code)}</span></td><td>${esc(e.desc)}</td><td>${e.gg}</td><td class="r">${fi(e.q)}</td><td class="r"><input class="pu" type="number" min="0" step="0.01" value="${esc(L.pu[e.code]??'')}" placeholder="${rf?'ref. '+fmt(rf.p):'0.00'}"${rf&&!hp?` title="Precio de referencia ${PRF.anio2}: S/ ${fmt(rf.p)} (${esc(rf.o)} · ${esc(rf.f)})"`:''}></td><td data-o>${hp?(po?`<span class="og" title="Aplicado de la base de referencia (${esc(po.f)}, ${po.a})">${esc(po.o)} · ${esc(po.f)}</span>`:'<span class="og m">Manual</span>'):(rf?'<span class="og m">Ref. disponible</span>':'')}</td><td class="r" data-p>${fmt(e.p)}</td></tr>`}).join('')+'</tbody>';
 prfBar(b);
 const um=new Map();for(const r of R){if(r.pv!=='EQ')continue;const p=num(L.pu[r.code])*num(r.qd);um.set(r.u,(um.get(r.u)||0)+p)}
 $('#tpu').innerHTML='<thead><tr><th>UPSS/UPS</th><th class="r">Costo directo S/</th><th class="r">% del total</th></tr></thead><tbody>'+[...um].map(([u,p])=>`<tr><td>${esc(u)}</td><td class="r">${fmt(p)}</td><td class="r">${b.cd?fi(p/b.cd*100):'0'} %</td></tr>`).join('')+'</tbody>'}
/* precios de referencia (Garayar + Yurimaguas) */
let PRF={anio2:2030,d:null,p:null};
function loadPRF(){return PRF.p||(PRF.p=fetch('precios_ref.json?v=926',{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{PRF.d=j;PRF.anio2=+(LS.get('prfA')||j.anio);return j}).catch(()=>{PRF.d={p:{},err:1}}).then(()=>{if(UI.tab==='presupuesto')vPres()}))}
function prRef(c){if(!PRF.d){loadPRF();return null}const x=PRF.d.p&&PRF.d.p[c];if(!x)return null;const f=Math.pow(1+(PRF.d.infl||0),PRF.anio2-(PRF.d.anio||2030));return{p:Math.round(x[0]*f*100)/100,o:x[1],f:x[2]}}
function prfBar(b){const el=$('#prf');if(!el)return;if(!PRF.d){el.innerHTML='<span class="mu">Cargando base de precios de referencia…</span>';loadPRF();return}
 if(PRF.d.err){el.innerHTML='<span class="mu">No se pudo cargar la base de precios de referencia. Recarga la página.</span>';return}
 const L2=b.L,con=L2.filter(e=>prRef(e.code)),vac=con.filter(e=>!(num(L.pu[e.code])>0)).length,apl=Object.keys(L.po||{}).filter(c=>L2.some(e=>e.code===c)).length,sin=L2.filter(e=>!prRef(e.code)).length;
 el.innerHTML=`<div class="tx"><b>Precios de referencia (prueba)</b> · planes Garayar y Yurimaguas + base de datos de costos (nivel II y III), precio máximo. Hay referencia para ${con.length} de ${L2.length} partidas; ${sin} sin referencia. ${apl?apl+' precios aplicados desde la base.':''}</div>
 <label>Año<input type="number" id="prfA" min="2024" max="2040" step="1" value="${PRF.anio2}" title="Proyección con ${fi((PRF.d.infl||0)*100)} % anual desde ${PRF.d.anio||2030}"></label>
 ${RO?'':`${vac?`<button class="b s p" id="prfOk">Aplicar a ${vac} sin precio</button>`:''}${apl?`<button class="b s" id="prfUn">Quitar los aplicados</button>`:''}<button class="b s" id="cotB">Cotizaciones${nCot()?' ('+nCot()+')':''}</button>`}`;
 $('#cotB')&&($('#cotB').onclick=()=>cotDlg(b));
 $('#prfA').onchange=e=>{const v=Math.round(num(e.target.value));if(v<2024||v>2040)return;PRF.anio2=v;LS.set('prfA',String(v));vPres()};
 $('#prfOk')&&($('#prfOk').onclick=()=>{L.po=L.po||{};let n=0;for(const e of L2){if(num(L.pu[e.code])>0)continue;const r=prRef(e.code);if(!r)continue;L.pu[e.code]=r.p;L.po[e.code]={o:r.o,f:r.f,a:PRF.anio2};n++}touchL();head();vPres();$('#prinfo').textContent+=` · ${n} precios aplicados desde la base de referencia.`});
 $('#prfUn')&&($('#prfUn').onclick=e=>{if(!e.target.dataset.c){e.target.dataset.c=1;e.target.textContent='Confirmar: quitar '+apl;return}for(const c of Object.keys(L.po||{})){if(L2.some(x=>x.code===c)){delete L.pu[c];delete L.po[c]}}touchL();head();vPres()})}
/* cotizaciones (Excel/CSV) */
const nCot=()=>Object.values(L.cot||{}).reduce((s,a)=>s+a.length,0);
const ncode=v=>{const m=UP(String(v??'')).trim().match(/^([A-Z]{1,4})\s*-?\s*0*(\d+)([A-Z]?)$/);return m?m[1]+'-'+m[2]+m[3]:''};
const nnum=v=>{if(typeof v==='number')return v;let t=String(v??'').replace(/[S\/$\s]/g,'');if(/,\d{1,2}$/.test(t)&&!/\.\d{1,2}$/.test(t))t=t.replace(/\./g,'').replace(',','.');else t=t.replace(/,/g,'');const n=parseFloat(t);return isFinite(n)?n:0};
function pdfOf(prov){for(const a of Object.values(L.cot||{}))for(const q of a)if(q.prov===prov&&q.pdf)return q.pdf;return''}
async function upPdf(f){if(!CL||!sb||!ENT)throw new Error('El PDF solo se puede guardar trabajando en la nube.');if(RO)throw new Error('Tu rol es de solo lectura.');
 if(!/\.pdf$/i.test(f.name)&&f.type!=='application/pdf')throw new Error('El archivo debe ser PDF.');if(f.size>10*1024*1024)throw new Error('El PDF supera 10 MB.');
 const hd=new Uint8Array(await f.slice(0,5).arrayBuffer());if(String.fromCharCode(...hd)!=='%PDF-')throw new Error('El archivo no parece un PDF válido.');
 const safe=f.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9._-]+/g,'_').slice(-60),path=`${ENT}/${Date.now().toString(36)}-${safe.replace(/\.pdf$/i,'')}.pdf`;
 const{error}=await sb.storage.from('cotizaciones').upload(path,f,{contentType:'application/pdf',upsert:false});if(error)throw new Error(/bucket|not found/i.test(error.message)?'Falta ejecutar 06_cotizaciones_pdf.sql en Supabase.':error.message);return{path,name:f.name}}
function cotAgg(a,m){const v=a.map(x=>x.p).filter(x=>x>0);if(!v.length)return 0;return m==='min'?Math.min(...v):m==='avg'?Math.round(v.reduce((s,x)=>s+x,0)/v.length*100)/100:Math.max(...v)}
function cotDlg(b){const PL=b.L,byC=new Map(PL.map(e=>[e.code,e])),dmap=new Map();for(const[c,d]of Object.entries(B.cat))dmap.set(UP(d).replace(/[^A-Z0-9]/g,''),c);
 let rows=[],hdr=[],col={},fname='';
 dlg(`<h2>Cotizaciones</h2><p class="mu" style="margin-top:0">Carga uno o más Excel o CSV de cotizaciones. La app busca las columnas de código, descripción y precio unitario, y cruza cada fila con las partidas del proyecto por código (o por descripción exacta de la norma).</p>
 <div class="g2"><label class="f">1. Excel o CSV de la cotización<input type="file" id="cf" accept=".xlsx,.xls,.csv"></label><label class="f">2. PDF de la cotización (respaldo) <span>${CL?"opcional, máx. 10 MB":"disponible al trabajar en la nube"}</span><input type="file" id="cpdf" accept="application/pdf,.pdf"${CL&&!RO?"":" disabled"}></label></div><div class="bar" style="margin-top:8px"><button class="b s" id="cTpl">Descargar plantilla para proveedores</button></div><input type="file" id="cpdf2" accept="application/pdf,.pdf" hidden>
 <div class="g3"><label class="f">Proveedor<input id="cp" placeholder="Nombre del proveedor"></label><label class="f">Fecha de la cotización<input id="cd" type="date" value="${new Date().toISOString().slice(0,10)}"></label><label class="f" style="align-self:end;flex-direction:row;display:flex;gap:8px;align-items:center;font-weight:400"><input type="checkbox" id="ci" style="width:18px;min-height:0"> Los precios incluyen IGV (dividir entre ${fi(1+P.pct.igv/100)})</label></div>
 <div id="cmap"></div><div id="cprev"></div>
 <div class="msg" id="cmsg" hidden></div>
 <h3>Cotizaciones guardadas</h3><div id="clist"></div>
 <div class="bar" style="margin-top:12px;align-items:end"><label class="f">Si un código tiene varias cotizaciones, usar<select id="cm"><option value="max">Precio máximo</option><option value="avg">Promedio</option><option value="min">Precio mínimo</option></select></label>
 <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="co" style="width:18px;min-height:0"> Reemplazar también precios escritos a mano</label>
 <button class="b p" id="cAp">Aplicar cotizaciones al presupuesto</button><button class="b" data-x>Cerrar</button></div>`);
 $('#dbx').classList.add('wide');$('#cm').value=LS.get('cotM')||'max';
 const say=t=>{const m=$('#cmsg');m.hidden=!t;m.textContent=t||''};
 const list=()=>{const C=L.cot||{},ks=Object.keys(C).filter(c=>C[c].length).sort((a,c)=>a.localeCompare(c,'es',{numeric:true}));const pv=new Map();for(const c of ks)for(const q of C[c])pv.set(q.prov,(pv.get(q.prov)||0)+1);
  $('#clist').innerHTML=ks.length?`<p class="note">${nCot()} precios de ${pv.size} proveedor(es) en ${ks.length} códigos. ${[...pv].map(([p,n])=>{const pdf=pdfOf(p);return`<span class="og">${esc(p)} · ${n}</span> ${pdf?`<button class="lk" data-vp="${esc(pdf)}">ver PDF</button>`:(CL&&!RO?`<button class="lk" data-ap="${esc(p)}">adjuntar PDF</button>`:'<small class="mu">sin PDF</small>')} <button class="lk" data-dp="${esc(p)}">quitar</button>`}).join(' · ')}</p><div class="scroll" style="max-height:260px;overflow:auto"><table><thead><tr><th>Código</th><th>Proveedor</th><th>Marca / modelo</th><th>Fecha</th><th class="r">P.U. S/</th><th>Respaldo</th></tr></thead><tbody>${ks.flatMap(c=>C[c].map(q=>`<tr><td><span class="tag">${esc(c)}</span></td><td>${esc(q.prov)}</td><td>${esc(q.mm||'')}</td><td>${esc(q.f||'')}</td><td class="r">${fmt(q.p)}</td><td>${q.pdf?`<button class="lk" data-vp="${esc(q.pdf)}" title="${esc(q.pdfn||'')}">PDF</button>`:'<small class="mu">—</small>'}</td></tr>`)).join('')}</tbody></table></div>`:'<p class="mu">Aún no hay cotizaciones guardadas.</p>'};
 list();
 let apProv='';
 $('#clist').onclick=async e=>{const vp=e.target.closest('[data-vp]');if(vp){const w=window.open('','_blank');try{const{data,error}=await sb.storage.from('cotizaciones').createSignedUrl(vp.dataset.vp,300);if(error)throw error;if(w)w.location=data.signedUrl;else location.assign(data.signedUrl)}catch(x){if(w)w.close();say('No se pudo abrir el PDF. '+(x.message||''))}return}
  const ap=e.target.closest('[data-ap]');if(ap){apProv=ap.dataset.ap;$('#cpdf2').value='';$('#cpdf2').click();return}
  const d=e.target.closest('[data-dp]');if(!d)return;if(!d.dataset.c){d.dataset.c=1;d.textContent='confirmar';return}const pr=d.dataset.dp,pdf=pdfOf(pr);for(const c of Object.keys(L.cot)){L.cot[c]=L.cot[c].filter(q=>q.prov!==pr);if(!L.cot[c].length)delete L.cot[c]}touchL();list();
  if(pdf&&CL){try{await sb.storage.from('cotizaciones').remove([pdf])}catch(x){}}};
 $('#cpdf2').onchange=async e=>{const f=e.target.files[0];if(!f||!apProv)return;say('Subiendo PDF…');try{const r=await upPdf(f);for(const c of Object.keys(L.cot))for(const q of L.cot[c])if(q.prov===apProv){q.pdf=r.path;q.pdfn=r.name}touchL();list();say(`PDF adjuntado a «${apProv}».`)}catch(x){say(x.message||'No se pudo subir el PDF.')}};
 const guess=h=>{const U=h.map(x=>UP(x));const f=(re,no)=>U.findIndex(x=>re.test(x)&&!(no&&no.test(x)));
  const fd=[/DESCRIP|DENOMIN/,/EQUIPO|BIEN|NOMBRE/].map(re=>f(re,/C[OÓ]D/)).find(i=>i>=0);
  return{c:f(/C[OÓ]D|CLAVE/),d:fd??-1,p:(()=>{let i=f(/UNIT|P\.? ?U\b|C\.? ?U\b/,/TOTAL|PARCIAL/);return i<0?f(/PRECIO|COSTO|IMPORTE|MONTO/,/TOTAL|PARCIAL/):i})(),m:f(/MARCA/),mo:f(/MODELO/)}};
 const draw=()=>{if(!rows.length){$('#cmap').innerHTML='';$('#cprev').innerHTML='';return}
  const opt=k=>`<select data-k="${k}"><option value="-1">—</option>${hdr.map((h,i)=>`<option value="${i}"${col[k]===i?' selected':''}>${esc(h||'Columna '+(i+1))}</option>`).join('')}</select>`;
  $('#cmap').innerHTML=`<div class="g3" style="grid-template-columns:repeat(5,minmax(0,1fr))"><label class="f">Código${opt('c')}</label><label class="f">Descripción${opt('d')}</label><label class="f">Precio unitario${opt('p')}</label><label class="f">Marca${opt('m')}</label><label class="f">Modelo${opt('mo')}</label></div>`;
  const div=$('#ci').checked?1+P.pct.igv/100:1;
  const R2=rows.map(r=>{const p=col.p>=0?nnum(r[col.p])/div:0,dsc=col.d>=0?String(r[col.d]??'').trim():'';let c=col.c>=0?ncode(r[col.c]):'';let how='código';if(!c&&dsc){c=dmap.get(UP(dsc).replace(/[^A-Z0-9]/g,''))||'';how='descripción'}
   return{c,dsc,p:Math.round(p*100)/100,mm:[col.m>=0?r[col.m]:'',col.mo>=0?r[col.mo]:''].filter(Boolean).join(' / '),how}}).filter(x=>x.p>0||x.dsc||x.c);
  const ok=R2.filter(x=>x.c&&x.p>0&&byC.has(x.c)),fuera=R2.filter(x=>x.c&&x.p>0&&!byC.has(x.c)),sin=R2.filter(x=>!x.c&&x.p>0),sp=R2.filter(x=>x.c&&!(x.p>0));
  $('#cprev').innerHTML=`<p class="note"><b>${R2.length}</b> filas leídas de ${esc(fname)}: <b>${ok.length}</b> coinciden con partidas del proyecto · ${fuera.length} con código que no está en el proyecto (se guardan igual) · ${sin.length} sin código reconocido · ${sp.length} sin precio.</p>
  <div class="scroll" style="max-height:300px;overflow:auto"><table><thead><tr><th>Código</th><th>Descripción cotizada</th><th>Marca / modelo</th><th class="r">P.U. S/</th><th class="r">P.U. actual</th><th>Estado</th></tr></thead><tbody>${R2.slice(0,400).map(x=>{const e=byC.get(x.c),cur=e?num(L.pu[x.c]):0,man=e&&cur>0&&!(L.po||{})[x.c];
   const st=!x.c?'<span class="og m">Sin código</span>':!(x.p>0)?'<span class="og m">Sin precio</span>':!e?'<span class="og m">No está en el proyecto</span>':man?'<span class="og m">Precio manual</span>':cur>0?'<span class="og">Reemplaza</span>':'<span class="og">Nuevo</span>';
   return`<tr><td>${x.c?`<span class="tag">${esc(x.c)}</span>${x.how==='descripción'?' <small class="mu">por descripción</small>':''}`:''}</td><td style="text-align:left">${esc(x.dsc)}</td><td>${esc(x.mm)}</td><td class="r">${x.p>0?fmt(x.p):''}</td><td class="r">${e&&cur>0?fmt(cur):''}</td><td>${st}</td></tr>`}).join('')}</tbody></table></div>
  <div class="bar" style="margin-top:8px"><button class="b s p" id="cSv"${R2.some(x=>x.c&&x.p>0)?'':' hidden'}>Guardar ${R2.filter(x=>x.c&&x.p>0).length} precios de esta cotización</button></div>`;
  $('#cSv')&&($('#cSv').onclick=async()=>{const prov=$('#cp').value.trim()||fname.replace(/\.[^.]+$/,'');const f=$('#cd').value;L.cot=L.cot||{};let n=0,up=null,warn='';const pf=$('#cpdf').files[0];
   if(pf&&CL){$('#cSv').disabled=true;say('Subiendo PDF…');try{up=await upPdf(pf);const old=pdfOf(prov);if(old&&old!==up.path)sb.storage.from('cotizaciones').remove([old]).catch(()=>{})}catch(x){warn=' No se pudo subir el PDF: '+(x.message||'')+' Puedes adjuntarlo después desde la lista.'}}
   for(const x of R2){if(!x.c||!(x.p>0))continue;const a=(L.cot[x.c]=(L.cot[x.c]||[]).filter(q=>q.prov!==prov));a.push(Object.assign({p:x.p,prov,f,mm:x.mm,d:x.dsc.slice(0,160)},up?{pdf:up.path,pdfn:up.name}:{}));n++}
   touchL();rows=[];draw();$('#cf').value='';$('#cpdf').value='';list();say(`${n} precios guardados de «${prov}»${up?' con su PDF de respaldo':''}. Pulsa «Aplicar cotizaciones al presupuesto» para usarlos.`+warn)})};
 $('#cmap').onchange=e=>{const k=e.target.dataset.k;if(k){col[k]=+e.target.value;draw()}};$('#ci').onchange=draw;
 $('#cf').onchange=async e=>{const f=e.target.files[0];if(!f)return;say('Leyendo archivo…');try{await lib(XL);const wb=XLSX.read(await f.arrayBuffer(),{type:'array'});
  let best=null;for(const sn of wb.SheetNames){const A=XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,defval:'',raw:true});for(let i=0;i<Math.min(A.length,40);i++){const g=guess(A[i].map(String));const sc=(g.c>=0)+(g.p>=0)*2+(g.d>=0);if(sc>=3&&(!best||sc>best.sc))best={sc,A,i,g}}}
  if(!best){say('No se encontró una fila de títulos con «Código» o «Descripción» y «Precio unitario». Usa la plantilla o revisa el archivo.');return}
  hdr=best.A[best.i].map(x=>String(x).trim());col=best.g;rows=best.A.slice(best.i+1).filter(r=>r.some(x=>String(x).trim()!==''));fname=f.name;if(!$('#cp').value)$('#cp').value=f.name.replace(/\.[^.]+$/,'').slice(0,60);say('');draw()}catch(x){say('No se pudo leer el archivo. Usa .xlsx, .xls o .csv.')}};
 $('#cTpl').onclick=async()=>{say('Preparando plantilla…');try{await lib(XL);const wb=XLSX.utils.book_new();const sh=XLSX.utils.aoa_to_sheet([['Código','Descripción','Cantidad','Precio unitario (S/)','Marca','Modelo','Procedencia','Plazo de entrega (días)'],...PL.slice().sort((a,c)=>a.code.localeCompare(c.code,'es',{numeric:true})).map(e=>[e.code,e.desc,e.q,'','','','',''])]);sh['!cols']=[{wch:10},{wch:55},{wch:10},{wch:18},{wch:16},{wch:16},{wch:14},{wch:14}];XLSX.utils.book_append_sheet(wb,sh,'Cotización');
  await saveF('Solicitud de cotizacion - '+(P.nombre||'proyecto').replace(/[^\p{L}\p{N} _.-]/gu,'').slice(0,60)+'.xlsx',new Uint8Array(XLSX.write(wb,{type:'array',bookType:'xlsx'})),say)}catch(x){say('No se pudo preparar la plantilla.')}};
 $('#cAp').onclick=()=>{const m=$('#cm').value,ow=$('#co').checked;LS.set('cotM',m);L.po=L.po||{};let n=0,sk=0;const lb={max:'máx.',avg:'prom.',min:'mín.'}[m];
  for(const e of PL){const a=(L.cot||{})[e.code];if(!a||!a.length)continue;const man=num(L.pu[e.code])>0&&!L.po[e.code];if(man&&!ow){sk++;continue}
   const p=cotAgg(a,m);if(!(p>0))continue;L.pu[e.code]=p;L.po[e.code]={o:'Cotización',f:(a.length>1?a.length+' cot. · '+lb:a[0].prov)+(a.every(q=>q.pdf)?' · PDF':''),a:a.length>1?'':a[0].f};n++}
  touchL();head();closeD();vPres();$('#prinfo').textContent+=` · ${n} precios tomados de cotizaciones${sk?' ('+sk+' con precio manual no se tocaron)':''}.`}}
function tot(b){$('#ptot').innerHTML=`<span>Costo directo de equipamiento</span><b>S/ ${fmt(b.cd)}</b><span>Gastos generales (${fi(P.pct.gg)} %)</span><b>S/ ${fmt(b.gg)}</b><span>Utilidad (${fi(P.pct.ut)} %)</span><b>S/ ${fmt(b.ut)}</b><span>Subtotal</span><b>S/ ${fmt(b.sub)}</b><span>IGV (${fi(P.pct.igv)} %)</span><b>S/ ${fmt(b.igv)}</b><span class="t">Presupuesto total</span><b class="t">S/ ${fmt(b.tot)}</b>`+(b.sin?`<span class="mu" style="grid-column:1/-1;font-size:13px">${b.sin} partidas aún sin precio unitario.</span>`:'')}
$('#tpr').addEventListener('input',e=>{const tr=e.target.closest('tr[data-c]');if(!tr)return;const c=tr.dataset.c;if(e.target.value==='')delete L.pu[c];else L.pu[c]=num(e.target.value);if(L.po)delete L.po[c];{const o=tr.querySelector('[data-o]');if(o)o.innerHTML=e.target.value===''?'':'<span class="og m">Manual</span>'}touchL();
 const b=bud(),x=b.L.find(x=>x.code===c);tr.querySelector('[data-p]').textContent=fmt(x?x.p:0);tot(b);head();clearTimeout(tp);tp=setTimeout(()=>{const a=document.activeElement;if(!a||!a.classList.contains('pu'))vPres()},1500)});
let tp,tr_;['pgg_','put_','pig_'].forEach((id,i)=>$('#'+id).addEventListener('input',e=>{P.pct[['gg','ut','igv'][i]]=Math.max(0,num(e.target.value));touchP();tot(bud())}));
$('#qpr').addEventListener('input',()=>{clearTimeout(tr_);tr_=setTimeout(vPres,200)});$('#fpr').addEventListener('change',vPres);

/* ---------- 6 memoria ---------- */
function memGen(){const st=stats(),b=bud(),nm=NORMAS[P.norma],W=weeks();const byU=new Map();
 for(const r of R){let e=byU.get(r.u);if(!e)byU.set(r.u,e={a:new Set(),q:0});e.a.add(r.amb);e.q+=num(r.qd)}
 const gm={};for(const r of R){const g=gm[r.gg]||(gm[r.gg]={q:0,p:0});g.q+=num(r.qd);if(r.pv==='EQ')g.p+=num(L.pu[r.code])*num(r.qd)}
 let kw=0,gas=0,agua=0,dat=0;for(const r of R){const s=sp(r.code);kw+=num(s.w)*num(r.qd)/1000;if(s.o2||s.aire||s.vac||s.n2o)gas+=num(r.qd);if(s.af||s.ac||s.des)agua+=num(r.qd);dat+=num(s.dat)*num(r.qd)}
 return[
 ['gen','1. Generalidades',`El presente documento corresponde a la especialidad de Equipamiento del expediente técnico del proyecto «${P.nombre||'—'}»${P.cui?', con CUI N° '+P.cui:''}.\nEntidad: ${P.entidad||'—'}.\nUbicación: ${P.ubic||'—'}.\nCategoría del establecimiento de salud: ${P.cat||'—'}.`],
 ['obj','2. Objetivo','Definir el equipamiento de los ambientes prestacionales y complementarios del Programa Médico Arquitectónico (PMA): su cantidad, especificaciones técnicas, requerimientos de instalación, presupuesto y plazos de adquisición, instalación y puesta en marcha, de acuerdo con la normativa técnica vigente.'],
 ['norm','3. Base normativa',`• ${nm.t} «${nm.d}», aprobada por ${nm.rm}.\n• Ley N° 29459, Ley de los Productos Farmacéuticos, Dispositivos Médicos y Productos Sanitarios.\n• Ley N° 32069, Ley General de Contrataciones Públicas, y su Reglamento.\n• Reglamento Nacional de Edificaciones.`],
 ['alc','4. Alcance',`El equipamiento comprende ${st.nUPSS} UPSS y ${st.nUPS} UPS${st.nACT?` (además de ${st.nACT} actividades)`:''}, ${fi(st.amb)} ambientes y ${fi(st.codes)} códigos de equipamiento, con un total de ${fi(st.und)} unidades: ${fi(st.EQ)} provistas por la especialidad de Equipamiento (EQ) y ${fi(st.OC)} provistas por la Obra Civil (OC).`],
 ['desc','5. Descripción del equipamiento por UPSS/UPS',[...byU].map(([u,e])=>`• ${u}: ${e.a.size} tipos de ambiente y ${fi(e.q)} unidades de equipamiento. Ambientes: ${[...e.a].join('; ')}.`).join('\n')||'—'],
 ['gg','6. Clasificación por grupo genérico',Object.entries(gm).map(([k,g])=>`• ${GGL[k]||k}: ${fi(g.q)} unidades; costo EQ S/ ${fmt(g.p)}.`).join('\n')||'—'],
 ['pres','7. Presupuesto',`El presupuesto del equipamiento provisto por la especialidad de Equipamiento (EQ) asciende a S/ ${fmt(b.tot)}, que comprende: costo directo S/ ${fmt(b.cd)}; gastos generales S/ ${fmt(b.gg)}; utilidad S/ ${fmt(b.ut)}; e IGV S/ ${fmt(b.igv)}.`+(b.sin?`\nNota: ${b.sin} partidas no tienen precio unitario asignado a la fecha.`:'')],
 ['inst','8. Requerimientos de instalaciones',`La carga eléctrica instalada estimada del equipamiento es de ${fi(kw)} kW, sin aplicar factor de simultaneidad. ${fi(gas)} unidades requieren gases medicinales, ${fi(agua)} requieren agua o desagüe y se estiman ${fi(dat)} puntos de datos. Estos requerimientos se detallan en la matriz de requerimientos de instalación y deben coordinarse con las especialidades de instalaciones eléctricas, sanitarias, mecánicas y de comunicaciones.`],
 ['plazo','9. Plazo de ejecución',`Se estima un plazo de ${W} semanas (${W*7} días calendario) desde la elaboración de las especificaciones técnicas hasta la conformidad y recepción del equipamiento, según el cronograma adjunto.`],
 ['cons','10. Consideraciones',`La cantidad de diseño puede diferir de la cantidad normativa según el estudio de demanda y la cartera de servicios del establecimiento; las diferencias se identifican en el listado de equipamiento.\nEl equipamiento provisto por la Obra Civil (OC) se suministra e instala como parte del contrato de obra y se presupuesta en esa especialidad; el presupuesto de este documento comprende solo el equipamiento provisto por la especialidad de Equipamiento (EQ).`]]}
function vMem(){const G=memGen();$('#mem').innerHTML=G.map(([k,t,g])=>`<div class="ms" data-m="${k}"><h3>${esc(t)}${P.mem[k]!=null?' <span><span class="ed">Editado</span> <button class="b s" data-rs="${k}">Restaurar generado</button></span>':''}</h3><textarea rows="${Math.min(18,Math.max(4,(P.mem[k]??g).split('\n').length+2))}">${esc(P.mem[k]??g)}</textarea></div>`).join('')}
$('#mem').addEventListener('input',e=>{const d=e.target.closest('[data-m]');if(!d||e.target.tagName!=='TEXTAREA')return;const k=d.dataset.m;const was=P.mem[k]!=null;P.mem[k]=e.target.value;touchP();if(!was){const h=d.querySelector('h3');h.insertAdjacentHTML('beforeend',` <span><span class="ed">Editado</span> <button class="b s" data-rs="${k}">Restaurar generado</button></span>`)}});
$('#mem').addEventListener('click',e=>{const k=e.target.dataset.rs;if(!k)return;delete P.mem[k];touchP();vMem()});

/* ---------- 7 cronograma ---------- */
function vCro(){const W=Math.max(1,weeks());
 $('#gt').innerHTML=`<div class="row mu" style="font-size:13px"><span>Fase</span><span>Inicio (sem.)</span><span>Duración</span><span></span></div>`+P.crono.map((c,i)=>`<div data-i="${i}"><div class="row"><input data-f="n" value="${esc(c.n)}" aria-label="Fase"><input data-f="i" type="number" min="0" value="${esc(c.i)}" aria-label="Inicio"><input data-f="d" type="number" min="1" value="${esc(c.d)}" aria-label="Duración"><button class="b s w" data-del aria-label="Quitar fase">×</button></div><div class="gn"><i style="left:${num(c.i)/W*100}%;width:${num(c.d)/W*100}%"></i><span>sem. ${num(c.i)+1}–${num(c.i)+num(c.d)}</span></div></div>`).join('')+`<div class="wk"><span>Semana 0</span><span>Semana ${W}</span></div>`;
 $('#gtot').textContent=`Plazo total: ${W} semanas (${W*7} días calendario)`}
$('#gt').addEventListener('change',e=>{const d=e.target.closest('[data-i]'),f=e.target.dataset.f;if(!d||!f)return;const c=P.crono[+d.dataset.i];c[f]=f==='n'?e.target.value:Math.max(f==='d'?1:0,num(e.target.value));touchP();vCro()});
$('#gt').addEventListener('click',e=>{if(!('del' in e.target.dataset))return;P.crono.splice(+e.target.closest('[data-i]').dataset.i,1);touchP();vCro()});
$('#bFase').onclick=()=>{P.crono.push({n:'Nueva fase',i:weeks(),d:1});touchP();vCro()};

/* ---------- resumen ---------- */
function vRes(){const st=stats(),b=bud(),eq=R.filter(r=>r.pv==='EQ'),oc=R.filter(r=>r.pv==='OC');
 const uEQ=eq.reduce((s,r)=>s+num(r.qd),0),uOC=oc.reduce((s,r)=>s+num(r.qd),0);
 $('#rsk').innerHTML=[[fi(st.nUPSS+st.nUPS),`UPSS y UPS: ${st.nUPSS} UPSS · ${st.nUPS} UPS${st.nACT?` · ${st.nACT} actividades`:''}`],[fi(st.amb),'ambientes en el PMA'],[fi(uEQ),'unidades a cargo de Equipamiento (EQ)'],[fi(new Set(eq.filter(r=>num(r.qd)>0).map(r=>r.code)).size),'códigos de equipamiento'],['S/ '+fmt(b.tot),'presupuesto de equipamiento']].map(([v,l])=>`<div class="card"><b>${v}</b><span>${l}</span></div>`).join('');
 const pf=PF.filter(([k])=>String(P[k]||'').trim()).length,sinCod=Object.values(P.sel).filter(x=>!String(x.cod||'').trim()).length;
 const nj=R.filter(r=>num(r.qd)<r.qn&&!r.com).length,C=codes(),cE=new Set(eq.filter(r=>num(r.qd)>0).map(r=>r.code)),sinPu=[...cE].filter(c=>!(num(L.pu[c])>0)).length;
 const ready=EE&&OPT&&NRM,cnt={opt:0,pro:0,nrm:0,base:0,sin:0};if(ready)C.forEach(c=>cnt[stOf(c.code)]++);
 const W=weeks(),me=Object.values(P.mem||{}).filter(v=>String(v||'').trim()).length;
 const S=[
  ['proyecto','Datos del proyecto',pf===PF.length?'ok':'w',`${pf} de ${PF.length} datos completos`],
  ['pma','PMA',st.amb?(sinCod?'w':'ok'):'',st.amb?`${fi(st.amb)} ambientes${sinCod?` · ${sinCod} sin código`:''}`:'Aún no hay ambientes'],
  ['equipos','Listado y metrado',R.length?(nj?'w':'ok'):'',R.length?`${fi(R.length)} filas${nj?` · ${nj} retiros sin justificar`:' · retiros justificados'}`:'Se genera desde el PMA'],
  ['eett','Especificaciones técnicas',!C.length?'':ready?(cnt.sin?'w':'ok'):'',!C.length?'Sin equipos':ready?`${C.length} fichas · ${cnt.opt} optimizadas, ${cnt.nrm+cnt.base+cnt.pro} con base, ${cnt.sin} sin ficha`:'Calculando…'],
  ['presupuesto','Presupuesto',cE.size?(sinPu?'w':'ok'):'',cE.size?(sinPu?`${sinPu} de ${cE.size} códigos sin precio`:'Todos los códigos con precio'):'Sin equipos EQ'],
  ['memoria','Memoria descriptiva',R.length?'ok':'',R.length?`Se genera con los datos${me?` · ${me} secciones editadas`:''}`:'Se genera con los datos'],
  ['cronograma','Cronograma',W?'ok':'',W?`${W} semanas (${W*7} días)`:'Sin fases']];
 $('#rsst').innerHTML=S.map(([h,t,c,d],i)=>`<li><span class="ic ${c}">${c==='ok'?'✓':c==='w'?'!':i+1}</span><span><b>${t}</b><small>${esc(d)}</small></span><a href="#${h}">Abrir →</a></li>`).join('');
 const T=uEQ+uOC||1;$('#rspv').innerHTML=`<div class="split"><i style="width:${uEQ/T*100}%;background:var(--pri)"></i><i style="width:${uOC/T*100}%;background:#d0642a"></i></div>
  <div class="gbar" style="grid-template-columns:1fr auto"><span><span class="dt" style="background:var(--pri)"></span> EQ · Equipamiento</span><b>${fi(uEQ)} und</b></div>
  <div class="gbar" style="grid-template-columns:1fr auto"><span><span class="dt" style="background:#d0642a"></span> OC · Obra civil / Arquitectura / IISS</span><b>${fi(uOC)} und</b></div>`;
 const gm={};for(const r of R){gm[r.gg]=(gm[r.gg]||0)+num(r.qd)}const mx=Math.max(1,...Object.values(gm));
 $('#rsgg').innerHTML=Object.entries(gm).sort((a,b)=>b[1]-a[1]).map(([g,q])=>`<div class="gbar"><span>${ggChip(g)} ${esc(GGL[g]||g)}</span><span class="tr"><i style="width:${q/mx*100}%;background:${GGC[g]||'#888'}"></i></span><b>${fi(q)}</b></div>`).join('')||'<p class="mu">Sin equipos.</p>';
 if(!ready&&C.length)Promise.all([loadEE(),loadOPT(),loadNRM()]).then(()=>{if(UI.tab==='resumen')vRes();head()})}

/* ---------- navegación ---------- */
/* ---------- normativa ---------- */
let NC=null,NCp=null,ND={},NOV=null,NIX=null;const NT={m:'cat',q:'',tema:'',est:'',cq:'',cn:''};
const EST={vigente:['Vigente','#2f8a4f'],derogada:['Derogada','#b4413c'],confirmar:['Por confirmar','#c08a1e']};
const estChip=e=>{const x=EST[e]||EST.confirmar;return`<span class="est" style="--g:${x[1]}">${x[0]}</span>`};
async function loadNOV(){NOV=null;if(!CL||!sb)return;try{const{data,error}=await sb.from('normativa').select('id,datos,eliminado,actualizado');if(!error)NOV=data}catch(e){}}
function loadNC(){return NCp||(NCp=Promise.all([fetch('normativa.json').then(r=>{if(!r.ok)throw 0;return r.json()}),fetch('nrm_desc.json').then(r=>r.ok?r.json():{}).catch(()=>({})),loadNOV()]).then(([a,d])=>{NC=a;ND=d||{};return a}).catch(()=>{NCp=null;NC={normas:[],act:''};return NC}))}
function normList(){const m=new Map(NC.normas.map(x=>[x.id,{...x}]));if(NOV)for(const o of NOV){if(o.eliminado)m.delete(o.id);else m.set(o.id,{...(m.get(o.id)||{}),...o.datos,id:o.id,_ed:o.actualizado})}return[...m.values()]}
const TEMAS=['Infraestructura y equipamiento','Categorización y cartera','Organización de UPSS','Edificación (RNE)','Instalaciones','Gases medicinales','Protección radiológica','Residuos y bioseguridad','Dispositivos médicos','Seguridad y salud en el trabajo'];
function vNorm(){for(const b of $('#nseg').children)b.classList.toggle('on',b.dataset.m===NT.m);const el=$('#nrm');
 if(!NC){el.innerHTML='<p class="mu">Cargando normativa…</p>';loadNC().then(()=>{if(UI.tab==='normativa')vNorm()});return}
 NT.m==='cat'?nCat(el):nQry(el)}
$('#nseg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;NT.m=b.dataset.m;vNorm()});
function nCat(el){const A=normList(),tm=[...new Set([...TEMAS,...A.map(x=>x.tema)])].filter(t=>A.some(x=>x.tema===t));
 const c=k=>A.filter(x=>x.est===k).length;
 el.innerHTML=`<div class="nk"><div class="card"><b>${A.length}</b><span>normas en el catálogo</span></div><div class="card"><b>${c('vigente')}</b><span>vigentes verificadas</span></div><div class="card"><b>${c('confirmar')}</b><span>por confirmar</span></div><div class="card"><b>${c('derogada')}</b><span>derogadas o sin efecto</span></div></div>
 <div class="bar"><input type="search" id="nq" placeholder="Buscar norma, resolución o tema…" value="${esc(NT.q)}"><select id="nt" style="flex:0 1 240px"><option value="">Tema: todos</option>${tm.map(t=>`<option${t===NT.tema?' selected':''}>${esc(t)}</option>`).join('')}</select><select id="ne" style="flex:0 1 200px"><option value="">Estado: todos</option>${Object.entries(EST).map(([k,v])=>`<option value="${k}"${k===NT.est?' selected':''}>${v[0]}</option>`).join('')}</select>${PADM&&CL?'<button class="b s" id="nAdd">Agregar norma</button>':''}</div>
 <div class="nl" id="nlist"></div>
 <p class="note">Vigencia revisada en fuentes oficiales (El Peruano, gob.pe) al ${esc(NC.act||'—')}. Las normas «Por confirmar» no se han verificado: revísalas antes de citarlas en el expediente. ${PADM?(NOV?'Como administrador de plataforma puedes editar el catálogo; los cambios los ven todos los usuarios.':'Para editar el catálogo ejecuta <b>05_normativa.sql</b> en Supabase.'):''}</p>`;
 const draw=()=>{const q=UP(NT.q.trim()),by=Object.fromEntries(A.map(x=>[x.id,x]));const F=A.filter(x=>(!NT.tema||x.tema===NT.tema)&&(!NT.est||x.est===NT.est)&&(!q||UP([x.cod,x.tit,x.disp,x.tema,x.nota,(x.mod||[]).join(' '),x.emisor].join(' ')).includes(q)));
  const ord={vigente:0,confirmar:1,derogada:2};
  $('#nlist').innerHTML=F.length?tm.filter(t=>F.some(x=>x.tema===t)).map(t=>`<h3>${esc(t)}</h3>`+F.filter(x=>x.tema===t).sort((a,b)=>ord[a.est]-ord[b.est]).map(x=>{const r=x.reemp&&by[x.reemp];
   const doc=x.url?`<a class="b s" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Ver documento oficial</a>`:`<a class="b s" href="https://www.gob.pe/busquedas?term=${encodeURIComponent(x.disp||x.cod)}" target="_blank" rel="noopener noreferrer">Buscar en gob.pe</a>`;
   return`<div class="nc${x.est==='derogada'?' der':''}"><div class="hd2"><b>${esc(x.cod)}</b>${estChip(x.est)}${x.nivel?`<span class="tag">${esc(x.nivel)}</span>`:''}</div>
   <p>${esc(x.tit)}</p><div class="meta">Aprobada por ${esc(x.disp)}${x.fecha?' · '+esc(x.fecha):''}${x.emisor?' · '+esc(x.emisor):''}${x.ver&&x.est!=='confirmar'?' · revisada '+esc(x.ver):''}</div>
   ${(x.mod||[]).length?`<ul>${x.mod.map(m=>`<li>${esc(m)}</li>`).join('')}</ul>`:''}
   ${r?`<p class="meta">Reemplazada por <button class="lk" data-goto="${esc(r.id)}">${esc(r.cod)}</button></p>`:''}${x.nota?`<p class="meta">${esc(x.nota)}</p>`:''}
   <div class="acts2">${doc}${x.eq&&B.normas[x.eq]?`<button class="b s" data-eqn="${esc(x.eq)}">Ver su equipamiento</button>`:''}${PADM&&NOV?`<button class="b s" data-ned="${esc(x.id)}">Editar</button>`:''}</div></div>`}).join('')).join(''):'<div class="empty">Ninguna norma coincide con el filtro.</div>'};
 draw();
 $('#nq').oninput=e=>{NT.q=e.target.value;draw()};$('#nt').onchange=e=>{NT.tema=e.target.value;draw()};$('#ne').onchange=e=>{NT.est=e.target.value;draw()};
 $('#nAdd')&&($('#nAdd').onclick=()=>nEdit(null));
 $('#nlist').onclick=e=>{const t=e.target.closest('[data-goto],[data-eqn],[data-ned]');if(!t)return;
  if(t.dataset.goto){const x=by2()[t.dataset.goto];NT.q=x?x.cod:'';NT.tema='';NT.est='';vNorm()}
  else if(t.dataset.eqn){NT.m='eq';NT.cn=t.dataset.eqn;vNorm()}else nEdit(t.dataset.ned)};
 const by2=()=>Object.fromEntries(normList().map(x=>[x.id,x]))}
function nEdit(id){const A=normList(),x=id?A.find(n=>n.id===id):{est:'confirmar',tema:TEMAS[0],mod:[]};if(!x)return;
 const f=(k,l,v)=>`<label class="f">${l}<input id="ne_${k}" value="${esc(v??x[k]??'')}"></label>`;
 $('#dbx').innerHTML=`<h2>${id?'Editar norma':'Agregar norma'}</h2><div class="g2">${f('cod','Código')}${f('disp','Dispositivo que la aprueba')}</div>${f('tit','Título')}
 <div class="g3">${f('fecha','Fecha')}${f('emisor','Emisor')}${f('nivel','Nivel / categorías')}</div>
 <div class="g3"><label class="f">Tema<input id="ne_tema" list="ne_tl" value="${esc(x.tema||'')}"><datalist id="ne_tl">${TEMAS.map(t=>`<option value="${esc(t)}">`).join('')}</datalist></label>
 <label class="f">Estado<select id="ne_est">${Object.entries(EST).map(([k,v])=>`<option value="${k}"${k===x.est?' selected':''}>${v[0]}</option>`).join('')}</select></label>
 <label class="f">Reemplazada por<select id="ne_reemp"><option value="">—</option>${A.filter(n=>n.id!==id).map(n=>`<option value="${esc(n.id)}"${n.id===x.reemp?' selected':''}>${esc(n.cod)}</option>`).join('')}</select></label></div>
 ${f('url','Enlace al documento oficial (https://…)')}
 <label class="f">Modificatorias <span>una por línea</span><textarea id="ne_mod">${esc((x.mod||[]).join('\n'))}</textarea></label>
 <label class="f">Nota<textarea id="ne_nota" style="min-height:70px">${esc(x.nota||'')}</textarea></label>
 <div class="msg" id="ne_msg" hidden></div>
 <div class="bar" style="margin-top:12px"><button class="b p" id="ne_ok">Guardar</button><button class="b" id="ne_x">Cancelar</button>${id?'<button class="b w" id="ne_del">Ocultar del catálogo</button>':''}</div>`;
 $('#dlg').classList.add('on');$('#ne_x').onclick=closeD;
 const say=t=>{const m=$('#ne_msg');m.hidden=false;m.textContent=t};
 const put=async(row)=>{const{error}=await sb.from('normativa').upsert(row);if(error)throw error;await loadNOV();closeD();vNorm()};
 $('#ne_ok').onclick=async()=>{const g=k=>$('#ne_'+k).value.trim();const d={cod:g('cod'),tit:g('tit'),disp:g('disp'),fecha:g('fecha'),emisor:g('emisor'),nivel:g('nivel'),tema:g('tema')||'Otros',est:g('est'),reemp:g('reemp'),url:g('url'),nota:g('nota'),mod:g('mod').split('\n').map(s=>s.trim()).filter(Boolean),ver:g('est')==='confirmar'?null:new Date().toLocaleDateString('es-PE',{day:'2-digit',month:'short',year:'numeric'}).replace(/\./g,''),eq:x.eq||''};
  if(!d.cod||!d.tit||!d.disp)return say('Completa código, título y dispositivo.');if(d.url&&!/^https:\/\/[^\s"'<>]+$/.test(d.url))return say('El enlace debe empezar con https://');
  try{await put({id:id||('u_'+Date.now().toString(36)),datos:d,eliminado:false})}catch(e){say('No se pudo guardar. Se requiere ser administrador de plataforma con verificación en dos pasos. '+(e.message||''))}};
 $('#ne_del')&&($('#ne_del').onclick=async e=>{if(!e.target.dataset.c){e.target.dataset.c=1;e.target.textContent='Confirmar: ocultar';return}try{await put({id,datos:x,eliminado:true})}catch(er){say('No se pudo ocultar. '+(er.message||''))}})}
function nIdx(){if(NIX)return NIX;NIX={};for(const[k,n]of Object.entries(B.normas)){const m={};n.items.forEach(([ai,c,q])=>{(m[c]||(m[c]=[])).push([ai,q])});NIX[k]=m}return NIX}
const nDesc=(c,k)=>(ND[c]&&ND[c][k])||B.cat[c]||'';
function nQry(el){const ks=Object.keys(NORMAS);
 el.innerHTML=`<div class="bar"><input type="search" id="cq" placeholder="Código (ej. D-9), equipo (ej. monitor) o ambiente (ej. tópico)…" value="${esc(NT.cq)}"><select id="cn" style="flex:0 1 230px"><option value="">Norma: NTS 113, 110 y 119</option>${ks.map(k=>`<option value="${k}"${k===NT.cn?' selected':''}>${esc(NORMAS[k].t)} · ${esc(NORMAS[k].s)}</option>`).join('')}</select></div><div class="qr" id="qres"></div>`;
 const draw=()=>{const q=UP(NT.cq.trim()),K=NT.cn?[NT.cn]:ks,I=nIdx(),o=$('#qres');
  if(q.length<2){o.innerHTML=`<div class="empty">Escribe al menos 2 letras. Ejemplos: <button class="lk" data-q="D-9">D-9</button> · <button class="lk" data-q="MONITOR">monitor</button> · <button class="lk" data-q="TOPICO">tópico</button> · <button class="lk" data-q="E-202">E-202</button></div>`;return}
  const cm=/^[A-Z]{1,4}-\d+[A-Z]?$/.test(q);
  const C=Object.keys(B.cat).filter(c=>cm?c===q:(c.includes(q)||UP(B.cat[c]).includes(q)||(ND[c]&&Object.values(ND[c]).some(v=>UP(v).includes(q))))).filter(c=>K.some(k=>I[k][c]));
  const AM=[];if(!cm)for(const k of K)B.normas[k].amb.forEach((a,ai)=>{if(UP(a[1]).includes(q))AM.push([k,ai])});
  const amN=[...new Set(AM.map(([k,ai])=>UP(B.normas[k].amb[ai][1])))];
  let h='';
  if(C.length)h+=`<h3 style="margin:4px 0 0">Equipos (${C.length}${C.length>30?', se muestran 30':''})</h3>`+C.slice(0,30).map(c=>{
   const ds=K.map(k=>[k,nDesc(c,k)]).filter(([k])=>I[k][c]),dif=new Set(ds.map(d=>UP(d[1]).replace(/[^A-Z0-9]/g,''))).size>1;
   return`<div class="nc"><div class="hd2"><span class="tag">${esc(c)}</span><b>${esc(B.cat[c]||'')}</b>${ggChip(ggOf(c))}</div>
   ${dif?`<div class="dif"><b>La descripción cambia entre normas:</b>${ds.map(([k,d])=>`<br>${esc(NORMAS[k].t.replace('-MINSA/DGIEM-V.01',''))}: ${esc(d)}`).join('')}</div>`:''}
   ${K.map(k=>{const L=I[k][c];if(!L)return`<div class="no">${esc(NORMAS[k].t)}: no figura.</div>`;const n=B.normas[k],u=L.reduce((s,x)=>s+(+x[1]||0),0),nu=new Set(L.map(x=>n.amb[x[0]][0])).size;
    return`<details><summary><b>${esc(NORMAS[k].t)}</b> · ${L.length} ambiente${L.length>1?'s':''} en ${nu} UPSS/UPS · ${fi(u)} unidades</summary><div class="scroll"><table><thead><tr><th>UPSS / UPS</th><th>Ambiente</th><th class="r">Cant.</th></tr></thead><tbody>${L.map(([ai,q2])=>`<tr><td>${esc(n.upss[n.amb[ai][0]])}</td><td><button class="lk" data-q="${esc(n.amb[ai][1])}">${esc(n.amb[ai][1])}</button></td><td class="r">${fi(q2)}</td></tr>`).join('')}</tbody></table></div></details>`}).join('')}</div>`}).join('');
  if(amN.length)h+=`<h3 style="margin:10px 0 0">Ambientes (${amN.length}${amN.length>20?', se muestran 20':''})</h3>`+amN.slice(0,20).map(nm=>{const hs=AM.filter(([k,ai])=>UP(B.normas[k].amb[ai][1])===nm);const t0=B.normas[hs[0][0]].amb[hs[0][1]][1];
   return`<div class="nc"><div class="hd2"><b>${esc(t0)}</b><span class="mu" style="font-size:13px">${hs.length} ocurrencia${hs.length>1?'s':''}</span></div>${hs.map(([k,ai])=>{const n=B.normas[k],it=(n._by?n._by[ai]:n.items.map((x,i)=>x[0]===ai?i:-1).filter(i=>i>=0)).map(i=>n.items[i]);
    return`<details><summary><b>${esc(NORMAS[k].t)}</b> · ${esc(n.upss[n.amb[ai][0]])} · ${it.length} códigos</summary><div class="scroll"><table><thead><tr><th>Código</th><th>Descripción</th><th>GG</th><th class="r">Cant.</th></tr></thead><tbody>${it.map(([,c,q2])=>`<tr><td><button class="lk" data-q="${esc(c)}">${esc(c)}</button></td><td>${esc(nDesc(c,k))}</td><td>${ggChip(ggOf(c))}</td><td class="r">${fi(q2)}</td></tr>`).join('')}</tbody></table></div></details>`}).join('')}</div>`}).join('');
  o.innerHTML=h||'<div class="empty">Sin resultados en '+(NT.cn?esc(NORMAS[NT.cn].t):'las NTS 113, 110 y 119')+'.</div>'};
 draw();let tmr;$('#cq').oninput=e=>{NT.cq=e.target.value;clearTimeout(tmr);tmr=setTimeout(draw,160)};$('#cn').onchange=e=>{NT.cn=e.target.value;draw()};
 $('#qres').onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;NT.cq=b.dataset.q;$('#cq').value=NT.cq;draw();$('#cq').scrollIntoView({block:'nearest'})}}

const V={resumen:vRes,proyecto:vProy,pma:vPMA,equipos:vEq,eett:vEE,presupuesto:vPres,memoria:vMem,cronograma:vCro,normativa:vNorm};
function go(){if(!P)return;let t=location.hash.slice(1);if(!V[t])t='resumen';UI.tab=t;for(const s of document.querySelectorAll('section.v'))s.classList.toggle('on',s.id==='v-'+t);
 for(const a of $('#tabs').children)a.classList.toggle('on',a.getAttribute('href')==='#'+t);V[t]();scrollTo(0,0);LS.set('tab',t)}
addEventListener('hashchange',go);
function setTheme(t){if(t)document.documentElement.dataset.theme=t;else delete document.documentElement.dataset.theme;LS.set('theme',t||'');const i={'':'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>',light:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',dark:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'}[t||''];$('#bTheme').innerHTML=i;$('#bTheme').title='Tema: '+({'':'automático',light:'claro',dark:'oscuro'}[t||''])}
setTheme(LS.get('theme')||'');$('#bTheme').onclick=()=>{const c=LS.get('theme')||'';setTheme({'':'light',light:'dark',dark:''}[c])};

/* ---------- diálogos ---------- */
function dlg(h){$("#dbx").onchange=null;$("#dbx").classList.remove("wide");$("#dbx").innerHTML=h;$('#dlg').classList.add('on');const f=$('#dbx').querySelector('input,select,button');f&&f.focus()}
function closeD(){$('#dlg').classList.remove('on')}
$('#dlg').addEventListener('click',e=>{if(e.target.id==='dlg'||'x' in e.target.dataset)closeD()});
addEventListener('keydown',e=>{if(e.key==='Escape'){const v=$('#pv');if(v&&v.classList.contains('on')){v.classList.remove('on');v.innerHTML='';return}closeD()}});

async function openP(p){P=p;seedRules();P.extra=P.extra||[];P.ov=P.ov||{};P.sel=P.sel||{};splitSel();P.mem=P.mem||{};P.cg=P.cg??CG;P.pct=P.pct||{gg:0,ut:0,igv:18};P.crono=P.crono||CRONO.map(c=>({n:c[0],i:c[1],d:c[2]}));setN();build();LS.set('last',P.id);UI.eeCode=null;UI.lim=300;head();go()}
$('#bProy').onclick=async()=>{dlg('<h2>Proyectos</h2><p class="mu">Cargando…</p>');let A=[];try{A=await listP()}catch(e){}
 A.sort((a,b)=>b.upd-a.upd);
 dlg(`<h2>Proyectos</h2><div class="bar"><select id="nn">${Object.entries(NORMAS).map(([k,v])=>`<option value="${k}">${v.t.split('-')[0]} · ${v.s}</option>`).join('')}</select>${RO?'':'<button class="b p" id="bNew">Nuevo proyecto</button>'}</div>
 <div class="pl">${A.map(p=>`<div class="it" data-id="${esc(p.id)}"><div><b>${esc(p.nombre||'Sin nombre')}</b><br><small>${esc(NORMAS[p.norma]?.t||'')} · ${esc(p.cat||'')} · ${Object.keys(p.sel||{}).length} ambientes</small></div><button class="b s" data-o>Abrir</button>${CL?'<button class="b s" data-v>Versiones</button>':''}${RO?'':'<button class="b s" data-d>Duplicar</button>'}${CL&&ROL!=='admin'?'':'<button class="b s w" data-r>Eliminar</button>'}</div>`).join('')||'<p class="mu">No hay proyectos guardados.</p>'}</div>
 <label class="f">Importar respaldo (.json)<input type="file" id="fimp" accept=".json,application/json"></label><div id="pmsg"></div>
 <p class="note">${CL?'Proyectos de '+esc(ENTN)+' guardados en la nube. Los ven todos los usuarios de la entidad'+(RO?'; tu rol es de solo lectura.':'.'):db&&uid?'Tus proyectos y tu biblioteca de precios y fichas se guardan en tu cuenta y solo tú los ves.':'Tus proyectos y tu biblioteca se guardan en este navegador. Para llevarlos a otra computadora, usa Exportar → Respaldo del proyecto e impórtalo allí.'}</p><button class="b" data-x>Cerrar</button>`);
 $('#bNew')&&($('#bNew').onclick=async()=>{const p=newP($('#nn').value);await putDoc('p_'+p.id,p);closeD();location.hash='#proyecto';openP(p)});
 $('#dbx .pl').addEventListener('click',async e=>{const it=e.target.closest('[data-id]');if(!it)return;const id=it.dataset.id,p=A.find(x=>x.id===id);
  if('o' in e.target.dataset){closeD();openP(JSON.parse(JSON.stringify(p)))}
  if('v' in e.target.dataset){verDlg(id,p.nombre);return}
  if('d' in e.target.dataset){const c=JSON.parse(JSON.stringify(p));c.id=Date.now().toString(36);c.nombre+=' (copia)';c.upd=Date.now();await putDoc('p_'+c.id,c);closeD();openP(c)}
  if('r' in e.target.dataset){if(e.target.dataset.sure){await delDoc('p_'+id);it.remove();if(P&&P.id===id){const p=newP('NTS113');await putDoc('p_'+p.id,p);openP(p)}}else{e.target.dataset.sure=1;e.target.textContent='¿Eliminar? Confirmar'}}});
 $('#fimp').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const o=JSON.parse(await f.text());const p=o.proyecto||o;if(p.t!=='proj'||!NORMAS[p.norma])throw 0;p.id=Date.now().toString(36);p.upd=Date.now();
  if(o.biblioteca){for(const k of['pu','gg','sp','crit'])L[k]={...o.biblioteca[k],...L[k]};if(!L.san&&o.biblioteca.san)L.san=o.biblioteca.san;touchL()}await putDoc('p_'+p.id,p);closeD();openP(p)}catch(x){$('#pmsg').innerHTML='<div class="msg">El archivo no es un respaldo válido de esta app.</div>'}}};

/* ---------- exportación ---------- */
const libs={};function lib(src){return libs[src]||(libs[src]=new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete libs[src];ko(new Error('lib'))};document.head.appendChild(s)}))}
const fname=e=>(P.nombre||'Proyecto').replace(/[^\p{L}\p{N} _.-]/gu,'').replace(/\s+/g,' ').trim().slice(0,60)+' - '+e;
function blobDl(name,data){const ext=name.split('.').pop().toLowerCase(),mt={xlsx:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',json:'application/json'}[ext]||'application/octet-stream';
 const u=URL.createObjectURL(new Blob([data],{type:mt})),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
async function saveF(name,data,msg){if(!dl){try{blobDl(name,data);msg('Archivo listo: '+name)}catch(e){msg('No se pudo descargar el archivo en este navegador.')}return}
 try{await dl.save({filename:name,data});msg('Archivo listo: '+name)}catch(e){msg(e&&e.code==='declined'?'Descarga cancelada.':e&&e.code==='host_unavailable'?'Esta app no puede guardar archivos aquí. Ábrela en un navegador o en una computadora.':'No se pudo guardar el archivo.')}}
$('#bExp').onclick=()=>{dlg(`<h2>Exportar expediente</h2><div class="pl">
 <div class="it"><div><b>Excel del expediente</b><br><small>Proyecto, PMA, metrado por ambiente, consolidado, presupuesto, matriz de instalaciones y cronograma</small></div><button class="b s p" data-e="x">Descargar .xlsx</button></div>
 <div class="it"><div><b>Memoria descriptiva</b><br><small>Documento Word con resúmenes y cronograma</small></div><button class="b s p" data-e="m">Descargar .docx</button></div>
 <div class="it"><div><b>Especificaciones técnicas</b><br><small>Formato A–H: fichas optimizadas, base Piura o pendientes</small></div><button class="b s p" data-e="t">Descargar .docx</button></div>
 <div class="it"><div><b>Anexo de sustento de EE.TT</b><br><small>Estado de cada ficha, control de cambios y cuadro comparativo de marcas (no va en las bases)</small></div><button class="b s p" data-e="s">Descargar .docx</button></div>
 <div class="it"><div><b>Cuadro comparativo de marcas</b><br><small>Un cuadro por equipo con 4 o 5 marcas comerciales y el valor adoptado en la ficha, para sustentar que la EE.TT. no direcciona a una marca</small></div><span style="display:flex;gap:6px;flex-wrap:wrap"><button class="b s p" data-e="cx">Descargar .xlsx</button><button class="b s" data-e="c">.docx</button></span></div>
 <div class="it"><div><b>Respaldo del proyecto</b><br><small>Proyecto y biblioteca de precios y fichas, para importar después</small></div><button class="b s" data-e="j">Descargar .json</button></div></div><div id="emsg"></div><button class="b" data-x>Cerrar</button>`);
 $('#dbx').onclick=async e=>{const k=e.target.dataset.e;if(!k)return;const msg=t=>{$('#emsg').innerHTML='<div class="msg">'+esc(t)+'</div>'};msg('Preparando archivo…');
  evento('exportar',{archivo:k,proyecto:P&&P.nombre});try{if(k==='x')await xlsx(msg);if(k==='m')await docM(msg);if(k==='t')await docT(msg);if(k==='s')await docS(msg);if(k==='c')await docC(msg);if(k==='cx')await xlsC(msg);if(k==='j')await saveF(fname('respaldo.json'),JSON.stringify({proyecto:P,biblioteca:L}),msg)}catch(x){msg('No se pudo preparar el archivo. Revisa tu conexión e inténtalo otra vez.')}}};
async function xlsx(msg){await lib('lib/xlsx.full.min.js');const X=window.XLSX,wb=X.utils.book_new(),nm=NORMAS[P.norma],b=bud();
 const add=(n,a,w)=>{const s=X.utils.aoa_to_sheet(a);s['!cols']=w.map(x=>({wch:x}));X.utils.book_append_sheet(wb,s,n)};
 add('Proyecto',[['EXPEDIENTE TÉCNICO — ESPECIALIDAD DE EQUIPAMIENTO'],[],['Proyecto',P.nombre],['Entidad',P.entidad],['Ubicación',P.ubic],['CUI',P.cui],['Categoría',P.cat],['Norma',nm.t+' — '+nm.rm],['Responsable',P.resp],['Fecha',P.fecha]],[18,80]);
 add('PMA',[['UPSS/UPS','Ambiente','Código ambiente','Sector','Equipos por ambiente'],...keysSorted().map(k=>{const i=aiOf(k),nm=[i,...(P.sel[k].mix||[])].filter(x=>N.amb[x]);return[N.upss[N.amb[i][0]],nm.map(x=>N.amb[x][1]).join(' / '),P.sel[k].cod,P.sel[k].sec,R.filter(r=>r.k.startsWith(k+'|')&&!r.x).length]})],[34,60,16,20,12]);
 add('Metrado por ambiente',[['UPSS/UPS','Sector','Ambiente','Código del ambiente','Código','Descripción','Grupo genérico','Provee','Cant. normativa','Cant. diseño','Comentarios'],...R.map(r=>[r.u,r.sec,r.amb,r.cod,r.code,r.desc,r.gg,r.pv,r.qn,num(r.qd),r.com])],[30,16,50,14,10,60,8,11,10,10,50]);
 const m=new Map();for(const r of R){let e=m.get(r.code);if(!e)m.set(r.code,e={c:r.code,d:r.desc,g:r.gg,n:0,EQ:0,OC:0});e.n+=r.qn;e[r.pv]+=num(r.qd)}
 add('Consolidado',[['Código','Descripción','Grupo genérico','Cant. normativa','EQ · Equipamiento','OC · Obra civil','Total diseño'],...[...m.values()].sort((a,c)=>a.c.localeCompare(c.c,'es',{numeric:true})).map(e=>[e.c,e.d,e.g,e.n,e.EQ,e.OC,e.EQ+e.OC])],[10,60,8,12,16,16,12]);
 add('Presupuesto',[['Ítem','Código','Descripción','Grupo genérico','Und.','Cantidad','P. unitario S/','Parcial S/'],...b.L.sort((a,c)=>a.gg.localeCompare(c.gg)||a.code.localeCompare(c.code,'es',{numeric:true})).map((e,i)=>[i+1,e.code,e.desc,e.gg,'und',e.q,e.pu,+e.p.toFixed(2)]),[],
  ['','','Costo directo','','','','',+b.cd.toFixed(2)],['','','Gastos generales '+P.pct.gg+' %','','','','',+b.gg.toFixed(2)],['','','Utilidad '+P.pct.ut+' %','','','','',+b.ut.toFixed(2)],['','','Subtotal','','','','',+b.sub.toFixed(2)],['','','IGV '+P.pct.igv+' %','','','','',+b.igv.toFixed(2)],['','','PRESUPUESTO TOTAL','','','','',+b.tot.toFixed(2)]],[6,10,60,8,6,10,14,16]);
 add('Instalaciones',[['UPSS/UPS','Ambiente','Cód. amb.','Código','Equipo','Cantidad','Tensión','Potencia W','Potencia total kW','Toma','Estabilizada','UPS','O2','Aire','Vacío','N2O','Agua fría','Agua caliente','Desagüe','Puntos de datos','Peso kg','Dimensiones','Otros'],
  ...R.filter(r=>L.sp[r.code]).map(r=>{const s=sp(r.code),y=v=>v?'Sí':'';return[r.u,r.amb,r.cod,r.code,r.desc,num(r.qd),s.v||'',num(s.w)||'',num(s.w)*num(r.qd)/1000||'',s.toma||'',y(s.est),y(s.ups),y(s.o2),y(s.aire),y(s.vac),y(s.n2o),y(s.af),y(s.ac),y(s.des),num(s.dat)||'',s.peso||'',s.dim||'',s.ins||'']})],[28,40,10,10,44,8,10,10,10,14,8,6,5,5,6,5,8,8,8,8,8,14,30]);
 const W=Math.max(1,weeks());add('Cronograma',[['Fase','Inicio (semana)','Duración (semanas)','Fin (semana)',...Array.from({length:W},(_,i)=>'S'+(i+1))],...P.crono.map(c=>[c.n,num(c.i)+1,num(c.d),num(c.i)+num(c.d),...Array.from({length:W},(_,i)=>i>=num(c.i)&&i<num(c.i)+num(c.d)?'■':'')])],[44,10,10,10,...Array(W).fill(4)]);
 await saveF(fname('Equipamiento.xlsx'),new Blob([X.write(wb,{bookType:'xlsx',type:'array'})]),msg)}
async function dx(){await lib('lib/docx.js');return window.docx}
function dP(D,t,o={}){return String(t??'').split('\n').map(l=>new D.Paragraph({children:[new D.TextRun({text:l,bold:o.b,size:o.s||22})],spacing:{after:100},alignment:o.al}))}
function dT(D,rows){return new D.Table({width:{size:100,type:D.WidthType.PERCENTAGE},rows:rows.map((r,i)=>new D.TableRow({tableHeader:i===0,children:r.map(c=>new D.TableCell({shading:i===0?{fill:'DCEDEE'}:undefined,margins:{top:60,bottom:60,left:80,right:80},children:[new D.Paragraph({children:[new D.TextRun({text:String(c??''),size:18,bold:i===0})]})]}))}))})}
async function docM(msg){const D=await dx(),nm=NORMAS[P.norma],b=bud(),G=memGen(),kids=[...dP(D,'MEMORIA DESCRIPTIVA',{b:1,s:30,al:D.AlignmentType.CENTER}),...dP(D,'ESPECIALIDAD DE EQUIPAMIENTO',{b:1,s:24,al:D.AlignmentType.CENTER}),...dP(D,P.nombre||'',{al:D.AlignmentType.CENTER})];
 for(const[k,t,g]of G){kids.push(new D.Paragraph({text:t,heading:D.HeadingLevel.HEADING_2,spacing:{before:240,after:120}}),...dP(D,P.mem[k]??g));
  if(k==='pres'){const gm={};for(const e of b.L){const x=gm[e.gg]||(gm[e.gg]={q:0,p:0});x.q+=e.q;x.p+=e.p}kids.push(dT(D,[['Grupo genérico','Cantidad','Monto S/'],...Object.entries(gm).map(([k,x])=>[GGL[k]||k,fi(x.q),fmt(x.p)]),['Costo directo','',fmt(b.cd)],['Gastos generales','',fmt(b.gg)],['Utilidad','',fmt(b.ut)],['IGV','',fmt(b.igv)],['TOTAL','',fmt(b.tot)]]))}
  if(k==='plazo')kids.push(dT(D,[['Fase','Inicio (sem.)','Duración (sem.)'],...P.crono.map(c=>[c.n,num(c.i)+1,num(c.d)])]))}
 const doc=new D.Document({styles:{default:{document:{run:{font:'Arial'}}}},sections:[{children:kids}]});await saveF(fname('Memoria descriptiva.docx'),await D.Packer.toBlob(doc),msg)}
const PUR='3B2051',LIL='ECE7F1',WD=9638;
function ucase(x){return String(x||'').toUpperCase()}
function altItem(code,secs){const nr=nrmOf(code),a=num(P.alt);if(!nr||!nr.alt||!nr.alt.length||a<2000)return secs;
 return secs.map(s=>s[1]==='B'?[s[0],s[1],[...s[2],'CAPACIDAD DE FUNCIONAMIENTO A '+fi(a)+' MSNM, ACREDITADA CON DOCUMENTO DEL FABRICANTE O MEDIANTE COMPENSACIÓN BAROMÉTRICA.']]:s)}
function secsFor(c){const o=optOf(c.code);if(o)return{st:'opt',secs:altItem(c.code,o.secs),img:o.img,fam:o.fam,den:o.den};
 const nr=nrmOf(c.code);if(nr&&!(L.sp[c.code]&&L.sp[c.code].car))return{st:'nrm',secs:altItem(c.code,nr.secs),img:null,fam:ucase(nr.fam||GGL[ggOf(c.code,c.desc)]||''),den:nr.den};
 const r=refOf(c.code),s=sp(c.code),pick=n=>r?(r.s.filter(x=>x[0].toUpperCase().startsWith(n)).flatMap(x=>x[1])):[];
 const NE=r?['NO ESPECIFICADO EN LA FICHA BASE.']:['POR DEFINIR.'],or=(a)=>a.length?a:NE;
 const ln=s.car?s.car.split('\n').map(x=>x.trim()).filter(Boolean):[],num_=ln.filter(x=>/^\d+[.)]/.test(x)).map(x=>x.replace(/^\d+[.)]\s*/,''));
 const gen=s.car?(num_.length?num_:ln):pick('CARACTERÍSTICAS').concat(pick('DIMENSIONES'),pick('REQUERIMIENTO DE INSTALACIÓN'),pick('OTROS'));
 const t=reqTxt(s),en=pick('REQUERIMIENTO DE ENERGÍA');
 return{st:s.car?'pro':r?'base':'sin',img:null,fam:ucase(GGL[ggOf(c.code,c.desc)]||''),den:c.desc,secs:[
  ['A. DESCRIPCIÓN FUNCIONAL','A',or(pick('DESCRIPCIÓN'))],['B. CARACTERÍSTICAS GENERALES','B',or(gen.map(ucase))],['C. COMPONENTES','C',or(pick('COMPONENTES'))],
  ['D. ACCESORIOS','D',or(pick('ACCESORIOS'))],['E. INSUMOS','E',or(pick('CONSUMIBLES'))],['F. REQUERIMIENTO DE ENERGÍA','F',en.length?en:t.el?[ucase(t.el)]:NE],
  ['G. NORMATIVA Y CERTIFICACIONES','G',['POR DEFINIR EN LA OPTIMIZACIÓN DE LA FICHA.']]]}}
function cellD(D,x,w,o={}){return new D.TableCell({width:{size:w,type:D.WidthType.DXA},columnSpan:o.span,verticalMerge:o.vm,verticalAlign:D.VerticalAlign?D.VerticalAlign.CENTER:'center',
 borders:Object.fromEntries(['top','bottom','left','right'].map(k=>[k,{style:D.BorderStyle.SINGLE,size:4,color:'808080'}])),shading:o.fill?{type:D.ShadingType.CLEAR,color:'auto',fill:o.fill}:undefined,margins:{top:40,bottom:40,left:80,right:80},
 children:o.kids||[new D.Paragraph({alignment:o.al||D.AlignmentType.LEFT,children:[new D.TextRun({text:String(x),font:'Arial',size:o.s||17,bold:o.b,color:o.c})]})]})}
async function fichaTable(D,c,F){const w1=2200,w2=700,w3=WD-w1-w2,R2=[];
 R2.push(new D.TableRow({children:[cellD(D,'CARACTERÍSTICAS TÉCNICAS',WD,{span:3,b:1,fill:PUR,c:'FFFFFF',al:D.AlignmentType.CENTER,s:19})]}));
 for(const[k,v]of[['GRUPO GENÉRICO',F.fam],['DENOMINACIÓN DEL EQUIPAMIENTO',ucase(F.den)],['CÓDIGO',c.code]])R2.push(new D.TableRow({children:[cellD(D,k,w1,{b:1,fill:LIL}),cellD(D,v,w2+w3,{span:2,b:1})]}));
 R2.push(new D.TableRow({children:[cellD(D,'ESPECIFICACIONES TÉCNICAS MÍNIMAS REQUERIDAS',WD,{span:3,b:1,fill:LIL,al:D.AlignmentType.CENTER})]}));
 for(const[lbl,Lt,items]of F.secs)items.forEach((x,i)=>R2.push(new D.TableRow({children:[cellD(D,i===0?lbl:'',w1,{b:1,vm:items.length>1?(i===0?D.VerticalMergeType.RESTART:D.VerticalMergeType.CONTINUE):undefined}),cellD(D,Lt+String(i+1).padStart(2,'0'),w2,{al:D.AlignmentType.CENTER}),cellD(D,x,w3)]})));
 let imgKids=[new D.Paragraph({alignment:D.AlignmentType.CENTER,children:[new D.TextRun({text:'-',font:'Arial',size:17})]})];
 if(F.img){try{const buf=new Uint8Array(await(await fetch(F.img)).arrayBuffer());imgKids=[new D.Paragraph({alignment:D.AlignmentType.CENTER,children:[new D.ImageRun({type:'png',data:buf,transformation:{width:270,height:270},altText:{title:'Imagen referencial',description:'Imagen referencial del equipo',name:'imagen'}})]}),new D.Paragraph({alignment:D.AlignmentType.CENTER,children:[new D.TextRun({text:'IMAGEN REFERENCIAL. NO CORRESPONDE A MARCA NI MODELO ESPECÍFICO.',font:'Arial',size:15,italics:true})]})]}catch(e){}}
 R2.push(new D.TableRow({cantSplit:true,children:[cellD(D,'H. IMAGEN REFERENCIAL',w1,{b:1}),cellD(D,'H01',w2,{al:D.AlignmentType.CENTER}),cellD(D,'',w3,{kids:imgKids})]}));
 return new D.Table({width:{size:WD,type:D.WidthType.DXA},columnWidths:[w1,w2,w3],rows:R2})}
function docBase(D,title,kids){return new D.Document({styles:{default:{document:{run:{font:'Arial',size:18}}},paragraphStyles:[{id:'Heading2',name:'Heading 2',basedOn:'Normal',next:'Normal',run:{font:'Arial',size:22,bold:true,color:PUR},paragraph:{spacing:{before:200,after:120},keepNext:true,outlineLevel:1}}]},
 sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:1134,bottom:1134,left:1134,right:1134}}},
 headers:{default:new D.Header({children:[new D.Paragraph({alignment:D.AlignmentType.RIGHT,children:[new D.TextRun({text:title+' · '+(P.nombre||''),font:'Arial',size:16,color:'566770'})]})]})},
 footers:{default:new D.Footer({children:[new D.Paragraph({alignment:D.AlignmentType.CENTER,children:[new D.TextRun({children:['Página ',D.PageNumber.CURRENT,' de ',D.PageNumber.TOTAL_PAGES],font:'Arial',size:16,color:'566770'})]})]})},children:kids}]})}
const H2=(D,x,pb)=>new D.Paragraph({heading:D.HeadingLevel.HEADING_2,pageBreakBefore:pb,children:[new D.TextRun({text:x,font:'Arial'})]});
async function docT(msg){const D=await dx();await Promise.all([loadEE(),loadOPT(),loadNRM()]);const C=codes(),nm=NORMAS[P.norma];
 const kids=[...dP(D,'ESPECIALIDAD DE EQUIPAMIENTO',{b:1,s:24,al:D.AlignmentType.CENTER}),...dP(D,'ESPECIFICACIONES TÉCNICAS DE EQUIPAMIENTO',{b:1,s:30,al:D.AlignmentType.CENTER}),...dP(D,P.nombre||'',{al:D.AlignmentType.CENTER}),H2(D,'Condiciones generales'),...dP(D,P.cg)];
 for(const c of C){const F=secsFor(c);kids.push(H2(D,c.code+' '+ucase(F.den),true),await fichaTable(D,c,F),new D.Paragraph({spacing:{before:80},children:[new D.TextRun({text:'Nota: denominación y código según '+nm.t+'. Cantidad: '+fi(c.q)+'. Ubicación: '+[...c.amb].map(([a,q])=>a+' ('+fi(q)+')').join('; ')+'.',font:'Arial',size:16,italics:true})]}))}
 await saveF(fname('Especificaciones tecnicas.docx'),await D.Packer.toBlob(docBase(D,'Especificaciones técnicas',kids)),msg)}
function tblD(D,head,rows,ws,lastFill){return new D.Table({width:{size:WD,type:D.WidthType.DXA},columnWidths:ws,rows:[new D.TableRow({tableHeader:true,children:head.map((h,i)=>cellD(D,h,ws[i],{b:1,fill:PUR,c:'FFFFFF'}))}),...rows.map(r=>new D.TableRow({cantSplit:true,children:r.map((v,i)=>cellD(D,v,ws[i],{b:lastFill&&(i===0||i===r.length-1),fill:lastFill&&i===r.length-1?LIL:undefined}))}))]})}
async function docS(msg){const D=await dx();await Promise.all([loadEE(),loadOPT(),loadNRM()]);const C=codes();
 const kids=[...dP(D,'ANEXO DE SUSTENTO DE LAS ESPECIFICACIONES TÉCNICAS',{b:1,s:28,al:D.AlignmentType.CENTER}),...dP(D,'Documento de trabajo del expediente; no forma parte de las bases del procedimiento de selección.',{al:D.AlignmentType.CENTER,s:18}),
  H2(D,'Estado de las fichas'),tblD(D,['Código','Denominación','Estado de la ficha','Cantidad'],C.map(c=>[c.code,c.desc,STL[stOf(c.code)],fi(c.q)]),[1100,5338,2000,1200])];
 for(const c of C){const o=optOf(c.code);if(!o)continue;
  kids.push(H2(D,c.code+' '+o.den+' · control de cambios',true),...dP(D,o.base,{s:17}),tblD(D,['Ítem base','Ficha base','Versión optimizada','Motivo'],o.ch,[700,2700,2700,3538]),
   H2(D,'Cuadro comparativo de marcas'),tblD(D,['Característica',...o.comp.brands,'Valor adoptado'],o.comp.rows,[2000,1560,1560,1560,1560,1398],true),...dP(D,o.nota||'',{s:16}))}

 const NR=C.filter(c=>stOf(c.code)==='nrm');
 if(NR.length){kids.push(H2(D,'Fichas normalizadas por reglas: cambios automáticos',true),...dP(D,'A todas las fichas normalizadas se les agregó la sección G de normativa según su grupo genérico. Los cambios adicionales y las observaciones por revisar son:',{s:17}));
  const rows=[];NR.forEach(c=>{const nr=nrmOf(c.code);(nr.ch||[]).forEach(([t,a,b])=>rows.push([c.code,t,a,b]));nr.flags.forEach(f=>rows.push([c.code,'Observación por revisar',f,'—']))});
  kids.push(rows.length?tblD(D,['Código','Cambio','Ficha base','Versión normalizada'],rows,[1000,2600,3019,3019]):new D.Paragraph({children:[new D.TextRun({text:'Sin cambios adicionales.',font:'Arial',size:17})]}))}
 await saveF(fname('Anexo de sustento EETT.docx'),await D.Packer.toBlob(docBase(D,'Anexo de sustento de EE.TT',kids)),msg)}

async function docC(msg){const D=await dx();await Promise.all([loadEE(),loadOPT(),loadNRM(),loadCMP()]);const C=codes(),OK=C.filter(c=>cmpOf(c.code)),PE=C.filter(c=>!cmpOf(c.code));
 const kids=[...dP(D,'CUADRO COMPARATIVO DE MARCAS COMERCIALES',{b:1,s:28,al:D.AlignmentType.CENTER}),...dP(D,(P.nombre||'')+' · Especialidad de Equipamiento',{al:D.AlignmentType.CENTER,s:18}),
  ...dP(D,'Para cada equipo se compararon las características técnicas publicadas por 4 o 5 marcas comerciales. La especificación técnica adopta el valor mínimo común que cumplen varias marcas y se redacta sin mencionar marcas ni tecnologías propietarias, de modo que no direcciona a un fabricante. Las marcas y modelos se citan solo como sustento; este documento es de trabajo y no forma parte de las bases.',{s:18}),
  H2(D,'Resumen'),tblD(D,['Código','Denominación','Marcas comparadas'],OK.map(c=>{const o=cmpOf(c.code);return[c.code,o.den,o.brands.filter(Boolean).join(' · ')]}),[1100,3900,4638])];
 for(const c of OK){const o=cmpOf(c.code),br=o.brands.filter(Boolean),nb=br.length,w0=2000,wa=1500,wb=Math.min(2600,Math.floor((9638-w0-wa)/nb));
  kids.push(H2(D,c.code+' '+o.den,true),tblD(D,['Característica',...br,'Valor adoptado en la EE.TT.'],o.rows.map(r=>[r[0],...r.slice(1,1+nb),r[r.length-1]]),[w0,...Array(nb).fill(wb),9638-w0-wb*nb],true),...dP(D,o.nota||'',{s:16}))}
 if(PE.length)kids.push(H2(D,'Equipos pendientes de comparación',true),...dP(D,'Estos códigos del proyecto aún no tienen cuadro comparativo; se incorporarán conforme se optimicen sus fichas.',{s:17}),tblD(D,['Código','Denominación','Cantidad'],PE.map(c=>[c.code,c.desc,fi(c.q)]),[1100,7238,1300]));
 await saveF(fname('Cuadro comparativo de marcas.docx'),await D.Packer.toBlob(docBase(D,'Cuadro comparativo de marcas',kids)),msg)}

const EXJ='lib/exceljs.min.js';
async function xlsC(msg){msg('Preparando Excel…');await lib(EXJ);await Promise.all([loadEE(),loadOPT(),loadNRM(),loadCMP()]);const C=codes(),OK=C.filter(c=>cmpOf(c.code)),PE=C.filter(c=>!cmpOf(c.code));
 const wb=new ExcelJS.Workbook();wb.creator='Expediente de Equipamiento';wb.created=new Date();
 const PUR='FF3B2051',LIL='FFECE7F1',ADO='FFE2D6EE',GRN='FFE3F2E7',ORG='FFFCE6D9',bd={style:'thin',color:{argb:'FFC9BDD6'}},B4={top:bd,left:bd,bottom:bd,right:bd};
 const mx=Math.max(4,...OK.map(c=>cmpOf(c.code).brands.filter(Boolean).length));
 const setup=(ws,ncol)=>{ws.pageSetup={paperSize:9,orientation:'landscape',fitToPage:true,fitToWidth:1,fitToHeight:0,margins:{left:.4,right:.4,top:.5,bottom:.5,header:.3,footer:.3}};ws.headerFooter={oddFooter:'&L&8'+(P.nombre||'').replace(/&/g,'y')+'&R&8Página &P de &N'}};
 const titles=(ws,ncol)=>{const t=[['CUADRO COMPARATIVO DE MARCAS COMERCIALES',{bold:true,size:14,color:{argb:PUR}}],[(P.nombre||'')+' · Especialidad de Equipamiento',{size:11}],['Documento de trabajo: las marcas se citan solo como sustento. La EE.TT. adopta el valor mínimo común y no menciona marcas ni tecnologías propietarias.',{italic:true,size:9,color:{argb:'FF685D74'}}]];
  t.forEach(([v,f])=>{const r=ws.addRow([v]);ws.mergeCells(r.number,1,r.number,ncol);r.getCell(1).font={name:'Arial',...f};r.getCell(1).alignment={wrapText:true,vertical:'middle'}});ws.getRow(3).height=26;ws.addRow([])};
 const hdr=r=>{r.eachCell(c=>{c.font={name:'Arial',bold:true,size:10,color:{argb:'FFFFFFFF'}};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:PUR}};c.alignment={horizontal:'center',vertical:'middle',wrapText:true};c.border=B4});r.height=30};
 const body=(r,opt={})=>{r.eachCell({includeEmpty:true},(c,i)=>{c.font={name:'Arial',size:9.5,bold:!!(opt.first&&i===1)||!!(opt.last&&i===opt.last)};c.alignment={horizontal:'center',vertical:'middle',wrapText:true};c.border=B4;
   if(opt.first&&i===1)c.fill={type:'pattern',pattern:'solid',fgColor:{argb:LIL}};if(opt.last&&i===opt.last){c.fill={type:'pattern',pattern:'solid',fgColor:{argb:ADO}};c.font={...c.font,color:{argb:PUR}}}})};
 const table=(ws,c)=>{const o=cmpOf(c.code),br=o.brands.filter(Boolean),nb=br.length,nc=nb+2;
  const t=ws.addRow([c.code+'  '+o.den]);ws.mergeCells(t.number,1,t.number,nc);const tc=t.getCell(1);tc.font={name:'Arial',bold:true,size:11,color:{argb:'FFFFFFFF'}};tc.fill={type:'pattern',pattern:'solid',fgColor:{argb:PUR}};tc.alignment={vertical:'middle'};t.height=22;
  const h=ws.addRow(['Característica',...br,'Valor adoptado en la EE.TT.']);h.eachCell(x=>{x.font={name:'Arial',bold:true,size:10,color:{argb:PUR}};x.fill={type:'pattern',pattern:'solid',fgColor:{argb:LIL}};x.alignment={horizontal:'center',vertical:'middle',wrapText:true};x.border=B4});h.height=30;
  for(const r of o.rows){const x=ws.addRow([r[0],...r.slice(1,1+nb),r[r.length-1]]);body(x,{first:1,last:nc})}
  if(o.nota){const n=ws.addRow([o.nota]);ws.mergeCells(n.number,1,n.number,nc);n.getCell(1).font={name:'Arial',italic:true,size:8.5,color:{argb:'FF685D74'}};n.getCell(1).alignment={wrapText:true,vertical:'top'};n.height=30}
  ws.addRow([])};
 // Resumen
 const ncR=5+mx,wr=wb.addWorksheet('Resumen',{views:[{state:'frozen',ySplit:5}]});setup(wr,ncR);titles(wr,ncR);
 hdr(wr.addRow(['N°','Código','Denominación','Cantidad',...Array.from({length:mx},(_,i)=>'Marca '+(i+1)),'Estado']));
 let i=0;for(const c of OK){const o=cmpOf(c.code),br=o.brands.filter(Boolean);const r=wr.addRow([++i,c.code,o.den,num(c.q),...Array.from({length:mx},(_,j)=>br[j]||''),'Comparado']);body(r);r.getCell(ncR).fill={type:'pattern',pattern:'solid',fgColor:{argb:GRN}};r.getCell(2).font={name:'Arial',bold:true,size:9.5,color:{argb:PUR}}}
 for(const c of PE){const r=wr.addRow([++i,c.code,c.desc,num(c.q),...Array(mx).fill(''),'Pendiente de comparación']);body(r);r.getCell(ncR).fill={type:'pattern',pattern:'solid',fgColor:{argb:ORG}};r.getCell(2).font={name:'Arial',bold:true,size:9.5,color:{argb:PUR}}}
 wr.columns.forEach((c,j)=>c.width=[5,10,46,10,...Array(mx).fill(24),18][j]||14);wr.autoFilter={from:{row:5,column:1},to:{row:5,column:ncR}};
 const tot=wr.addRow([]);const t2=wr.addRow(['',`${OK.length} equipos comparados · ${PE.length} pendientes de comparación`]);wr.mergeCells(t2.number,2,t2.number,ncR);t2.getCell(2).font={name:'Arial',bold:true,size:10,color:{argb:PUR}};
 // Todos y uno por código
 const wa=wb.addWorksheet('Todos los cuadros');setup(wa,mx+2);titles(wa,mx+2);for(const c of OK)table(wa,c);wa.columns.forEach((c,j)=>c.width=j===0?30:j<=mx?26:30);
 for(const c of OK){const ws=wb.addWorksheet(c.code.replace(/[\\/?*\[\]:]/g,'').slice(0,31));const nb=cmpOf(c.code).brands.filter(Boolean).length;setup(ws,nb+2);titles(ws,nb+2);table(ws,c);ws.columns.forEach((x,j)=>x.width=j===0?30:j<=nb?26:30)}
 const buf=await wb.xlsx.writeBuffer();await saveF(fname('Cuadro comparativo de marcas.xlsx'),new Uint8Array(buf),msg)}

/* ---------- arranque ---------- */
/* ---------- nube: Supabase (solo si existe config.js) ---------- */
const CFG=window.EQX_CFG||null;let PADM=false,DEMO=false;let sb=null,CL=false,RO=false,ENT=null,ENTN='',ROL='',ME=null,MEMB=[];const CV={};
function cErr(e){return new Error((e&&e.message)||'Error de conexión')}
async function cGet(id){if(id==='lib'){const{data,error}=await sb.from('bibliotecas').select('datos').eq('entidad_id',ENT).maybeSingle();if(error)throw cErr(error);return data?data.datos:null}
 const{data,error}=await sb.from('proyectos').select('datos,version').eq('id',id.slice(2)).maybeSingle();if(error)throw cErr(error);if(!data)return null;CV[id]=data.version;return data.datos}
async function cPut(id,o){if(RO)return;
 if(id==='lib'){const{error}=await sb.from('bibliotecas').upsert({entidad_id:ENT,datos:o});if(error)throw cErr(error);return}
 const pid=id.slice(2);
 if(CV[id]!=null){const{data,error}=await sb.from('proyectos').update({datos:o}).eq('id',pid).eq('version',CV[id]).select('version');if(error)throw cErr(error);
  if(!data.length){const x=new Error('conflicto');x.conflict=1;throw x}CV[id]=data[0].version;return}
 const{data,error}=await sb.from('proyectos').insert({id:pid,entidad_id:ENT,datos:o}).select('version');if(error)throw cErr(error);CV[id]=data[0].version}
async function cDel(id){const{error}=await sb.from('proyectos').delete().eq('id',id.slice(2));if(error)throw cErr(error);delete CV[id]}
async function cList(){const{data,error}=await sb.from('proyectos').select('id,datos,version').eq('entidad_id',ENT);if(error)throw cErr(error);return data.map(r=>{CV['p_'+r.id]=r.version;return r.datos})}
const ROLN={admin:'Administrador',especialista:'Especialista',revisor:'Revisor'};
function evento(accion,detalle){if(CL)sb.rpc('registrar_evento',{ent:ENT,accion,detalle:detalle||null}).then(()=>{},()=>{})}
function authUI(h){let a=$('#auth');if(!a){a=document.createElement('div');a.id='auth';document.body.appendChild(a)}a.innerHTML=`<div class="abx"><div class="alogo"><svg width="40" height="40" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#3b2051"/><path d="M13 7h6v6h6v6h-6v6h-6v-6H7v-6h6z" fill="#f3edf8"/></svg><div><b>Expediente de Equipamiento</b><span>Especialidad de Equipamiento · NTS MINSA</span></div></div>${h}</div>`;a.hidden=false;const f=a.querySelector('input');f&&f.focus();return a}
const amsg=(t,ok)=>{const m=$('#amsg');if(m){m.textContent=t;m.className='amsg'+(ok?' ok':'')}};
function loginForm(){const a=authUI(`<h1>Iniciar sesión</h1><form id="flog"><label class="f">Correo<input type="email" id="lem" autocomplete="username" required></label><label class="f">Contraseña<input type="password" id="lpw" autocomplete="current-password" required></label><div id="amsg" class="amsg"></div><button class="b p" type="submit">Ingresar</button></form><button class="lnk" id="lfor">¿Olvidaste tu contraseña?</button><p class="anote">Acceso solo para usuarios invitados por su entidad. Si no tienes cuenta, pídela al administrador de tu entidad.</p>`);
 return new Promise(ok=>{a.querySelector('#flog').onsubmit=async e=>{e.preventDefault();amsg('Verificando…',1);const{data,error}=await sb.auth.signInWithPassword({email:$('#lem').value.trim(),password:$('#lpw').value});
   if(error){amsg(/invalid/i.test(error.message)?'Correo o contraseña incorrectos.':/confirm/i.test(error.message)?'Tu correo aún no está confirmado. Revisa el enlace de invitación.':'No se pudo iniciar sesión: '+error.message);return}ok(data.session)};
  a.querySelector('#lfor').onclick=()=>{authUI(`<h1>Recuperar contraseña</h1><p class="anote">Te enviaremos un enlace a tu correo para crear una contraseña nueva.</p><form id="frec"><label class="f">Correo<input type="email" id="rem" required></label><div id="amsg" class="amsg"></div><button class="b p" type="submit">Enviar enlace</button></form><button class="lnk" id="lback">Volver</button>`);
   $('#frec').onsubmit=async e=>{e.preventDefault();const{error}=await sb.auth.resetPasswordForEmail($('#rem').value.trim(),{redirectTo:location.origin+location.pathname});amsg(error?'No se pudo enviar: '+error.message:'Si el correo está registrado, recibirás el enlace en unos minutos.',!error)};
   $('#lback').onclick=()=>loginForm().then(ok)}})}
function pwForm(titulo){return new Promise(ok=>{authUI(`<h1>${titulo}</h1><p class="anote">Mínimo 10 caracteres, con mayúsculas, minúsculas y números.</p><form id="fpw"><label class="f">Contraseña nueva<input type="password" id="p1" autocomplete="new-password" required></label><label class="f">Repítela<input type="password" id="p2" autocomplete="new-password" required></label><div id="amsg" class="amsg"></div><button class="b p" type="submit">Guardar contraseña</button></form>`);
 $('#fpw').onsubmit=async e=>{e.preventDefault();const p=$('#p1').value;if(p!==$('#p2').value){amsg('Las contraseñas no coinciden.');return}
  if(p.length<10||!/[a-z]/.test(p)||!/[A-Z]/.test(p)||!/\d/.test(p)){amsg('Usa al menos 10 caracteres con mayúsculas, minúsculas y números.');return}
  const{error}=await sb.auth.updateUser({password:p});if(error){amsg('No se pudo guardar: '+error.message);return}history.replaceState(null,'',location.pathname);ok()}})}
async function cloudLogin(){sb=supabase.createClient(CFG.url,CFG.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'implicit'}});
 const h=location.hash,typ=(h.match(/type=([a-z_]+)/)||[])[1];let recov=typ==='recovery'||typ==='invite';
 sb.auth.onAuthStateChange(ev=>{if(ev==='PASSWORD_RECOVERY')recov=true;if(ev==='SIGNED_OUT'&&CL)location.reload()});
 await new Promise(r=>setTimeout(r,60));let{data:{session}}=await sb.auth.getSession();
 if(session&&recov)await pwForm(typ==='invite'?'Crea tu contraseña':'Nueva contraseña');
 if(!session)session=await loginForm();
 ME=session.user;
 const{data:mm,error}=await sb.from('miembros').select('rol,entidad_id,entidades(nombre)').eq('usuario_id',ME.id);
 if(error){authUI(`<h1>Sin conexión</h1><p class="anote">No se pudo leer tu entidad: ${esc(error.message)}</p><button class="b" id="lout">Cerrar sesión</button>`);$('#lout').onclick=()=>sb.auth.signOut().then(()=>location.reload());return new Promise(()=>{})}
 MEMB=(mm||[]).map(m=>({id:m.entidad_id,nombre:m.entidades?m.entidades.nombre:'Entidad',rol:m.rol}));
 if(!MEMB.length){authUI(`<h1>Cuenta sin entidad</h1><p class="anote">Tu usuario (${esc(ME.email)}) aún no está asignado a ninguna entidad. Pide al administrador de tu entidad que te agregue.</p><button class="b" id="lout">Cerrar sesión</button>`);$('#lout').onclick=()=>sb.auth.signOut().then(()=>location.reload());return new Promise(()=>{})}
 await privGate();
 let need=MEMB.some(x=>x.rol==='admin');try{const{data}=await sb.rpc('es_admin_plataforma');PADM=!!data;need=need||PADM}catch(e){}
 await mfaGate(need);
 let m=MEMB.find(x=>x.id===LS.get('ent'));
 if(!m&&MEMB.length>1)m=await new Promise(ok=>{authUI(`<h1>Elige la entidad</h1><div class="pl">${MEMB.map((x,i)=>`<div class="it"><div><b>${esc(x.nombre)}</b><br><small>${ROLN[x.rol]}</small></div><button class="b s p" data-i="${i}">Entrar</button></div>`).join('')}</div>`);$('#auth').onclick=e=>{const i=e.target.dataset.i;if(i!=null)ok(MEMB[+i])}});
 m=m||MEMB[0];ENT=m.id;ENTN=m.nombre;ROL=m.rol;RO=ROL==='revisor';LS.set('ent',ENT);CL=true;{const au=$('#auth');if(au)au.hidden=true}document.body.classList.toggle('ro',RO);
 evento('inicio_sesion');idle();userBtn();DEMO=/^DEMO\b/i.test(ENTN);
 if(DEMO){const d=document.createElement('div');d.className='demo-rib';d.textContent='Entorno de demostración · datos ficticios';document.body.appendChild(d);document.body.classList.add('demo')}}
const PRIV_V='2026-12';
const salir=()=>sb.auth.signOut().then(()=>location.reload());
async function privGate(){let v=null;try{const{data}=await sb.rpc('mi_privacidad');v=data}catch(e){return}if(v===PRIV_V)return;
 await new Promise(ok=>{authUI(`<h1>Privacidad de tus datos</h1><div class="anote" style="text-align:left">
 <p>Para darte acceso, la plataforma trata estos datos personales: tu <b>correo</b>, tu <b>nombre</b>, la <b>entidad y rol</b> que te asignaron, y el <b>registro de tus acciones</b> (inicios de sesión, cambios y exportaciones).</p>
 <p>Se usan solo para identificarte, controlar el acceso, proteger los proyectos y mantener la bitácora de auditoría. No se venden ni se usan con fines publicitarios. Se alojan en servicios en la nube (Supabase y Vercel) fuera del Perú.</p>
 <p>Puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición (ARCO) conforme a la Ley N.° 29733 y su Reglamento (D.S. N.° 016-2024-JUS).</p>
 <p><a href="privacidad.html" target="_blank" rel="noopener">Leer la política de privacidad completa</a></p></div>
 <label class="ck" style="margin:10px 0"><input type="checkbox" id="pvOk"><span>He leído la política de privacidad y autorizo el tratamiento de mis datos para estos fines.</span></label>
 <div id="amsg" class="amsg"></div><button class="b p" id="pvGo">Continuar</button><button class="lnk" id="pvNo">No acepto, cerrar sesión</button>`);
  $('#pvNo').onclick=salir;
  $('#pvGo').onclick=async()=>{if(!$('#pvOk').checked){amsg('Marca la casilla para continuar.');return}const{error}=await sb.rpc('aceptar_privacidad',{v:PRIV_V});if(error){amsg('No se pudo registrar: '+error.message);return}ok()}})}
async function mfaFactores(){const{data}=await sb.auth.mfa.listFactors();return((data&&data.all)||[]).filter(f=>f.factor_type==='totp')}
async function mfaGate(need){const{data:a}=await sb.auth.mfa.getAuthenticatorAssuranceLevel();if(a&&a.currentLevel==='aal2')return;
 const ok=(await mfaFactores()).filter(f=>f.status==='verified');
 if(ok.length)return mfaVerify(ok[0].id);
 if(need)return mfaEnroll(true)}
function mfaVerify(fid){return new Promise(ok=>{authUI(`<h1>Verificación en dos pasos</h1><p class="anote">Escribe el código de 6 dígitos de tu aplicación de autenticación (Google Authenticator, Microsoft Authenticator u otra).</p><form id="fmfa"><label class="f">Código<input id="mfc" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" required></label><div id="amsg" class="amsg"></div><button class="b p" type="submit">Verificar</button></form><button class="lnk" id="mfOut">Cerrar sesión</button>`);
 $('#mfOut').onclick=salir;
 $('#fmfa').onsubmit=async e=>{e.preventDefault();amsg('Verificando…',1);const{error}=await sb.auth.mfa.challengeAndVerify({factorId:fid,code:$('#mfc').value.trim()});
  if(error){amsg('Código incorrecto o vencido. Inténtalo otra vez.');$('#mfc').value='';return}evento('mfa_verificado');ok()}})}
async function mfaEnroll(forced){for(const f of await mfaFactores())if(f.status!=='verified')await sb.auth.mfa.unenroll({factorId:f.id});
 const{data,error}=await sb.auth.mfa.enroll({factorType:'totp',friendlyName:'Expediente '+new Date().toISOString().slice(0,16)});
 if(error){authUI(`<h1>Verificación en dos pasos</h1><p class="anote">No se pudo iniciar la configuración: ${esc(error.message)}</p><button class="b" id="mfOut">Cerrar sesión</button>`);$('#mfOut').onclick=salir;return new Promise(()=>{})}
 const sec=data.totp.secret;let qr=data.totp.qr_code||'';if(/^data:image\/svg\+xml/.test(qr)){let x=qr.slice(qr.indexOf(',')+1);if(/;base64,/.test(qr.slice(0,qr.indexOf(',')+1)))x=atob(x);else{try{x=decodeURIComponent(x)}catch(e){}}qr=URL.createObjectURL(new Blob([x],{type:'image/svg+xml'}))}
 return new Promise(ok=>{authUI(`<h1>Activa la verificación en dos pasos</h1><p class="anote">${forced?'Tu rol de administrador la exige. ':''}1) Instala una aplicación de autenticación en tu celular (Google Authenticator, Microsoft Authenticator u otra). 2) Escanea este código QR. 3) Escribe el código de 6 dígitos que aparece.</p>
 <div style="text-align:center;margin:8px 0"><img src="${esc(qr)}" alt="Código QR para la aplicación de autenticación" width="180" height="180" style="background:#fff;padding:6px;border-radius:8px"></div>
 <p class="anote">¿No puedes escanear? Ingresa esta clave manualmente: <code style="user-select:all;word-break:break-all">${esc(sec)}</code></p>
 <form id="fmfa"><label class="f">Código de 6 dígitos<input id="mfc" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" required></label><div id="amsg" class="amsg"></div><button class="b p" type="submit">Activar</button></form>${forced?'<button class="lnk" id="mfOut">Cerrar sesión</button>':'<button class="lnk" id="mfNo">Ahora no</button>'}`);
  $('#mfOut')&&($('#mfOut').onclick=salir);$('#mfNo')&&($('#mfNo').onclick=async()=>{await sb.auth.mfa.unenroll({factorId:data.id});{const au=$('#auth');if(au)au.hidden=true}ok(false)});
  $('#fmfa').onsubmit=async e=>{e.preventDefault();amsg('Verificando…',1);const{error}=await sb.auth.mfa.challengeAndVerify({factorId:data.id,code:$('#mfc').value.trim()});
   if(error){amsg('Código incorrecto. Revisa la hora del celular y vuelve a intentarlo.');$('#mfc').value='';return}evento('mfa_activado');ok(true)}})}
async function verDlg(id,nom){dlg('<h2>Versiones</h2><p class="mu">Cargando…</p>');const{data,error}=await sb.rpc('versiones_de',{pid:id});
 if(error){dlg(`<h2>Versiones</h2><p>${esc(error.message)}</p><button class="b" data-x>Cerrar</button>`);return}
 const f=t=>new Date(t).toLocaleString('es-PE',{dateStyle:'short',timeStyle:'short'});
 dlg(`<h2>Versiones de «${esc(nom||'proyecto')}»</h2><p class="note">Se guardan las últimas 50 versiones. Al restaurar una, la versión actual también queda en el historial, así que el cambio se puede deshacer.</p>
 <div class="scroll"><table><thead><tr><th>Versión</th><th>Guardada</th><th>Por</th><th></th></tr></thead><tbody>${data.map(v=>`<tr><td>${v.version}</td><td>${f(v.guardado_en)}</td><td>${esc(v.email||'—')}</td><td>${RO?'':`<button class="b s" data-rv="${v.version}">Restaurar</button>`}</td></tr>`).join('')||'<tr><td colspan="4" class="mu">Aún no hay versiones anteriores.</td></tr>'}</tbody></table></div>
 <div id="vmsg"></div><div class="bar" style="margin-top:10px"><button class="b" data-x>Cerrar</button></div>`);
 $('#dbx').onclick=async e=>{const b=e.target.closest('[data-rv]');if(!b)return;if(!b.dataset.sure){b.dataset.sure=1;b.textContent='¿Restaurar v'+b.dataset.rv+'?';return}
  b.disabled=true;const{error}=await sb.rpc('restaurar_version',{pid:id,ver:+b.dataset.rv});if(error){$('#vmsg').innerHTML='<div class="msg">'+esc(error.message)+'</div>';b.disabled=false;return}
  const p=await cGet('p_'+id);closeD();if(p)openP(p)}}
function idle(){let t=Date.now();const up=()=>{t=Date.now()};['pointerdown','keydown','scroll','touchstart'].forEach(e=>addEventListener(e,up,{passive:true}));
 setInterval(async()=>{if(Date.now()-t>30*60e3){await sb.auth.signOut();sessionStorage.setItem('eqx_idle','1');location.reload()}},30e3)}
function userBtn(){const b=document.createElement('button');b.className='b s';b.id='bUser';b.title='Mi cuenta';b.setAttribute('aria-label','Mi cuenta');b.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>';
 $('.hd .acts').insertBefore(b,$('#bProy'));b.onclick=cuentaDlg;$('#sbfoot').textContent=ENTN+' · '+ROLN[ROL]}
function cuentaDlg(){dlg(`<h2>Mi cuenta</h2><div class="pl"><div class="it"><div><b>${esc(ME.email)}</b><br><small>${esc(ENTN)} · ${ROLN[ROL]}${RO?' (solo lectura)':''}</small></div></div></div>
 <div class="bar" style="margin-top:12px">${PADM&&DEMO?'<button class="b s" id="cDemo">Restablecer demo</button>':''}${ROL==='admin'?'<button class="b s p" id="cUsr">Usuarios de la entidad</button><button class="b s" id="cAud">Bitácora</button>':''}${MEMB.length>1?'<button class="b s" id="cEnt">Cambiar de entidad</button>':''}<button class="b s" id="cMfa" hidden>Activar verificación en dos pasos</button><a class="b s" href="privacidad.html" target="_blank" rel="noopener">Privacidad</a><button class="b s" id="cPw">Cambiar contraseña</button><button class="b s w" id="cOut">Cerrar sesión</button><button class="b s" data-x>Cerrar</button></div><div id="cmsg"></div>`);
 const on=(id,f)=>{const e=$('#'+id);if(e)e.onclick=f};
 on('cOut',async()=>{evento('cierre_sesion');await sb.auth.signOut();LS.del('ent');location.reload()});
 on('cEnt',()=>{LS.del('ent');LS.del('last');location.reload()});
 on('cPw',async()=>{closeD();await pwForm('Cambiar contraseña');{const au=$('#auth');if(au)au.hidden=true}});
 on('cDemo',async e=>{const b=e.target;if(!b.dataset.sure){b.dataset.sure=1;b.textContent='¿Restablecer? Se borran los cambios de la demo';return}
  const{error}=await sb.rpc('restablecer_demo');if(error){$('#cmsg').innerHTML='<div class="msg">'+esc(error.message)+'</div>';return}LS.del('last');location.reload()});
 on('cUsr',usuariosDlg);on('cAud',audDlg);
 mfaFactores().then(fs=>{const v=fs.some(f=>f.status==='verified'),b=$('#cMfa');if(!b)return;const it=$('#dbx .pl .it small');if(it)it.insertAdjacentHTML('beforeend',' · Verificación en dos pasos: '+(v?'<b>activa</b>':'inactiva'));if(!v){b.hidden=false;b.onclick=async()=>{closeD();await mfaEnroll(false);const au=$('#auth');if(au)au.hidden=true}}}).catch(()=>{})}
async function usuariosDlg(){dlg('<h2>Usuarios de la entidad</h2><p class="mu">Cargando…</p>');const{data,error}=await sb.rpc('miembros_de',{ent:ENT});if(error){dlg(`<h2>Usuarios</h2><p>${esc(error.message)}</p><button class="b" data-x>Cerrar</button>`);return}
 dlg(`<h2>Usuarios de ${esc(ENTN)}</h2><div class="scroll"><table><thead><tr><th>Correo</th><th>Rol</th><th></th></tr></thead><tbody>${data.map(u=>`<tr data-u="${u.usuario_id}"><td>${esc(u.email)}</td><td><select data-rol>${Object.entries(ROLN).map(([k,v])=>`<option value="${k}"${k===u.rol?' selected':''}>${v}</option>`).join('')}</select></td><td>${u.usuario_id===ME.id?'<small>Tú</small>':'<button class="b s w" data-rm>Quitar</button>'}</td></tr>`).join('')}</tbody></table></div>
 <h3>Agregar usuario</h3><div class="g2"><label class="f">Correo<input type="email" id="nuEm"></label><label class="f">Rol<select id="nuRol"><option value="especialista">Especialista</option><option value="revisor">Revisor</option><option value="admin">Administrador</option></select></label></div>
 <p class="note">Roles: <b>Administrador</b> gestiona usuarios y ve la bitácora; <b>Especialista</b> crea y edita proyectos; <b>Revisor</b> solo ve y exporta. Si la persona aún no tiene cuenta, primero se le envía la invitación desde Supabase (Authentication → Users → Invite user).</p>
 <div id="umsg"></div><div class="bar" style="margin-top:10px"><button class="b p" id="nuOk">Agregar</button><button class="b" data-x>Cerrar</button></div>`);
 const msg=t=>{$('#umsg').innerHTML='<div class="msg">'+esc(t)+'</div>'};
 $('#dbx').onchange=async e=>{if(!('rol' in e.target.dataset))return;const u=e.target.closest('tr').dataset.u;const{error}=await sb.from('miembros').update({rol:e.target.value}).eq('entidad_id',ENT).eq('usuario_id',u);msg(error?error.message:'Rol actualizado.')};
 $('#dbx').onclick=async e=>{if('rm' in e.target.dataset){if(!e.target.dataset.sure){e.target.dataset.sure=1;e.target.textContent='¿Quitar?';return}const u=e.target.closest('tr').dataset.u;const{error}=await sb.from('miembros').delete().eq('entidad_id',ENT).eq('usuario_id',u);if(error)msg(error.message);else usuariosDlg()}
  if(e.target.id==='nuOk'){const em=$('#nuEm').value.trim();if(!em){msg('Escribe el correo.');return}const{data:r,error}=await sb.rpc('agregar_miembro',{ent:ENT,correo:em,nuevo_rol:$('#nuRol').value});
   if(error)msg(error.message);else if(r==='no_existe')msg('Ese correo aún no tiene cuenta. Envíale la invitación desde Supabase (Authentication → Users → Invite user) y vuelve a agregarlo aquí.');else usuariosDlg()}}}
async function audDlg(){dlg('<h2>Bitácora</h2><p class="mu">Cargando…</p>');const[{data:a,error},{data:us}]=await Promise.all([sb.from('auditoria').select('fecha,usuario_id,accion,tabla,registro,detalle').eq('entidad_id',ENT).order('fecha',{ascending:false}).limit(100),sb.rpc('miembros_de',{ent:ENT})]);
 const em=Object.fromEntries((us||[]).map(u=>[u.usuario_id,u.email]));const AC={insert:'creó',update:'modificó',delete:'eliminó',inicio_sesion:'inició sesión',cierre_sesion:'cerró sesión',exportar:'exportó'},TB={proyectos:'proyecto',bibliotecas:'biblioteca',miembros:'usuario',app:''};
 dlg(`<h2>Bitácora de ${esc(ENTN)}</h2><p class="mu">Últimos 100 eventos.</p><div class="scroll" style="max-height:55vh;overflow:auto"><table><thead><tr><th>Fecha</th><th>Usuario</th><th>Acción</th><th>Detalle</th></tr></thead><tbody>${error?`<tr><td colspan="4">${esc(error.message)}</td></tr>`:(a||[]).map(x=>`<tr><td>${new Date(x.fecha).toLocaleString('es-PE')}</td><td>${esc(em[x.usuario_id]||'—')}</td><td>${esc((AC[x.accion]||x.accion)+' '+(TB[x.tabla]||''))}</td><td>${esc(x.detalle?(x.detalle.nombre||x.detalle.archivo||x.detalle.rol||''):'')}${x.detalle&&x.detalle.version?' · v'+x.detalle.version:''}</td></tr>`).join('')}</tbody></table></div><button class="b" data-x>Cerrar</button>`);$('#dbx').classList.add('wide')}
async function boot(){try{const r=await fetch('base.json');if(!r.ok)throw 0;const rd=r.body.getReader(),ch=[];let got=0;for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);got+=value.length;$('#ld').textContent='Cargando base normativa… '+Math.round(got/1024)+' KB'}
  B=JSON.parse(new TextDecoder().decode(await new Blob(ch).arrayBuffer()));Object.assign(B.cat,SANCAT)}catch(e){$('#ld').textContent='No se pudo cargar la base normativa. Recarga la página.';return}
 if(window.claude&&claude.use){try{const to=new Promise(ok=>setTimeout(()=>ok(null),10000));const u=await Promise.race([claude.use('user'),to]);db=await Promise.race([claude.use('db'),to]);uid=u&&db?await u.id():null;dl=await Promise.race([claude.use('downloads'),to])}catch(e){db=null}}
 if(!(db&&uid))db=null;
 if(CFG&&window.supabase){$('#ld').textContent='Verificando sesión…';await cloudLogin();if(sessionStorage.getItem('eqx_idle')){sessionStorage.removeItem('eqx_idle')}}
 try{const l=await getDoc('lib');if(l)L={pu:l.pu||{},gg:l.gg||{},sp:l.sp||{},po:l.po||{},cot:l.cot||{},ggpv:l.ggpv||{},crit:l.crit,critV:l.critV,san:l.san}}catch(e){}
 let p=null;try{const last=LS.get('last');if(last)p=await getDoc('p_'+last);if(!p){const A=await listP();A.sort((a,b)=>b.upd-a.upd);p=A[0]||null}}catch(e){}
 $('#ld').remove();
 if(!p){p=newP('NTS113',!CL);P=p;setN();if(!CL)seedEj();if(!RO)await putDoc('p_'+p.id,p).catch(()=>{});if(!location.hash)location.hash='#equipos'}
 else if(!location.hash){const t=LS.get('tab');if(t)history.replaceState(null,'','#'+t)}
 openP(p)}
boot();
}
