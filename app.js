const J=[
{id:1,s:"samarqand",n:"Samarqand",v:"Samarqand viloyati",t:"Tarixiy",k:450000,fs:["Bahor","Kuz"],f:"aprel–may, sentabr–oktabr",
 q:"Toshkentdan Afrosiyob tezyurar poyezdida taxminan 2 soat.",a:["Registon maydoni","Go'ri Amir maqbarasi","Shohi Zinda","Bibixonim masjidi"],
 x:"Ipak yo'lining eng mashhur shaharlaridan biri. Firuza gumbazlar va ko'k koshinli madrasalar bilan mashhur.",m:"Registonni kech kirganda yoritilgan paytda ham ko'ring."},
{id:2,s:"buxoro",n:"Buxoro",v:"Buxoro viloyati",t:"Tarixiy",k:400000,fs:["Bahor","Kuz"],f:"aprel–may, sentabr–oktabr",
 q:"Toshkentdan Afrosiyob poyezdida taxminan 4 soat, Samarqanddan 1,5–2 soat.",a:["Poyi Kalon majmuasi","Ark qal'asi","Labi Hovuz","Ismoil Somoniy maqbarasi"],
 x:"Eski shahar ko'chalari, savdo gumbazlari va yuzlab yillik me'moriy obidalar saqlanib qolgan.",m:"Eski shahar bo'ylab piyoda yuring, hamma narsa bir-biriga yaqin."},
{id:3,s:"xiva",n:"Xiva",v:"Xorazm viloyati",t:"Tarixiy",k:380000,fs:["Bahor","Kuz"],f:"aprel–may, sentabr–oktabr",
 q:"Urganch aeroportiga uchib, u yerdan Xivagacha taxminan 35 km yo'l.",a:["Ichan qal'a","Kalta minor","Tosh hovli saroyi","Juma masjidi"],
 x:"Ichan qal'a YuNESKO ro'yxatiga kiritilgan. Butun eski shahar ochiq osmon ostidagi muzey kabi.",m:"Devor ustidan quyosh botishini kuzating, manzara juda chiroyli."},
{id:4,s:"toshkent",n:"Toshkent",v:"Toshkent shahri",t:"Shahar",k:500000,fs:["Bahor","Yoz","Kuz","Qish"],f:"butun yil",
 q:"Poytaxt, xalqaro aeroport va poyezd vokzali bor, barcha yo'nalishlar shu yerdan boshlanadi.",a:["Chorsu bozori","Metro bekatlari","Amir Temur xiyoboni","Teleminora"],
 x:"Zamonaviy poytaxt: bozorlar, kafelar, muzeylar va bezakli metro bekatlari.",m:"Shahar ichida metro arzon va tez, tirbandlikdan qutqaradi."},
{id:5,s:"chimyon",n:"Chimyon tog'lari",v:"Toshkent viloyati",t:"Tabiat",k:300000,fs:["Bahor","Yoz","Kuz","Qish"],f:"yoz (yurish), qish (chang'i)",
 q:"Toshkentdan mashinada taxminan 1,5–2 soat.",a:["Beldersoy arqon yo'li","Charvoq suv ombori","Tog' yo'llari"],
 x:"Toshkent yaqinidagi tog'lar. Yozda yurish va sayr, qishda chang'i uchun qulay.",m:"Tog'da havo tez o'zgaradi, issiq kiyim va qulay poyabzal oling."},
{id:6,s:"aydarkol",n:"Aydarko'l",v:"Navoiy viloyati",t:"Tabiat",k:280000,fs:["Bahor","Kuz"],f:"aprel–may, sentabr–oktabr",
 q:"Samarqand yoki Buxorodan mashinada, yo'l cho'l orqali o'tadi.",a:["Yurtada tunash","Tuyada sayr","Ko'lda cho'milish","Yulduzli osmon"],
 x:"Cho'l o'rtasidagi katta ko'l. Yurta lagerlarida tunash mumkin.",m:"Kechalari salqin bo'ladi, issiq kiyim oling. Suv va quyoshdan himoya vositasi kerak."},
{id:7,s:"shahrisabz",n:"Shahrisabz",v:"Qashqadaryo viloyati",t:"Tarixiy",k:330000,fs:["Bahor","Kuz"],f:"aprel–may, sentabr–oktabr",
 q:"Samarqanddan mashinada taxminan 1,5–2 soat, tog' dovoni orqali.",a:["Oqsaroy qoldiqlari","Dorus-Siyodat majmuasi","Jahongir maqbarasi"],
 x:"Amir Temur tug'ilgan shahar. Oqsaroyning ulkan darvoza minoralari bugungacha saqlangan.",m:"Samarqanddan bir kunlik sayohat sifatida borish qulay."},
{id:8,s:"termiz",n:"Termiz",v:"Surxondaryo viloyati",t:"Tarixiy",k:320000,fs:["Bahor","Kuz","Qish"],f:"mart–may, oktabr–noyabr",
 q:"Toshkentdan samolyotda taxminan 1,5 soat.",a:["Fayoztepa","Qoratepa","Termiz arxeologiya muzeyi","Sulton Saodat majmuasi"],
 x:"Buddaviy yodgorliklar va qadimiy shahar qoldiqlari. Janubdagi eng qadimiy shaharlardan biri.",m:"Yozda juda issiq bo'ladi, shuning uchun yozda bormang."}];
const $=i=>document.getElementById(i);
const MEM={};
const L=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?(k in MEM?MEM[k]:d):JSON.parse(v)}catch(e){return k in MEM?MEM[k]:d}};
const Sv=(k,v)=>{MEM[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const som=n=>n.toLocaleString("ru-RU")+" so'm";
const rasm=s=>(typeof IMG!=="undefined"&&IMG[s])||"images/"+s+".svg";
const R=()=>L("reja2",[]);
let tt,tz=false;
function toast(m){const e=$("toast");e.textContent=m;e.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>e.classList.remove("on"),2400)}
function belgi(){$("soni").textContent=R().length}
const kart=j=>{const b=R().some(p=>p.id==j.id);
 return `<div class="joy"><img src="${rasm(j.s)}" alt="${j.n} rasmi"><div class="t"><h3>${j.n}</h3><span class="teg">${j.t}</span><span class="teg">${j.v}</span><p>${j.x}</p>
<p class="kichik">Kuniga taxminan ${som(j.k)} · Eng yaxshi vaqt: ${j.f}</p>
<button class="btn kichik och" onclick="ochish(${j.id})">Batafsil</button> <button class="btn kichik ${b?"och":""}" onclick="qosh(${j.id})">${b?"Rejada ✓":"Rejaga qo'shish"}</button></div></div>`};
function bosh(){$("mashhur").innerHTML=J.slice(0,3).map(kart).join("")}
function korsat(){const q=$("qidiruv").value.toLowerCase().trim(),t=$("tur").value,f=$("fasl").value,o=$("tartib").value;
 const r=J.filter(j=>(t==="Hammasi"||j.t===t)&&(f==="Hammasi"||j.fs.includes(f))&&(j.n+" "+j.v).toLowerCase().includes(q));
 if(o==="arzon")r.sort((a,b)=>a.k-b.k);if(o==="qimmat")r.sort((a,b)=>b.k-a.k);
 $("natijaSoni").textContent=r.length+" ta joy topildi";
 $("joylar").innerHTML=r.length?r.map(kart).join(""):"<p class='bosh'>Hech narsa topilmadi. Qidiruvni tozalang yoki boshqa tur va fasl tanlang.</p>"}
function yangila(){korsat();bosh();if(!$("s-reja").hidden)reja();if($("natija").innerHTML)tavsiya()}
function qosh(id){const r=R(),j=J.find(x=>x.id==id);
 if(r.some(p=>p.id==id)){toast(j.n+" allaqachon rejada");return}
 r.push({id,d:2});Sv("reja2",r);belgi();yangila();toast(j.n+" rejaga qo'shildi (2 kun)")}
function ochish(id){const j=J.find(x=>x.id==id);
 $("oynaIch").innerHTML=`<img src="${rasm(j.s)}" alt="${j.n} rasmi"><h2>${j.n}</h2><span class="teg">${j.t}</span><span class="teg">${j.v}</span><p>${j.x}</p>
<b>Ko'rish kerak:</b><ul>${j.a.map(a=>"<li>"+a+"</li>").join("")}</ul>
<p><b>Qachon borish:</b> ${j.f}.<br><b>Qanday borish:</b> ${j.q}<br><b>Maslahat:</b> ${j.m}<br><b>Narx:</b> kuniga taxminan ${som(j.k)}.</p>
<button class="btn" onclick="qosh(${j.id})">Rejaga qo'shish</button> <button class="btn och" onclick="$('oyna').close()">Yopish</button>`;
 $("oyna").showModal()}
function reja(){const r=R(),b=$("jadval"),j=$("jami"),y=$("yol"),bar=$("bar");
 if(!r.length){b.innerHTML="<p class='bosh'>Reja hozircha bo'sh. <a href='#joylar'>Joylar sahifasidan</a> kerakli joyni tanlang.</p>";j.textContent="";y.innerHTML="";bar.style.display="none";return}
 let s=0,kn=0,h="<table><tr><th>Joy</th><th>Kun</th><th>Xarajat</th><th>Amal</th></tr>",ys="";
 r.forEach((e,i)=>{const q=J.find(x=>x.id==e.id),m=q.k*e.d;s+=m;
  ys+=`<li><b>${kn+1}${e.d>1?"–"+(kn+e.d):""}-kun:</b> ${q.n}</li>`;kn+=e.d;
  h+=`<tr><td>${q.n}</td><td><input type="number" min="1" max="30" value="${e.d}" aria-label="${q.n} kunlari" onchange="kunO(${i},this.value)"></td><td>${som(m)}</td><td><button class="btn kichik och" onclick="yur(${i},-1)" ${i?"":"disabled"} title="Yuqoriga">↑</button> <button class="btn kichik och" onclick="yur(${i},1)" ${i<r.length-1?"":"disabled"} title="Pastga">↓</button> <button class="btn kichik och" onclick="oc(${i})">O'chirish</button></td></tr>`});
 b.innerHTML=h+"</table>";y.innerHTML="<h2>Kunlar bo'yicha yo'l</h2><ul class='sana'>"+ys+"</ul>";
 const bj=L("byudjet",0);let t=`Jami: ${kn} kun, taxminan ${som(s)}.`;
 if(bj){t+=s<=bj?` Byudjetdan ${som(bj-s)} qoladi.`:` Byudjetdan ${som(s-bj)} oshib ketdi!`;
  bar.style.display="block";bar.className="bar"+(s>bj?" oshdi":"");$("barIch").style.width=Math.min(100,s/bj*100)+"%"}else bar.style.display="none";
 j.textContent=t}
function kunO(i,v){const r=R();v=parseInt(v);if(!(v>=1)){v=1;toast("Kamida 1 kun bo'lishi kerak")}if(v>30){v=30;toast("Eng ko'pi 30 kun")}
 r[i].d=v;Sv("reja2",r);setTimeout(reja,0)}
function yur(i,d){const r=R(),k=i+d;if(k<0||k>=r.length)return;[r[i],r[k]]=[r[k],r[i]];Sv("reja2",r);reja()}
function oc(i){const r=R(),j=J.find(x=>x.id==r[i].id);r.splice(i,1);Sv("reja2",r);belgi();yangila();reja();toast(j.n+" rejadan olib tashlandi")}
function tozala(){const b=$("tozBtn");
 if(!tz){tz=true;b.textContent="Aniq tozalaymi? Yana bosing";setTimeout(()=>{tz=false;b.textContent="Rejani tozalash"},3000);return}
 tz=false;b.textContent="Rejani tozalash";Sv("reja2",[]);belgi();reja();toast("Reja tozalandi")}
function byud(v){Sv("byudjet",parseInt(v)||0);reja()}
function nusxa(){const r=R();if(!r.length){toast("Reja bo'sh, avval joy qo'shing");return}
 let s=0;const m="Sayohat rejam:\n"+r.map(e=>{const q=J.find(x=>x.id==e.id);s+=q.k*e.d;return`- ${q.n}: ${e.d} kun, ${som(q.k*e.d)}`}).join("\n")+`\nJami: ${som(s)}`;
 const t=$("nusxaMatn");t.value=m;t.hidden=false;
 if(navigator.clipboard)navigator.clipboard.writeText(m).then(()=>toast("Reja nusxalandi")).catch(()=>toast("Matn pastda, uni qo'lda nusxalang"));else toast("Matn pastda, uni qo'lda nusxalang")}
function tavsiya(){const t=$("qt").value,b=parseInt($("qb").value),f=$("qf").value;
 const r=J.filter(j=>(t==="Hammasi"||j.t===t)&&j.k<=b&&(f==="Hammasi"||j.fs.includes(f))).sort((a,c)=>a.k-c.k);
 $("natija").innerHTML=r.length?"<h2>Sizga mos joylar</h2><div class='royxat'>"+r.map(kart).join("")+"</div>":"<p class='bosh'>Bunday joy topilmadi. Byudjetni oshiring yoki boshqa fasl tanlang.</p>"}
function tema(){document.body.classList.toggle("tun");Sv("tema",document.body.classList.contains("tun")?"tun":"kun")}
function yuborish(e){e.preventDefault();const x=$("xabar"),f=e.target,ism=f.ism.value.trim(),em=f.email.value.trim(),m=f.matn.value.trim();
 const xato=s=>{x.className="xabar xato";x.textContent=s};
 if(ism.length<2)return xato("Ismni kiriting (kamida 2 harf).");
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em))return xato("Email noto'g'ri. Masalan: ali@mail.uz");
 if(m.length<5)return xato("Xabar juda qisqa, kamida 5 harf yozing.");
 x.className="xabar ok";x.textContent=ism+", xabaringiz uchun rahmat!";f.reset()}
function sahifa(n){if(!["bosh","joylar","reja","maslahat","aloqa"].includes(n))n="bosh";
 document.querySelectorAll(".sahifa").forEach(s=>s.hidden=s.id!=="s-"+n);
 document.querySelectorAll(".m").forEach(a=>a.classList.toggle("faol",a.dataset.s===n));
 if(n==="reja")reja();if(n==="joylar")korsat();window.scrollTo(0,0)}
window.addEventListener("hashchange",()=>sahifa(location.hash.slice(1)));
const tm=L("tema",null);if(tm==="tun"||(tm===null&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches))document.body.classList.add("tun");
$("byudjet").value=L("byudjet",0)||"";
["qidiruv","tartib"].forEach(i=>$(i).oninput=korsat);["tur","fasl"].forEach(i=>$(i).onchange=korsat);
belgi();bosh();korsat();sahifa(location.hash.slice(1));
