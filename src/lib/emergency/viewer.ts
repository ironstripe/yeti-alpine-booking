/**
 * Notfallplan: source of the offline viewer. The exported file is one HTML document that holds
 * only ciphertext plus this script; it loads nothing from the network and renders decrypted text
 * exclusively through textContent.
 */
export const VIEWER_CSS = `
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:#f3f5f8;color:#16202e;line-height:1.4}
main{max-width:1100px;margin:0 auto;padding:20px 16px 48px}h1{font-size:22px;margin:0 0 4px}h2{font-size:16px;margin:28px 0 8px;padding-bottom:4px;border-bottom:2px solid #1e3a5f}
.meta{color:#48566a;font-size:14px;margin:2px 0}.card{background:#fff;border:1px solid #d5dbe4;border-radius:8px;padding:16px;margin-top:16px}
label{display:block;font-weight:600;margin-bottom:6px}input{font:inherit;padding:10px;border:1px solid #8a96a8;border-radius:6px;width:100%;max-width:420px}
button{font:inherit;font-weight:600;padding:10px 16px;border:0;border-radius:6px;background:#1e3a5f;color:#fff;cursor:pointer;margin-top:12px}button:disabled{opacity:.6;cursor:wait}
.err{color:#a11919;font-weight:600;margin-top:12px}.warn{background:#fff4d6;border:1px solid #d9a400;border-radius:6px;padding:10px;margin-top:12px}
table{width:100%;border-collapse:collapse;background:#fff;font-size:14px}th,td{text-align:left;padding:7px 8px;border-bottom:1px solid #e1e6ee;vertical-align:top}
th{background:#e9edf3;font-size:12px;text-transform:uppercase;letter-spacing:.03em}td.t{white-space:nowrap;font-variant-numeric:tabular-nums;font-weight:600}
.open{color:#a11919;font-weight:600}.flag{display:inline-block;font-size:12px;border:1px solid #8a96a8;border-radius:4px;padding:0 5px;margin-right:4px}
@media print{body{background:#fff}.noprint{display:none}h2{break-after:avoid}tr{break-inside:avoid}}
@media(max-width:640px){th:nth-child(5),td:nth-child(5){display:none}}
`;

export const VIEWER_JS = `
(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var el=function(tag,text,cls){var n=document.createElement(tag);if(text!=null)n.textContent=String(text);if(cls)n.className=cls;return n};
var P;try{P=JSON.parse($('payload').textContent)}catch(e){P=null}
var b64=function(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
var fmt=function(iso){try{return new Intl.DateTimeFormat('de-CH',{timeZone:'Europe/Zurich',dateStyle:'full',timeStyle:'short'}).format(new Date(iso))}catch(e){return iso}};
var wall=function(w){var d=w.slice(0,10).split('-');return d[2]+'.'+d[1]+'.'+d[0]+' '+w.slice(11)};
var day=function(d){try{return new Intl.DateTimeFormat('de-CH',{timeZone:'UTC',weekday:'long',day:'2-digit',month:'2-digit',year:'numeric'}).format(new Date(d+'T12:00:00Z'))}catch(e){return d}};
var fail=function(m){$('err').textContent=m};
if(!P||P.v!==1||P.kdf!=='PBKDF2-SHA256'||P.cipher!=='AES-256-GCM'){fail('Diese Datei ist beschädigt oder hat ein unbekanntes Format.');$('go').disabled=true;return}
$('stand').textContent='Stand: '+fmt(P.createdAt);
if(!(window.crypto&&window.crypto.subtle)){fail('Dieser Browser kann die Datei nicht entschlüsseln. Bitte in einem aktuellen Chrome, Edge, Firefox oder Safari öffnen.');$('go').disabled=true;return}
function render(r){
  var out=$('out');out.textContent='';
  var age=(Date.now()-new Date(r.generatedAt).getTime())/3600000;
  out.appendChild(el('p','Stand: '+fmt(r.generatedAt)+' (Zeitzone '+r.timeZone+')','meta'));
  out.appendChild(el('p','Abdeckung: '+wall(r.from)+' bis '+wall(r.to)+' ('+r.hours+' Stunden)','meta'));
  out.appendChild(el('p',r.counts.total+' Lektionen – '+r.counts.private+' Privat, '+r.counts.group+' Gruppenkurse, '+r.counts.unassigned+' ohne zugewiesene Lehrperson','meta'));
  if(age>2)out.appendChild(el('p','Achtung: Dieser Stand ist '+Math.floor(age)+' Stunden alt. Spätere Änderungen fehlen.','warn'));
  if(new Date(r.generatedAt).getTime()+r.hours*3600000<Date.now())out.appendChild(el('p','Der abgedeckte Zeitraum ist abgelaufen.','warn'));
  var b=el('button','Drucken','noprint');b.type='button';b.onclick=function(){window.print()};out.appendChild(b);
  if(!r.entries.length){out.appendChild(el('p','Im abgedeckten Zeitraum sind keine Lektionen eingetragen.','card'));return}
  var cur=null,tb=null;
  r.entries.forEach(function(e){
    if(e.date!==cur){cur=e.date;out.appendChild(el('h2',day(e.date)));
      var t=el('table'),h=el('tr');['Zeit','Lehrperson','Treffpunkt','Lektion','Hinweise'].forEach(function(x){h.appendChild(el('th',x))});
      var th=el('thead');th.appendChild(h);t.appendChild(th);tb=el('tbody');t.appendChild(tb);out.appendChild(t)}
    var tr=el('tr');
    tr.appendChild(el('td',e.start&&e.end?e.start+'–'+e.end:'Zeit offen','t'));
    var tt=el('td',e.teacher,e.teacher==='Noch nicht zugewiesen'?'open':null);
    if(e.assistant){tt.appendChild(el('br'));tt.appendChild(el('span','Assistenz: '+e.assistant))}
    tr.appendChild(tt);
    tr.appendChild(el('td',e.meetingPoint||'nicht erfasst'));
    var kind=e.kind==='group'?'Gruppenkurs':e.kind==='private'?'Privat':'Lektion';
    var l=el('td');l.appendChild(el('strong',kind+(e.sport?' '+e.sport:'')));l.appendChild(el('br'));l.appendChild(el('span',e.label||'ohne Bezeichnung'));
    tr.appendChild(l);
    var f=el('td');
    (e.flags||[]).forEach(function(x){f.appendChild(el('span',x,'flag'))});
    if(e.participants!=null)f.appendChild(el('span',e.participants+' Teiln.','flag'));
    if(e.ticket)f.appendChild(el('span',e.ticket,'flag'));
    tr.appendChild(f);tb.appendChild(tr)});
}
$('form').addEventListener('submit',function(ev){
  ev.preventDefault();fail('');var go=$('go'),pw=$('pw').value;if(!pw)return;go.disabled=true;go.textContent='Entschlüsseln …';
  var enc=new TextEncoder();
  crypto.subtle.importKey('raw',enc.encode(pw.normalize('NFKC')),'PBKDF2',false,['deriveKey'])
  .then(function(k){return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:b64(P.salt),iterations:P.iter},k,{name:'AES-GCM',length:256},false,['decrypt'])})
  .then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:b64(P.iv),additionalData:enc.encode(P.aad)},k,b64(P.ct))})
  .then(function(buf){var r=JSON.parse(new TextDecoder().decode(buf));$('pw').value='';$('lock').hidden=true;render(r)})
  .catch(function(){fail('Entschlüsselung fehlgeschlagen: falsche Passphrase oder beschädigte Datei.')})
  .then(function(){go.disabled=false;go.textContent='Entschlüsseln'});
});
})();
`;
