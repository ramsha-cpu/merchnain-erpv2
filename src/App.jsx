import { useState, useCallback } from "react";

const NOTION_TOKEN = import.meta.env.VITE_NOTION_TOKEN;
const NOTION_DB_ID = "376f6e4b7c6880ebaf90d4edabe8526e";

const WORKFLOW_STAGES = [
  {id:"onboarding",    label:"Client Onboarding",     icon:"👤",color:"#06b6d4"},
  {id:"design",        label:"Design & Finalization", icon:"✏",color:"#a78bfa"},
  {id:"techpack",      label:"Tech Pack & Sampling",  icon:"📐",color:"#f472b6"},
  {id:"sample",        label:"Sample Review",         icon:"👕",color:"#fb923c"},
  {id:"payment_terms", label:"Payment Terms",         icon:"💳",color:"#facc15"},
  {id:"production",    label:"Production",            icon:"🏭",color:"#4ade80"},
  {id:"packaging",     label:"Packaging & Dispatch",  icon:"📦",color:"#60a5fa"},
  {id:"fulfillment",   label:"Fulfillment",           icon:"🚚",color:"#34d399"},
  {id:"post",          label:"Post-Production",       icon:"⭐",color:"#f9a8d4"},
  {id:"completed",     label:"Completed",             icon:"✅",color:"#86efac"},
  {id:"dropped",       label:"Dropped",               icon:"❌",color:"#f87171"},
];
const CLIENT_SEGMENTS  = ["NFTs/Crypto","Creators/Influencers","Brands/Retailers","Hotels","Corporate Merch","Franchises","GWP","Doehler"];
const PRODUCTION_TYPES = ["CMT","FPP"];
const PRIORITIES       = ["🔴 High","🟡 Medium","🟢 Low"];
const TASK_STATUSES    = ["To Do","In Progress","Blocked","Done"];
const PLM_STAGES = [
  {id:"rd",         label:"R&D Team",        color:"#a78bfa"},
  {id:"procurement",label:"Procurement Team",color:"#facc15"},
  {id:"production", label:"Production Team", color:"#4ade80"},
  {id:"qc",         label:"QC Team",         color:"#60a5fa"},
  {id:"audit",      label:"External Audit",  color:"#f472b6"},
  {id:"approved",   label:"Approved",        color:"#86efac"},
  {id:"hold",       label:"On Hold",         color:"#f87171"},
];
const PRODUCTION_STEPS = ["Fabric Order","Dyeing","Fabric In","Qty/Weight Check","Cut Date","Size-wise Cutting","Balance Fabric","Print/Embroidery","Stitching","Prepacking","Finishing","Packing","QC Inspection","Final Quantity"];
const PLATFORMS        = ["Instagram","Facebook","X","LinkedIn","TikTok"];
const CONTENT_TYPES    = ["Reel","Static","Carousel","Story","Article","Thread","Short Video"];
const CONTENT_PILLARS_CO  = ["Product","Campaign","Brand","Social proof","Education"];
const CONTENT_PILLARS_CEO = ["Founder story","Industry insight","BTS","Values","Brand amplification"];
const CONTENT_STATUSES = ["Draft","Review","Approved","Scheduled","Live"];
const MARKETING_GATES  = ["Gate 1: Product Readiness","Gate 2: Shoot Planning","Gate 3: Pre-production","Gate 4: Shoot Day","Gate 5: Post-production","Gate 6: Publish"];
const GATE_COLORS      = ["#06b6d4","#a78bfa","#f472b6","#fb923c","#facc15","#4ade80"];
const PCOL             = {Instagram:"#e1306c",Facebook:"#1877f2",X:"#1d9bf0",LinkedIn:"#0a66c2",TikTok:"#888"};
const SALES_STAGES = [
  {id:"awareness",    label:"Awareness",    icon:"📡",color:"#06b6d4"},
  {id:"qualification",label:"Qualification",icon:"🔍",color:"#a78bfa"},
  {id:"demo",         label:"Demo",         icon:"🖥", color:"#4ade80"},
  {id:"proposal",     label:"Proposal",     icon:"📄",color:"#facc15"},
  {id:"negotiation",  label:"Negotiation",  icon:"🤝",color:"#fb923c"},
  {id:"closed",       label:"Closed",       icon:"🏆",color:"#86efac"},
];
const SALES_SEGS   = ["NFTs/Crypto","Creators/Influencers","Brands/Retailers","Hotels","Franchises","Corporate","Doehler","GWP"];
const LEAD_SOURCES = ["LinkedIn","Cold Email","Twitter/X","Discord","Referral","Trade Show","Direct","Other"];
const DEAL_OUTCOMES= ["Open","Won","Lost","Nurture"];
const DEPARTMENTS  = ["Marketing","Production Team","Procurement Team","R&D Team","QC Team","External Audit","Management","Sales"];
const LEAVE_TYPES  = ["Annual","Sick","Unpaid","Emergency","Maternity/Paternity","Public Holiday"];
const LEAVE_STATUS = ["Pending","Approved","Rejected"];
const ATT_STATUS   = ["Present","Absent","Late","Half Day","Work From Home","On Leave"];
const WEEK_DATES   = ["2026-06-02","2026-06-03","2026-06-04","2026-06-05","2026-06-06","2026-06-07","2026-06-08"];
const WEEK_DAYS    = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

const uid = () => "id-"+Math.random().toString(36).slice(2,8);
const stageOf    = id => WORKFLOW_STAGES.find(s=>s.id===id)||WORKFLOW_STAGES[0];
const salesSt    = id => SALES_STAGES.find(s=>s.id===id)||SALES_STAGES[0];
const TSC = {"To Do":"#94a3b8","In Progress":"#facc15","Blocked":"#f87171","Done":"#4ade80"};
const LSC = {"Pending":"#facc15","Approved":"#4ade80","Rejected":"#f87171"};
const AC  = {"Present":"#4ade80","Absent":"#f87171","Late":"#fb923c","Half Day":"#facc15","Work From Home":"#60a5fa","On Leave":"#a78bfa"};

const SEED_CLIENTS = [
  {id:"c1",name:"Neon Threads Co.",segment:"Brands/Retailers",    stage:"production",  priority:"🔴 High",  budget:"$12,000",pm:"Sara",created:"2026-05-01",notes:"AW26 bulk order",     productionType:"FPP",notionId:null},
  {id:"c2",name:"CryptoWear DAO",  segment:"NFTs/Crypto",         stage:"design",      priority:"🟡 Medium",budget:"$4,500", pm:"Ali", created:"2026-05-18",notes:"Limited edition drop",productionType:"CMT",notionId:null},
  {id:"c3",name:"Hotel Grande",    segment:"Hotels",              stage:"sample",      priority:"🟡 Medium",budget:"$8,000", pm:"Sara",created:"2026-05-22",notes:"Uniform range",       productionType:"FPP",notionId:null},
  {id:"c4",name:"InfluencerX",     segment:"Creators/Influencers",stage:"techpack",    priority:"🟢 Low",   budget:"$2,200", pm:"Jay", created:"2026-05-28",notes:"Merch drop SS26",     productionType:"CMT",notionId:null},
];
const SEED_PRODUCTS = [
  {id:"p1",clientId:"c1",name:"Oversized Hoodie",sku:"HOD-001",category:"Tops",   season:"AW26",stage:"production", priority:"🔴 High",  dueDate:"2026-07-10",productionProgress:7},
  {id:"p2",clientId:"c1",name:"Wide Leg Cargo",  sku:"CRG-002",category:"Bottoms",season:"AW26",stage:"qc",         priority:"🔴 High",  dueDate:"2026-07-05",productionProgress:13},
  {id:"p3",clientId:"c2",name:"Logo Tee",        sku:"TEE-003",category:"Tops",   season:"SS26",stage:"rd",         priority:"🟡 Medium",dueDate:"2026-06-25",productionProgress:0},
  {id:"p4",clientId:"c3",name:"Staff Polo",      sku:"PLO-004",category:"Uniforms",season:"AW26",stage:"procurement",priority:"🟡 Medium",dueDate:"2026-07-01",productionProgress:0},
];
const SEED_TASKS = [
  {id:"t1",clientId:"c1",title:"Send fabric swatches",           status:"Done",       assignee:"Sara",due:"2026-06-01",priority:"🔴 High",  stage:"production",delayDays:0,delayReason:""},
  {id:"t2",clientId:"c1",title:"Production Team progress report",status:"In Progress",assignee:"Ali", due:"2026-06-08",priority:"🔴 High",  stage:"production",delayDays:0,delayReason:""},
  {id:"t3",clientId:"c2",title:"Share moodboard for approval",   status:"To Do",      assignee:"Jay", due:"2026-06-10",priority:"🟡 Medium",stage:"design",    delayDays:2,delayReason:"Client unresponsive"},
  {id:"t4",clientId:"c3",title:"R&D Team fabric confirmation",   status:"Blocked",    assignee:"Sara",due:"2026-06-07",priority:"🔴 High",  stage:"techpack",  delayDays:3,delayReason:"Awaiting material"},
  {id:"t5",clientId:"c4",title:"Tech pack review — InfluencerX", status:"To Do",      assignee:"Jay", due:"2026-06-12",priority:"🟢 Low",   stage:"techpack",  delayDays:0,delayReason:""},
];
const SEED_CONTENT = [
  {id:"m1",pageType:"Company Page",      track:"A",platform:"Instagram",contentType:"Reel",   pillar:"Product",      status:"Approved", scheduledDate:"2026-06-10",caption:"AW26 hoodie drop 🔥",      hashtags:"#merchnain #AW26",sku:"HOD-001",assignee:"Sara",gate:"Gate 6: Publish",        boosted:false},
  {id:"m2",pageType:"CEO Personal Brand",track:"B",platform:"LinkedIn", contentType:"Article",pillar:"Founder story",status:"Draft",    scheduledDate:"2026-06-12",caption:"Why I started Merchnain", hashtags:"",               sku:"",       assignee:"Jay", gate:"Gate 6: Publish",        boosted:false},
  {id:"m3",pageType:"Company Page",      track:"B",platform:"X",        contentType:"Thread", pillar:"Campaign",     status:"Scheduled",scheduledDate:"2026-06-09",caption:"Summer sale thread",       hashtags:"#sale",           sku:"",       assignee:"Ali", gate:"Gate 6: Publish",        boosted:true},
  {id:"m4",pageType:"Company Page",      track:"A",platform:"Instagram",contentType:"Carousel",pillar:"Product",     status:"Review",   scheduledDate:"2026-06-15",caption:"Staff polo lineup 📐",     hashtags:"#merchnain",      sku:"PLO-004",assignee:"Sara",gate:"Gate 5: Post-production",boosted:false},
];
const SEED_LEADS = [
  {id:"l1",company:"DropKings NFT",   contact:"Alex Moon",   segment:"NFTs/Crypto",         stage:"demo",        priority:"🔴 High",  value:"$5,500", source:"Twitter/X",assignee:"Ali", dayInStage:4,lastContact:"2026-06-05",notes:"Big drop planned July",  outcome:"Open",researchDone:true},
  {id:"l2",company:"Zara Lifestyle",  contact:"Priya Shah",  segment:"Brands/Retailers",    stage:"proposal",    priority:"🔴 High",  value:"$22,000",source:"LinkedIn", assignee:"Sara",dayInStage:3,lastContact:"2026-06-06",notes:"Multi-SKU, 3 warehouses",outcome:"Open",researchDone:true},
  {id:"l3",company:"Park Hyatt Group",contact:"James Reid",  segment:"Hotels",              stage:"qualification",priority:"🟡 Medium",value:"$14,000",source:"LinkedIn", assignee:"Sara",dayInStage:6,lastContact:"2026-06-04",notes:"12 properties globally",  outcome:"Open",researchDone:true},
  {id:"l4",company:"Creator_Kay",     contact:"Kay Mgmt",    segment:"Creators/Influencers",stage:"awareness",   priority:"🟡 Medium",value:"$3,200", source:"Instagram",assignee:"Jay", dayInStage:1,lastContact:"2026-06-07",notes:"Email 1 sent",            outcome:"Open",researchDone:false},
  {id:"l5",company:"FranchiCo HQ",    contact:"Tom Briggs",  segment:"Franchises",          stage:"negotiation", priority:"🔴 High",  value:"$18,000",source:"LinkedIn", assignee:"Ali", dayInStage:8,lastContact:"2026-06-02",notes:"Price objection raised",  outcome:"Open",researchDone:true},
  {id:"l6",company:"MegaCorp Gifts",  contact:"Linda Wu",    segment:"Corporate",           stage:"closed",      priority:"🟡 Medium",value:"$9,500", source:"Referral", assignee:"Sara",dayInStage:0,lastContact:"2026-06-01",notes:"WON — onboarding booked",outcome:"Won", researchDone:true},
  {id:"l7",company:"Doehler DACH",    contact:"Stefan Braun",segment:"Doehler",             stage:"awareness",   priority:"🟢 Low",   value:"$30,000",source:"Trade Show",assignee:"Ali", dayInStage:2,lastContact:"2026-06-06",notes:"Met at Anuga prep event", outcome:"Open",researchDone:true},
  {id:"l8",company:"GlowBeauty GWP",  contact:"Nadia Malik", segment:"GWP",                 stage:"demo",        priority:"🟡 Medium",value:"$7,800", source:"LinkedIn", assignee:"Jay", dayInStage:2,lastContact:"2026-06-07",notes:"Campaign starts July",    outcome:"Open",researchDone:true},
];
const SEED_EMPLOYEES = [
  {id:"e1",name:"Sara Khan",  department:"Marketing",       role:"Marketing Lead",        joinDate:"2024-01-15",status:"Active",email:"sara@merchnain.com"},
  {id:"e2",name:"Ali Raza",   department:"Production Team", role:"Production Coordinator",joinDate:"2024-03-01",status:"Active",email:"ali@merchnain.com"},
  {id:"e3",name:"Jay Malik",  department:"Marketing",       role:"Content Creator",       joinDate:"2024-06-01",status:"Active",email:"jay@merchnain.com"},
  {id:"e4",name:"Zara Ahmed", department:"QC Team",         role:"QC Inspector",          joinDate:"2025-01-10",status:"Active",email:"zara@merchnain.com"},
  {id:"e5",name:"Omar Sheikh",department:"Procurement Team",role:"Procurement Officer",   joinDate:"2025-02-20",status:"Active",email:"omar@merchnain.com"},
];
const SEED_ATT = SEED_EMPLOYEES.flatMap(e=>
  WEEK_DATES.map((date,i)=>({id:`a${e.id}${i}`,employeeId:e.id,date,status:i===6?"On Leave":i===5?"Work From Home":i===2&&e.id==="e3"?"Late":"Present",checkIn:i<5?"09:00":"",checkOut:i<5?"18:00":""}))
);
const SEED_LEAVES = [
  {id:"lv1",employeeId:"e3",leaveType:"Sick",    startDate:"2026-06-03",endDate:"2026-06-03",days:1,reason:"Fever",  status:"Approved",appliedOn:"2026-06-02"},
  {id:"lv2",employeeId:"e1",leaveType:"Annual",  startDate:"2026-06-20",endDate:"2026-06-24",days:5,reason:"Vacation",status:"Pending", appliedOn:"2026-06-05"},
  {id:"lv3",employeeId:"e2",leaveType:"Emergency",startDate:"2026-06-10",endDate:"2026-06-10",days:1,reason:"Family",status:"Approved",appliedOn:"2026-06-09"},
];

const EMAIL_TEMPLATES = {
  "NFTs/Crypto":{sub:"[Project] drop logistics — seen this become a headache?",body:"Hi [name],\nSaw [Project]'s last drop — strong community pull. The challenge most Web3 teams hit at your scale is post-mint fulfilment chaos: no single view of who ordered what, inventory going blind mid-drop.\nOur ERP dashboard gives real-time order tracking, inventory snapshots per SKU, and automated fulfilment alerts.\nWorth 15 minutes before your next drop?\n[Your name]"},
  "Creators/Influencers":{sub:"[Creator]'s merch ops — a smarter way to run it",body:"Hi [Manager name],\nManaging merch for a creator at [X]'s scale usually means juggling orders across multiple platforms with no single source of truth.\nOur ERP dashboard gives your team a live view of inventory, fulfilment status, and revenue by SKU — all in one place.\nOpen to a 20-min walkthrough?\n[Your name]"},
  "Brands/Retailers":{sub:"Inventory visibility across [X] SKUs — how does [Company] manage it?",body:"Hi [name],\nMost brands at [Company]'s scale manage POs, stock levels, and fulfilment across too many tabs. The lag between what's ordered and what's visible creates costly restock errors.\nOur ERP dashboard gives procurement teams a live feed of stock by location, PO status, and reorder alerts.\nWorth 20 minutes?\n[Your name]"},
  "Hotels":{sub:"Managing amenity reorders across [X] properties — how does [Group] do it?",body:"Hi [name],\nFor hotel groups managing branded amenities and uniforms across multiple properties, reorder timing is usually reactive — you restock when you run out, not before.\nOur ERP dashboard gives live stock visibility per property, automatic reorder triggers, and consolidated PO management.\nOpen to a 20-minute call?\n[Your name]"},
  "Franchises":{sub:"Keeping [Franchise]'s merch consistent across [X] locations",body:"Hi [name],\nFranchise networks often face the same challenge: each location ordering independently, no central view, brand-standard merchandise arriving inconsistently.\nOur ERP dashboard gives your HQ team full visibility into every unit's order status, stock levels, and fulfilment.\nWorth 20 minutes?\n[Your name]"},
  "Corporate":{sub:"Branded merchandise spend at [Company] — any visibility into it?",body:"Hi [name],\nMost corporate procurement teams tell us branded merchandise is one of the few categories where spend tracking is still manual — POs spread across departments, no consolidated view.\nOur ERP dashboard centralises all merchandise ordering, approval workflows, and delivery tracking.\n[Company X] cut merchandise admin time by 5 hrs/week per department head.\nWorth 20 minutes?\n[Your name]"},
  "Doehler":{sub:"Trade show gifting at Doehler's scale — how does your team manage it?",body:"Hi [name],\nFor global ingredient brands like Doehler, branded gifting across trade shows is a significant operation — but rarely managed with the same rigour as core procurement.\nOur ERP dashboard gives trade marketing and procurement teams a single view of all gifting orders, regional stock levels, and fulfilment status.\nHappy to show you how this works.\n[Your name]"},
  "GWP":{sub:"GWP stock running out mid-campaign — does [Brand] track this in real time?",body:"Hi [name],\nOne of the most common GWP problems: the promotional gift runs out 2 weeks into a 6-week campaign — and no one saw it coming because stock was tracked in a spreadsheet.\nOur ERP dashboard gives live GWP stock visibility by channel and location, auto-alerts when levels hit a reorder threshold.\nWith [campaign period] coming up, worth 20 minutes?\n[Your name]"},
};
const CADENCE = [
  {day:"Day 0",  action:"Email #1 + LinkedIn connection request",note:"Send personalised email. LinkedIn request 2–3 hrs later — same channel same day reads as spam."},
  {day:"Day 1",  action:"LinkedIn message (if accepted)",        note:"Short note — no pitch. 'Just connecting in case this is easier.'"},
  {day:"Day 3–4",action:"Follow-up email #2 — social proof",    note:"Reply in-thread. Add a customer result. Under 60 words. One CTA only."},
  {day:"Day 5",  action:"LinkedIn engagement — non-pitch",      note:"Like or comment genuinely on a recent post. No product reference."},
  {day:"Day 7–8",action:"Follow-up email #3 — breakup email",   note:"Send ROI one-pager. Signal you're closing the file. Triggers ~30% of replies."},
  {day:"Day 10", action:"Phone call attempt",                   note:"One call only. 20-second voicemail: name, company, one outcome."},
  {day:"Day 14", action:"Move to long-term nurture",            note:"Tag 'no response — nurture.' One value email/month until Day 45."},
  {day:"Day 45", action:"Re-engagement touch",                  note:"'A lot has changed — might be worth a fresh look?'"},
  {day:"Day 90", action:"Final re-engagement or archive",       note:"Last attempt. If no reply, mark cold. Set 6-month CRM reminder."},
];
const OBJECTIONS = [
  {obj:"Too expensive",          resp:"Show 12-month ROI — time saved, errors avoided, restock cost reduction. Offer phased payment.",     asset:"ROI calculator PDF"},
  {obj:"Not the right time",     resp:"Anchor to a business event: quarter-end, audit, new hire, upcoming trade show.",                    asset:"Seasonal timing one-pager"},
  {obj:"Need more stakeholders", resp:"Offer to present to the full committee. Send concise exec one-pager.",                              asset:"Exec one-pager"},
  {obj:"Evaluating competitors", resp:"Request a side-by-side comparison call. Highlight integration depth and segment-specific experience.",asset:"Competitor comparison sheet"},
  {obj:"Already use [tool]",     resp:"Acknowledge it. Ask what gaps exist. Position as a layer on top — not a replacement.",               asset:"Integration overview"},
  {obj:"Send more information",  resp:"Usually means not ready. Send targeted segment one-pager only. Follow up in 5 days.",               asset:"Segment one-pager"},
];

// ─── UI PRIMITIVES ────────────────────────────────────────────────────────────
const Bdg = ({label,color,sm}) => (
  <span style={{background:color+"22",color,border:`1px solid ${color}44`,borderRadius:6,padding:sm?"2px 7px":"3px 10px",fontSize:sm?10:11,fontWeight:700,whiteSpace:"nowrap"}}>{label}</span>
);
const Card = ({children,style={}}) => (
  <div style={{background:"#111827",border:"1px solid #1f2937",borderRadius:14,padding:18,...style}}>{children}</div>
);
const Spn = () => (
  <span style={{display:"inline-block",width:14,height:14,border:"2px solid #334155",borderTopColor:"#60a5fa",borderRadius:"50%",animation:"spin 0.7s linear infinite"}}/>
);
const ST = ({children,style={}}) => (
  <div style={{fontSize:11,color:"#64748b",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:12,...style}}>{children}</div>
);
const Stat = ({label,val,color}) => (
  <Card style={{textAlign:"center",padding:"13px 8px"}}>
    <div style={{fontSize:24,fontWeight:800,color,fontFamily:"monospace"}}>{val}</div>
    <div style={{fontSize:10,color:"#475569",marginTop:3,textTransform:"uppercase",letterSpacing:"0.06em"}}>{label}</div>
  </Card>
);
const I = {width:"100%",background:"#1e293b",border:"1px solid #334155",borderRadius:8,padding:"8px 11px",color:"#e2e8f0",fontSize:13,boxSizing:"border-box"};
const S = {...I,cursor:"pointer"};

function Mdl({title,onClose,children}) {
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.78)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:9999,padding:20}}>
      <div style={{background:"#0f172a",border:"1px solid #1e293b",borderRadius:16,padding:26,width:"100%",maxWidth:540,maxHeight:"90vh",overflowY:"auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
          <h3 style={{color:"#f1f5f9",margin:0,fontSize:15,fontWeight:700}}>{title}</h3>
          <button onClick={onClose} style={{background:"none",border:"none",color:"#64748b",cursor:"pointer",fontSize:22,lineHeight:1}}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}
function Fld({label,children}) {
  return (
    <div style={{marginBottom:13}}>
      <label style={{color:"#64748b",fontSize:11,fontWeight:600,display:"block",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.05em"}}>{label}</label>
      {children}
    </div>
  );
}
function BtnRow({onCancel,onSave,onDelete,saveColor="#2563eb"}) {
  return (
    <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:6}}>
      {onDelete && <button onClick={onDelete} style={{padding:"7px 13px",background:"#3d1a1a",border:"1px solid #7f1d1d",borderRadius:8,color:"#f87171",cursor:"pointer",fontSize:12,marginRight:"auto"}}>Delete</button>}
      <button onClick={onCancel} style={{padding:"7px 15px",background:"#1e293b",border:"none",borderRadius:8,color:"#94a3b8",cursor:"pointer"}}>Cancel</button>
      <button onClick={onSave} style={{padding:"7px 15px",background:saveColor,border:"none",borderRadius:8,color:saveColor==="#4ade80"?"#0f172a":"#fff",cursor:"pointer",fontWeight:700}}>Save</button>
    </div>
  );
}

// ─── NOTION / CLAUDE ──────────────────────────────────────────────────────────
async function callClaude(messages, system="") {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method:"POST", headers:{"Content-Type":"application/json"},
    body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,system,messages,
      mcp_servers:[{type:"url",url:"https://mcp.notion.com/mcp",name:"notion"}]})
  });
  return r.json();
}

function SyncBanner({status,lastSync,onSync}) {
  const bg={idle:"#334155",syncing:"#1e3a5f",ok:"#14532d",error:"#7f1d1d"};
  const txt={idle:"Not synced yet",syncing:"Syncing with Notion…",ok:`Synced · ${lastSync}`,error:"Sync error — check connection"};
  return (
    <div style={{display:"flex",alignItems:"center",gap:10,background:bg[status],border:`1px solid ${status==="ok"?"#4ade80":status==="error"?"#f87171":"#475569"}`,borderRadius:10,padding:"8px 14px",marginBottom:11,fontSize:12}}>
      {status==="syncing"?<Spn/>:<span>{status==="ok"?"✅":status==="error"?"❌":"☁"}</span>}
      <span style={{color:status==="ok"?"#4ade80":status==="error"?"#f87171":"#94a3b8",flex:1}}>{txt[status]}</span>
      <span style={{color:"#475569",fontSize:10}}>DB: {NOTION_DB_ID.slice(0,8)}…</span>
      <button onClick={onSync} disabled={status==="syncing"} style={{padding:"4px 11px",background:status==="syncing"?"#1e293b":"#2563eb",border:"none",borderRadius:7,color:"#fff",cursor:status==="syncing"?"default":"pointer",fontSize:11,fontWeight:700}}>
        {status==="syncing"?"…":"Sync Now"}
      </button>
    </div>
  );
}

function AskClaude({ctx,onAction,onSync}) {
  const [q,setQ]=useState(""); const [resp,setResp]=useState(""); const [loading,setLoading]=useState(false);
  const ask = async () => {
    if(!q.trim()) return; setLoading(true); setResp("");
    try {
      const sys=`You are the ERP assistant for Merchnain, a fashion merch production company.
Modules: Clients, PLM, Tasks, Production, Sales (8-segment pipeline), Marketing (Track A/B), HR (attendance+leave).
NEVER use "supplier","vendor","factory". Use: Production Team, Procurement Team, R&D Team, QC Team, External Audit.
Connected to Notion MCP (DB: ${NOTION_DB_ID}).
Actions (wrap each in <action>JSON</action>):
{"type":"updateClientStage","clientId":"ID","stage":"production"}
{"type":"updateProductStage","productId":"ID","stage":"qc"}
{"type":"addTask","task":{clientId,title,status,assignee,due,priority,stage,delayDays,delayReason}}
{"type":"updateTaskStatus","taskId":"ID","status":"Done"}
{"type":"updateContentStatus","contentId":"ID","status":"Approved"}
{"type":"updateLeadStage","leadId":"ID","stage":"demo"}
{"type":"addLead","lead":{company,contact,segment,stage,priority,value,source,assignee,lastContact,notes,outcome,researchDone}}
{"type":"approveLeave","leaveId":"ID"}
{"type":"notionSync"}
Current: ${JSON.stringify({
  clients:ctx.clients.map(c=>({id:c.id,name:c.name,stage:c.stage})),
  leads:ctx.leads.map(l=>({id:l.id,company:l.company,stage:l.stage,outcome:l.outcome})),
  tasks:ctx.tasks.filter(t=>t.status!=="Done").map(t=>({id:t.id,title:t.title,status:t.status})),
  leaves:ctx.leaves.filter(l=>l.status==="Pending").map(l=>({id:l.id,employeeId:l.employeeId,type:l.leaveType}))
})}
Be concise.`;
      const data = await callClaude([{role:"user",content:q}],sys);
      const text = data.content?.map(b=>b.text||"").join("")||"No response.";
      (text.match(/<action>[\s\S]*?<\/action>/g)||[]).forEach(m=>{
        try{const a=JSON.parse(m.replace(/<\/?action>/g,""));if(a.type==="notionSync")onSync();else onAction(a);}catch{}
      });
      setResp(text.replace(/<action>[\s\S]*?<\/action>/g,"").trim());
    } catch { setResp("Error reaching Claude."); }
    setLoading(false); setQ("");
  };
  return (
    <Card style={{marginBottom:11,borderColor:"#1e3a5f"}}>
      <div style={{fontSize:11,color:"#60a5fa",fontWeight:700,marginBottom:8,textTransform:"uppercase",letterSpacing:"0.08em"}}>💬 Ask Claude · Notion Connected</div>
      <div style={{display:"flex",gap:8}}>
        <input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==="Enter"&&ask()}
          placeholder='"Move DropKings to Proposal" · "Approve Sara leave" · "Add task: send invoice to Hotel Grande"'
          style={{...I,flex:1}}/>
        <button onClick={ask} disabled={loading} style={{padding:"8px 16px",background:loading?"#1e293b":"#2563eb",border:"none",borderRadius:8,color:"#fff",cursor:loading?"default":"pointer",fontWeight:700,fontSize:13,whiteSpace:"nowrap"}}>
          {loading?<Spn/>:"Ask"}
        </button>
      </div>
      {resp&&<div style={{marginTop:10,background:"#1e293b",borderRadius:8,padding:11,color:"#94a3b8",fontSize:13,lineHeight:1.65}}>{resp}</div>}
    </Card>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function _OldDashboard_Unused({clients,products,tasks,content,leads,employees,attendance,leaves}) {
  const active    = clients.filter(c=>!["completed","dropped"].includes(c.stage)).length;
  const openLeads = leads.filter(l=>l.outcome==="Open");
  const pipeline  = openLeads.reduce((s,l)=>s+parseFloat(l.value.replace(/[$,]/g,"")||0),0);
  const won       = leads.filter(l=>l.outcome==="Won").length;
  const blocked   = tasks.filter(t=>t.status==="Blocked").length;
  const liveC     = content.filter(c=>c.status==="Live").length;
  const pendLv    = leaves.filter(l=>l.status==="Pending").length;
  const present   = attendance.filter(a=>a.date==="2026-06-08"&&(a.status==="Present"||a.status==="Work From Home")).length;
  return (
    <div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))",gap:10,marginBottom:16}}>
        <Stat label="Active Clients"  val={active}                              color="#06b6d4"/>
        <Stat label="Open Pipeline"   val={`$${(pipeline/1000).toFixed(1)}k`}  color="#4ade80"/>
        <Stat label="Open Leads"      val={openLeads.length}                    color="#a78bfa"/>
        <Stat label="Won Deals"       val={won}                                 color="#86efac"/>
        <Stat label="Blocked Tasks"   val={blocked}                             color="#f87171"/>
        <Stat label="Content Live"    val={liveC}                               color="#facc15"/>
        <Stat label="Staff Present"   val={`${present}/${employees.length}`}    color="#60a5fa"/>
        <Stat label="Pending Leave"   val={pendLv}                              color="#fb923c"/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
        <Card>
          <ST>Client Pipeline</ST>
          {WORKFLOW_STAGES.slice(0,9).map(s=>{const n=clients.filter(c=>c.stage===s.id).length;return(
            <div key={s.id} style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}>
              <span style={{fontSize:12}}>{s.icon}</span>
              <div style={{flex:1,background:"#1e293b",borderRadius:4,height:5,overflow:"hidden"}}><div style={{width:`${Math.min(n*30,100)}%`,height:"100%",background:s.color,borderRadius:4}}/></div>
              <span style={{fontSize:11,color:s.color,width:12,textAlign:"right",fontFamily:"monospace",fontWeight:700}}>{n}</span>
              <span style={{fontSize:10,color:"#475569",width:130}}>{s.label}</span>
            </div>
          );})}
        </Card>
        <Card>
          <ST>Sales Funnel</ST>
          {SALES_STAGES.map(s=>{
            const n=leads.filter(l=>l.stage===s.id&&l.outcome==="Open").length;
            const v=leads.filter(l=>l.stage===s.id&&l.outcome==="Open").reduce((a,l)=>a+parseFloat(l.value.replace(/[$,]/g,"")||0),0);
            return(
              <div key={s.id} style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}>
                <span style={{fontSize:12}}>{s.icon}</span>
                <div style={{flex:1,background:"#1e293b",borderRadius:4,height:5,overflow:"hidden"}}><div style={{width:`${Math.min(n*22,100)}%`,height:"100%",background:s.color,borderRadius:4}}/></div>
                <span style={{fontSize:11,color:s.color,width:12,textAlign:"right",fontFamily:"monospace",fontWeight:700}}>{n}</span>
                <span style={{fontSize:10,color:"#475569",width:90}}>{s.label}</span>
                {v>0&&<span style={{fontSize:10,color:"#334155",width:50,textAlign:"right"}}>${(v/1000).toFixed(1)}k</span>}
              </div>
            );
          })}
        </Card>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Card>
          <ST>⚠ Needs Attention</ST>
          {tasks.filter(t=>t.status==="Blocked"||t.delayDays>0).length===0
            ?<div style={{color:"#475569",fontSize:13}}>All clear!</div>
            :tasks.filter(t=>t.status==="Blocked"||t.delayDays>0).slice(0,5).map(t=>(
              <div key={t.id} style={{display:"flex",alignItems:"center",gap:8,padding:"5px 0",borderBottom:"1px solid #1e293b"}}>
                <Bdg label={t.status} color={TSC[t.status]} sm/>
                <span style={{color:"#e2e8f0",fontSize:12,flex:1}}>{t.title}</span>
                {t.delayDays>0&&<span style={{color:"#fb923c",fontSize:10}}>+{t.delayDays}d</span>}
              </div>
            ))
          }
        </Card>
        <Card>
          <ST>🔥 Hot Leads + Pending Leave</ST>
          {leads.filter(l=>l.outcome==="Open"&&l.priority==="🔴 High").slice(0,3).map(l=>{const s=salesSt(l.stage);return(
            <div key={l.id} style={{display:"flex",alignItems:"center",gap:8,padding:"5px 0",borderBottom:"1px solid #1e293b"}}>
              <span style={{color:"#f1f5f9",fontSize:12,flex:1}}>{l.company}</span>
              <Bdg label={l.value} color="#4ade80" sm/><Bdg label={s.label} color={s.color} sm/>
            </div>
          );})}
          {leaves.filter(l=>l.status==="Pending").map(l=>{const emp=SEED_EMPLOYEES.find(e=>e.id===l.employeeId);return(
            <div key={l.id} style={{display:"flex",alignItems:"center",gap:8,padding:"5px 0",borderBottom:"1px solid #1e293b"}}>
              <span style={{color:"#e2e8f0",fontSize:12,flex:1}}>{emp?.name} — {l.leaveType}</span>
              <Bdg label="Leave Pending" color="#facc15" sm/>
            </div>
          );})}
        </Card>
      </div>
    </div>
  );
}

// ─── SALES ────────────────────────────────────────────────────────────────────
function SalesView({leads,setLeads}) {
  const [sub,setSub]=useState("pipeline");
  const [modal,setModal]=useState(null);
  const [form,setForm]=useState({});
  const [seg,setSeg]=useState("Brands/Retailers");
  const [copied,setCopied]=useState(false);
  const sf=(k,v)=>setForm(f=>({...f,[k]:v}));
  const empty={company:"",contact:"",segment:"Brands/Retailers",stage:"awareness",priority:"🟡 Medium",value:"",source:"LinkedIn",assignee:"",dayInStage:0,lastContact:new Date().toISOString().slice(0,10),notes:"",outcome:"Open",researchDone:false};
  const save=()=>{if(form.id)setLeads(ls=>ls.map(l=>l.id===form.id?form:l));else setLeads(ls=>[...ls,{...form,id:uid()}]);setModal(null);};
  const del=id=>{if(confirm("Remove lead?"))setLeads(ls=>ls.filter(l=>l.id!==id));setModal(null);};
  const copy=txt=>{navigator.clipboard.writeText(txt).catch(()=>{});setCopied(true);setTimeout(()=>setCopied(false),2000);};
  const open=leads.filter(l=>l.outcome==="Open");
  const pv=open.reduce((s,l)=>s+parseFloat(l.value.replace(/[$,]/g,"")||0),0);
  const kpis=[
    {label:"Open Pipeline",val:`$${(pv/1000).toFixed(1)}k`,color:"#4ade80"},
    {label:"Open Leads",   val:open.length,                 color:"#06b6d4"},
    {label:"Won",          val:leads.filter(l=>l.outcome==="Won").length,color:"#86efac"},
    {label:"Avg Deal",     val:leads.length?`$${Math.round(leads.reduce((s,l)=>s+parseFloat(l.value.replace(/[$,]/g,"")||0),0)/leads.length).toLocaleString()}`:"—",color:"#a78bfa"},
    {label:"Hot Leads",    val:open.filter(l=>l.priority==="🔴 High").length,color:"#f87171"},
    {label:"Research Done",val:`${leads.filter(l=>l.researchDone).length}/${leads.length}`,color:"#facc15"},
  ];
  const SEGS_INFO=[
    {seg:"NFTs/Crypto",        contact:"Founder, Community Lead",    pain:"Drop chaos, no fulfilment visibility",          channel:"Twitter/X, Discord, Email",     cycle:"1–2 wks",color:"#a78bfa"},
    {seg:"Creators/Influencers",contact:"Manager, business email",   pain:"Multi-platform orders, no central ops",          channel:"Email (manager), Instagram",     cycle:"1–3 wks",color:"#f472b6"},
    {seg:"Brands/Retailers",   contact:"Procurement Team, COO",      pain:"PO tracking, multi-SKU stock gaps",              channel:"LinkedIn, Trade directories",    cycle:"3–6 wks",color:"#06b6d4"},
    {seg:"Hotels",             contact:"Procurement Mgr, GM",        pain:"Multi-property reorders, seasonal stock",        channel:"LinkedIn, Direct call",          cycle:"4–8 wks",color:"#34d399"},
    {seg:"Franchises",         contact:"Franchise Director, HQ Ops", pain:"Inconsistent ordering across units",             channel:"LinkedIn, Franchise directories",cycle:"6–10 wks",color:"#fb923c"},
    {seg:"Corporate",          contact:"Procurement + Brand/Events", pain:"Dept spend visibility, PO compliance",           channel:"LinkedIn, CIPS events",          cycle:"4–8 wks",color:"#facc15"},
    {seg:"Doehler",            contact:"Trade Marketing, Procurement",pain:"Global gifting ops, trade show logistics",      channel:"LinkedIn, Direct email",         cycle:"6–10 wks",color:"#60a5fa"},
    {seg:"GWP",                contact:"Brand Manager, Marketing Mgr",pain:"GWP stock runs out mid-campaign",               channel:"LinkedIn, Brand monitoring",     cycle:"3–5 wks",color:"#4ade80"},
  ];
  return (
    <div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:10,marginBottom:14}}>
        {kpis.map(k=><Stat key={k.label} label={k.label} val={k.val} color={k.color}/>)}
      </div>
      <div style={{display:"flex",gap:5,marginBottom:14,borderBottom:"1px solid #1e293b",paddingBottom:10,flexWrap:"wrap"}}>
        {[["pipeline","🗂 Pipeline"],["kanban","📋 Kanban"],["segments","🎯 Segments"],["emails","📧 Templates"],["cadence","📅 Cadence"],["objections","🛡 Objections"]].map(([t,l])=>(
          <button key={t} onClick={()=>setSub(t)} style={{padding:"5px 12px",background:sub===t?"#1e293b":"transparent",border:"none",borderRadius:8,color:sub===t?"#f1f5f9":"#475569",cursor:"pointer",fontSize:12,fontWeight:sub===t?700:400}}>{l}</button>
        ))}
        <button onClick={()=>{setForm(empty);setModal("form");}} style={{marginLeft:"auto",padding:"5px 13px",background:"#4ade80",border:"none",borderRadius:8,color:"#0f172a",cursor:"pointer",fontWeight:700,fontSize:12}}>+ New Lead</button>
      </div>

      {sub==="pipeline"&&(
        <Card style={{padding:0,overflow:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
            <thead><tr style={{background:"#1e293b"}}>
              {["Company","Contact","Segment","Stage","Value","Priority","Source","Last Contact","Research","Outcome",""].map(h=>(
                <th key={h} style={{padding:"9px 11px",textAlign:"left",color:"#475569",fontWeight:700,fontSize:10,textTransform:"uppercase",letterSpacing:"0.05em",whiteSpace:"nowrap"}}>{h}</th>
              ))}
            </tr></thead>
            <tbody>{leads.map((l,i)=>{const s=salesSt(l.stage);return(
              <tr key={l.id} style={{borderTop:"1px solid #1e293b",background:i%2===0?"transparent":"#0d1520"}}>
                <td style={{padding:"8px 11px",color:"#f1f5f9",fontWeight:600}}>{l.company}</td>
                <td style={{padding:"8px 11px",color:"#64748b"}}>{l.contact}</td>
                <td style={{padding:"8px 11px"}}><Bdg label={l.segment} color="#475569" sm/></td>
                <td style={{padding:"8px 11px"}}><Bdg label={s.icon+" "+s.label} color={s.color} sm/></td>
                <td style={{padding:"8px 11px",color:"#4ade80",fontWeight:700}}>{l.value}</td>
                <td style={{padding:"8px 11px",fontSize:12}}>{l.priority}</td>
                <td style={{padding:"8px 11px",color:"#64748b"}}>{l.source}</td>
                <td style={{padding:"8px 11px",color:"#64748b"}}>{l.lastContact}</td>
                <td style={{padding:"8px 11px",textAlign:"center"}}>{l.researchDone?<span style={{color:"#4ade80"}}>✓</span>:<span style={{color:"#f87171"}}>✕</span>}</td>
                <td style={{padding:"8px 11px"}}><Bdg label={l.outcome} color={l.outcome==="Won"?"#4ade80":l.outcome==="Lost"?"#f87171":l.outcome==="Nurture"?"#a78bfa":"#64748b"} sm/></td>
                <td style={{padding:"8px 11px"}}><button onClick={()=>{setForm(l);setModal("form");}} style={{padding:"3px 8px",background:"#1e293b",border:"none",borderRadius:5,color:"#94a3b8",cursor:"pointer",fontSize:11}}>Edit</button></td>
              </tr>
            );})}
            </tbody>
          </table>
        </Card>
      )}

      {sub==="kanban"&&(
        <div style={{display:"flex",gap:11,overflowX:"auto",paddingBottom:12}}>
          {SALES_STAGES.map(stage=>{
            const cols=leads.filter(l=>l.stage===stage.id&&l.outcome==="Open");
            const sv=cols.reduce((s,l)=>s+parseFloat(l.value.replace(/[$,]/g,"")||0),0);
            return(
              <div key={stage.id} style={{minWidth:190,flex:"0 0 190px"}}>
                <div style={{display:"flex",alignItems:"center",gap:5,marginBottom:7}}>
                  <span>{stage.icon}</span><span style={{color:"#cbd5e1",fontSize:11,fontWeight:700}}>{stage.label}</span>
                  <span style={{marginLeft:"auto",background:"#1e293b",borderRadius:10,padding:"1px 7px",fontSize:10,color:"#64748b"}}>{cols.length}</span>
                </div>
                {sv>0&&<div style={{fontSize:10,color:stage.color,fontWeight:700,marginBottom:6}}>${(sv/1000).toFixed(1)}k</div>}
                {cols.map(l=>(
                  <div key={l.id} style={{background:"#111827",border:"1px solid #1f2937",borderLeft:`3px solid ${stage.color}`,borderRadius:10,padding:11,marginBottom:7,cursor:"pointer"}} onClick={()=>{setForm(l);setModal("form");}}>
                    <div style={{fontWeight:700,color:"#f1f5f9",fontSize:13,marginBottom:2}}>{l.company}</div>
                    <div style={{color:"#475569",fontSize:10,marginBottom:4}}>{l.contact} · {l.source}</div>
                    <div style={{display:"flex",justifyContent:"space-between"}}><span style={{color:"#4ade80",fontSize:12,fontWeight:700}}>{l.value}</span><span style={{fontSize:11}}>{l.priority}</span></div>
                    {l.dayInStage>0&&<div style={{fontSize:9,color:"#475569",marginTop:3}}>Day {l.dayInStage} in stage</div>}
                    {!l.researchDone&&<div style={{fontSize:9,color:"#fb923c",marginTop:2}}>⚠ Research pending</div>}
                  </div>
                ))}
              </div>
            );
          })}
          {["Won","Lost"].map(outcome=>{
            const col=leads.filter(l=>l.outcome===outcome); const cc=outcome==="Won"?"#4ade80":"#f87171";
            return(
              <div key={outcome} style={{minWidth:180,flex:"0 0 180px"}}>
                <div style={{display:"flex",alignItems:"center",gap:5,marginBottom:7}}>
                  <span>{outcome==="Won"?"🏆":"❌"}</span><span style={{color:cc,fontSize:11,fontWeight:700}}>{outcome}</span>
                  <span style={{marginLeft:"auto",background:"#1e293b",borderRadius:10,padding:"1px 7px",fontSize:10,color:"#64748b"}}>{col.length}</span>
                </div>
                {col.map(l=>(
                  <div key={l.id} style={{background:"#111827",border:`1px solid ${cc}22`,borderLeft:`3px solid ${cc}`,borderRadius:10,padding:10,marginBottom:7}}>
                    <div style={{fontWeight:600,color:"#f1f5f9",fontSize:12}}>{l.company}</div>
                    <div style={{color:cc,fontSize:11,fontWeight:700}}>{l.value}</div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      )}

      {sub==="segments"&&(
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(265px,1fr))",gap:11}}>
          {SEGS_INFO.map(s=>{
            const sl=leads.filter(l=>l.segment===s.seg);
            const sv=sl.filter(l=>l.outcome==="Open").reduce((a,l)=>a+parseFloat(l.value.replace(/[$,]/g,"")||0),0);
            return(
              <Card key={s.seg} style={{borderColor:s.color+"33"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:7}}>
                  <div style={{fontWeight:700,color:s.color,fontSize:13}}>{s.seg}</div>
                  <Bdg label={s.cycle} color={s.color} sm/>
                </div>
                <div style={{fontSize:11,color:"#64748b",marginBottom:3}}>👤 {s.contact}</div>
                <div style={{fontSize:11,color:"#94a3b8",marginBottom:3}}>💢 {s.pain}</div>
                <div style={{fontSize:11,color:"#64748b",marginBottom:8}}>📡 {s.channel}</div>
                <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                  <Bdg label={sl.length+" leads"} color="#475569" sm/>
                  {sv>0&&<Bdg label={`$${(sv/1000).toFixed(1)}k open`} color="#4ade80" sm/>}
                  {sl.filter(l=>l.outcome==="Won").length>0&&<Bdg label={sl.filter(l=>l.outcome==="Won").length+" won"} color="#86efac" sm/>}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {sub==="emails"&&(
        <div>
          <div style={{display:"flex",gap:5,marginBottom:14,flexWrap:"wrap"}}>
            {SALES_SEGS.map(s=>(
              <button key={s} onClick={()=>setSeg(s)} style={{padding:"5px 11px",background:seg===s?"#1e293b":"transparent",border:`1px solid ${seg===s?"#475569":"#1e293b"}`,borderRadius:8,color:seg===s?"#f1f5f9":"#475569",cursor:"pointer",fontSize:12,fontWeight:seg===s?700:400}}>{s}</button>
            ))}
          </div>
          {EMAIL_TEMPLATES[seg]&&(
            <Card>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                <div style={{color:"#f472b6",fontWeight:700,fontSize:13}}>Email 1 — Day 0 — {seg}</div>
                <button onClick={()=>copy(`Subject: ${EMAIL_TEMPLATES[seg].sub}\n\n${EMAIL_TEMPLATES[seg].body}`)} style={{padding:"5px 11px",background:copied?"#14532d":"#1e293b",border:"none",borderRadius:7,color:copied?"#4ade80":"#94a3b8",cursor:"pointer",fontSize:11,fontWeight:700}}>
                  {copied?"Copied ✓":"Copy Email"}
                </button>
              </div>
              <div style={{background:"#0f172a",borderRadius:8,padding:12,marginBottom:10}}>
                <div style={{color:"#64748b",fontSize:10,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:4}}>Subject</div>
                <div style={{color:"#e2e8f0",fontSize:13}}>{EMAIL_TEMPLATES[seg].sub}</div>
              </div>
              <div style={{background:"#0f172a",borderRadius:8,padding:12}}>
                <div style={{color:"#64748b",fontSize:10,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:6}}>Body</div>
                <pre style={{color:"#94a3b8",fontSize:12,lineHeight:1.7,margin:0,whiteSpace:"pre-wrap",fontFamily:"inherit"}}>{EMAIL_TEMPLATES[seg].body}</pre>
              </div>
              <div style={{marginTop:10,background:"#1e3a2f",borderRadius:8,padding:10,fontSize:11,color:"#4ade80"}}>📋 Rules: under 150 words · one CTA · lead with outcomes not features · never "I hope this email finds you well"</div>
            </Card>
          )}
        </div>
      )}

      {sub==="cadence"&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <Card>
            <ST>Universal 90-Day Outreach Cadence</ST>
            {CADENCE.map((c,i)=>(
              <div key={i} style={{display:"flex",gap:10,padding:"8px 0",borderBottom:"1px solid #1e293b"}}>
                <div style={{background:"#1e293b",borderRadius:7,padding:"3px 8px",fontSize:10,fontWeight:700,color:"#60a5fa",whiteSpace:"nowrap",height:"fit-content"}}>{c.day}</div>
                <div><div style={{color:"#e2e8f0",fontSize:12,fontWeight:600,marginBottom:2}}>{c.action}</div><div style={{color:"#475569",fontSize:11}}>{c.note}</div></div>
              </div>
            ))}
          </Card>
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            <Card>
              <ST>Post-Discovery Call Silence</ST>
              {[["48 hrs","Call recap email","Send summary + agreed next step — if not sent, it's already overdue."],["Day 5","Check-in","'Still a good time to move forward?'"],["Day 9","Phone / LinkedIn voice note","One direct attempt. Reference the call recap."],["Day 14","Alternative format offer","Loom walkthrough, written Q&A, or sandbox trial."],["Day 21","Soft close","'I'll keep your file open.' Move to monthly nurture."]].map(([d,a,n])=>(
                <div key={d} style={{display:"flex",gap:8,padding:"6px 0",borderBottom:"1px solid #1e293b"}}>
                  <div style={{background:"#1e293b",borderRadius:6,padding:"3px 7px",fontSize:10,fontWeight:700,color:"#a78bfa",whiteSpace:"nowrap",height:"fit-content"}}>{d}</div>
                  <div><div style={{color:"#e2e8f0",fontSize:12,fontWeight:600}}>{a}</div><div style={{color:"#475569",fontSize:11}}>{n}</div></div>
                </div>
              ))}
            </Card>
            <Card>
              <ST>Post-Proposal Silence</ST>
              {[["Day 2","Check-in call — not email","Call to check if they had questions on any section."],["Day 5","Blocker removal email","'Any blockers I can help remove?'"],["Day 8","Time-limited incentive","'Onboarding waived if signed by [date].'"],["Day 12","Stakeholder offer","Offer to present to full committee."],["Day 20","Soft close + quarterly nurture","Final email. Move to quarterly nurture."]].map(([d,a,n])=>(
                <div key={d} style={{display:"flex",gap:8,padding:"6px 0",borderBottom:"1px solid #1e293b"}}>
                  <div style={{background:"#1e293b",borderRadius:6,padding:"3px 7px",fontSize:10,fontWeight:700,color:"#facc15",whiteSpace:"nowrap",height:"fit-content"}}>{d}</div>
                  <div><div style={{color:"#e2e8f0",fontSize:12,fontWeight:600}}>{a}</div><div style={{color:"#475569",fontSize:11}}>{n}</div></div>
                </div>
              ))}
            </Card>
          </div>
        </div>
      )}

      {sub==="objections"&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          {OBJECTIONS.map((o,i)=>(
            <Card key={i} style={{borderColor:"#334155"}}>
              <div style={{color:"#f87171",fontSize:13,fontWeight:700,marginBottom:7}}>"{o.obj}"</div>
              <div style={{color:"#94a3b8",fontSize:12,lineHeight:1.6,marginBottom:8}}>{o.resp}</div>
              <Bdg label={"📎 "+o.asset} color="#60a5fa" sm/>
            </Card>
          ))}
          <Card style={{gridColumn:"1/-1",background:"#0f172a",borderColor:"#1e3a2f"}}>
            <ST>KPI Targets</ST>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
              {[["Leads/wk per rep","25–35","#06b6d4"],["Email open rate",">40%","#4ade80"],["Email reply rate",">8%","#a78bfa"],["ICP-qualified",">60%","#facc15"],["Lead→Discovery",">15%","#f472b6"],["Discovery→Demo",">60%","#60a5fa"],["Demo→Proposal",">50%","#fb923c"],["Win rate",">25%","#86efac"]].map(([l,v,c])=>(
                <div key={l} style={{background:"#1e293b",borderRadius:10,padding:"12px 8px",textAlign:"center"}}>
                  <div style={{fontSize:18,fontWeight:800,color:c}}>{v}</div>
                  <div style={{fontSize:10,color:"#475569",marginTop:3,textTransform:"uppercase",letterSpacing:"0.05em"}}>{l}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {modal==="form"&&(
        <Mdl title={form.id?"Edit Lead":"New Lead"} onClose={()=>setModal(null)}>
          {[["Company","company","text"],["Contact","contact","text"],["Deal Value","value","text"],["Assignee","assignee","text"],["Last Contact","lastContact","date"],["Notes","notes","text"]].map(([l,k,t])=>(
            <Fld key={k} label={l}><input type={t} value={form[k]||""} onChange={e=>sf(k,e.target.value)} style={I}/></Fld>
          ))}
          {[["Segment","segment",SALES_SEGS],["Stage","stage",SALES_STAGES.map(s=>s.id)],["Priority","priority",PRIORITIES],["Source","source",LEAD_SOURCES],["Outcome","outcome",DEAL_OUTCOMES]].map(([l,k,opts])=>(
            <Fld key={k} label={l}><select value={form[k]||opts[0]} onChange={e=>sf(k,e.target.value)} style={S}>{opts.map(o=><option key={o} value={o}>{SALES_STAGES.find(s=>s.id===o)?.label||o}</option>)}</select></Fld>
          ))}
          <Fld label="Research Done"><select value={form.researchDone?"yes":"no"} onChange={e=>sf("researchDone",e.target.value==="yes")} style={S}><option value="no">No — pending</option><option value="yes">Yes — completed</option></select></Fld>
          <BtnRow onCancel={()=>setModal(null)} onSave={save} onDelete={form.id?()=>del(form.id):null} saveColor="#4ade80"/>
        </Mdl>
      )}
    </div>
  );
}

// ─── MARKETING ────────────────────────────────────────────────────────────────
function MarketingView({content,setContent}) {
  const [tab,setTab]=useState("calendar");
  const [modal,setModal]=useState(null);
  const [form,setForm]=useState({});
  const [fp,setFp]=useState("all"); const [fs,setFs]=useState("all");
  const sf=(k,v)=>setForm(f=>({...f,[k]:v}));
  const empty={pageType:"Company Page",track:"B",platform:"Instagram",contentType:"Reel",pillar:"Product",status:"Draft",scheduledDate:"",caption:"",hashtags:"",sku:"",assignee:"",gate:"Gate 6: Publish",boosted:false};
  const save=()=>{if(form.id)setContent(cs=>cs.map(c=>c.id===form.id?form:c));else setContent(cs=>[...cs,{...form,id:uid()}]);setModal(null);};
  const del=id=>{if(confirm("Delete?"))setContent(cs=>cs.filter(c=>c.id!==id));setModal(null);};
  const filt=content.filter(c=>fp==="all"||c.platform===fp).filter(c=>fs==="all"||c.status===fs);
  const stClr=s=>s==="Live"?"#4ade80":s==="Approved"?"#60a5fa":s==="Scheduled"?"#a78bfa":s==="Review"?"#facc15":"#64748b";
  return (
    <div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:10,marginBottom:14}}>
        {[{l:"Total",v:content.length,c:"#06b6d4"},{l:"Live",v:content.filter(c=>c.status==="Live").length,c:"#4ade80"},{l:"Scheduled",v:content.filter(c=>c.status==="Scheduled").length,c:"#a78bfa"},{l:"Review",v:content.filter(c=>c.status==="Review").length,c:"#facc15"},{l:"Track A",v:content.filter(c=>c.track==="A").length,c:"#f472b6"},{l:"Track B",v:content.filter(c=>c.track==="B").length,c:"#fb923c"}].map(k=><Stat key={k.l} label={k.l} val={k.v} color={k.c}/>)}
      </div>
      <div style={{display:"flex",gap:5,marginBottom:14,borderBottom:"1px solid #1e293b",paddingBottom:10,flexWrap:"wrap"}}>
        {[["calendar","📅 Calendar"],["pipeline","🎬 Track A"],["kpi","📊 KPIs"],["company","🏢 Company Page"],["ceo","👤 CEO Brand"]].map(([t,l])=>(
          <button key={t} onClick={()=>setTab(t)} style={{padding:"5px 12px",background:tab===t?"#1e293b":"transparent",border:"none",borderRadius:8,color:tab===t?"#f1f5f9":"#475569",cursor:"pointer",fontSize:12,fontWeight:tab===t?700:400}}>{l}</button>
        ))}
        <button onClick={()=>{setForm(empty);setModal("form");}} style={{marginLeft:"auto",padding:"5px 13px",background:"#7c3aed",border:"none",borderRadius:8,color:"#fff",cursor:"pointer",fontWeight:700,fontSize:12}}>+ New Content</button>
      </div>
      {(tab==="calendar"||tab==="company"||tab==="ceo")&&(
        <div style={{display:"flex",gap:8,marginBottom:12}}>
          <select value={fp} onChange={e=>setFp(e.target.value)} style={{...S,width:"auto"}}><option value="all">All Platforms</option>{PLATFORMS.map(p=><option key={p}>{p}</option>)}</select>
          <select value={fs} onChange={e=>setFs(e.target.value)} style={{...S,width:"auto"}}><option value="all">All Statuses</option>{CONTENT_STATUSES.map(s=><option key={s}>{s}</option>)}</select>
        </div>
      )}
      {tab==="calendar"&&(
        <Card style={{padding:0,overflow:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
            <thead><tr style={{background:"#1e293b"}}>{["Date","Platform","Page","Track","Type","Pillar","Status","Caption",""].map(h=><th key={h} style={{padding:"9px 12px",textAlign:"left",color:"#475569",fontWeight:700,fontSize:10,textTransform:"uppercase",letterSpacing:"0.06em"}}>{h}</th>)}</tr></thead>
            <tbody>{filt.sort((a,b)=>a.scheduledDate.localeCompare(b.scheduledDate)).map((c,i)=>(
              <tr key={c.id} style={{borderTop:"1px solid #1e293b",background:i%2===0?"transparent":"#0d1520"}}>
                <td style={{padding:"8px 12px",color:"#94a3b8",whiteSpace:"nowrap"}}>{c.scheduledDate||"—"}</td>
                <td style={{padding:"8px 12px"}}><Bdg label={c.platform} color={PCOL[c.platform]||"#64748b"} sm/></td>
                <td style={{padding:"8px 12px",color:"#64748b",fontSize:11}}>{c.pageType==="Company Page"?"🏢":"👤"}</td>
                <td style={{padding:"8px 12px"}}><Bdg label={"T"+c.track} color={c.track==="A"?"#f472b6":"#fb923c"} sm/></td>
                <td style={{padding:"8px 12px",color:"#94a3b8"}}>{c.contentType}</td>
                <td style={{padding:"8px 12px",color:"#64748b"}}>{c.pillar}</td>
                <td style={{padding:"8px 12px"}}><Bdg label={c.status} color={stClr(c.status)} sm/></td>
                <td style={{padding:"8px 12px",color:"#e2e8f0",maxWidth:180,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.caption}</td>
                <td style={{padding:"8px 12px"}}><button onClick={()=>{setForm(c);setModal("form");}} style={{padding:"3px 7px",background:"#1e293b",border:"none",borderRadius:5,color:"#94a3b8",cursor:"pointer",fontSize:11}}>Edit</button></td>
              </tr>
            ))}</tbody>
          </table>
        </Card>
      )}
      {tab==="pipeline"&&(
        <div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:10,marginBottom:12}}>
            {MARKETING_GATES.map((g,i)=>{const n=content.filter(c=>c.track==="A"&&c.gate===g).length;return(
              <div key={g} style={{background:GATE_COLORS[i]+"11",border:`1px solid ${GATE_COLORS[i]}33`,borderRadius:10,padding:"12px 8px",textAlign:"center"}}>
                <div style={{fontSize:20,fontWeight:800,color:GATE_COLORS[i],fontFamily:"monospace"}}>{n}</div>
                <div style={{fontSize:9,color:"#475569",marginTop:3,textTransform:"uppercase",letterSpacing:"0.05em",lineHeight:1.4}}>{g}</div>
              </div>
            );})}
          </div>
          {MARKETING_GATES.map((g,i)=>{const items=content.filter(c=>c.track==="A"&&c.gate===g);if(!items.length)return null;return(
            <Card key={g} style={{marginBottom:10,borderColor:GATE_COLORS[i]+"44"}}>
              <div style={{color:GATE_COLORS[i],fontWeight:700,fontSize:12,marginBottom:8}}>{g}</div>
              {items.map(c=>(
                <div key={c.id} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:"1px solid #1e293b"}}>
                  <Bdg label={c.platform} color={PCOL[c.platform]||"#64748b"} sm/>
                  <span style={{color:"#e2e8f0",fontSize:12,flex:1}}>{c.caption}</span>
                  {c.sku&&<Bdg label={c.sku} color="#60a5fa" sm/>}
                  <Bdg label={c.status} color={stClr(c.status)} sm/>
                  <button onClick={()=>{setForm(c);setModal("form");}} style={{padding:"2px 7px",background:"#1e293b",border:"none",borderRadius:5,color:"#94a3b8",cursor:"pointer",fontSize:11}}>Edit</button>
                </div>
              ))}
            </Card>
          );})}
        </div>
      )}
      {tab==="kpi"&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <Card>
            <ST>Platform Breakdown</ST>
            {PLATFORMS.slice(0,4).map(p=>{const n=content.filter(c=>c.platform===p).length;const live=content.filter(c=>c.platform===p&&c.status==="Live").length;return(
              <div key={p} style={{marginBottom:10}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}><span style={{color:"#e2e8f0",fontSize:12}}>{p}</span><span style={{color:"#64748b",fontSize:11}}>{live} live / {n} total</span></div>
                <div style={{background:"#1e293b",borderRadius:4,height:5,overflow:"hidden"}}><div style={{width:n>0?`${(live/Math.max(n,1))*100}%`:"0%",height:"100%",background:PCOL[p]||"#64748b",borderRadius:4}}/></div>
              </div>
            );})}
          </Card>
          <Card>
            <ST>Monthly KPI Targets</ST>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {[{l:"Reach Target",t:"50,000",c:"31,200",col:"#06b6d4"},{l:"Follower Growth",t:"+500",c:"+287",col:"#4ade80"},{l:"Engagement Rate",t:"4.5%",c:"3.2%",col:"#facc15"},{l:"Conversions",t:"80",c:"44",col:"#f472b6"}].map(k=>(
                <div key={k.l} style={{background:"#1e293b",borderRadius:10,padding:"12px",textAlign:"center"}}>
                  <div style={{fontSize:11,color:"#64748b",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.06em"}}>{k.l}</div>
                  <div style={{fontSize:18,fontWeight:800,color:k.col}}>{k.c}</div>
                  <div style={{fontSize:10,color:"#334155",marginTop:2}}>target: {k.t}</div>
                </div>
              ))}
            </div>
          </Card>
          <Card style={{gridColumn:"1/-1"}}>
            <ST>Content Pillar Mix Target</ST>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              {[["Product showcase","35%","#06b6d4"],["Campaign / promotional","25%","#a78bfa"],["Brand & lifestyle","20%","#f472b6"],["Social proof","10%","#4ade80"],["Education / tips","10%","#facc15"]].map(([p,pct,col])=>(
                <div key={p} style={{flex:1,minWidth:110,background:"#1e293b",borderRadius:10,padding:"12px 8px",textAlign:"center"}}>
                  <div style={{fontSize:18,fontWeight:800,color:col}}>{pct}</div>
                  <div style={{fontSize:10,color:"#475569",marginTop:2}}>{p}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
      {tab==="company"&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <Card>
            <ST>🏢 Company Page — Posting Cadence</ST>
            {[["Instagram","4–5/wk","Reels + Carousels","#e1306c"],["Facebook","3–4/wk","Auto cross-post from IG","#1877f2"],["X","5–7/wk","Threads + Image posts","#1d9bf0"],["LinkedIn","3–4/wk","Carousels + Articles","#0a66c2"],["TikTok","Future","Reserved","#888"]].map(([p,f,fmt,col])=>(
              <div key={p} style={{display:"flex",alignItems:"center",gap:8,padding:"7px 0",borderBottom:"1px solid #1e293b"}}>
                <Bdg label={p} color={col} sm/><span style={{color:"#94a3b8",fontSize:12,flex:1}}>{f}</span><span style={{color:"#475569",fontSize:11}}>{fmt}</span>
              </div>
            ))}
          </Card>
          <Card>
            <ST>Pillar Mix Target</ST>
            {[["Product showcase","35%","#06b6d4"],["Campaign / promotional","25%","#a78bfa"],["Brand & lifestyle","20%","#f472b6"],["Social proof","10%","#4ade80"],["Education / tips","10%","#facc15"]].map(([p,pct,col])=>(
              <div key={p} style={{marginBottom:8}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}><span style={{color:"#94a3b8",fontSize:12}}>{p}</span><span style={{color:col,fontSize:11,fontWeight:700}}>{pct}</span></div>
                <div style={{background:"#1e293b",borderRadius:4,height:4,overflow:"hidden"}}><div style={{width:pct,height:"100%",background:col,borderRadius:4}}/></div>
              </div>
            ))}
          </Card>
          <Card style={{gridColumn:"1/-1"}}>
            <ST>Company Page Content</ST>
            {filt.filter(c=>c.pageType==="Company Page").map((c,i)=>(
              <div key={c.id} style={{display:"flex",alignItems:"center",gap:8,padding:"7px 0",borderBottom:"1px solid #1e293b"}}>
                <Bdg label={c.platform} color={PCOL[c.platform]||"#64748b"} sm/><Bdg label={"T"+c.track} color={c.track==="A"?"#f472b6":"#fb923c"} sm/>
                <span style={{color:"#e2e8f0",fontSize:12,flex:1}}>{c.caption}</span>
                <Bdg label={c.status} color={stClr(c.status)} sm/>
                <button onClick={()=>{setForm(c);setModal("form");}} style={{padding:"2px 7px",background:"#1e293b",border:"none",borderRadius:5,color:"#94a3b8",cursor:"pointer",fontSize:11}}>Edit</button>
              </div>
            ))}
          </Card>
        </div>
      )}
      {tab==="ceo"&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <Card>
            <ST>👤 CEO Brand — Posting Cadence</ST>
            {[["Instagram","2–3/wk","Reels + Stories","#e1306c"],["Facebook","2–3/wk","Optional cross-post","#1877f2"],["X","5–10/wk","Opinions + Quick takes","#1d9bf0"],["LinkedIn","3–5/wk ⭐","Long-form + Founder story","#0a66c2"],["TikTok","Future","Talking-head videos","#888"]].map(([p,f,fmt,col])=>(
              <div key={p} style={{display:"flex",alignItems:"center",gap:8,padding:"7px 0",borderBottom:"1px solid #1e293b"}}>
                <Bdg label={p} color={col} sm/><span style={{color:"#94a3b8",fontSize:12,flex:1}}>{f}</span><span style={{color:"#475569",fontSize:11}}>{fmt}</span>
              </div>
            ))}
          </Card>
          <Card>
            <ST>CEO Content Pillars</ST>
            {[["Founder story","25%","#06b6d4"],["Industry insight","25%","#a78bfa"],["Behind the scenes","20%","#f472b6"],["Values & vision","15%","#4ade80"],["Brand amplification","15%","#facc15"]].map(([p,pct,col])=>(
              <div key={p} style={{marginBottom:8}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}><span style={{color:"#94a3b8",fontSize:12}}>{p}</span><span style={{color:col,fontSize:11,fontWeight:700}}>{pct}</span></div>
                <div style={{background:"#1e293b",borderRadius:4,height:4,overflow:"hidden"}}><div style={{width:pct,height:"100%",background:col,borderRadius:4}}/></div>
              </div>
            ))}
          </Card>
          <Card style={{gridColumn:"1/-1"}}>
            <ST>CEO Content — ⚠ CEO Approval Required on All</ST>
            {content.filter(c=>c.pageType==="CEO Personal Brand").map(c=>(
              <div key={c.id} style={{display:"flex",alignItems:"center",gap:8,padding:"7px 0",borderBottom:"1px solid #1e293b"}}>
                <Bdg label={c.platform} color={PCOL[c.platform]||"#64748b"} sm/>
                <span style={{color:"#e2e8f0",fontSize:12,flex:1}}>{c.caption}</span>
                {!["Live","Approved"].includes(c.status)&&<Bdg label="⚠ CEO Approval Needed" color="#fb923c" sm/>}
                <Bdg label={c.status} color={stClr(c.status)} sm/>
                <button onClick={()=>{setForm(c);setModal("form");}} style={{padding:"2px 7px",background:"#1e293b",border:"none",borderRadius:5,color:"#94a3b8",cursor:"pointer",fontSize:11}}>Edit</button>
              </div>
            ))}
          </Card>
        </div>
      )}
      {modal==="form"&&(
        <Mdl title={form.id?"Edit Content":"New Content"} onClose={()=>setModal(null)}>
          {[["Page Type","pageType",["Company Page","CEO Personal Brand"]],["Track","track",["A","B"]],["Platform","platform",PLATFORMS],["Content Type","contentType",CONTENT_TYPES],["Pillar","pillar",form.pageType==="CEO Personal Brand"?CONTENT_PILLARS_CEO:CONTENT_PILLARS_CO],["Status","status",CONTENT_STATUSES],["Gate","gate",MARKETING_GATES]].map(([l,k,opts])=>(
            <Fld key={k} label={l}><select value={form[k]||opts[0]} onChange={e=>sf(k,e.target.value)} style={S}>{opts.map(o=><option key={o}>{o}</option>)}</select></Fld>
          ))}
          <Fld label="Scheduled Date"><input type="date" value={form.scheduledDate||""} onChange={e=>sf("scheduledDate",e.target.value)} style={I}/></Fld>
          <Fld label="Assignee"><input value={form.assignee||""} onChange={e=>sf("assignee",e.target.value)} style={I}/></Fld>
          {form.track==="A"&&<Fld label="Product SKU"><input value={form.sku||""} onChange={e=>sf("sku",e.target.value)} style={I}/></Fld>}
          <Fld label="Caption"><textarea value={form.caption||""} onChange={e=>sf("caption",e.target.value)} rows={2} style={{...I,resize:"vertical"}}/></Fld>
          <Fld label="Hashtags"><input value={form.hashtags||""} onChange={e=>sf("hashtags",e.target.value)} style={I}/></Fld>
          <BtnRow onCancel={()=>setModal(null)} onSave={save} onDelete={form.id?()=>del(form.id):null} saveColor="#7c3aed"/>
        </Mdl>
      )}
    </div>
  );
}

// ─── HR ───────────────────────────────────────────────────────────────────────
function HRView({employees,setEmployees,attendance,setAttendance,leaves,setLeaves}) {
  const [tab,setTab]=useState("attendance");
  const [modal,setModal]=useState(null);
  const [form,setForm]=useState({});
  const sf=(k,v)=>setForm(f=>({...f,[k]:v}));
  const lvEmpty={employeeId:employees[0]?.id||"e1",leaveType:"Annual",startDate:"",endDate:"",days:1,reason:"",status:"Pending",appliedOn:new Date().toISOString().slice(0,10)};
  const emEmpty={name:"",department:"Marketing",role:"",joinDate:"",status:"Active",email:""};
  const saveLv=()=>{if(form.id)setLeaves(ls=>ls.map(l=>l.id===form.id?form:l));else setLeaves(ls=>[...ls,{...form,id:uid()}]);setModal(null);};
  const saveEm=()=>{if(form.id)setEmployees(es=>es.map(e=>e.id===form.id?form:e));else setEmployees(es=>[...es,{...form,id:uid()}]);setModal(null);};
  const lvBal=[
    {type:"Annual",  total:20,used:leaves.filter(l=>l.leaveType==="Annual"  &&l.status==="Approved").reduce((a,l)=>a+l.days,0)},
    {type:"Sick",    total:10,used:leaves.filter(l=>l.leaveType==="Sick"    &&l.status==="Approved").reduce((a,l)=>a+l.days,0)},
    {type:"Emergency",total:5,used:leaves.filter(l=>l.leaveType==="Emergency"&&l.status==="Approved").reduce((a,l)=>a+l.days,0)},
  ];
  const sumStats=employees.map(e=>{
    const rows=attendance.filter(a=>a.employeeId===e.id);
    const pres=rows.filter(a=>a.status==="Present"||a.status==="Work From Home").length;
    return{...e,present:pres,absent:rows.filter(a=>a.status==="Absent").length,late:rows.filter(a=>a.status==="Late").length,leave:rows.filter(a=>a.status==="On Leave").length,total:rows.length,rate:rows.length?Math.round(pres/rows.length*100):0};
  });
  return (
    <div>
      <div style={{display:"flex",gap:5,marginBottom:14,borderBottom:"1px solid #1e293b",paddingBottom:10}}>
        {[["attendance","📋 Attendance"],["leave","🗓 Leave"],["employees","👥 Employees"],["summary","📊 Summary"]].map(([t,l])=>(
          <button key={t} onClick={()=>setTab(t)} style={{padding:"5px 12px",background:tab===t?"#1e293b":"transparent",border:"none",borderRadius:8,color:tab===t?"#f1f5f9":"#475569",cursor:"pointer",fontSize:12,fontWeight:tab===t?700:400}}>{l}</button>
        ))}
        {tab==="leave"&&<button onClick={()=>{setForm(lvEmpty);setModal("leave");}} style={{marginLeft:"auto",padding:"5px 13px",background:"#0891b2",border:"none",borderRadius:8,color:"#fff",cursor:"pointer",fontWeight:700,fontSize:12}}>+ Request Leave</button>}
        {tab==="employees"&&<button onClick={()=>{setForm(emEmpty);setModal("emp");}} style={{marginLeft:"auto",padding:"5px 13px",background:"#0891b2",border:"none",borderRadius:8,color:"#fff",cursor:"pointer",fontWeight:700,fontSize:12}}>+ Add Employee</button>}
      </div>
      {tab==="attendance"&&(
        <Card style={{padding:0,overflow:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
            <thead><tr style={{background:"#1e293b"}}>
              <th style={{padding:"9px 13px",textAlign:"left",color:"#475569",fontWeight:700,fontSize:10,textTransform:"uppercase",letterSpacing:"0.06em",whiteSpace:"nowrap"}}>Employee</th>
              <th style={{padding:"9px 13px",textAlign:"left",color:"#475569",fontWeight:700,fontSize:10,textTransform:"uppercase",letterSpacing:"0.06em"}}>Dept</th>
              {WEEK_DATES.map((d,i)=>(
                <th key={d} style={{padding:"9px 9px",textAlign:"center",color:"#475569",fontWeight:700,fontSize:10,textTransform:"uppercase",letterSpacing:"0.06em"}}>
                  {WEEK_DAYS[i]}<br/><span style={{color:"#334155",fontSize:9}}>{d.slice(5)}</span>
                </th>
              ))}
              <th style={{padding:"9px 9px",textAlign:"center",color:"#475569",fontWeight:700,fontSize:10}}>Rate</th>
            </tr></thead>
            <tbody>{employees.map((e,ei)=>{
              const ea=attendance.filter(a=>a.employeeId===e.id);
              const pres=ea.filter(a=>a.status==="Present"||a.status==="Work From Home").length;
              const rate=ea.length?Math.round(pres/ea.length*100):0;
              return(
                <tr key={e.id} style={{borderTop:"1px solid #1e293b",background:ei%2===0?"transparent":"#0d1520"}}>
                  <td style={{padding:"9px 13px",color:"#f1f5f9",fontWeight:600,whiteSpace:"nowrap"}}>{e.name}</td>
                  <td style={{padding:"9px 13px",color:"#64748b",fontSize:11}}>{e.department}</td>
                  {WEEK_DATES.map(d=>{
                    const rec=ea.find(a=>a.date===d);
                    const st=rec?.status||"Absent"; const col=AC[st]||"#334155";
                    return(
                      <td key={d} style={{padding:"6px 4px",textAlign:"center"}}>
                        <select value={st} onChange={ev=>{
                          if(rec)setAttendance(as=>as.map(a=>a.id===rec.id?{...a,status:ev.target.value}:a));
                          else setAttendance(as=>[...as,{id:uid(),employeeId:e.id,date:d,status:ev.target.value,checkIn:"",checkOut:""}]);
                        }} style={{background:col+"22",border:`1px solid ${col}44`,borderRadius:5,color:col,fontSize:10,fontWeight:700,cursor:"pointer",padding:"3px 3px",width:88}}>
                          {ATT_STATUS.map(s=><option key={s} value={s} style={{background:"#1e293b",color:"#e2e8f0"}}>{s}</option>)}
                        </select>
                      </td>
                    );
                  })}
                  <td style={{padding:"9px 9px",textAlign:"center"}}><span style={{color:rate>=80?"#4ade80":rate>=60?"#facc15":"#f87171",fontWeight:700,fontSize:12}}>{rate}%</span></td>
                </tr>
              );
            })}</tbody>
          </table>
        </Card>
      )}
      {tab==="leave"&&(
        <div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:12}}>
            {lvBal.map(lb=>{const rem=lb.total-lb.used;const pct=Math.round(lb.used/lb.total*100);return(
              <Card key={lb.type} style={{padding:16}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}><span style={{color:"#e2e8f0",fontSize:13,fontWeight:600}}>{lb.type} Leave</span><span style={{color:"#64748b",fontSize:11}}>{rem}/{lb.total} left</span></div>
                <div style={{background:"#1e293b",borderRadius:6,height:7,overflow:"hidden",marginBottom:5}}><div style={{width:`${pct}%`,height:"100%",background:rem>5?"#4ade80":rem>2?"#facc15":"#f87171",borderRadius:6}}/></div>
                <div style={{fontSize:10,color:"#475569"}}>{lb.used} days used</div>
              </Card>
            );})}
          </div>
          <Card style={{padding:0,overflow:"hidden"}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
              <thead><tr style={{background:"#1e293b"}}>{["Employee","Type","From","To","Days","Reason","Status","Applied",""].map(h=><th key={h} style={{padding:"9px 12px",textAlign:"left",color:"#475569",fontWeight:700,fontSize:10,textTransform:"uppercase",letterSpacing:"0.06em"}}>{h}</th>)}</tr></thead>
              <tbody>{leaves.map((l,i)=>{const emp=employees.find(e=>e.id===l.employeeId);return(
                <tr key={l.id} style={{borderTop:"1px solid #1e293b",background:i%2===0?"transparent":"#0d1520"}}>
                  <td style={{padding:"8px 12px",color:"#f1f5f9",fontWeight:500}}>{emp?.name||"—"}</td>
                  <td style={{padding:"8px 12px",color:"#94a3b8"}}>{l.leaveType}</td>
                  <td style={{padding:"8px 12px",color:"#64748b"}}>{l.startDate}</td>
                  <td style={{padding:"8px 12px",color:"#64748b"}}>{l.endDate}</td>
                  <td style={{padding:"8px 12px",color:"#94a3b8",textAlign:"center"}}>{l.days}</td>
                  <td style={{padding:"8px 12px",color:"#64748b",maxWidth:140,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{l.reason}</td>
                  <td style={{padding:"8px 12px"}}><Bdg label={l.status} color={LSC[l.status]||"#64748b"} sm/></td>
                  <td style={{padding:"8px 12px",color:"#475569"}}>{l.appliedOn}</td>
                  <td style={{padding:"8px 12px"}}>
                    <div style={{display:"flex",gap:4}}>
                      {l.status==="Pending"&&<>
                        <button onClick={()=>setLeaves(ls=>ls.map(x=>x.id===l.id?{...x,status:"Approved"}:x))} style={{padding:"3px 7px",background:"#14532d",border:"none",borderRadius:5,color:"#4ade80",cursor:"pointer",fontSize:10}}>✓</button>
                        <button onClick={()=>setLeaves(ls=>ls.map(x=>x.id===l.id?{...x,status:"Rejected"}:x))} style={{padding:"3px 7px",background:"#3d1a1a",border:"none",borderRadius:5,color:"#f87171",cursor:"pointer",fontSize:10}}>✕</button>
                      </>}
                      <button onClick={()=>{setForm(l);setModal("leave");}} style={{padding:"3px 7px",background:"#1e293b",border:"none",borderRadius:5,color:"#94a3b8",cursor:"pointer",fontSize:10}}>Edit</button>
                    </div>
                  </td>
                </tr>
              );})}
              </tbody>
            </table>
          </Card>
        </div>
      )}
      {tab==="employees"&&(
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:12}}>
          {employees.map(e=>(
            <Card key={e.id} style={{cursor:"pointer"}} onClick={()=>{setForm(e);setModal("emp");}}>
              <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:10}}>
                <div style={{width:36,height:36,background:"#1e293b",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,color:"#a78bfa"}}>{e.name.split(" ").map(n=>n[0]).join("").slice(0,2)}</div>
                <Bdg label={e.status} color={e.status==="Active"?"#4ade80":"#f87171"} sm/>
              </div>
              <div style={{fontWeight:700,color:"#f1f5f9",fontSize:14,marginBottom:2}}>{e.name}</div>
              <div style={{color:"#64748b",fontSize:12,marginBottom:6}}>{e.role}</div>
              <Bdg label={e.department} color="#475569" sm/>
              <div style={{color:"#334155",fontSize:10,marginTop:8}}>Joined {e.joinDate}</div>
            </Card>
          ))}
        </div>
      )}
      {tab==="summary"&&(
        <div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:12}}>
            <Stat label="Total Employees" val={employees.length} color="#06b6d4"/>
            <Stat label="Active Today" val={attendance.filter(a=>a.date==="2026-06-08"&&(a.status==="Present"||a.status==="Work From Home")).length} color="#4ade80"/>
            <Stat label="On Leave Today" val={attendance.filter(a=>a.date==="2026-06-08"&&a.status==="On Leave").length} color="#a78bfa"/>
            <Stat label="Pending Leaves" val={leaves.filter(l=>l.status==="Pending").length} color="#facc15"/>
          </div>
          <Card>
            <ST>Weekly Attendance Summary — Jun 2–8</ST>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
              <thead><tr style={{background:"#1e293b"}}>{["Employee","Dept","Present","Absent","Late","On Leave","Rate"].map(h=><th key={h} style={{padding:"9px 12px",textAlign:"left",color:"#475569",fontWeight:700,fontSize:10,textTransform:"uppercase",letterSpacing:"0.06em"}}>{h}</th>)}</tr></thead>
              <tbody>{sumStats.map((e,i)=>(
                <tr key={e.id} style={{borderTop:"1px solid #1e293b",background:i%2===0?"transparent":"#0d1520"}}>
                  <td style={{padding:"8px 12px",color:"#f1f5f9",fontWeight:500}}>{e.name}</td>
                  <td style={{padding:"8px 12px",color:"#64748b",fontSize:11}}>{e.department}</td>
                  <td style={{padding:"8px 12px",color:"#4ade80",fontWeight:700}}>{e.present}</td>
                  <td style={{padding:"8px 12px",color:"#f87171"}}>{e.absent}</td>
                  <td style={{padding:"8px 12px",color:"#fb923c"}}>{e.late}</td>
                  <td style={{padding:"8px 12px",color:"#a78bfa"}}>{e.leave}</td>
                  <td style={{padding:"8px 12px"}}><span style={{color:e.rate>=80?"#4ade80":e.rate>=60?"#facc15":"#f87171",fontWeight:700}}>{e.rate}%</span></td>
                </tr>
              ))}</tbody>
            </table>
          </Card>
        </div>
      )}
      {modal==="leave"&&(
        <Mdl title={form.id?"Edit Leave":"Request Leave"} onClose={()=>setModal(null)}>
          <Fld label="Employee"><select value={form.employeeId} onChange={e=>sf("employeeId",e.target.value)} style={S}>{employees.map(e=><option key={e.id} value={e.id}>{e.name}</option>)}</select></Fld>
          <Fld label="Leave Type"><select value={form.leaveType||"Annual"} onChange={e=>sf("leaveType",e.target.value)} style={S}>{LEAVE_TYPES.map(t=><option key={t}>{t}</option>)}</select></Fld>
          {[["Start Date","startDate","date"],["End Date","endDate","date"]].map(([l,k,t])=><Fld key={k} label={l}><input type={t} value={form[k]||""} onChange={e=>sf(k,e.target.value)} style={I}/></Fld>)}
          <Fld label="Days"><input type="number" min={1} value={form.days||1} onChange={e=>sf("days",parseInt(e.target.value)||1)} style={I}/></Fld>
          <Fld label="Reason"><textarea value={form.reason||""} onChange={e=>sf("reason",e.target.value)} rows={2} style={{...I,resize:"vertical"}}/></Fld>
          <Fld label="Status"><select value={form.status||"Pending"} onChange={e=>sf("status",e.target.value)} style={S}>{LEAVE_STATUS.map(s=><option key={s}>{s}</option>)}</select></Fld>
          <BtnRow onCancel={()=>setModal(null)} onSave={saveLv} saveColor="#0891b2"/>
        </Mdl>
      )}
      {modal==="emp"&&(
        <Mdl title={form.id?"Edit Employee":"Add Employee"} onClose={()=>setModal(null)}>
          {[["Full Name","name","text"],["Role / Title","role","text"],["Email","email","email"],["Join Date","joinDate","date"]].map(([l,k,t])=><Fld key={k} label={l}><input type={t} value={form[k]||""} onChange={e=>sf(k,e.target.value)} style={I}/></Fld>)}
          <Fld label="Department"><select value={form.department||"Marketing"} onChange={e=>sf("department",e.target.value)} style={S}>{DEPARTMENTS.map(d=><option key={d}>{d}</option>)}</select></Fld>
          <Fld label="Status"><select value={form.status||"Active"} onChange={e=>sf("status",e.target.value)} style={S}><option>Active</option><option>On Leave</option><option>Inactive</option></select></Fld>
          <BtnRow onCancel={()=>setModal(null)} onSave={saveEm} saveColor="#0891b2"/>
        </Mdl>
      )}
    </div>
  );
}

// ─── CLIENTS ─────────────────────────────────────────────────────────────────
function ClientsView({clients,setClients,tasks}) {
  const [modal,setModal]=useState(null);const [sel,setSel]=useState(null);const [form,setForm]=useState({});
  const [fs,setFs]=useState("all");const [fg,setFg]=useState("all");
  const sf=(k,v)=>setForm(f=>({...f,[k]:v}));
  const empty={id:null,name:"",segment:"Brands/Retailers",stage:"onboarding",priority:"🟡 Medium",budget:"",pm:"",notes:"",productionType:"CMT",created:new Date().toISOString().slice(0,10),notionId:null};
  const save=()=>{if(form.id)setClients(cs=>cs.map(c=>c.id===form.id?form:c));else setClients(cs=>[...cs,{...form,id:uid()}]);setModal(null);};
  const del=id=>{if(confirm("Remove?"))setClients(cs=>cs.filter(c=>c.id!==id));setModal(null);setSel(null);};
  const filt=clients.filter(c=>fs==="all"||c.stage===fs).filter(c=>fg==="all"||c.segment===fg);
  return (
    <div>
      <div style={{display:"flex",gap:8,marginBottom:14,flexWrap:"wrap",alignItems:"center"}}>
        <select value={fs} onChange={e=>setFs(e.target.value)} style={{...S,width:"auto"}}><option value="all">All Stages</option>{WORKFLOW_STAGES.map(s=><option key={s.id} value={s.id}>{s.label}</option>)}</select>
        <select value={fg} onChange={e=>setFg(e.target.value)} style={{...S,width:"auto"}}><option value="all">All Segments</option>{CLIENT_SEGMENTS.map(s=><option key={s} value={s}>{s}</option>)}</select>
        <button onClick={()=>{setForm(empty);setModal("form");}} style={{marginLeft:"auto",padding:"7px 15px",background:"#2563eb",border:"none",borderRadius:8,color:"#fff",cursor:"pointer",fontWeight:700,fontSize:13}}>+ New Client</button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(255px,1fr))",gap:11}}>
        {filt.map(c=>{const s=stageOf(c.stage);const open=tasks.filter(t=>t.clientId===c.id&&t.status!=="Done").length;return(
          <Card key={c.id} style={{cursor:"pointer"}} onClick={()=>{setSel(c);setModal("detail");}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}><div style={{fontWeight:700,color:"#f1f5f9",fontSize:14}}>{c.name}</div><Bdg label={s.icon+" "+s.label} color={s.color} sm/></div>
            <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:6}}><Bdg label={c.segment} color="#64748b" sm/><Bdg label={c.priority} color={c.priority?.includes("High")?"#f87171":c.priority?.includes("Medium")?"#facc15":"#4ade80"} sm/></div>
            <div style={{display:"flex",justifyContent:"space-between",color:"#475569",fontSize:11}}><span>PM: {c.pm||"—"}</span><span>{c.budget}</span>{open>0&&<span style={{color:"#facc15"}}>{open} tasks</span>}</div>
          </Card>
        );})}
      </div>
      {modal==="form"&&<Mdl title={form.id?"Edit Client":"New Client"} onClose={()=>setModal(null)}>
        {[["Client Name","name","text"],["Budget","budget","text"],["PM","pm","text"]].map(([l,k,t])=><Fld key={k} label={l}><input type={t} value={form[k]||""} onChange={e=>sf(k,e.target.value)} style={I}/></Fld>)}
        {[["Segment","segment",CLIENT_SEGMENTS],["Stage","stage",WORKFLOW_STAGES.map(s=>s.id)],["Priority","priority",PRIORITIES],["Type","productionType",PRODUCTION_TYPES]].map(([l,k,opts])=>(
          <Fld key={k} label={l}><select value={form[k]||opts[0]} onChange={e=>sf(k,e.target.value)} style={S}>{opts.map(o=><option key={o} value={o}>{WORKFLOW_STAGES.find(s=>s.id===o)?.label||o}</option>)}</select></Fld>
        ))}
        <Fld label="Notes"><textarea value={form.notes||""} onChange={e=>sf("notes",e.target.value)} rows={2} style={{...I,resize:"vertical"}}/></Fld>
        <BtnRow onCancel={()=>setModal(null)} onSave={save}/>
      </Mdl>}
      {modal==="detail"&&sel&&<Mdl title={sel.name} onClose={()=>{setModal(null);setSel(null);}}>
        <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:12}}><Bdg label={stageOf(sel.stage).icon+" "+stageOf(sel.stage).label} color={stageOf(sel.stage).color}/><Bdg label={sel.segment} color="#64748b"/><Bdg label={sel.productionType} color="#60a5fa"/></div>
        <div style={{fontSize:10,color:"#475569",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:8}}>Move Stage</div>
        <div style={{display:"flex",gap:4,flexWrap:"wrap",marginBottom:10}}>
          {WORKFLOW_STAGES.map(s=><button key={s.id} onClick={()=>{setClients(cs=>cs.map(c=>c.id===sel.id?{...c,stage:s.id}:c));setSel(p=>({...p,stage:s.id}));}} style={{padding:"3px 8px",background:sel.stage===s.id?s.color+"33":"#1e293b",border:`1px solid ${sel.stage===s.id?s.color:"#334155"}`,borderRadius:6,color:sel.stage===s.id?s.color:"#64748b",cursor:"pointer",fontSize:10}}>{s.icon} {s.label}</button>)}
        </div>
        <BtnRow onCancel={()=>{setModal(null);setSel(null);}} onSave={()=>{setForm(sel);setModal("form");}} onDelete={()=>del(sel.id)}/>
      </Mdl>}
    </div>
  );
}

// ─── PLM ─────────────────────────────────────────────────────────────────────
function PLMView({products,setProducts,clients}) {
  const [modal,setModal]=useState(null);const [form,setForm]=useState({});const [fc,setFc]=useState("all");
  const sf=(k,v)=>setForm(f=>({...f,[k]:v}));
  const empty={clientId:clients[0]?.id||"c1",name:"",sku:"",category:"Tops",season:"SS26",stage:"rd",priority:"🟡 Medium",dueDate:"",productionProgress:0};
  const save=()=>{if(form.id)setProducts(ps=>ps.map(p=>p.id===form.id?form:p));else setProducts(ps=>[...ps,{...form,id:uid()}]);setModal(null);};
  const del=id=>{if(confirm("Remove?"))setProducts(ps=>ps.filter(p=>p.id!==id));setModal(null);};
  const filt=fc==="all"?products:products.filter(p=>p.clientId===fc);
  return (
    <div>
      <div style={{display:"flex",gap:8,marginBottom:14,alignItems:"center"}}>
        <select value={fc} onChange={e=>setFc(e.target.value)} style={{...S,width:"auto"}}><option value="all">All Clients</option>{clients.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select>
        <button onClick={()=>{setForm(empty);setModal("form");}} style={{marginLeft:"auto",padding:"7px 15px",background:"#7c3aed",border:"none",borderRadius:8,color:"#fff",cursor:"pointer",fontWeight:700,fontSize:13}}>+ New Product</button>
      </div>
      <div style={{display:"flex",gap:11,overflowX:"auto",paddingBottom:12}}>
        {PLM_STAGES.map(stage=>{const cols=filt.filter(p=>p.stage===stage.id);return(
          <div key={stage.id} style={{minWidth:185,flex:"0 0 185px"}}>
            <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:9}}>
              <div style={{width:7,height:7,borderRadius:"50%",background:stage.color}}/><span style={{color:"#cbd5e1",fontSize:11,fontWeight:700}}>{stage.label}</span>
              <span style={{marginLeft:"auto",background:"#1e293b",borderRadius:10,padding:"1px 7px",fontSize:10,color:"#64748b"}}>{cols.length}</span>
            </div>
            {cols.map(p=>{const cl=clients.find(c=>c.id===p.clientId);const pct=p.productionProgress?Math.round(p.productionProgress/PRODUCTION_STEPS.length*100):0;return(
              <div key={p.id} style={{background:"#111827",border:"1px solid #1f2937",borderLeft:`3px solid ${stage.color}`,borderRadius:10,padding:11,marginBottom:7,cursor:"pointer"}} onClick={()=>{setForm(p);setModal("form");}}>
                <div style={{fontWeight:700,color:"#f1f5f9",fontSize:13}}>{p.name}</div>
                <div style={{color:"#475569",fontSize:10,margin:"3px 0 4px"}}>{p.sku} · {p.season}</div>
                {cl&&<div style={{fontSize:10,color:"#64748b"}}>{cl.name}</div>}
                {pct>0&&<div style={{background:"#1e293b",borderRadius:4,height:3,overflow:"hidden",marginTop:5}}><div style={{width:`${pct}%`,height:"100%",background:stage.color}}/></div>}
              </div>
            );})}
          </div>
        );})}
      </div>
      {modal==="form"&&<Mdl title={form.id?"Edit Product":"New Product"} onClose={()=>setModal(null)}>
        <Fld label="Client"><select value={form.clientId} onChange={e=>sf("clientId",e.target.value)} style={S}>{clients.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></Fld>
        {[["Name","name","text"],["SKU","sku","text"],["Season","season","text"],["Due Date","dueDate","date"]].map(([l,k,t])=><Fld key={k} label={l}><input type={t} value={form[k]||""} onChange={e=>sf(k,e.target.value)} style={I}/></Fld>)}
        <Fld label="PLM Stage"><select value={form.stage||"rd"} onChange={e=>sf("stage",e.target.value)} style={S}>{PLM_STAGES.map(s=><option key={s.id} value={s.id}>{s.label}</option>)}</select></Fld>
        {form.stage==="production"&&<Fld label={`Step: ${PRODUCTION_STEPS[(form.productionProgress||0)-1]||"Not started"}`}><input type="range" min={0} max={PRODUCTION_STEPS.length} value={form.productionProgress||0} onChange={e=>sf("productionProgress",parseInt(e.target.value))} style={{width:"100%"}}/></Fld>}
        <BtnRow onCancel={()=>setModal(null)} onSave={save} onDelete={form.id?()=>del(form.id):null} saveColor="#7c3aed"/>
      </Mdl>}
    </div>
  );
}

// ─── TASKS ────────────────────────────────────────────────────────────────────
function TasksView({tasks,setTasks,clients}) {
  const [modal,setModal]=useState(null);const [form,setForm]=useState({});const [fs,setFs]=useState("all");const [fa,setFa]=useState("all");
  const sf=(k,v)=>setForm(f=>({...f,[k]:v}));
  const empty={clientId:clients[0]?.id||"c1",title:"",status:"To Do",assignee:"",due:"",priority:"🟡 Medium",stage:"onboarding",delayDays:0,delayReason:""};
  const save=()=>{if(form.id)setTasks(ts=>ts.map(t=>t.id===form.id?form:t));else setTasks(ts=>[...ts,{...form,id:uid()}]);setModal(null);};
  const del=id=>{if(confirm("Delete?"))setTasks(ts=>ts.filter(t=>t.id!==id));setModal(null);};
  const assignees=[...new Set(tasks.map(t=>t.assignee).filter(Boolean))];
  const filt=tasks.filter(t=>fs==="all"||t.status===fs).filter(t=>fa==="all"||t.assignee===fa);
  return (
    <div>
      <div style={{display:"flex",gap:8,marginBottom:14,flexWrap:"wrap",alignItems:"center"}}>
        <select value={fs} onChange={e=>setFs(e.target.value)} style={{...S,width:"auto"}}><option value="all">All</option>{TASK_STATUSES.map(s=><option key={s}>{s}</option>)}</select>
        <select value={fa} onChange={e=>setFa(e.target.value)} style={{...S,width:"auto"}}><option value="all">All Assignees</option>{assignees.map(a=><option key={a}>{a}</option>)}</select>
        <button onClick={()=>{setForm(empty);setModal("form");}} style={{marginLeft:"auto",padding:"7px 15px",background:"#0891b2",border:"none",borderRadius:8,color:"#fff",cursor:"pointer",fontWeight:700,fontSize:13}}>+ New Task</button>
      </div>
      <Card style={{padding:0,overflow:"hidden"}}>
        <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
          <thead><tr style={{background:"#1e293b"}}>{["Task","Client","Assignee","Status","Priority","Due","Delay",""].map(h=><th key={h} style={{padding:"9px 12px",textAlign:"left",color:"#475569",fontWeight:700,fontSize:10,textTransform:"uppercase",letterSpacing:"0.06em"}}>{h}</th>)}</tr></thead>
          <tbody>{filt.map((t,i)=>{const cl=clients.find(c=>c.id===t.clientId);return(
            <tr key={t.id} style={{borderTop:"1px solid #1e293b",background:i%2===0?"transparent":"#0d1520"}}>
              <td style={{padding:"8px 12px",color:"#e2e8f0",fontWeight:500,maxWidth:200}}>{t.title}</td>
              <td style={{padding:"8px 12px",color:"#64748b"}}>{cl?.name||"—"}</td>
              <td style={{padding:"8px 12px",color:"#94a3b8"}}>{t.assignee}</td>
              <td style={{padding:"8px 12px"}}><Bdg label={t.status} color={TSC[t.status]} sm/></td>
              <td style={{padding:"8px 12px",fontSize:12}}>{t.priority}</td>
              <td style={{padding:"8px 12px",color:"#64748b"}}>{t.due||"—"}</td>
              <td style={{padding:"8px 12px"}}>{t.delayDays>0?<span style={{color:"#fb923c",fontSize:11}} title={t.delayReason}>+{t.delayDays}d</span>:<span style={{color:"#1e293b"}}>—</span>}</td>
              <td style={{padding:"8px 12px"}}>
                <div style={{display:"flex",gap:4}}>
                  {t.status!=="Done"&&<button onClick={()=>setTasks(ts=>ts.map(x=>x.id===t.id?{...x,status:"Done"}:x))} style={{padding:"3px 7px",background:"#14532d",border:"none",borderRadius:5,color:"#4ade80",cursor:"pointer",fontSize:10}}>✓</button>}
                  <button onClick={()=>{setForm(t);setModal("form");}} style={{padding:"3px 7px",background:"#1e293b",border:"none",borderRadius:5,color:"#94a3b8",cursor:"pointer",fontSize:10}}>Edit</button>
                </div>
              </td>
            </tr>
          );})}
          </tbody>
        </table>
        {filt.length===0&&<div style={{padding:28,textAlign:"center",color:"#475569"}}>No tasks.</div>}
      </Card>
      {modal==="form"&&<Mdl title={form.id?"Edit Task":"New Task"} onClose={()=>setModal(null)}>
        <Fld label="Client"><select value={form.clientId} onChange={e=>sf("clientId",e.target.value)} style={S}>{clients.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></Fld>
        <Fld label="Task Title"><input value={form.title||""} onChange={e=>sf("title",e.target.value)} style={I}/></Fld>
        <Fld label="Assignee"><input value={form.assignee||""} onChange={e=>sf("assignee",e.target.value)} style={I}/></Fld>
        <Fld label="Due Date"><input type="date" value={form.due||""} onChange={e=>sf("due",e.target.value)} style={I}/></Fld>
        {[["Status","status",TASK_STATUSES],["Priority","priority",PRIORITIES]].map(([l,k,opts])=><Fld key={k} label={l}><select value={form[k]||opts[0]} onChange={e=>sf(k,e.target.value)} style={S}>{opts.map(o=><option key={o}>{o}</option>)}</select></Fld>)}
        <Fld label="Delay (days)"><input type="number" min={0} value={form.delayDays||0} onChange={e=>sf("delayDays",parseInt(e.target.value)||0)} style={I}/></Fld>
        {form.delayDays>0&&<Fld label="Delay Reason"><input value={form.delayReason||""} onChange={e=>sf("delayReason",e.target.value)} style={I}/></Fld>}
        <BtnRow onCancel={()=>setModal(null)} onSave={save} onDelete={form.id?()=>del(form.id):null} saveColor="#0891b2"/>
      </Mdl>}
    </div>
  );
}

// ─── PRODUCTION ───────────────────────────────────────────────────────────────
function ProductionView({products,clients}) {
  const inP=products.filter(p=>p.stage==="production");
  return (
    <div>
      <Card style={{marginBottom:14}}>
        <ST>14-Step Production Pipeline</ST>
        <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>{PRODUCTION_STEPS.map((step,i)=><div key={step} style={{background:"#1e293b",borderRadius:7,padding:"5px 10px",fontSize:11,color:"#64748b"}}><span style={{color:"#334155",marginRight:4}}>{i+1}.</span>{step}</div>)}</div>
      </Card>
      {inP.length===0?<Card><div style={{color:"#475569",textAlign:"center",padding:24}}>No products in Production Team stage.</div></Card>
      :inP.map(p=>{
        const cl=clients.find(c=>c.id===p.clientId);
        const pct=Math.round((p.productionProgress||0)/PRODUCTION_STEPS.length*100);
        return(
          <Card key={p.id} style={{marginBottom:11}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
              <div><div style={{fontWeight:700,color:"#f1f5f9",fontSize:14}}>{p.name}</div><div style={{color:"#475569",fontSize:11,marginTop:2}}>{p.sku} · {cl?.name} · {p.season}</div></div>
              <Bdg label={`${pct}% complete`} color="#4ade80"/>
            </div>
            <div style={{background:"#1e293b",borderRadius:6,height:8,overflow:"hidden",marginBottom:10}}><div style={{width:`${pct}%`,height:"100%",background:"linear-gradient(90deg,#4ade80,#06b6d4)",borderRadius:6}}/></div>
            <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
              {PRODUCTION_STEPS.map((step,i)=>(
                <div key={step} style={{padding:"3px 8px",borderRadius:5,fontSize:10,fontWeight:600,
                  background:i<(p.productionProgress||0)?"#14532d":i===(p.productionProgress||0)?"#1e3a2f":"#1e293b",
                  color:i<(p.productionProgress||0)?"#4ade80":i===(p.productionProgress||0)?"#86efac":"#334155",
                  border:i===(p.productionProgress||0)?"1px solid #4ade80":"1px solid transparent"}}>
                  {i<(p.productionProgress||0)?"✓":`${i+1}.`} {step}
                </div>
              ))}
            </div>
          </Card>
        );
      })}
    </div>
  );
}


// ─── NAV STRUCTURE ────────────────────────────────────────────────────────────
// Two-level nav: dept group → pages within that dept
const NAV = [
  {
    id:"overview", label:"Overview", icon:"📊", color:"#06b6d4",
    pages:[
      {id:"dashboard", label:"Main Dashboard", icon:"📊"},
      {id:"clients",   label:"Clients",        icon:"👤"},
      {id:"tasks",     label:"Tasks",          icon:"✅"},
    ]
  },
  {
    id:"sales_dept", label:"Sales", icon:"📈", color:"#4ade80",
    pages:[
      {id:"sales_dash",  label:"Sales Dashboard", icon:"📊"},
      {id:"sales",       label:"Pipeline & CRM",  icon:"🗂"},
    ]
  },
  {
    id:"marketing_dept", label:"Marketing", icon:"📣", color:"#f472b6",
    pages:[
      {id:"marketing_dash", label:"Marketing Dashboard", icon:"📊"},
      {id:"marketing",      label:"Content & Calendar",  icon:"📅"},
    ]
  },
  {
    id:"sampling_dept", label:"Sampling", icon:"👕", color:"#fb923c",
    pages:[
      {id:"sampling_dash", label:"Sampling Dashboard", icon:"📊"},
    ]
  },
  {
    id:"plm_dept", label:"PLM", icon:"🧵", color:"#a78bfa",
    pages:[
      {id:"plm_dash",   label:"PLM Dashboard",  icon:"📊"},
      {id:"plm",        label:"Product Kanban", icon:"🗂"},
      {id:"production", label:"Production",     icon:"🏭"},
    ]
  },
  {
    id:"hr_dept", label:"HR", icon:"🧑‍💼", color:"#60a5fa",
    pages:[
      {id:"hr_dash", label:"HR Dashboard", icon:"📊"},
      {id:"hr",      label:"Attendance & Leave", icon:"📋"},
    ]
  },
  {
    id:"accounting_dept", label:"Accounting", icon:"💰", color:"#facc15",
    pages:[
      {id:"accounting_dash", label:"Accounting Dashboard", icon:"📊"},
    ]
  },
];
// flat lookup
const ALL_PAGES = NAV.flatMap(d => d.pages.map(p => ({...p, dept:d.id, deptLabel:d.label, deptColor:d.color})));
const pageOf = id => ALL_PAGES.find(p => p.id === id) || ALL_PAGES[0];
const deptOf = id => NAV.find(d => d.pages.some(p => p.id === id)) || NAV[0];

// ─── DEPT DASHBOARDS ──────────────────────────────────────────────────────────

function SalesDash({leads, tasks, clients}) {
  const open   = leads.filter(l=>l.outcome==="Open");
  const won    = leads.filter(l=>l.outcome==="Won");
  const lost   = leads.filter(l=>l.outcome==="Lost");
  const pv     = open.reduce((s,l)=>s+parseFloat(l.value.replace(/[$,]/g,"")||0),0);
  const wonVal = won.reduce((s,l)=>s+parseFloat(l.value.replace(/[$,]/g,"")||0),0);
  const salTasks = tasks.filter(t=>t.stage==="awareness"||t.stage==="qualification"||t.stage==="demo"||t.stage==="proposal"||t.stage==="negotiation"||t.assignee==="Ali"||t.assignee==="Sara");

  return (
    <div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))",gap:10,marginBottom:16}}>
        <Stat label="Open Pipeline"  val={`$${(pv/1000).toFixed(1)}k`}           color="#4ade80"/>
        <Stat label="Won Value"      val={`$${(wonVal/1000).toFixed(1)}k`}        color="#86efac"/>
        <Stat label="Open Leads"     val={open.length}                            color="#06b6d4"/>
        <Stat label="Won Deals"      val={won.length}                             color="#4ade80"/>
        <Stat label="Lost Deals"     val={lost.length}                            color="#f87171"/>
        <Stat label="Win Rate"       val={leads.length?`${Math.round(won.length/leads.length*100)}%`:"—"} color="#a78bfa"/>
        <Stat label="Hot Leads"      val={open.filter(l=>l.priority==="🔴 High").length} color="#fb923c"/>
        <Stat label="Research Pending" val={leads.filter(l=>!l.researchDone).length}    color="#facc15"/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
        <Card>
          <ST>Funnel Breakdown</ST>
          {SALES_STAGES.map(s=>{
            const n=leads.filter(l=>l.stage===s.id&&l.outcome==="Open").length;
            const v=leads.filter(l=>l.stage===s.id&&l.outcome==="Open").reduce((a,l)=>a+parseFloat(l.value.replace(/[$,]/g,"")||0),0);
            return(
              <div key={s.id} style={{display:"flex",alignItems:"center",gap:8,marginBottom:7}}>
                <span style={{fontSize:13}}>{s.icon}</span>
                <div style={{flex:1,background:"#1e293b",borderRadius:4,height:6,overflow:"hidden"}}>
                  <div style={{width:`${Math.min(n*22,100)}%`,height:"100%",background:s.color,borderRadius:4}}/>
                </div>
                <span style={{fontSize:11,color:s.color,width:14,textAlign:"right",fontFamily:"monospace",fontWeight:700}}>{n}</span>
                <span style={{fontSize:10,color:"#475569",width:95}}>{s.label}</span>
                {v>0&&<span style={{fontSize:10,color:"#334155",width:48,textAlign:"right"}}>${(v/1000).toFixed(1)}k</span>}
              </div>
            );
          })}
        </Card>
        <Card>
          <ST>Pipeline by Segment</ST>
          {SALES_SEGS.map(seg=>{
            const sl=leads.filter(l=>l.segment===seg&&l.outcome==="Open");
            const sv=sl.reduce((a,l)=>a+parseFloat(l.value.replace(/[$,]/g,"")||0),0);
            if(sl.length===0) return null;
            return(
              <div key={seg} style={{display:"flex",alignItems:"center",gap:8,marginBottom:7}}>
                <span style={{color:"#94a3b8",fontSize:12,flex:1}}>{seg}</span>
                <Bdg label={sl.length+" leads"} color="#475569" sm/>
                {sv>0&&<Bdg label={`$${(sv/1000).toFixed(1)}k`} color="#4ade80" sm/>}
              </div>
            );
          })}
        </Card>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Card>
          <ST>Hot Leads 🔴</ST>
          {open.filter(l=>l.priority==="🔴 High").map(l=>{const s=salesSt(l.stage);return(
            <div key={l.id} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:"1px solid #1e293b"}}>
              <div style={{flex:1}}>
                <div style={{color:"#f1f5f9",fontSize:13,fontWeight:600}}>{l.company}</div>
                <div style={{color:"#64748b",fontSize:11}}>{l.contact} · Day {l.dayInStage} in {s.label}</div>
              </div>
              <Bdg label={l.value} color="#4ade80" sm/>
              {!l.researchDone&&<Bdg label="⚠ Research" color="#fb923c" sm/>}
            </div>
          )})}
          {open.filter(l=>l.priority==="🔴 High").length===0&&<div style={{color:"#475569",fontSize:13}}>No hot leads.</div>}
        </Card>
        <Card>
          <ST>KPI Targets</ST>
          {[["Leads/wk per rep","25–35","#06b6d4"],["Email open rate",">40%","#4ade80"],["Email reply rate",">8%","#a78bfa"],["ICP-qualified",">60%","#facc15"],["Lead→Discovery",">15%","#f472b6"],["Win rate",">25%","#86efac"]].map(([l,v,c])=>(
            <div key={l} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"5px 0",borderBottom:"1px solid #1e293b"}}>
              <span style={{color:"#94a3b8",fontSize:12}}>{l}</span>
              <span style={{color:c,fontWeight:700,fontSize:13}}>{v}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function MarketingDash({content, tasks}) {
  const byPlatform = PLATFORMS.map(p=>({p, total:content.filter(c=>c.platform===p).length, live:content.filter(c=>c.platform===p&&c.status==="Live").length}));
  const upcoming   = content.filter(c=>c.scheduledDate>="2026-06-08"&&c.status!=="Live").sort((a,b)=>a.scheduledDate.localeCompare(b.scheduledDate)).slice(0,6);
  const needsApproval = content.filter(c=>c.status==="Review"||(c.pageType==="CEO Personal Brand"&&c.status!=="Live"&&c.status!=="Approved"));

  return (
    <div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(145px,1fr))",gap:10,marginBottom:16}}>
        <Stat label="Total Content"   val={content.length}                               color="#7c3aed"/>
        <Stat label="Live"            val={content.filter(c=>c.status==="Live").length}   color="#4ade80"/>
        <Stat label="Scheduled"       val={content.filter(c=>c.status==="Scheduled").length} color="#a78bfa"/>
        <Stat label="Needs Review"    val={content.filter(c=>c.status==="Review").length} color="#facc15"/>
        <Stat label="Track A"         val={content.filter(c=>c.track==="A").length}       color="#f472b6"/>
        <Stat label="Track B"         val={content.filter(c=>c.track==="B").length}       color="#fb923c"/>
        <Stat label="CEO Approval ⚠" val={content.filter(c=>c.pageType==="CEO Personal Brand"&&!["Live","Approved"].includes(c.status)).length} color="#f87171"/>
        <Stat label="Boosted"         val={content.filter(c=>c.boosted).length}           color="#60a5fa"/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
        <Card>
          <ST>Platform Performance</ST>
          {byPlatform.map(({p,total,live})=>{
            const pct=total>0?Math.round(live/total*100):0;
            return(
              <div key={p} style={{marginBottom:10}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                  <span style={{color:"#e2e8f0",fontSize:12}}>{p}</span>
                  <span style={{color:"#64748b",fontSize:11}}>{live} live / {total} total</span>
                </div>
                <div style={{background:"#1e293b",borderRadius:4,height:5,overflow:"hidden"}}>
                  <div style={{width:`${pct}%`,height:"100%",background:PCOL[p]||"#64748b",borderRadius:4}}/>
                </div>
              </div>
            );
          })}
        </Card>
        <Card>
          <ST>Monthly KPI Snapshot</ST>
          {[{l:"Reach Target",t:"50,000",c:"31,200",col:"#06b6d4",pct:62},{l:"Follower Growth",t:"+500",c:"+287",col:"#4ade80",pct:57},{l:"Engagement Rate",t:"4.5%",c:"3.2%",col:"#facc15",pct:71},{l:"Conversions",t:"80",c:"44",col:"#f472b6",pct:55}].map(k=>(
            <div key={k.l} style={{marginBottom:10}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                <span style={{color:"#94a3b8",fontSize:12}}>{k.l}</span>
                <span style={{color:k.col,fontWeight:700,fontSize:12}}>{k.c} <span style={{color:"#334155",fontWeight:400}}>/ {k.t}</span></span>
              </div>
              <div style={{background:"#1e293b",borderRadius:4,height:4,overflow:"hidden"}}>
                <div style={{width:`${k.pct}%`,height:"100%",background:k.col,borderRadius:4}}/>
              </div>
            </div>
          ))}
        </Card>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Card>
          <ST>📅 Upcoming This Week</ST>
          {upcoming.length===0?<div style={{color:"#475569",fontSize:13}}>Nothing scheduled.</div>:upcoming.map(c=>(
            <div key={c.id} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:"1px solid #1e293b"}}>
              <Bdg label={c.platform} color={PCOL[c.platform]||"#64748b"} sm/>
              <span style={{color:"#e2e8f0",fontSize:12,flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.caption}</span>
              <span style={{color:"#64748b",fontSize:10}}>{c.scheduledDate}</span>
            </div>
          ))}
        </Card>
        <Card>
          <ST>⚠ Needs Approval</ST>
          {needsApproval.length===0?<div style={{color:"#475569",fontSize:13}}>All approved!</div>:needsApproval.map(c=>(
            <div key={c.id} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:"1px solid #1e293b"}}>
              <span style={{color:c.pageType==="CEO Personal Brand"?"#fb923c":"#facc15",fontSize:11}}>{c.pageType==="CEO Personal Brand"?"👤 CEO":"🏢 Co"}</span>
              <span style={{color:"#e2e8f0",fontSize:12,flex:1}}>{c.caption}</span>
              <Bdg label={c.status} color="#facc15" sm/>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function SamplingDash({clients, products, tasks}) {
  const samplingClients = clients.filter(c=>["techpack","sample"].includes(c.stage));
  const sampleTasks     = tasks.filter(t=>t.stage==="techpack"||t.stage==="sample");
  const inTechpack      = clients.filter(c=>c.stage==="techpack");
  const inSampleReview  = clients.filter(c=>c.stage==="sample");
  const blocked         = sampleTasks.filter(t=>t.status==="Blocked");
  const delayed         = sampleTasks.filter(t=>t.delayDays>0&&t.status!=="Done");

  return (
    <div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(145px,1fr))",gap:10,marginBottom:16}}>
        <Stat label="In Tech Pack"   val={inTechpack.length}     color="#f472b6"/>
        <Stat label="In Sample Review" val={inSampleReview.length} color="#fb923c"/>
        <Stat label="Total Sampling" val={samplingClients.length} color="#06b6d4"/>
        <Stat label="Sample Tasks"   val={sampleTasks.length}    color="#a78bfa"/>
        <Stat label="Blocked"        val={blocked.length}        color="#f87171"/>
        <Stat label="Delayed"        val={delayed.length}        color="#facc15"/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
        <Card>
          <ST>📐 In Tech Pack & Sampling</ST>
          {inTechpack.length===0?<div style={{color:"#475569",fontSize:13}}>None in Tech Pack.</div>:inTechpack.map(c=>(
            <div key={c.id} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:"1px solid #1e293b"}}>
              <Bdg label="Tech Pack" color="#f472b6" sm/>
              <div style={{flex:1}}>
                <div style={{color:"#f1f5f9",fontSize:13,fontWeight:600}}>{c.name}</div>
                <div style={{color:"#64748b",fontSize:11}}>{c.segment} · PM: {c.pm}</div>
              </div>
              <Bdg label={c.priority} color={c.priority?.includes("High")?"#f87171":"#facc15"} sm/>
            </div>
          ))}
        </Card>
        <Card>
          <ST>👕 In Sample Review</ST>
          {inSampleReview.length===0?<div style={{color:"#475569",fontSize:13}}>None in Sample Review.</div>:inSampleReview.map(c=>(
            <div key={c.id} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:"1px solid #1e293b"}}>
              <Bdg label="Sample Review" color="#fb923c" sm/>
              <div style={{flex:1}}>
                <div style={{color:"#f1f5f9",fontSize:13,fontWeight:600}}>{c.name}</div>
                <div style={{color:"#64748b",fontSize:11}}>{c.productionType} · {c.segment}</div>
              </div>
              <Bdg label={c.priority} color={c.priority?.includes("High")?"#f87171":"#facc15"} sm/>
            </div>
          ))}
        </Card>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Card>
          <ST>🔴 Blocked Sampling Tasks</ST>
          {blocked.length===0?<div style={{color:"#475569",fontSize:13}}>No blocked tasks.</div>:blocked.map(t=>{
            const cl=clients.find(c=>c.id===t.clientId);
            return(
              <div key={t.id} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:"1px solid #1e293b"}}>
                <Bdg label="Blocked" color="#f87171" sm/>
                <div style={{flex:1}}>
                  <div style={{color:"#e2e8f0",fontSize:12,fontWeight:500}}>{t.title}</div>
                  <div style={{color:"#64748b",fontSize:11}}>{cl?.name} · {t.assignee}</div>
                </div>
                {t.delayReason&&<span style={{color:"#fb923c",fontSize:10,maxWidth:100,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.delayReason}</span>}
              </div>
            );
          })}
        </Card>
        <Card>
          <ST>⏱ Sampling Workflow Steps</ST>
          {[["Brief & R&D Team confirmation","R&D Team"],["Tech pack creation","Production Team"],["Sample request sent","R&D Team"],["Sample received","R&D Team"],["Internal review","QC Team"],["Client sample shared","PM"],["Client feedback received","PM"],["Sample approved / rejected","PM + QC Team"]].map(([step,owner],i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"5px 0",borderBottom:"1px solid #1e293b"}}>
              <span style={{color:"#334155",fontSize:10,width:16,textAlign:"right"}}>{i+1}.</span>
              <span style={{color:"#94a3b8",fontSize:12,flex:1}}>{step}</span>
              <Bdg label={owner} color="#475569" sm/>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function PLMDash({products, clients, tasks}) {
  const byStage = PLM_STAGES.map(s=>({...s,count:products.filter(p=>p.stage===s.id).length}));
  const inProd  = products.filter(p=>p.stage==="production");
  const approved= products.filter(p=>p.stage==="approved");
  const onHold  = products.filter(p=>p.stage==="hold");
  const plmTasks= tasks.filter(t=>["rd","procurement","production","qc","audit"].includes(t.stage));

  return (
    <div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(145px,1fr))",gap:10,marginBottom:16}}>
        <Stat label="Total Products"   val={products.length}   color="#a78bfa"/>
        <Stat label="In Production"    val={inProd.length}     color="#4ade80"/>
        <Stat label="Approved"         val={approved.length}   color="#86efac"/>
        <Stat label="On Hold"          val={onHold.length}     color="#f87171"/>
        <Stat label="PLM Tasks"        val={plmTasks.filter(t=>t.status!=="Done").length} color="#facc15"/>
        <Stat label="Blocked PLM"      val={plmTasks.filter(t=>t.status==="Blocked").length} color="#f87171"/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
        <Card>
          <ST>Stage Distribution</ST>
          {byStage.map(s=>(
            <div key={s.id} style={{display:"flex",alignItems:"center",gap:8,marginBottom:7}}>
              <div style={{width:9,height:9,borderRadius:"50%",background:s.color,flexShrink:0}}/>
              <div style={{flex:1,background:"#1e293b",borderRadius:4,height:6,overflow:"hidden"}}>
                <div style={{width:`${Math.min(s.count*25,100)}%`,height:"100%",background:s.color,borderRadius:4}}/>
              </div>
              <span style={{fontSize:11,color:s.color,width:14,textAlign:"right",fontFamily:"monospace",fontWeight:700}}>{s.count}</span>
              <span style={{fontSize:10,color:"#475569",width:120}}>{s.label}</span>
            </div>
          ))}
        </Card>
        <Card>
          <ST>Production Progress</ST>
          {inProd.length===0?<div style={{color:"#475569",fontSize:13}}>No products in production.</div>:inProd.map(p=>{
            const pct=Math.round((p.productionProgress||0)/PRODUCTION_STEPS.length*100);
            const cl=clients.find(c=>c.id===p.clientId);
            const curStep=PRODUCTION_STEPS[(p.productionProgress||1)-1]||"Not started";
            return(
              <div key={p.id} style={{marginBottom:10}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                  <div>
                    <span style={{color:"#f1f5f9",fontSize:12,fontWeight:600}}>{p.name}</span>
                    <span style={{color:"#64748b",fontSize:11,marginLeft:6}}>{cl?.name}</span>
                  </div>
                  <Bdg label={`${pct}%`} color="#4ade80" sm/>
                </div>
                <div style={{background:"#1e293b",borderRadius:4,height:5,overflow:"hidden",marginBottom:2}}>
                  <div style={{width:`${pct}%`,height:"100%",background:"linear-gradient(90deg,#4ade80,#06b6d4)",borderRadius:4}}/>
                </div>
                <div style={{fontSize:10,color:"#475569"}}>{curStep}</div>
              </div>
            );
          })}
        </Card>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Card>
          <ST>Products by Client</ST>
          {clients.map(cl=>{const cp=products.filter(p=>p.clientId===cl.id);if(!cp.length)return null;return(
            <div key={cl.id} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:"1px solid #1e293b"}}>
              <span style={{color:"#f1f5f9",fontSize:12,flex:1}}>{cl.name}</span>
              <Bdg label={cp.length+" products"} color="#a78bfa" sm/>
              {cp.filter(p=>p.stage==="approved").length>0&&<Bdg label={cp.filter(p=>p.stage==="approved").length+" approved"} color="#86efac" sm/>}
            </div>
          );})}
        </Card>
        <Card>
          <ST>⚠ On Hold Products</ST>
          {onHold.length===0?<div style={{color:"#475569",fontSize:13}}>No products on hold.</div>:onHold.map(p=>{
            const cl=clients.find(c=>c.id===p.clientId);
            return(
              <div key={p.id} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:"1px solid #1e293b"}}>
                <Bdg label="On Hold" color="#f87171" sm/>
                <div style={{flex:1}}>
                  <div style={{color:"#e2e8f0",fontSize:12}}>{p.name}</div>
                  <div style={{color:"#64748b",fontSize:11}}>{p.sku} · {cl?.name}</div>
                </div>
              </div>
            );
          })}
        </Card>
      </div>
    </div>
  );
}

function HRDash({employees, attendance, leaves}) {
  const todayAtt    = attendance.filter(a=>a.date==="2026-06-08");
  const present     = todayAtt.filter(a=>a.status==="Present"||a.status==="Work From Home");
  const absent      = todayAtt.filter(a=>a.status==="Absent");
  const onLeave     = todayAtt.filter(a=>a.status==="On Leave");
  const late        = todayAtt.filter(a=>a.status==="Late");
  const pendLeave   = leaves.filter(l=>l.status==="Pending");
  const approvedLv  = leaves.filter(l=>l.status==="Approved");

  const weekSummary = employees.map(e=>{
    const rows=attendance.filter(a=>a.employeeId===e.id);
    const pres=rows.filter(a=>a.status==="Present"||a.status==="Work From Home").length;
    return{...e,present:pres,total:rows.length,rate:rows.length?Math.round(pres/rows.length*100):0};
  });

  const deptBreakdown = DEPARTMENTS.slice(0,6).map(dept=>{
    const emps=employees.filter(e=>e.department===dept);
    if(!emps.length) return null;
    const deptAtt=attendance.filter(a=>a.date==="2026-06-08"&&emps.some(e=>e.id===a.employeeId));
    const deptPresent=deptAtt.filter(a=>a.status==="Present"||a.status==="Work From Home").length;
    return{dept,total:emps.length,present:deptPresent};
  }).filter(Boolean);

  const leaveBalance=[
    {type:"Annual",  total:20,used:leaves.filter(l=>l.leaveType==="Annual"  &&l.status==="Approved").reduce((a,l)=>a+l.days,0)},
    {type:"Sick",    total:10,used:leaves.filter(l=>l.leaveType==="Sick"    &&l.status==="Approved").reduce((a,l)=>a+l.days,0)},
    {type:"Emergency",total:5,used:leaves.filter(l=>l.leaveType==="Emergency"&&l.status==="Approved").reduce((a,l)=>a+l.days,0)},
  ];

  return (
    <div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(145px,1fr))",gap:10,marginBottom:16}}>
        <Stat label="Total Employees"  val={employees.length}     color="#06b6d4"/>
        <Stat label="Present Today"    val={present.length}       color="#4ade80"/>
        <Stat label="Absent Today"     val={absent.length}        color="#f87171"/>
        <Stat label="Late Today"       val={late.length}          color="#fb923c"/>
        <Stat label="On Leave Today"   val={onLeave.length}       color="#a78bfa"/>
        <Stat label="Pending Leave"    val={pendLeave.length}     color="#facc15"/>
        <Stat label="Attendance Rate"  val={employees.length?`${Math.round(present.length/employees.length*100)}%`:"—"} color="#60a5fa"/>
        <Stat label="Approved Leaves"  val={approvedLv.length}    color="#86efac"/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
        <Card>
          <ST>Today's Attendance — Jun 8</ST>
          {employees.map(e=>{
            const rec=todayAtt.find(a=>a.employeeId===e.id);
            const st=rec?.status||"—"; const col=AC[st]||"#334155";
            return(
              <div key={e.id} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:"1px solid #1e293b"}}>
                <div style={{width:28,height:28,background:"#1e293b",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:"#a78bfa",flexShrink:0}}>{e.name.split(" ").map(n=>n[0]).join("").slice(0,2)}</div>
                <div style={{flex:1}}>
                  <div style={{color:"#f1f5f9",fontSize:12,fontWeight:600}}>{e.name}</div>
                  <div style={{color:"#64748b",fontSize:10}}>{e.department}</div>
                </div>
                <Bdg label={st} color={col} sm/>
              </div>
            );
          })}
        </Card>
        <Card>
          <ST>Department Presence</ST>
          {deptBreakdown.map(d=>{
            const pct=d.total?Math.round(d.present/d.total*100):0;
            return(
              <div key={d.dept} style={{marginBottom:10}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                  <span style={{color:"#94a3b8",fontSize:12}}>{d.dept}</span>
                  <span style={{color:pct>=80?"#4ade80":pct>=60?"#facc15":"#f87171",fontSize:11,fontWeight:700}}>{d.present}/{d.total}</span>
                </div>
                <div style={{background:"#1e293b",borderRadius:4,height:5,overflow:"hidden"}}>
                  <div style={{width:`${pct}%`,height:"100%",background:pct>=80?"#4ade80":pct>=60?"#facc15":"#f87171",borderRadius:4}}/>
                </div>
              </div>
            );
          })}
        </Card>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Card>
          <ST>📋 Weekly Attendance Rates</ST>
          {weekSummary.map(e=>(
            <div key={e.id} style={{display:"flex",alignItems:"center",gap:8,padding:"5px 0",borderBottom:"1px solid #1e293b"}}>
              <span style={{color:"#f1f5f9",fontSize:12,flex:1}}>{e.name}</span>
              <div style={{background:"#1e293b",borderRadius:4,height:5,overflow:"hidden",width:80}}>
                <div style={{width:`${e.rate}%`,height:"100%",background:e.rate>=80?"#4ade80":e.rate>=60?"#facc15":"#f87171",borderRadius:4}}/>
              </div>
              <span style={{color:e.rate>=80?"#4ade80":e.rate>=60?"#facc15":"#f87171",fontWeight:700,fontSize:12,width:32,textAlign:"right"}}>{e.rate}%</span>
            </div>
          ))}
        </Card>
        <Card>
          <ST>🗓 Leave Balances & Pending</ST>
          {leaveBalance.map(lb=>{const rem=lb.total-lb.used;return(
            <div key={lb.type} style={{marginBottom:10}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                <span style={{color:"#94a3b8",fontSize:12}}>{lb.type}</span>
                <span style={{color:"#64748b",fontSize:11}}>{rem}/{lb.total} days remaining</span>
              </div>
              <div style={{background:"#1e293b",borderRadius:4,height:5,overflow:"hidden"}}>
                <div style={{width:`${Math.round(lb.used/lb.total*100)}%`,height:"100%",background:rem>5?"#4ade80":rem>2?"#facc15":"#f87171",borderRadius:4}}/>
              </div>
            </div>
          )})}
          <div style={{marginTop:10}}>
            <ST style={{marginBottom:8}}>Pending Requests</ST>
            {pendLeave.length===0?<div style={{color:"#475569",fontSize:13}}>No pending requests.</div>:pendLeave.map(l=>{const emp=employees.find(e=>e.id===l.employeeId);return(
              <div key={l.id} style={{display:"flex",alignItems:"center",gap:8,padding:"5px 0",borderBottom:"1px solid #1e293b"}}>
                <span style={{color:"#e2e8f0",fontSize:12,flex:1}}>{emp?.name} — {l.leaveType}</span>
                <Bdg label={l.days+"d"} color="#facc15" sm/>
              </div>
            );})}
          </div>
        </Card>
      </div>
    </div>
  );
}

function AccountingDash() {
  // Placeholder with structure — data to be connected later
  const placeholderKPIs = [
    {label:"Total Revenue",    val:"$0",    color:"#4ade80",note:"Coming soon"},
    {label:"Total Expenses",   val:"$0",    color:"#f87171",note:"Coming soon"},
    {label:"Net Profit",       val:"$0",    color:"#86efac",note:"Coming soon"},
    {label:"Outstanding AR",   val:"$0",    color:"#06b6d4",note:"Coming soon"},
    {label:"Outstanding AP",   val:"$0",    color:"#fb923c",note:"Coming soon"},
    {label:"Cash Balance",     val:"$0",    color:"#facc15",note:"Coming soon"},
    {label:"This Month P&L",   val:"$0",    color:"#a78bfa",note:"Coming soon"},
    {label:"Overdue Invoices", val:"0",     color:"#f87171",note:"Coming soon"},
  ];
  const modules = [
    {icon:"📄",label:"Invoices & Billing",   desc:"Create, send, and track client invoices and payment status"},
    {icon:"💸",label:"Expenses",             desc:"Log and categorise company expenses by department"},
    {icon:"📊",label:"Profit & Loss",        desc:"Monthly and quarterly P&L statements by segment"},
    {icon:"🏦",label:"Bank Reconciliation",  desc:"Reconcile transactions against bank statements"},
    {icon:"📈",label:"Revenue by Client",    desc:"Revenue breakdown per client and segment"},
    {icon:"📋",label:"Tax & Compliance",     desc:"VAT tracking, tax summaries, and filing prep"},
  ];
  return (
    <div>
      <div style={{background:"#1e3a2f",border:"1px solid #4ade8044",borderRadius:12,padding:"14px 18px",marginBottom:16,display:"flex",alignItems:"center",gap:12}}>
        <span style={{fontSize:22}}>🚧</span>
        <div>
          <div style={{color:"#4ade80",fontWeight:700,fontSize:14}}>Accounting Module — Coming Soon</div>
          <div style={{color:"#64748b",fontSize:12,marginTop:2}}>The structure is ready. Connect your data source or QuickBooks to activate this dashboard.</div>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(145px,1fr))",gap:10,marginBottom:16}}>
        {placeholderKPIs.map(k=>(
          <Card key={k.label} style={{textAlign:"center",padding:"13px 8px",opacity:0.5}}>
            <div style={{fontSize:24,fontWeight:800,color:k.color,fontFamily:"monospace"}}>{k.val}</div>
            <div style={{fontSize:10,color:"#475569",marginTop:3,textTransform:"uppercase",letterSpacing:"0.06em"}}>{k.label}</div>
          </Card>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:11}}>
        {modules.map(m=>(
          <Card key={m.label} style={{opacity:0.7}}>
            <div style={{fontSize:22,marginBottom:8}}>{m.icon}</div>
            <div style={{fontWeight:700,color:"#f1f5f9",fontSize:13,marginBottom:4}}>{m.label}</div>
            <div style={{color:"#64748b",fontSize:12,lineHeight:1.5}}>{m.desc}</div>
            <div style={{marginTop:10}}><Bdg label="Coming Soon" color="#facc15" sm/></div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── MAIN DASHBOARD (overview) ────────────────────────────────────────────────
function MainDashboard({clients,products,tasks,content,leads,employees,attendance,leaves}) {
  const active    = clients.filter(c=>!["completed","dropped"].includes(c.stage)).length;
  const openLeads = leads.filter(l=>l.outcome==="Open");
  const pipeline  = openLeads.reduce((s,l)=>s+parseFloat(l.value.replace(/[$,]/g,"")||0),0);
  const won       = leads.filter(l=>l.outcome==="Won").length;
  const blocked   = tasks.filter(t=>t.status==="Blocked").length;
  const present   = attendance.filter(a=>a.date==="2026-06-08"&&(a.status==="Present"||a.status==="Work From Home")).length;

  return (
    <div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))",gap:10,marginBottom:16}}>
        <Stat label="Active Clients"  val={active}                             color="#06b6d4"/>
        <Stat label="Open Pipeline"   val={`$${(pipeline/1000).toFixed(1)}k`} color="#4ade80"/>
        <Stat label="Open Leads"      val={openLeads.length}                   color="#a78bfa"/>
        <Stat label="Won Deals"       val={won}                                color="#86efac"/>
        <Stat label="Blocked Tasks"   val={blocked}                            color="#f87171"/>
        <Stat label="Content Live"    val={content.filter(c=>c.status==="Live").length} color="#facc15"/>
        <Stat label="Staff Present"   val={`${present}/${employees.length}`}   color="#60a5fa"/>
        <Stat label="Pending Leave"   val={leaves.filter(l=>l.status==="Pending").length} color="#fb923c"/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:12}}>
        {/* Sales mini */}
        <Card style={{borderColor:"#4ade8044"}}>
          <ST style={{color:"#4ade80"}}>📈 Sales</ST>
          {SALES_STAGES.map(s=>{const n=leads.filter(l=>l.stage===s.id&&l.outcome==="Open").length;return(
            <div key={s.id} style={{display:"flex",alignItems:"center",gap:6,marginBottom:5}}>
              <span style={{fontSize:11}}>{s.icon}</span>
              <div style={{flex:1,background:"#1e293b",borderRadius:3,height:4,overflow:"hidden"}}><div style={{width:`${Math.min(n*25,100)}%`,height:"100%",background:s.color,borderRadius:3}}/></div>
              <span style={{fontSize:10,color:s.color,width:10,textAlign:"right",fontFamily:"monospace",fontWeight:700}}>{n}</span>
              <span style={{fontSize:9,color:"#475569",width:80}}>{s.label}</span>
            </div>
          );})}
        </Card>
        {/* Marketing mini */}
        <Card style={{borderColor:"#f472b644"}}>
          <ST style={{color:"#f472b6"}}>📣 Marketing</ST>
          {PLATFORMS.slice(0,4).map(p=>{const n=content.filter(c=>c.platform===p).length;const live=content.filter(c=>c.platform===p&&c.status==="Live").length;return(
            <div key={p} style={{display:"flex",alignItems:"center",gap:6,marginBottom:5}}>
              <span style={{color:"#94a3b8",fontSize:10,width:60}}>{p}</span>
              <div style={{flex:1,background:"#1e293b",borderRadius:3,height:4,overflow:"hidden"}}><div style={{width:n>0?`${(live/Math.max(n,1))*100}%`:"0%",height:"100%",background:PCOL[p]||"#64748b",borderRadius:3}}/></div>
              <span style={{fontSize:10,color:"#64748b"}}>{live}/{n}</span>
            </div>
          );})}
          {content.filter(c=>c.status==="Review").length>0&&<Bdg label={content.filter(c=>c.status==="Review").length+" needs review"} color="#facc15" sm/>}
        </Card>
        {/* PLM mini */}
        <Card style={{borderColor:"#a78bfa44"}}>
          <ST style={{color:"#a78bfa"}}>🧵 PLM</ST>
          {PLM_STAGES.map(s=>{const n=products.filter(p=>p.stage===s.id).length;return(
            <div key={s.id} style={{display:"flex",alignItems:"center",gap:6,marginBottom:5}}>
              <div style={{width:7,height:7,borderRadius:"50%",background:s.color,flexShrink:0}}/>
              <div style={{flex:1,background:"#1e293b",borderRadius:3,height:4,overflow:"hidden"}}><div style={{width:`${Math.min(n*30,100)}%`,height:"100%",background:s.color,borderRadius:3}}/></div>
              <span style={{fontSize:10,color:s.color,width:10,textAlign:"right",fontFamily:"monospace",fontWeight:700}}>{n}</span>
              <span style={{fontSize:9,color:"#475569",width:110}}>{s.label}</span>
            </div>
          );})}
        </Card>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <Card>
          <ST>⚠ Needs Attention</ST>
          {tasks.filter(t=>t.status==="Blocked"||t.delayDays>0).length===0
            ?<div style={{color:"#475569",fontSize:13}}>All clear!</div>
            :tasks.filter(t=>t.status==="Blocked"||t.delayDays>0).slice(0,5).map(t=>(
              <div key={t.id} style={{display:"flex",alignItems:"center",gap:8,padding:"5px 0",borderBottom:"1px solid #1e293b"}}>
                <Bdg label={t.status} color={TSC[t.status]} sm/>
                <span style={{color:"#e2e8f0",fontSize:12,flex:1}}>{t.title}</span>
                {t.delayDays>0&&<span style={{color:"#fb923c",fontSize:10}}>+{t.delayDays}d</span>}
              </div>
            ))
          }
        </Card>
        <Card>
          <ST>Client Pipeline</ST>
          {WORKFLOW_STAGES.slice(0,9).map(s=>{const n=clients.filter(c=>c.stage===s.id).length;return(
            <div key={s.id} style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}>
              <span style={{fontSize:11}}>{s.icon}</span>
              <div style={{flex:1,background:"#1e293b",borderRadius:4,height:4,overflow:"hidden"}}><div style={{width:`${Math.min(n*30,100)}%`,height:"100%",background:s.color,borderRadius:4}}/></div>
              <span style={{fontSize:10,color:s.color,width:12,textAlign:"right",fontFamily:"monospace",fontWeight:700}}>{n}</span>
              <span style={{fontSize:9,color:"#475569",width:130}}>{s.label}</span>
            </div>
          );})}
        </Card>
      </div>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
// ─── ROLES & PERMISSIONS ──────────────────────────────────────────────────────
// Each role lists which dept IDs they can access
const ROLES = {
  admin: {
    label:"Admin / Management", icon:"🔑", color:"#f87171",
    access:["overview","sales_dept","marketing_dept","sampling_dept","plm_dept","hr_dept","accounting_dept"],
    description:"Full access to all departments"
  },
  sales: {
    label:"Sales", icon:"📈", color:"#4ade80",
    access:["overview","sales_dept"],
    description:"Sales pipeline, CRM, and main dashboard"
  },
  marketing: {
    label:"Marketing", icon:"📣", color:"#f472b6",
    access:["overview","marketing_dept"],
    description:"Content calendar, campaigns, and main dashboard"
  },
  sampling: {
    label:"Sampling / R&D Team", icon:"👕", color:"#fb923c",
    access:["overview","sampling_dept","plm_dept"],
    description:"Tech pack, sample review, and PLM tracker"
  },
  plm: {
    label:"PLM / Production Team", icon:"🧵", color:"#a78bfa",
    access:["overview","plm_dept","sampling_dept"],
    description:"Product lifecycle, production tracking"
  },
  hr: {
    label:"HR", icon:"🧑‍💼", color:"#60a5fa",
    access:["overview","hr_dept"],
    description:"Attendance, leave, and employee management"
  },
  accounting: {
    label:"Accounting", icon:"💰", color:"#facc15",
    access:["overview","accounting_dept"],
    description:"Financial reports and accounting dashboard"
  },
  ops: {
    label:"Operations", icon:"⚙", color:"#34d399",
    access:["overview","sales_dept","plm_dept","sampling_dept","hr_dept"],
    description:"Cross-functional: sales, PLM, sampling, HR"
  },
};

// Demo user accounts (in production: replace with real auth)
const DEMO_USERS = [
  {id:"u1", name:"Ramsha",    email:"ramsha@merchnain.com",   password:"admin123",   role:"admin",      avatar:"RA"},
  {id:"u2", name:"Sara Khan", email:"sara@merchnain.com",     password:"pass123",    role:"marketing",  avatar:"SK"},
  {id:"u3", name:"Ali Raza",  email:"ali@merchnain.com",      password:"pass123",    role:"plm",        avatar:"AR"},
  {id:"u4", name:"Jay Malik", email:"jay@merchnain.com",      password:"pass123",    role:"sales",      avatar:"JM"},
  {id:"u5", name:"Zara Ahmed",email:"zara@merchnain.com",     password:"pass123",    role:"sampling",   avatar:"ZA"},
  {id:"u6", name:"Omar Sheikh",email:"omar@merchnain.com",    password:"pass123",    role:"hr",         avatar:"OS"},
  {id:"u7", name:"Finance",   email:"finance@merchnain.com",  password:"pass123",    role:"accounting", avatar:"FN"},
];

// ─── LOGIN SCREEN ─────────────────────────────────────────────────────────────
function LoginScreen({onLogin}) {
  const [email,setEmail]       = useState("");
  const [password,setPassword] = useState("");
  const [error,setError]       = useState("");
  const [showPw,setShowPw]     = useState(false);

  const attempt = () => {
    const user = DEMO_USERS.find(u => u.email.toLowerCase()===email.toLowerCase() && u.password===password);
    if(user) { setError(""); onLogin(user); }
    else setError("Incorrect email or password.");
  };

  return (
    <div style={{minHeight:"100vh",background:"#060b14",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'DM Sans',system-ui,sans-serif",padding:20}}>
      <div style={{width:"100%",maxWidth:400}}>
        {/* Logo */}
        <div style={{textAlign:"center",marginBottom:36}}>
          <div style={{fontSize:32,fontWeight:800,color:"#f1f5f9",letterSpacing:"-0.03em",marginBottom:6}}>
            <span style={{color:"#2563eb"}}>M</span>ERCHNAIN
          </div>
          <div style={{fontSize:13,color:"#475569"}}>ERP — Internal Portal</div>
        </div>

        {/* Card */}
        <div style={{background:"#111827",border:"1px solid #1f2937",borderRadius:16,padding:32}}>
          <div style={{fontSize:18,fontWeight:700,color:"#f1f5f9",marginBottom:6}}>Sign in</div>
          <div style={{fontSize:12,color:"#64748b",marginBottom:24}}>Use your Merchnain account credentials</div>

          <div style={{marginBottom:16}}>
            <label style={{color:"#64748b",fontSize:11,fontWeight:600,display:"block",marginBottom:5,textTransform:"uppercase",letterSpacing:"0.05em"}}>Email</label>
            <input value={email} onChange={e=>setEmail(e.target.value)} onKeyDown={e=>e.key==="Enter"&&attempt()}
              type="email" placeholder="you@merchnain.com" autoComplete="email"
              style={{width:"100%",background:"#1e293b",border:`1px solid ${error?"#f87171":"#334155"}`,borderRadius:8,padding:"10px 12px",color:"#e2e8f0",fontSize:13,boxSizing:"border-box",outline:"none"}}/>
          </div>

          <div style={{marginBottom:20}}>
            <label style={{color:"#64748b",fontSize:11,fontWeight:600,display:"block",marginBottom:5,textTransform:"uppercase",letterSpacing:"0.05em"}}>Password</label>
            <div style={{position:"relative"}}>
              <input value={password} onChange={e=>setPassword(e.target.value)} onKeyDown={e=>e.key==="Enter"&&attempt()}
                type={showPw?"text":"password"} placeholder="••••••••"
                style={{width:"100%",background:"#1e293b",border:`1px solid ${error?"#f87171":"#334155"}`,borderRadius:8,padding:"10px 38px 10px 12px",color:"#e2e8f0",fontSize:13,boxSizing:"border-box",outline:"none"}}/>
              <button onClick={()=>setShowPw(p=>!p)} style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",color:"#64748b",cursor:"pointer",fontSize:14,padding:2}}>
                {showPw?"🙈":"👁"}
              </button>
            </div>
          </div>

          {error&&<div style={{background:"#3d1a1a",border:"1px solid #7f1d1d",borderRadius:8,padding:"9px 12px",color:"#f87171",fontSize:12,marginBottom:16}}>{error}</div>}

          <button onClick={attempt} style={{width:"100%",padding:"11px",background:"#2563eb",border:"none",borderRadius:8,color:"#fff",fontWeight:700,fontSize:14,cursor:"pointer",marginBottom:20}}>
            Sign In
          </button>

          {/* Demo accounts */}
          <div style={{borderTop:"1px solid #1e293b",paddingTop:16}}>
            <div style={{fontSize:11,color:"#475569",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:10}}>Demo Accounts</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
              {DEMO_USERS.slice(0,8).map(u=>{
                const role = ROLES[u.role];
                return (
                  <button key={u.id} onClick={()=>{setEmail(u.email);setPassword(u.password);setError("");}}
                    style={{background:"#1e293b",border:`1px solid ${role.color}33`,borderRadius:8,padding:"7px 10px",cursor:"pointer",textAlign:"left",transition:"border-color 0.15s"}}>
                    <div style={{display:"flex",alignItems:"center",gap:6}}>
                      <div style={{width:22,height:22,background:role.color+"22",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700,color:role.color,flexShrink:0}}>{u.avatar}</div>
                      <div>
                        <div style={{color:"#e2e8f0",fontSize:11,fontWeight:600}}>{u.name}</div>
                        <div style={{color:role.color,fontSize:9,fontWeight:700}}>{role.icon} {role.label}</div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
            <div style={{marginTop:8,fontSize:10,color:"#334155",textAlign:"center"}}>All demo accounts use password: <span style={{color:"#475569",fontFamily:"monospace"}}>pass123</span> (admin: admin123)</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ACCESS DENIED ────────────────────────────────────────────────────────────
function AccessDenied({deptLabel, userRole}) {
  const role = ROLES[userRole];
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:60,textAlign:"center"}}>
      <div style={{fontSize:48,marginBottom:16}}>🔒</div>
      <div style={{color:"#f1f5f9",fontSize:18,fontWeight:700,marginBottom:8}}>Access Restricted</div>
      <div style={{color:"#64748b",fontSize:13,marginBottom:20,maxWidth:340,lineHeight:1.6}}>
        Your role <span style={{color:role.color,fontWeight:700}}>{role.icon} {role.label}</span> does not have access to the <strong style={{color:"#94a3b8"}}>{deptLabel}</strong> department.
      </div>
      <div style={{background:"#1e293b",borderRadius:10,padding:"12px 20px",fontSize:12,color:"#64748b"}}>
        Contact your administrator to request access.
      </div>
    </div>
  );
}

// ─── USER MENU ────────────────────────────────────────────────────────────────
function UserMenu({user, onLogout}) {
  const [open,setOpen] = useState(false);
  const role = ROLES[user.role];
  return (
    <div style={{position:"relative"}}>
      <button onClick={()=>setOpen(o=>!o)}
        style={{display:"flex",alignItems:"center",gap:7,background:"#1e293b",border:`1px solid ${role.color}44`,borderRadius:8,padding:"4px 10px 4px 6px",cursor:"pointer"}}>
        <div style={{width:24,height:24,background:role.color+"33",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:800,color:role.color}}>{user.avatar}</div>
        <div style={{textAlign:"left"}}>
          <div style={{color:"#f1f5f9",fontSize:11,fontWeight:700,lineHeight:1.2}}>{user.name}</div>
          <div style={{color:role.color,fontSize:9,fontWeight:600}}>{role.icon} {role.label}</div>
        </div>
        <span style={{color:"#475569",fontSize:10,marginLeft:2}}>{open?"▲":"▼"}</span>
      </button>
      {open&&(
        <div style={{position:"absolute",right:0,top:"calc(100% + 6px)",background:"#111827",border:"1px solid #1f2937",borderRadius:10,padding:12,width:220,zIndex:200}}>
          <div style={{fontSize:11,color:"#64748b",marginBottom:8}}>Signed in as</div>
          <div style={{color:"#f1f5f9",fontSize:13,fontWeight:700,marginBottom:2}}>{user.name}</div>
          <div style={{color:"#64748b",fontSize:11,marginBottom:8}}>{user.email}</div>
          <div style={{background:role.color+"11",border:`1px solid ${role.color}33`,borderRadius:7,padding:"6px 9px",marginBottom:12}}>
            <div style={{color:role.color,fontSize:11,fontWeight:700}}>{role.icon} {role.label}</div>
            <div style={{color:"#64748b",fontSize:10,marginTop:2}}>{role.description}</div>
          </div>
          <div style={{fontSize:10,color:"#475569",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:6}}>Your Access</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:4,marginBottom:12}}>
            {role.access.map(dId=>{const d=NAV.find(n=>n.id===dId);return d?(
              <span key={dId} style={{background:d.color+"22",color:d.color,borderRadius:5,padding:"2px 7px",fontSize:10,fontWeight:700}}>{d.icon} {d.label}</span>
            ):null;})}
          </div>
          <button onClick={()=>{setOpen(false);onLogout();}}
            style={{width:"100%",padding:"8px",background:"#1e293b",border:"1px solid #334155",borderRadius:8,color:"#f87171",cursor:"pointer",fontWeight:700,fontSize:12}}>
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [currentUser,setCurrentUser] = useState(null);
  const [dept,setDept]             = useState("overview");
  const [page,setPage]             = useState("dashboard");
  const [clients,setClients]       = useState(SEED_CLIENTS);
  const [products,setProducts]     = useState(SEED_PRODUCTS);
  const [tasks,setTasks]           = useState(SEED_TASKS);
  const [content,setContent]       = useState(SEED_CONTENT);
  const [leads,setLeads]           = useState(SEED_LEADS);
  const [employees,setEmployees]   = useState(SEED_EMPLOYEES);
  const [attendance,setAttendance] = useState(SEED_ATT);
  const [leaves,setLeaves]         = useState(SEED_LEAVES);
  const [syncStatus,setSyncStatus] = useState("idle");
  const [lastSync,setLastSync]     = useState(null);

  // ── Auth ──
  const handleLogin = user => {
    setCurrentUser(user);
    const role = ROLES[user.role];
    // land on first accessible dept
    const firstDept = NAV.find(d => role.access.includes(d.id));
    if(firstDept) { setDept(firstDept.id); setPage(firstDept.pages[0].id); }
  };
  const handleLogout = () => { setCurrentUser(null); setDept("overview"); setPage("dashboard"); };

  // ── Permission check ──
  const canAccess = deptId => {
    if(!currentUser) return false;
    return ROLES[currentUser.role]?.access.includes(deptId) || false;
  };

  const selectDept = d => {
    if(!canAccess(d.id)) return;
    setDept(d.id);
    setPage(d.pages[0].id);
  };
  const selectPage = p => setPage(p.id);

  const currentDept = NAV.find(d=>d.id===dept)||NAV[0];
  const currentPage = ALL_PAGES.find(p=>p.id===page)||ALL_PAGES[0];

  // ── ALL hooks must be declared before any conditional return ──
  const syncNotion = useCallback(async () => {
    setSyncStatus("syncing");
    try {
      const data = await callClaude([{role:"user",content:`Query Notion database ID "${NOTION_DB_ID}" and return all client records as JSON array with fields: id,name,segment,stage,priority,budget,pm,notes,productionType,created. Return ONLY valid JSON array.`}],
        `Connected to Notion MCP. Token: ${NOTION_TOKEN}. Return only JSON.`);
      const text = data.content?.map(b=>b.text||"").join("")||"[]";
      const clean = text.replace(/```json|```/g,"").trim();
      const rows = JSON.parse(clean.startsWith("[")?clean:"[]");
      if(rows.length>0){
        setClients(prev=>[...prev.filter(c=>!c.notionId),...rows.map(r=>({
          ...r, id:r.id||uid(), notionId:r.id||null,
          stage:WORKFLOW_STAGES.find(s=>s.id===r.stage||s.label===r.stage)?.id||"onboarding",
          priority:PRIORITIES.find(p=>p.includes(r.priority?.replace(/[🔴🟡🟢]/g,"").trim()))||"🟡 Medium",
          segment:CLIENT_SEGMENTS.includes(r.segment)?r.segment:"Brands/Retailers",
          productionType:PRODUCTION_TYPES.includes(r.productionType)?r.productionType:"CMT",
          created:r.created||new Date().toISOString().slice(0,10)
        }))]);
      }
      setSyncStatus("ok"); setLastSync(new Date().toLocaleTimeString());
    } catch { setSyncStatus("error"); }
  },[]);

  const handleAction = a => {
    if(a.type==="updateClientStage")  setClients(cs=>cs.map(c=>c.id===a.clientId?{...c,stage:a.stage}:c));
    if(a.type==="updateProductStage") setProducts(ps=>ps.map(p=>p.id===a.productId?{...p,stage:a.stage}:p));
    if(a.type==="addTask")            setTasks(ts=>[...ts,{...a.task,id:uid()}]);
    if(a.type==="updateTaskStatus")   setTasks(ts=>ts.map(t=>t.id===a.taskId?{...t,status:a.status}:t));
    if(a.type==="updateContentStatus")setContent(cs=>cs.map(c=>c.id===a.contentId?{...c,status:a.status}:c));
    if(a.type==="updateLeadStage")    setLeads(ls=>ls.map(l=>l.id===a.leadId?{...l,stage:a.stage}:l));
    if(a.type==="addLead")            setLeads(ls=>[...ls,{...a.lead,id:uid()}]);
    if(a.type==="approveLeave")       setLeaves(ls=>ls.map(l=>l.id===a.leaveId?{...l,status:"Approved"}:l));
  };

  const sharedProps = {clients,products,tasks,content,leads,employees,attendance,leaves};

  // ── Show login if not authenticated (after all hooks) ──
  if(!currentUser) return <LoginScreen onLogin={handleLogin}/>;

  return (
    <div style={{fontFamily:"'DM Sans',system-ui,sans-serif",background:"#060b14",minHeight:"100vh",color:"#e2e8f0",display:"flex",flexDirection:"column"}}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>

      {/* ── Top bar ── */}
      <div style={{background:"#0a1120",borderBottom:"1px solid #1e293b",padding:"0 18px",display:"flex",alignItems:"center",gap:12,height:48,position:"sticky",top:0,zIndex:100,flexShrink:0}}>
        <div style={{fontWeight:800,fontSize:14,color:"#f1f5f9",letterSpacing:"-0.02em",whiteSpace:"nowrap"}}>
          <span style={{color:"#2563eb"}}>M</span>ERP
        </div>
        {/* Dept tabs — only show accessible ones, dim locked ones */}
        <div style={{display:"flex",gap:2,flex:1,overflowX:"auto"}}>
          {NAV.map(d=>{
            const accessible = canAccess(d.id);
            const active = dept===d.id;
            return (
              <button key={d.id} onClick={()=>accessible&&selectDept(d)}
                title={!accessible?`🔒 No access — contact admin`:""}
                style={{padding:"5px 12px",background:active?d.color+"22":"transparent",border:`1px solid ${active?d.color+"66":"transparent"}`,borderRadius:8,
                  color:active?d.color:accessible?"#475569":"#283040",
                  cursor:accessible?"pointer":"not-allowed",fontSize:12,fontWeight:active?700:400,whiteSpace:"nowrap",transition:"all 0.15s",
                  opacity:accessible?1:0.4}}>
                {!accessible&&<span style={{fontSize:9,marginRight:3}}>🔒</span>}{d.icon} {d.label}
              </button>
            );
          })}
        </div>
        {/* Notion status + User menu */}
        <div style={{display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
          <div style={{display:"flex",alignItems:"center",gap:5,whiteSpace:"nowrap"}}>
            <div style={{width:7,height:7,borderRadius:"50%",background:syncStatus==="ok"?"#4ade80":syncStatus==="error"?"#f87171":syncStatus==="syncing"?"#facc15":"#334155"}}/>
            <span style={{fontSize:10,color:"#475569"}}>Notion {syncStatus==="syncing"?"syncing…":syncStatus}</span>
          </div>
          <UserMenu user={currentUser} onLogout={handleLogout}/>
        </div>
      </div>

      {/* ── Sub-nav (pages within dept) ── */}
      {currentDept.pages.length > 1 && (
        <div style={{background:"#0d1525",borderBottom:"1px solid #1e293b",padding:"0 18px",display:"flex",alignItems:"center",gap:2,height:38,flexShrink:0}}>
          <span style={{fontSize:10,color:"#334155",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.08em",marginRight:8}}>{currentDept.label}</span>
          {currentDept.pages.map(p=>(
            <button key={p.id} onClick={()=>selectPage(p)}
              style={{padding:"4px 11px",background:page===p.id?"#1e293b":"transparent",border:"none",borderRadius:7,color:page===p.id?"#f1f5f9":"#475569",cursor:"pointer",fontSize:12,fontWeight:page===p.id?700:400,whiteSpace:"nowrap"}}>
              {p.icon} {p.label}
            </button>
          ))}
        </div>
      )}

      {/* ── Page header ── */}
      <div style={{padding:"12px 18px 0",flexShrink:0}}>
        <SyncBanner status={syncStatus} lastSync={lastSync} onSync={syncNotion}/>
        <AskClaude ctx={{clients,products,tasks,content,leads,leaves}} onAction={handleAction} onSync={syncNotion}/>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
          <div style={{width:3,height:20,background:currentDept.color,borderRadius:2}}/>
          <div>
            <div style={{color:"#f1f5f9",fontWeight:700,fontSize:16}}>{currentPage.icon} {currentPage.label}</div>
            <div style={{color:"#475569",fontSize:11,marginTop:1}}>{currentDept.label} Department</div>
          </div>
        </div>
      </div>

      {/* ── Main content ── */}
      <div style={{padding:"0 18px 24px",flex:1,maxWidth:1500,width:"100%",margin:"0 auto",boxSizing:"border-box"}}>
        {/* Access gate — show denied screen if user navigated to a restricted dept */}
        {!canAccess(dept) ? <AccessDenied deptLabel={currentDept.label} userRole={currentUser.role}/> :
        <>{/* Overview dept */}
        {page==="dashboard"  && <MainDashboard {...sharedProps}/>}
        {page==="clients"    && <ClientsView clients={clients} setClients={setClients} tasks={tasks} setTasks={setTasks}/>}
        {page==="tasks"      && <TasksView tasks={tasks} setTasks={setTasks} clients={clients}/>}

        {/* Sales dept */}
        {page==="sales_dash" && <SalesDash leads={leads} tasks={tasks} clients={clients}/>}
        {page==="sales"      && <SalesView leads={leads} setLeads={setLeads}/>}

        {/* Marketing dept */}
        {page==="marketing_dash" && <MarketingDash content={content} tasks={tasks}/>}
        {page==="marketing"      && <MarketingView content={content} setContent={setContent}/>}

        {/* Sampling dept */}
        {page==="sampling_dash" && <SamplingDash clients={clients} products={products} tasks={tasks}/>}

        {/* PLM dept */}
        {page==="plm_dash"   && <PLMDash products={products} clients={clients} tasks={tasks}/>}
        {page==="plm"        && <PLMView products={products} setProducts={setProducts} clients={clients}/>}
        {page==="production" && <ProductionView products={products} clients={clients}/>}

        {/* HR dept */}
        {page==="hr_dash"    && <HRDash employees={employees} attendance={attendance} leaves={leaves}/>}
        {page==="hr"         && <HRView employees={employees} setEmployees={setEmployees} attendance={attendance} setAttendance={setAttendance} leaves={leaves} setLeaves={setLeaves}/>}

        {/* Accounting dept */}
        {page==="accounting_dash" && <AccountingDash/>}
        </>}
      </div>
    </div>
  );
}
