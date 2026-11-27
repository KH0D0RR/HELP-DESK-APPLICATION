const initialTickets = [
  {id:"DF-1048",title:"VPN connection failing",requester:"Sarah Mitchell",department:"Finance",category:"Network",priority:"High",status:"Open",assignee:"Alex Chen",description:"Unable to connect to the company VPN from home."},
  {id:"DF-1047",title:"Outlook keeps asking for password",requester:"James O'Brien",department:"Operations",category:"Software",priority:"Medium",status:"In progress",assignee:"Mia Patel",description:"Outlook repeatedly prompts for credentials."},
  {id:"DF-1046",title:"Laptop running slowly",requester:"Emma Walsh",department:"Compliance",category:"Hardware",priority:"Low",status:"Open",assignee:"Alex Chen",description:"Laptop performance has degraded."},
  {id:"DF-1045",title:"MFA reset required",requester:"Daniel Murphy",department:"Finance",category:"Access & accounts",priority:"High",status:"In progress",assignee:"Mia Patel",description:"New phone; cannot approve MFA prompts."},
  {id:"DF-1044",title:"Printer not responding",requester:"Olivia Byrne",department:"Human Resources",category:"Hardware",priority:"Medium",status:"Open",assignee:"Unassigned",description:"Printer is visible but jobs remain in queue."},
  {id:"DF-1043",title:"Access request: shared drive",requester:"Noah Kelly",department:"Operations",category:"Access & accounts",priority:"Low",status:"Resolved",assignee:"Alex Chen",description:"Access to the Operations shared drive."},
  {id:"DF-1042",title:"WebEx audio issue",requester:"Ava Ryan",department:"Compliance",category:"Software",priority:"Medium",status:"Open",assignee:"Unassigned",description:"Microphone is not detected in meetings."},
  {id:"DF-1041",title:"Mobile device enrolment",requester:"Liam Doyle",department:"Finance",category:"Mobile device",priority:"Critical",status:"Open",assignee:"Mia Patel",description:"Company mobile device needs enrolment."}
];
const assets = [
  ["AST-001","Dell Latitude 5440","Sarah Mitchell","Finance","Windows 11 Pro","Healthy"],
  ["AST-002","HP EliteBook 840","James O'Brien","Operations","Windows 11 Pro","Healthy"],
  ["AST-003","Dell Latitude 5430","Emma Walsh","Compliance","Windows 11 Pro","Review"],
  ["AST-004","iPhone 14","Daniel Murphy","Finance","iOS 18","Healthy"],
  ["AST-005","Lenovo ThinkPad T14","Olivia Byrne","Human Resources","Windows 11 Pro","Healthy"],
  ["AST-006","Dell Latitude 5440","Noah Kelly","Operations","Windows 11 Pro","Healthy"],
  ["AST-007","Samsung Galaxy S24","Ava Ryan","Compliance","Android 15","Review"],
  ["AST-008","HP ProBook 450","Liam Doyle","Finance","Windows 11 Pro","Healthy"]
];
const guides = [
  ["⌁","Troubleshoot VPN connectivity","Check internet access, confirm VPN credentials, restart the VPN client and verify multi-factor authentication. If the issue continues, record the error message and escalate to the network team."],
  ["✉","Resolve Outlook sign-in prompts","Confirm the user can sign in to webmail, check account status, review saved credentials and verify MFA. Avoid asking users to share passwords."],
  ["▣","Prepare a laptop for a new starter","Verify the asset record, apply approved updates, configure the user profile, install standard applications and confirm endpoint protection is active."],
  ["⌘","Reset multi-factor authentication","Verify the user's identity using the organisation's approved process, revoke the old device registration and guide the user through secure re-enrolment."],
  ["⌗","Basic printer troubleshooting","Check power and network connection, confirm the correct printer is selected, clear stuck jobs and test with a sample page."],
  ["◉","WebEx audio and camera checks","Check device permissions, select the correct microphone and speaker, close competing applications and run the built-in audio test."]
];
let tickets = JSON.parse(localStorage.getItem("deskflowTickets") || "null") || initialTickets;
let resolvedToday = 12;
const $ = id => document.getElementById(id);
const save = () => localStorage.setItem("deskflowTickets", JSON.stringify(tickets));
const initials = name => name.split(" ").map(x=>x[0]).slice(0,2).join("").toUpperCase();
const statusClass = s => s.replace(" ","-");
function showToast(message){const t=$("toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
function renderStats(){
  const open=tickets.filter(t=>t.status==="Open").length, progress=tickets.filter(t=>t.status==="In progress").length, resolved=tickets.filter(t=>t.status==="Resolved").length;
  $("openStat").textContent=open; $("resolvedStat").textContent=resolvedToday; $("slaStat").textContent=tickets.filter(t=>t.priority==="Critical"||t.priority==="High").length; $("assetStat").textContent=48;
  $("totalTickets").textContent=tickets.length; $("legendOpen").textContent=open; $("legendProgress").textContent=progress; $("legendResolved").textContent=resolved; $("navTicketCount").textContent=tickets.length;
  const total=Math.max(tickets.length,1), a=open/total*100,b=progress/total*100;
  $("donut").style.background=`conic-gradient(#7769dc 0 ${a}%,#e7a34c ${a}% ${a+b}%,#37b68a ${a+b}% 100%)`;
}
function ticketRow(t,full=false){
  const person=`<span class="person-cell"><span class="mini-avatar">${initials(t.requester)}</span>${t.requester}</span>`;
  return `<tr><td class="ticket-id">${t.id}</td><td><span class="issue-name">${escapeHtml(t.title)}</span></td><td>${person}</td>${full?`<td>${t.category}</td>`:""}<td><span class="priority ${t.priority}">${t.priority}</span></td><td><span class="status ${statusClass(t.status)}">${t.status}</span></td><td>${escapeHtml(t.assignee)}</td>${full?`<td><select class="action-select" data-ticket="${t.id}" aria-label="Update status for ${t.id}"><option ${t.status==="Open"?"selected":""}>Open</option><option ${t.status==="In progress"?"selected":""}>In progress</option><option ${t.status==="Resolved"?"selected":""}>Resolved</option></select></td>`:""}</tr>`;
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderTickets(){
  $("recentTickets").innerHTML=tickets.slice(0,5).map(t=>ticketRow(t)).join("");
  const q=($("ticketSearch")?.value||"").toLowerCase(), status=$("statusFilter")?.value||"all", priority=$("priorityFilter")?.value||"all";
  const filtered=tickets.filter(t=>(status==="all"||t.status===status)&&(priority==="all"||t.priority===priority)&&[t.id,t.title,t.requester,t.assignee].join(" ").toLowerCase().includes(q));
  $("allTickets").innerHTML=filtered.length?filtered.map(t=>ticketRow(t,true)).join(""):`<tr><td colspan="8">No tickets match your filters.</td></tr>`;
  document.querySelectorAll("[data-ticket]").forEach(sel=>sel.addEventListener("change",e=>{
    const ticket=tickets.find(t=>t.id===e.target.dataset.ticket); if(!ticket)return;
    const was=ticket.status; ticket.status=e.target.value; if(ticket.status==="Resolved"&&was!=="Resolved")resolvedToday++;
    save();renderAll();showToast(`${ticket.id} updated to ${ticket.status}.`);
  }));
}
function renderAssets(){
  const rows=assets.filter(a=>a.join(" ").toLowerCase().includes(($("assetSearch")?.value||"").toLowerCase()));
  $("assetRows").innerHTML=rows.map(a=>`<tr><td class="ticket-id">${a[0]}</td><td class="issue-name">${a[1]}</td><td>${a[2]}</td><td>${a[3]}</td><td>${a[4]}</td><td><span class="health ${a[5]==="Review"?"warning":""}">${a[5]}</span></td></tr>`).join("");
  $("assetSummary").innerHTML=[["Laptops","32"],["Mobile devices","10"],["Peripherals","4"],["Needs review","2"]].map(x=>`<div class="asset-mini"><span>${x[0]}</span><strong>${x[1]}</strong></div>`).join("");
}
function renderKnowledge(){
  $("knowledgeGrid").innerHTML=guides.map((g,i)=>`<article class="guide-card"><div class="guide-icon">${g[0]}</div><h3>${g[1]}</h3><p>${g[2]}</p><button data-guide="${i}">Read troubleshooting steps →</button></article>`).join("");
  document.querySelectorAll("[data-guide]").forEach(btn=>btn.addEventListener("click",()=>{const g=guides[+btn.dataset.guide];showToast(g[1]+": "+g[2]);}));
}
function renderAll(){renderStats();renderTickets();renderAssets();renderKnowledge();}
function switchView(view){
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active-page"));
  $(view+"Page").classList.add("active-page");
  document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
  $("pageCrumb").textContent=({overview:"Overview",tickets:"Tickets",assets:"Assets",knowledge:"Knowledge base"})[view];
  $("sidebar").classList.remove("open"); window.scrollTo({top:0,behavior:"smooth"});
}
function openModal(){$("ticketModal").classList.add("show");$("ticketModal").setAttribute("aria-hidden","false");$("ticketForm").querySelector("input").focus();}
function closeModal(){$("ticketModal").classList.remove("show");$("ticketModal").setAttribute("aria-hidden","true");}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>switchView(b.dataset.view)));
document.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>switchView(b.dataset.goto)));
["newTicketBtn","ticketPageCreate","quickTicket"].forEach(id=>$(id).addEventListener("click",openModal));
["closeModal","cancelModal"].forEach(id=>$(id).addEventListener("click",closeModal));
$("ticketModal").addEventListener("click",e=>{if(e.target===$("ticketModal"))closeModal();});
$("ticketForm").addEventListener("submit",e=>{
  e.preventDefault();const d=new FormData(e.target);
  const nextNum=Math.max(1040,...tickets.map(t=>Number(t.id.split("-")[1])||0))+1;
  tickets.unshift({id:`DF-${nextNum}`,title:d.get("title"),requester:d.get("requester"),department:d.get("department"),category:d.get("category"),priority:d.get("priority"),status:"Open",assignee:"Unassigned",description:d.get("description")});
  save();renderAll();e.target.reset();closeModal();switchView("tickets");showToast("Ticket created successfully.");
});
["ticketSearch","statusFilter","priorityFilter"].forEach(id=>$(id).addEventListener("input",renderTickets));
$("assetSearch").addEventListener("input",renderAssets);
$("themeToggle").addEventListener("click",()=>{document.body.classList.toggle("dark");localStorage.setItem("deskflowDark",document.body.classList.contains("dark"));});
if(localStorage.getItem("deskflowDark")==="true")document.body.classList.add("dark");
$("mobileMenu").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
const now=new Date();$("todayLabel").textContent=now.toLocaleDateString("en-IE",{weekday:"short",day:"numeric",month:"short"});$("dateChip").textContent=now.toLocaleDateString("en-IE",{weekday:"long",day:"numeric",month:"long"});$("dateChip").setAttribute("datetime",now.toISOString());
renderAll();
