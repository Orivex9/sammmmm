const starterItems = [
 {id:1,item:"Black wireless earbuds case",status:"Lost",place:"Lecture Hall corridor",date:"2026-11-28",details:"Small matte-black case. Please leave it with the department office if found.",contact:"Please use the campus class group."},
 {id:2,item:"Blue water bottle",status:"Found",place:"Central lawn",date:"2026-11-27",details:"Blue insulated bottle found near the seating area.",contact:"Kept safely; arrange a public handover."},
 {id:3,item:"USB-C laptop charger",status:"Lost",place:"Computer Lab",date:"2026-11-27",details:"Dark charger, likely left near a workstation.",contact:""},
 {id:4,item:"Student ID card",status:"Found",place:"Library entrance",date:"2026-11-26",details:"A student ID card was found. For privacy, verify ownership in person rather than sharing card details online.",contact:"Ask at the campus help desk."},
 {id:5,item:"Silver keychain with 2 keys",status:"Lost",place:"Cafeteria",date:"2026-11-25",details:"Two keys on a plain silver ring.",contact:""},
 {id:6,item:"Notebook — blue cover",status:"Found",place:"Academic block",date:"2026-11-24",details:"Blue notebook found after class. Owner can identify it by describing the first page.",contact:""}
];
let items = JSON.parse(localStorage.getItem("afterdark-items") || "null") || starterItems;
let activeFilter = "All";
const grid = document.getElementById("boardGrid");
const escapeHTML = s => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function render(){
 const q=document.getElementById("searchInput").value.toLowerCase().trim();
 const shown=items.filter(x=>(activeFilter==="All"||x.status===activeFilter)&&[x.item,x.place,x.details,x.status].join(" ").toLowerCase().includes(q));
 grid.innerHTML=shown.map(x=>`<article class="item-card" data-id="${x.id}" tabindex="0" role="button" aria-label="View ${escapeHTML(x.item)}"><div class="card-top"><span class="status ${x.status}">${x.status.toUpperCase()}</span><span class="card-date">${escapeHTML(x.date)}</span></div><h3>${escapeHTML(x.item)}</h3><div class="card-place">⌖ &nbsp;${escapeHTML(x.place)}</div><span class="card-arrow">↗</span></article>`).join("");
 document.getElementById("emptyState").classList.toggle("hidden",shown.length>0);
 document.getElementById("itemCount").textContent=String(items.length).padStart(2,"0");
}
document.getElementById("searchInput").addEventListener("input",render);
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("button[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render();});
function openItem(id){const x=items.find(i=>i.id===Number(id));if(!x)return;document.getElementById("dialogStatus").textContent=x.status.toUpperCase();document.getElementById("dialogTitle").textContent=x.item;document.getElementById("dialogDetails").textContent=x.details||"No additional details.";document.getElementById("dialogPlace").textContent="⌖  "+x.place+"  ·  "+x.date;document.getElementById("dialogContact").textContent=x.contact||"For a safe return, arrange a handover in a public campus location.";document.getElementById("itemDialog").showModal();}
grid.addEventListener("click",e=>{const card=e.target.closest("[data-id]");if(card)openItem(card.dataset.id);});
grid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-id]")){e.preventDefault();openItem(e.target.dataset.id);}});
document.getElementById("closeDialog").addEventListener("click",()=>document.getElementById("itemDialog").close());
document.getElementById("reportForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);items.unshift({id:Date.now(),item:f.get("item").trim(),status:f.get("status"),place:f.get("place").trim(),date:f.get("date"),details:f.get("details").trim(),contact:f.get("contact").trim()});localStorage.setItem("afterdark-items",JSON.stringify(items));e.target.reset();activeFilter="All";document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter==="All"));render();document.getElementById("board").scrollIntoView({behavior:"smooth"});alert("Your trace has been added to this browser's board.");});
function generateQR(){const message=document.getElementById("tagMessage").value.trim();if(!message){alert("Enter a return message first.");return;}const box=document.getElementById("qrcode");box.innerHTML="";if(typeof QRCode==="undefined"){box.textContent="QR library unavailable. Check your internet connection.";return;}new QRCode(box,{text:message,width:144,height:144,colorDark:"#10101a",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.M});}
document.getElementById("makeQr").addEventListener("click",generateQR);
document.getElementById("printQr").addEventListener("click",()=>{if(!document.querySelector("#qrcode canvas, #qrcode img")){alert("Generate your QR first.");return;}window.print();});
render();
