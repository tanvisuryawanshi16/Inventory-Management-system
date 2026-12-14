import { useState, useEffect, useRef, useContext, createContext, Fragment } from "react";
import { createPortal } from "react-dom";
import logo from "./logo.png"; // put logo.png next to this file

const C = { pink: "#d6208f", orange: "#f7701b", yellow: "#fdb913", lime: "#8cc63f", cyan: "#13b5dc", ink: "#3f4247" };
const NAV = [["dashboard", "Dashboard", C.pink, "grid"], ["leads", "Lead generation", C.cyan, "phone"], ["quotation", "Quotation", C.orange, "puzzle"], ["vendors", "Vendors", C.lime, "handshake"], ["po", "Purchase order", C.yellow, "gears"], ["employees", "Employees", C.pink, "person"], ["roles", "Roles & access", C.orange, "lock"]];
const ICONS = {
  person: <><circle cx="12" cy="7" r="3.3" /><path d="M5 21v-2.2a4.8 4.8 0 0 1 4.8-4.8h4.4a4.8 4.8 0 0 1 4.8 4.8V21" /><path d="M12 14l-1.3 3 1.3 2.2 1.3-2.2z" /></>,
  puzzle: <path d="M5 5h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v6H5v-5a2 2 0 1 1 0-4z" />,
  gears: <><circle cx="12" cy="12" r="3.2" /><circle cx="12" cy="12" r="6.2" /><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" /></>,
  handshake: <><path d="M12 20.5s-8-4.6-8-10.7A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 8 2.2c0 6.1-8 10.7-8 10.7z" /><path d="M8 12l2.6-2.4 2.2.8 2-1.4 2.2 2.2-3.2 3.2-1.8-1-1.4 1.2z" /></>,
  phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />,
  grid: <path d="M4 4h6.5v7.5H4zM13.5 4H20v4.5h-6.5zM13.5 12H20v8h-6.5zM4 14.5h6.5V20H4z" />,
  lock: <><rect x="5" y="11" width="14" height="9.5" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
};
const Icon = ({ name }) => <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>;
const css = `
.sc{--pink:${C.pink};--orange:${C.orange};--yellow:${C.yellow};--lime:${C.lime};--cyan:${C.cyan};--ink:${C.ink};--mut:#80858c;--line:#d5d8dc;--bg:#eceef0;--surf:#fff;
font:14px/1.45 "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:var(--ink);background:var(--bg);min-height:100vh}
.sc *{box-sizing:border-box}
.sc h1,.sc h2,.sc h3{margin:0;font-weight:600}
.auth{display:grid;grid-template-columns:1.1fr 1fr;min-height:100vh}
.hero{display:flex;align-items:center;justify-content:center;background:linear-gradient(160deg,#f4f5f6,#dfe2e5)}
.ringbox{position:relative;width:340px;height:340px}
.ring{position:absolute;inset:0;border-radius:50%;background:conic-gradient(var(--pink) 0 36deg,var(--orange) 36deg 72deg,var(--yellow) 72deg 108deg,var(--lime) 108deg 144deg,var(--cyan) 144deg 180deg,transparent 180deg)}
.logoc{position:absolute;inset:30px;border-radius:50%;background:#fff;box-shadow:0 6px 18px rgba(0,0,0,.18);display:flex;align-items:center;justify-content:center;overflow:hidden}
.logoc img{width:100%}
.formside{display:flex;align-items:center;justify-content:center;padding:24px;background:var(--surf)}
.formbox{width:100%;max-width:380px}
.formbox h2{font-size:24px;margin-bottom:4px}
.sub{color:var(--mut);margin:0 0 18px;font-size:13px}
.f{margin-bottom:10px}.f label{display:block;font-size:12px;color:var(--mut);margin-bottom:3px}
.in{width:100%;border:1.5px solid var(--line);border-radius:6px;padding:7px 10px;font:inherit;background:#fff;color:var(--ink);min-height:34px}
.in:focus{outline:2px solid var(--cyan);border-color:var(--cyan)}
textarea.in{min-height:64px;resize:vertical}
.btn{border:1.5px solid var(--ink);background:#fff;color:var(--ink);padding:7px 14px;border-radius:6px;font:inherit;cursor:pointer}
.btn.p{background:linear-gradient(90deg,var(--pink),var(--orange));border-color:transparent;color:#fff}
.btn.w{width:100%}
.btn:focus-visible{outline:2px solid var(--cyan);outline-offset:2px}
.lnk{background:none;border:0;color:var(--cyan);cursor:pointer;font:inherit;padding:0;text-decoration:underline}
.row{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.shell{display:grid;grid-template-columns:210px 1fr;min-height:100vh}
.side{background:var(--surf);border-right:1px solid var(--line);padding:14px 10px}
.side .brand{display:flex;align-items:center;gap:8px;margin:0 4px 16px;font-weight:600;font-size:13px}
.side .brand img{width:42px;height:42px}
.nv{display:flex;align-items:center;gap:9px;width:100%;text-align:left;border:0;background:none;padding:8px 10px;border-radius:6px;font:inherit;cursor:pointer;color:var(--ink)}
.nv i{width:10px;height:10px;border-radius:50%;flex:none}
.nv.on{background:var(--bg);font-weight:600}
.main{display:flex;flex-direction:column;min-width:0}
.top{display:flex;justify-content:space-between;align-items:center;padding:10px 18px;background:var(--surf);border-bottom:1px solid var(--line)}
.top .who{display:flex;align-items:center;gap:8px;font-size:13px}
.av{width:30px;height:30px;border-radius:50%;background:var(--cyan);color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px}
.page{padding:18px;min-width:0}
.page>.row{margin-bottom:14px}
.card{background:var(--surf);border:1px solid var(--line);border-radius:8px;padding:12px;margin-bottom:12px}
.card h3{font-size:14px;margin-bottom:8px}
.g{display:grid;gap:10px 14px}.g2{grid-template-columns:repeat(2,1fr)}.g3{grid-template-columns:repeat(3,1fr)}.g4{grid-template-columns:repeat(4,1fr)}
.kpi{border-top:4px solid var(--c);}.kpi small{color:var(--mut)}.kpi b{display:block;font-size:24px}
.tw{overflow-x:auto}
table{border-collapse:collapse;width:100%;font-size:13px}
th,td{border-bottom:1px solid var(--line);padding:7px 9px;text-align:left;white-space:nowrap}
th{background:var(--bg);font-weight:600}
.tabs{display:flex;gap:4px;margin-bottom:12px;flex-wrap:wrap}
.tab{border:1.5px solid var(--line);background:#fff;padding:5px 12px;border-radius:6px;cursor:pointer;font:inherit}
.tab.on{background:var(--ink);color:#fff;border-color:var(--ink)}
.bars{display:flex;align-items:flex-end;gap:10px;height:110px;border-bottom:1.5px solid var(--ink)}
.bars i{flex:1;background:var(--c);border-radius:4px 4px 0 0}
.donut{width:110px;height:110px;border-radius:50%;background:conic-gradient(var(--pink) 0 35%,var(--orange) 35% 60%,var(--yellow) 60% 78%,var(--lime) 78% 92%,var(--cyan) 92%);-webkit-mask:radial-gradient(circle 32px,transparent 98%,#000 100%);mask:radial-gradient(circle 32px,transparent 98%,#000 100%)}
.photo{width:130px;height:130px;border:2px dashed var(--line);border-radius:10px;display:flex;align-items:center;justify-content:center;color:var(--mut);font-size:12px}
.tot{min-width:230px}.tot .row{margin-bottom:4px}
.sep{border-top:1px solid var(--line);margin:12px 0}
@media(max-width:800px){.auth{grid-template-columns:1fr}.hero{display:none}.shell{grid-template-columns:1fr}.side{display:none}.g3,.g4{grid-template-columns:1fr 1fr}}
.err{color:#c62828;font-size:12px;margin-top:3px}
.in.bad{border-color:#c62828}
.req{color:#c62828}
.toast{position:fixed;top:14px;right:14px;padding:10px 16px;border-radius:6px;color:#fff;z-index:9;box-shadow:0 4px 14px rgba(0,0,0,.2);max-width:340px}
.toast.ok{background:#5a9a1e}.toast.bad{background:#c62828}
.dot{width:8px;height:8px;background:#c62828;border-radius:50%;display:inline-block;margin-left:6px}
.bdg{padding:2px 9px;border-radius:10px;font-size:12px;background:var(--bg)}
.mini{padding:3px 9px;font-size:12px}
.banner{background:#fdecea;color:#c62828;padding:8px 10px;border-radius:6px;margin-bottom:10px;font-size:13px}
.hint{background:var(--bg);border-radius:6px;padding:8px 10px;font-size:12px;margin-top:14px}
.g1{grid-template-columns:1fr}
.in:disabled{background:var(--bg)}
a.nv{text-decoration:none}
.ic{width:28px;height:28px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;color:#fff;flex:none}
.ic svg{width:17px;height:17px}
.nv.on{box-shadow:inset 3px 0 0 var(--c)}
.ribbon{height:4px;background:linear-gradient(90deg,var(--pink),var(--orange),var(--yellow),var(--lime),var(--cyan))}
.page th{border-bottom:2px solid var(--acc,var(--line))}
.page .card:not(.kpi){border-top:3px solid var(--acc,var(--line))}
.tab.on{box-shadow:inset 0 -3px 0 var(--acc,var(--cyan))}
.sym{width:100%;max-width:560px;height:auto;overflow:visible}
.book{position:relative;display:flex;min-height:100vh;perspective:2400px;overflow:hidden;background:#e4e6e9}
.pg{width:50%;min-height:100vh;display:flex}.pg .hero{flex:1}
.spine{position:absolute;left:50%;top:0;bottom:0;width:36px;transform:translateX(-50%);background:linear-gradient(90deg,transparent,rgba(0,0,0,.14) 50%,transparent);z-index:3;pointer-events:none}
.leaf{position:absolute;top:0;bottom:0;left:50%;width:50%;z-index:2;transform-style:preserve-3d;transform-origin:left center;transition:transform .95s cubic-bezier(.645,.045,.355,1);box-shadow:-8px 0 22px rgba(0,0,0,.12)}
.leaf.flip{transform:rotateY(-180deg)}
.face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:auto}
.face.back{transform:rotateY(180deg)}
.leaf:not(.flip) .back,.leaf.flip .front{visibility:hidden;transition:visibility 0s .48s}
.leaf.flip .back,.leaf:not(.flip) .front{visibility:visible;transition:visibility 0s}
@keyframes wedgein{from{opacity:0;transform:scale(.7)}}
@media (prefers-reduced-motion:no-preference){.wedge{animation:wedgein .7s both}}
@media (prefers-reduced-motion:reduce){.leaf{transition:none}}
@media(max-width:1000px){.pg,.spine{display:none}.leaf{left:0;width:100%;transform-origin:center;box-shadow:none}.leaf.flip{transform:rotateY(180deg)}}
.hero{display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;background:radial-gradient(circle,rgba(0,0,0,.07) 1.3px,transparent 1.5px) 0 0/16px 16px,linear-gradient(160deg,#f6f7f8,#dde0e4)}
.ringbox{margin:46px 0 40px;transform:translateX(-70px)}
.alab{position:absolute;transform:translateY(-50%);font-weight:700;font-size:19px;white-space:nowrap}
.alab:before{content:"";display:inline-block;width:22px;height:2px;background:currentColor;vertical-align:middle;margin-right:8px;opacity:.6}
.htitle{margin:0 0 6px;font-size:32px;letter-spacing:1px}
.hsub{margin:0;color:var(--mut);max-width:330px;text-align:center}
.formside{background:radial-gradient(circle at 100% 0,rgba(214,32,143,.12),transparent 42%),radial-gradient(circle at 0 100%,rgba(19,181,220,.14),transparent 42%),#f7f8fa}
.formbox{background:#fff;border-radius:16px;box-shadow:0 14px 44px rgba(60,30,90,.16);padding:32px 30px 26px;position:relative;overflow:hidden}
.formbox.wide{max-width:500px}
.formbox:before{content:"";position:absolute;top:0;left:0;right:0;height:6px;background:linear-gradient(90deg,var(--pink),var(--orange),var(--yellow),var(--lime),var(--cyan))}
.formbox h2{font-size:27px}
.formbox .in{min-height:42px;border-radius:8px;background:#fafbfc}
.formbox .btn.p{padding:12px 14px;font-size:15px;border-radius:8px;box-shadow:0 6px 16px rgba(214,32,143,.28);transition:transform .15s,box-shadow .15s}
.formbox .btn.p:hover{transform:translateY(-1px);box-shadow:0 9px 20px rgba(214,32,143,.34)}
.mlogo{display:none;width:120px;margin:0 auto 14px;border-radius:50%;box-shadow:0 4px 16px rgba(0,0,0,.2)}
.pw{position:relative}.pw .in{padding-right:60px}
.eye{position:absolute;right:8px;top:50%;transform:translateY(-50%);border:0;background:none;color:#0a89aa;cursor:pointer;font:inherit;font-size:12px;font-weight:600}
@keyframes rise{from{opacity:0;transform:translateY(14px)}}@keyframes spinin{from{opacity:0;transform:rotate(-80deg)}}@keyframes fadein{from{opacity:0}}
@media (prefers-reduced-motion:no-preference){.formbox{animation:rise .5s ease both}.ring{animation:spinin .9s ease both}.alab{animation:fadein .9s .3s ease both}}
@media(max-width:1000px){.hero{display:none}.mlogo{display:block}.formbox{box-shadow:0 8px 28px rgba(60,30,90,.14)}}
.qover{position:fixed;inset:0;background:rgba(0,0,0,.55);overflow:auto;z-index:20;padding:16px}
.qbar{max-width:794px;margin:0 auto 10px;display:flex;gap:8px;justify-content:flex-end}
.qsheet{background:#fff;color:#000;max-width:794px;margin:0 auto;padding:26px 30px;font:13px/1.35 Arial,Helvetica,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.qsheet table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:13px}
.qsheet table+table{margin-top:-1px}
.qsheet td{border:1px solid #000;padding:4px 7px;vertical-align:top;white-space:normal;text-align:left;word-wrap:break-word;background:#fff}
.qsheet .c{text-align:center}.qsheet .r{text-align:right}.qsheet .b{font-weight:bold}.qsheet .u{text-decoration:underline}
.qsheet .ttl{font-size:20px;font-weight:bold;text-align:center;background:#eee}.qsheet .hd{background:#dcd6ea}
.qsheet .pre{white-space:pre-wrap}.qfoot{text-align:center;font-size:11px;color:#444;border-top:1px solid #000;margin-top:24px;padding-top:6px}
@media print{#root{display:none!important}.qover{position:static;background:none;padding:0;overflow:visible}.qbar{display:none}.qsheet{max-width:none;margin:0;padding:0}@page{size:A4;margin:12mm}}
.po-h{font-size:12px;letter-spacing:.4px;font-weight:700;color:var(--pink);border-bottom:2px solid var(--acc,var(--line));padding-bottom:8px;margin:0 0 12px;text-transform:uppercase}
.po-grid{display:grid;gap:10px 16px;grid-template-columns:repeat(4,1fr)}
.po-grid.five{grid-template-columns:repeat(5,1fr)}
.po-split{display:grid;gap:12px;grid-template-columns:1.6fr 1fr;align-items:start}
.po-sum .row{border-bottom:1px dashed var(--line);padding:6px 0;margin:0}
.po-sum .row.off{opacity:.45}
.po-final{background:linear-gradient(90deg,var(--pink),var(--orange));color:#fff;border-radius:8px;padding:12px 14px;margin-top:10px;display:flex;justify-content:space-between;font-weight:700;font-size:16px}
.po-bar{display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap}
.btn.blue{background:linear-gradient(90deg,var(--pink),var(--orange));border-color:transparent;color:#fff}
.po-tool{display:grid;grid-template-columns:auto 1fr auto auto auto;gap:8px;align-items:center;margin-bottom:10px}
.po-empty{text-align:center;color:var(--mut);padding:34px 0}
.po-pager{display:flex;justify-content:space-between;align-items:center;margin-top:10px}
.po-pager button.on{background:var(--pink);color:#fff;border-color:var(--pink)}
@media(max-width:900px){.po-grid,.po-grid.five{grid-template-columns:1fr 1fr}.po-split{grid-template-columns:1fr}.po-tool{grid-template-columns:1fr 1fr}}
`;
const Ctx = createContext();
const RE = { email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, mobile: /^[6-9]\d{9}$/, gst: /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/, pan: /^[A-Z]{5}\d{4}[A-Z]$/, ifsc: /^[A-Z]{4}0[A-Z0-9]{6}$/, pin: /^\d{6}$/, user: /^[a-z0-9._]{4,20}$/i, acc: /^\d{9,18}$/ };
const today = () => new Date().toISOString().slice(0, 10);
const money = (n) => (+n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const nextCode = (rows, p) => p + String(Math.max(0, ...rows.map((r) => parseInt(String(r.code).replace(/\D/g, "")) || 0)) + 1).padStart(4, "0");
const T = (k, l, o = {}) => ({ k, l, ...o });
const D = (k, l, opts, req) => ({ k, l, dd: 1, opts, req });
const PRODUCTS = [
  { n: "Performance Column - 60/100 SPD", r: 212882, code: "EV1109", desc: "Used by the 60 & 100 samples/day methods. Analytical column with pre-mounted connection fittings." },
  { n: "MT Explorer 30 Elite 2000 Pharma Mass Analyzer", r: 40800000, code: "50-2000 Da", desc: "MT Explorer 30 (MTE30-3) quadrupole ion trap tandem mass spectrometer with atmospheric pressure interface and mass range: 50-2000 Da." },
  { n: "HPLC system", r: 450000 }, { n: "UV-Vis spectrophotometer", r: 185000 }, { n: "Analytical balance", r: 95000 }, { n: "Sample preparation kit", r: 24000 }, { n: "Maintenance contract", r: 60000 },
];
const SOURCES = ["Website", "Expo", "Referral", "Campaign", "Cold call"];
const MODS = [["dashboard", "Dashboard"], ["leads", "Leads"], ["quotation", "Quotation"], ["vendors", "Vendors"], ["po", "Purchase order"], ["employees", "Employees"], ["roles", "Roles & access"]];
const ACTS = ["view", "create", "edit", "delete", "approve"];
const LISTS = { Segment: ["Pharma", "Biotech", "Academic", "Food and beverage"], Department: ["Quality control", "R&D", "Purchase", "Production"], "Lead action": ["Call", "Email", "Send quote", "Demo"], "Vendor type": ["Supplier", "Service provider", "Distributor"] };
const SEED = {
  users: [
    { id: 1, name: "Admin User", email: "admin@scientia.com", pass: "Admin@123", role: "Admin", active: true },
    { id: 2, name: "HR User", email: "hr@scientia.com", pass: "Hr@12345", role: "HR", active: true },
    { id: 3, name: "Infra User", email: "infra@scientia.com", pass: "Infra@123", role: "Infra", active: true },
    { id: 4, name: "Sales User", email: "sales@scientia.com", pass: "Sales@123", role: "Sales", active: true },
  ],
  perms: {
    HR: { dashboard: ["view"], employees: ["view", "create", "edit", "delete"] },
    Infra: { dashboard: ["view"], vendors: ["view", "create", "edit"], po: ["view", "create", "edit"] },
    Sales: { dashboard: ["view"], leads: ["view", "create", "edit"], quotation: ["view", "create", "edit"] },
  },
  leads: [
    { id: 1, code: "LD-0001", firstName: "Anita", lastName: "Rao", company: "BioGen Labs", email: "anita@biogen.com", mobile: "9876543210", product: "HPLC system", source: "Expo", intent: "High", score: "80", status: "New", action: "Call" },
    { id: 2, code: "LD-0002", firstName: "Karan", lastName: "Mehta", company: "Pharmex", email: "karan@pharmex.com", mobile: "9123456789", product: "Analytical balance", source: "Website", intent: "Medium", score: "55", status: "Contacted", action: "Email" },
  ],
  employees: [
    { id: 1, code: "EMP-0001", username: "admin.user", firstName: "Admin", lastName: "User", displayName: "Admin User", gender: "Male", dob: "1985-04-12", manager: "" },
    { id: 2, code: "EMP-0002", username: "riya.shah", firstName: "Riya", lastName: "Shah", displayName: "Riya Shah", gender: "Female", dob: "1993-09-30", manager: "Admin User" },
  ],
  vendors: [{ id: 1, code: "VN-0001", name: "LabSupply Co", type: "Supplier", gst: "27ABCDE1234F1Z5", pan: "ABCDE1234F", status: "Active", contact: "Mehul", email: "m@labsupply.com", mobile: "9123456780", terms: "Net 30" }],
  quotations: [{ id: 1, code: "QT-0001", party: "BioGen Labs", company: "Scientia Life Technologies LLP", clientAddress: "12 Science Park Road\nHyderabad, Telangana 500081", contact: "Dr. Anita Rao", subject: "Our Offer for HPLC system", qno: "SCIENTIA/BIO/001/26-27", clientCode: "BIO", date: today(), due: today(), currency: "INR", taxes: [{ n: "CGST", on: true, rate: 9 }, { n: "SGST", on: true, rate: 9 }, { n: "IGST", on: false, rate: 18 }, { n: "VAT", on: false, rate: 5 }], total: 531000, status: "Sent", lines: [{ item: "HPLC system", qty: 1, rate: 450000, disc: 0 }] }],
  pos: [],
};

function usePersist(key, init) {
  const [s, setS] = useState(() => { try { const x = localStorage.getItem(key); return x ? JSON.parse(x) : init; } catch { return init; } });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(s)); } catch { /* storage unavailable */ } }, [key, s]);
  return [s, setS];
}

/* ---------- validation ---------- */
function validate(fields, v, ctx = {}) {
  const e = {};
  fields.forEach((f) => {
    const x = String(v[f.k] ?? "").trim();
    let m = "";
    if (!x) { if (f.req) m = f.dd ? `Select a ${f.l.toLowerCase()}` : `${f.l} is required`; }
    else if (f.type === "email" && !RE.email.test(x)) m = "Enter a valid email address";
    else if (f.re && !f.re.test(x)) m = f.msg || `Enter a valid ${f.l.toLowerCase()}`;
    else if (f.type === "number" && (isNaN(+x) || +x < (f.min ?? -Infinity) || +x > (f.max ?? Infinity))) m = `${f.l} must be a number${f.max != null ? ` from ${f.min} to ${f.max}` : ""}`;
    else if (f.past && x > today()) m = `${f.l} cannot be in the future`;
    else if (f.adult && (Date.now() - new Date(x)) / 31557600000 < 18) m = "Must be at least 18 years old";
    else if (f.check) m = f.check(x, v, ctx) || "";
    if (m) e[f.k] = m;
  });
  return e;
}

/* ---------- small UI ---------- */
const Head = ({ t, children }) => {
  const { route } = useContext(Ctx);
  const n = NAV.find((x) => x[0] === route);
  return <div className="row"><h2 style={{ display: "flex", alignItems: "center", gap: 10 }}>{n && <span className="ic" style={{ background: n[2] }}><Icon name={n[3]} /></span>}{t}</h2><div className="row">{children}</div></div>;
};
const Tbl = ({ h, r }) => (
  <div className="tw"><table><thead><tr>{h.map((x) => <th key={x}>{x}</th>)}</tr></thead>
    <tbody>{r.length ? r.map((row, i) => <tr key={i}>{row.map((c, j) => <td key={j}>{c}</td>)}</tr>) : <tr><td colSpan={h.length} style={{ color: "var(--mut)" }}>No records yet</td></tr>}</tbody></table></div>
);
const Bdg = ({ s }) => <span className="bdg">{s}</span>;

function Fld({ f, v, set, err, idp = "" }) {
  const [pe, setPe] = useState("");
  const [show, setShow] = useState(false);
  const val = v[f.k] ?? "";
  const on = (e) => set(f.k, f.up ? e.target.value.toUpperCase() : e.target.value);
  const cm = { id: idp + f.k, className: "in" + (err || pe ? " bad" : ""), "aria-invalid": !!(err || pe), value: val, disabled: !!f.ro, onChange: on };
  let el;
  if (f.dd) el = <select {...cm}><option value="">Select</option>{f.opts.map((o) => <option key={o}>{o}</option>)}</select>;
  else if (f.ta) el = <textarea {...cm} placeholder={f.p} />;
  else if (f.type === "photo") {
    const pick = (e) => {
      const file = e.target.files[0]; if (!file) return;
      if (!/^image\/(png|jpeg)$/.test(file.type)) return setPe("Use a JPG or PNG image");
      if (file.size > 2097152) return setPe("Photo must be 2 MB or smaller");
      setPe(""); const r = new FileReader(); r.onload = () => set(f.k, r.result); r.readAsDataURL(file);
    };
    el = <div className="row" style={{ justifyContent: "flex-start", alignItems: "flex-start" }}><div className="photo">{val ? <img src={val} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 8 }} /> : "Photo"}</div><div><input type="file" accept="image/png,image/jpeg" onChange={pick} />{val && <p><button type="button" className="btn mini" onClick={() => set(f.k, "")}>Remove</button></p>}</div></div>;
  } else if (f.type === "password") el = <div className="pw"><input {...cm} type={show ? "text" : "password"} placeholder={f.p} /><button type="button" className="eye" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"}>{show ? "Hide" : "Show"}</button></div>;
  else el = <input {...cm} type={f.type || "text"} min={f.min} max={f.max} step={f.type === "number" ? "any" : undefined} placeholder={f.p} />;
  return <div className="f" style={f.ta || f.type === "photo" ? { gridColumn: "1/-1" } : null}><label htmlFor={idp + f.k}>{f.l}{f.req && <span className="req"> *</span>}</label>{el}{(err || pe) && <div className="err">{err || pe}</div>}</div>;
}

function Form({ fields, init, onSave, onCancel, cols = 3, extra, vx, ctx, tabs, label = "Save", block, idp }) {
  const { notify } = useContext(Ctx);
  const [v, setV] = useState(init);
  const [e, setE] = useState({});
  const [tab, setTab] = useState(tabs && tabs[0]);
  const set = (k, x) => { setV((p) => ({ ...p, [k]: x })); setE((p) => ({ ...p, [k]: undefined })); };
  const last = !tabs || tab === tabs[tabs.length - 1];
  const focusFirstError = () => setTimeout(() => { const el = document.querySelector(".in.bad") || document.querySelector(".err"); if (el) { el.scrollIntoView({ block: "center" }); if (el.focus) el.focus(); } }, 60);
  const goNext = () => {
    const cur = fields.filter((f) => f.tab === tab), er = validate(cur, v, ctx), upd = {};
    cur.forEach((f) => { upd[f.k] = er[f.k]; });
    setE((p) => ({ ...p, ...upd }));
    if (Object.values(er).some(Boolean)) { notify("Please fix the highlighted fields", "bad"); focusFirstError(); return; }
    setTab(tabs[tabs.indexOf(tab) + 1]);
    setTimeout(() => window.scrollTo({ top: 0 }), 0);
  };
  const submit = (ev) => {
    ev.preventDefault();
    if (!last) return goNext();
    const er = { ...validate(fields, v, ctx), ...(vx ? vx(v) : {}) };
    setE(er);
    const bad = fields.find((f) => er[f.k]);
    if (bad || Object.values(er).some(Boolean)) {
      notify("Please fix the highlighted fields", "bad"); if (bad && bad.tab) setTab(bad.tab);
      setTimeout(() => { const el = document.querySelector(".in.bad") || document.querySelector(".err"); if (el) { el.scrollIntoView({ block: "center" }); if (el.focus) el.focus(); } }, 60);
      return;
    }
    try { onSave(v); } catch (err) { notify("Could not save: " + err.message, "bad"); }
  };
  const shown = fields.filter((f) => !tabs || f.tab === tab);
  return (
    <form noValidate onSubmit={submit}>
      {Object.values(e).some(Boolean) && <div className="banner" role="alert">Please fix the highlighted fields before saving.{tabs ? " Check every tab marked with a red dot." : ""}</div>}
      {tabs && <div className="tabs">{tabs.map((t) => <button type="button" key={t} className={"tab" + (tab === t ? " on" : "")} onClick={() => setTab(t)}>{t}{fields.some((f) => f.tab === t && e[f.k]) && <span className="dot" />}</button>)}</div>}
      <div className={"g g" + cols}>{shown.map((f) => <Fld key={f.k} f={f} v={v} set={set} err={e[f.k]} idp={idp} />)}</div>
      {extra && extra(v, set, e)}
      <div className="row" style={{ justifyContent: block ? "stretch" : "flex-start", marginTop: 12 }}>
        {onCancel && <button type="button" className="btn" onClick={onCancel}>Cancel</button>}
        {tabs && tabs.indexOf(tab) > 0 && <button type="button" className="btn" onClick={() => setTab(tabs[tabs.indexOf(tab) - 1])}>Previous</button>}
        <button type="submit" className={"btn p" + (block ? " w" : "")}>{last ? label : "Next"}</button>
      </div>
    </form>
  );
}

/* ---------- Excel (.xlsx) export, no libraries ---------- */
const CRC = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = (b) => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const u16 = (n) => [n & 255, (n >> 8) & 255];
const u32 = (n) => [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255];
function zipStore(files) {
  const enc = new TextEncoder(), out = [], cd = [];
  let off = 0;
  files.forEach(([name, text]) => {
    const nb = enc.encode(name), data = enc.encode(text), crc = crc32(data);
    const head = [0x50, 0x4b, 3, 4, ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x5821), ...u32(crc), ...u32(data.length), ...u32(data.length), ...u16(nb.length), ...u16(0)];
    out.push(new Uint8Array(head), nb, data);
    cd.push(new Uint8Array([0x50, 0x4b, 1, 2, ...u16(20), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x5821), ...u32(crc), ...u32(data.length), ...u32(data.length), ...u16(nb.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(off)]), nb);
    off += head.length + nb.length + data.length;
  });
  const cdSize = cd.reduce((s, x) => s + x.length, 0);
  const end = new Uint8Array([0x50, 0x4b, 5, 6, ...u16(0), ...u16(0), ...u16(files.length), ...u16(files.length), ...u32(cdSize), ...u32(off), ...u16(0)]);
  return new Blob([...out, ...cd, end], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}
const xesc = (x) => String(x).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const xcol = (i) => { let s = ""; i++; while (i > 0) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; };
function exportXlsx(name, headers, rows, money = []) {
  const NS = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", RN = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  const cell = (v, r, c, style) => {
    const ref = xcol(c) + (r + 1);
    if (typeof v === "number" && isFinite(v)) return `<c r="${ref}"${style ? ` s="${style}"` : ""}><v>${v}</v></c>`;
    return v === "" || v == null ? "" : `<c r="${ref}" t="inlineStr"${style ? ` s="${style}"` : ""}><is><t xml:space="preserve">${xesc(v)}</t></is></c>`;
  };
  const widths = headers.map((h, c) => Math.min(50, Math.max(10, String(h).length + 2, ...rows.map((r) => String(r[c] ?? "").length + 2))));
  const sheet = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="${NS}"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("")}</cols><sheetData><row r="1">${headers.map((h, c) => cell(String(h), 0, c, 1)).join("")}</row>${rows.map((row, r) => `<row r="${r + 2}">${row.map((v, c) => cell(v, r + 1, c, money[c] ? 2 : 0)).join("")}</row>`).join("")}</sheetData><autoFilter ref="A1:${xcol(headers.length - 1)}${rows.length + 1}"/></worksheet>`;
  const sn = xesc(String(name).replace(/[\[\]:*?/\\]/g, " ").slice(0, 31));
  const files = [
    ["[Content_Types].xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`],
    ["_rels/.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${RN}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ["xl/workbook.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="${NS}" xmlns:r="${RN}"><sheets><sheet name="${sn}" sheetId="1" r:id="rId1"/></sheets></workbook>`],
    ["xl/_rels/workbook.xml.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${RN}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${RN}/styles" Target="styles.xml"/></Relationships>`],
    ["xl/styles.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="${NS}"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFD6208F"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/><xf numFmtId="4" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs></styleSheet>`],
    ["xl/worksheets/sheet1.xml", sheet],
  ];
  const a = document.createElement("a");
  a.href = URL.createObjectURL(zipStore(files));
  a.download = `${String(name).replace(/[^A-Za-z0-9]+/g, "_")}_${today()}.xlsx`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/* ---------- read-only record view ---------- */
function Detail({ fields, r, tabs, cols }) {
  const show = (f) => { const x = r[f.k]; if (f.type === "photo") return x ? <img src={x} alt="" style={{ width: 90, height: 90, borderRadius: 8, objectFit: "cover" }} /> : "-"; return x === undefined || x === "" ? "-" : String(x); };
  const grid = (fs) => <div className={"g g" + Math.min(cols, 3)}>{fs.map((f) => <div className="f" key={f.k} style={f.ta || f.type === "photo" ? { gridColumn: "1/-1" } : null}><label>{f.l}</label><div style={{ whiteSpace: "pre-wrap", minHeight: 20 }}>{show(f)}</div></div>)}</div>;
  return tabs ? tabs.map((t) => <div key={t}><h3 style={{ margin: "14px 0 6px" }}>{t}</h3>{grid(fields.filter((f) => f.tab === t))}</div>) : grid(fields);
}

/* ---------- generic list + form (CRUD) ---------- */
function Crud({ mod, title, one, rows, setRows, fields, prefix, list, filter, seed = {}, before, extra, vx, tabs, flow, cols = 3, onSaved, rowAct, viewExtra, noExport, xcols }) {
  const { can, notify } = useContext(Ctx);
  const [mode, setMode] = useState(null);
  const [vw, setVw] = useState(null);
  const vr = vw ? rows.find((x) => x.id === vw.id) : null;
  const [q, setQ] = useState("");
  const [fv, setFv] = useState("");
  const shown = rows.filter((r) => (!q || JSON.stringify(Object.values(r)).toLowerCase().includes(q.toLowerCase())) && (!fv || r[filter.k] === fv));
  const doExport = () => {
    if (!shown.length) return notify(`There are no ${title.toLowerCase()} to export yet`, "bad");
    const cols = xcols || [...(fields.some((f) => f.k === "code") ? [] : [["Code", (r) => r.code]]), ...fields.filter((f) => f.type !== "photo").map((f) => [f.l, f.type === "number" ? (r) => (r[f.k] === "" || r[f.k] == null ? "" : +r[f.k]) : (r) => r[f.k]])];
    exportXlsx(title, cols.map((c) => c[0]), shown.map((r) => cols.map((c) => { const v = c[1](r); return v == null ? "" : v; })), cols.map((c) => !!c[2]));
    notify(`Exported ${shown.length} record${shown.length > 1 ? "s" : ""} to Excel`);
  };
  const save = (v) => {
    const r = before ? before(v, rows) : v;
    if (r.id) { setRows((rs) => rs.map((x) => (x.id === r.id ? r : x))); notify(`${one} updated`); if (onSaved) onSaved(r); }
    else { const nw = { ...r, id: Date.now(), code: nextCode(rows, prefix) }; setRows((rs) => [...rs, nw]); notify(`${one} saved`); if (onSaved) onSaved(nw); }
    setMode(null);
  };
  const del = (r) => { if (window.confirm(`Delete ${r.code}?`)) { setRows((rs) => rs.filter((x) => x.id !== r.id)); setVw(null); notify(`${one} deleted`); } };
  const move = (r, s) => { setRows((rs) => rs.map((x) => (x.id === r.id ? { ...x, status: s } : x))); notify(`${r.code} marked ${s}`); };
  return (
    <>
      <Head t={title}>{!mode && !vr && !noExport && <button className="btn" onClick={doExport}>Export to Excel</button>}{!mode && !vr && can(mod, "create") && <button className="btn p" onClick={() => setMode({})}>New {one.toLowerCase()}</button>}</Head>
      {mode ? (
        <div className="card"><h3>{mode.id ? `Edit ${mode.code}` : `New ${one.toLowerCase()}`}</h3>
          <Form fields={fields} init={mode.id ? mode : { ...seed }} onSave={save} onCancel={() => setMode(null)} cols={cols} extra={extra} vx={vx} ctx={{ rows }} tabs={tabs} label={`Save ${one.toLowerCase()}`} /></div>
      ) : vr ? (
        <div className="card">
          <div className="row" style={{ marginBottom: 10 }}><h3 style={{ margin: 0 }}>{one} {vr.code}</h3>
            <span className="row">
              <button className="btn" onClick={() => setVw(null)}>Back to list</button>
              {can(mod, "edit") && (!flow || vr.status === "Draft") && <button className="btn" onClick={() => { setMode(vr); setVw(null); }}>Edit</button>}
              {can(mod, "delete") && <button className="btn" onClick={() => del(vr)}>Delete</button>}
              {rowAct && rowAct(vr)}
            </span></div>
          <Detail fields={fields} r={vr} tabs={tabs} cols={cols} />
          {viewExtra && viewExtra(vr)}
        </div>
      ) : (
        <div className="card">
          <div className="g g3" style={{ marginBottom: 10 }}>
            <input className="in" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
            {filter && <select className="in" value={fv} onChange={(e) => setFv(e.target.value)} aria-label={filter.l}><option value="">All {filter.l.toLowerCase()}</option>{filter.opts.map((o) => <option key={o}>{o}</option>)}</select>}
          </div>
          <Tbl h={[...list.map((x) => x[0]), "Action"]} r={shown.map((r) => [...list.map((x) => x[1](r)),
            <span className="row" style={{ justifyContent: "flex-start", gap: 4 }}>
              <button className="btn mini" onClick={() => setVw(r)}>View</button>
              {can(mod, "edit") && (!flow || r.status === "Draft") && <button className="btn mini" onClick={() => setMode(r)}>Edit</button>}
              {can(mod, "delete") && <button className="btn mini" onClick={() => del(r)}>Delete</button>}
              {rowAct && rowAct(r)}
              {flow && (flow[r.status] || []).filter((a) => !a[2] || can(mod, a[2])).map((a) => <button key={a[0]} className="btn mini" onClick={() => move(r, a[1])}>{a[0]}</button>)}
            </span>])} />
          <small style={{ color: "var(--mut)" }}>{shown.length} of {rows.length} records</small>
        </div>
      )}
    </>
  );
}

/* ---------- quotation ---------- */
const DEFTAX = () => [{ n: "CGST", on: false, rate: 9 }, { n: "SGST", on: false, rate: 9 }, { n: "IGST", on: false, rate: 18 }, { n: "VAT", on: false, rate: 5 }];
const calc = (v) => {
  const L = v.lines || [];
  const rd = (x) => (!v.currency || v.currency === "INR" ? Math.round(x) : Math.round(x * 100) / 100);
  const gross = rd(L.reduce((s, l) => s + (l.inc ? 0 : (+l.qty || 0) * (+l.rate || 0)), 0));
  const disc = rd(L.reduce((s, l) => s + (l.inc ? 0 : ((+l.qty || 0) * (+l.rate || 0) * (+l.disc || 0)) / 100), 0));
  const sub = gross - disc;
  const tl = (v.taxes || []).filter((t) => t.on).map((t) => ({ n: t.n, rate: +t.rate || 0, amt: rd((sub * (+t.rate || 0)) / 100) }));
  const tax = tl.reduce((s, t) => s + t.amt, 0);
  return { gross, disc, sub, tl, tax, total: sub + tax };
};

/* ---------- quotation helpers: number, words, company formats ---------- */
const fd = (d) => String(d || "").split("-").reverse().join("/");
const fy = (d) => { const [y, mo] = String(d).split("-").map(Number); const s = mo >= 4 ? y : y - 1; return `${String(s).slice(2)}-${String(s + 1).slice(2)}`; };
const initials = (n) => n.trim().split(/\s+/).filter((w) => /^[A-Za-z]/.test(w) && !["of", "and", "the", "for"].includes(w.toLowerCase())).map((w) => w[0]).join("").slice(0, 5).toUpperCase();
const ONES = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
const two = (n) => (n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? "-" + ONES[n % 10] : ""));
const three = (n) => (n >= 100 ? ONES[Math.floor(n / 100)] + " Hundred" + (n % 100 ? " " : "") : "") + two(n % 100);
const words = (amt) => {
  const n = Math.round(amt);
  if (!n) return "Zero Only";
  const p = [], cr = Math.floor(n / 1e7), lk = Math.floor(n / 1e5) % 100, th = Math.floor(n / 1e3) % 100, rest = n % 1000;
  if (cr) p.push(three(cr) + " Crore");
  if (lk) p.push(two(lk) + " Lakh");
  if (th) p.push(two(th) + " Thousand");
  if (rest) p.push(three(rest));
  return p.join(" ") + " Only";
};
const SYM = { INR: "₹", USD: "$", EUR: "€" };
const WARR = "One Year Warranty / 12 Months from the date of shipment but not longer than duration indicated plus one month after shipment.";
const COMP = {
  "Scientia Life Technologies LLP": {
    key: "S", code: "SCIENTIA", sign: "For Scientia Life Technologies LLP",
    addr: ["207, Surya House, Road No. 7,", "Golvalkar Guruji Marg, Vidyavihar Station Road,", "Vidyavihar (E), Mumbai – 400077", "E-mail: sales@scientia.co.in", "www.scientia.co.in"],
    terms: (q) => ["Order to be placed on: Scientia Life Technologies LLP - 207, Surya House, Road No.7, Vidyavihar Station Road, Vidyavihar East, Mumbai – 400077, Maharashtra, India.", "Above prices includes only supply of items.", "DELIVERY: 8-10 weeks or earlier from the receipt of confirmed Purchase Order.", "TERMS OF PAYMENT: 100% Advance Payment required along with purchase order.",
      `WARRANTY: ${WARR} Warranty covers part due to defective parts or production of the product. The warranty does not cover any damage due to mishandling of the product or operational procedure, etc. Warranty subject to acceptable normal usage within the specified limitations and operating conditions.`, ...(q.hsn ? [`HSN Code: ${q.hsn}`] : [])],
  },
  "MassTech LAS Pvt. Ltd.": {
    key: "M", code: "MTLAS", sign: "For MassTech LAS Private Limited",
    foot: ["MassTech LAS Private Limited", "F3, Duplex Bungalow, New Nataraj CHS, Pestom Sagar, Road No. 6, Chembur, Mumbai- 400089, Maharashtra, India", "Phone: +91 22 25085323 Fax: +91 22 25085322 Email: schawan@apmaldi.com Website: www.apmaldi.com", "CIN: U33200MH2021PTC360899"],
    terms: (q, days, gr) => ["Order to be placed on: MassTech LAS Pvt. Ltd - F3, Duplex Bungalow, New Nataraj CHS, Pestom Sagar, Road No. 6, Chembur, Mumbai – 400089.", "Please specify an input voltage and country: 115 VAC (USA), 230 VAC-NEMA 6-15 (USA), 230 VAC (Europe), or 230 VAC (UK).", "A standard 115 VAC (USA) plug is supplied if not specified in the order.", "Above prices includes standard installation.", "DELIVERY: 12 weeks or earlier from the receipt of confirmed Purchase Order.", "TERMS OF PAYMENT: 100% Advance Payment required along with purchase order.",
      `WARRANTY: Standard limited ${WARR} Warranty covers both parts and labor due to defective parts or production of the product. The warranty does not cover consumables and any damage due to mishandling of the product or operational procedure, etc. Factory repair of the unit; shipping party pays for shipping. Warranty subject to acceptable normal usage within the specified limitations and operating conditions.`,
      "Onsite Installation, support and training Included. Note: The installation must be scheduled within 30 days of shipping the product. Late installation may affect your warranty terms.", `GST Extra: ${gr || 18}% as Applicable`, `Validity of Offer: ${days} Days`],
  },
};

function Lines({ v, set, e }) {
  const L = v.lines || [];
  const upd = (i, o) => set("lines", L.map((l, j) => (j === i ? { ...l, ...o } : l)));
  const pick = (i, name) => { const p = PRODUCTS.find((x) => x.n === name); const l = L[i]; upd(i, p && l.item !== name ? { item: name, rate: p.r, code: p.code || l.code, desc: p.desc || l.desc } : { item: name }); };
  const TX = v.taxes || DEFTAX();
  const setTx = (i, o) => set("taxes", TX.map((x, j) => (j === i ? { ...x, ...o } : x)));
  const t = calc({ ...v, taxes: TX });
  return (
    <div className="card" style={{ marginTop: 12 }}><h3>Items</h3>
      <datalist id="prods">{PRODUCTS.map((p) => <option key={p.n} value={p.n} />)}</datalist>
      <div className="tw"><table><thead><tr><th>#</th><th>Item</th><th>Qty</th><th>Rate</th><th>Disc %</th><th>Included</th><th>Amount</th><th /></tr></thead>
        <tbody>{L.map((l, i) => (
          <Fragment key={i}>
            <tr><td>{i + 1}</td>
              <td><input className="in" list="prods" aria-label="Item" placeholder="Item name" style={{ minWidth: 220 }} value={l.item} onChange={(ev) => pick(i, ev.target.value)} /></td>
              <td><input className="in" type="number" min="1" aria-label="Quantity" style={{ width: 70 }} value={l.qty} onChange={(ev) => upd(i, { qty: ev.target.value })} /></td>
              <td><input className="in" type="number" min="0" aria-label="Rate" style={{ width: 120 }} value={l.rate} disabled={!!l.inc} onChange={(ev) => upd(i, { rate: ev.target.value })} /></td>
              <td><input className="in" type="number" min="0" max="100" aria-label="Discount" style={{ width: 70 }} value={l.disc} disabled={!!l.inc} onChange={(ev) => upd(i, { disc: ev.target.value })} /></td>
              <td><input type="checkbox" aria-label="Included in price" checked={!!l.inc} onChange={() => upd(i, { inc: !l.inc })} /></td>
              <td>{l.inc ? "Included" : money((+l.qty || 0) * (+l.rate || 0) * (1 - (+l.disc || 0) / 100))}</td>
              <td><button type="button" className="btn mini" onClick={() => set("lines", L.filter((_, j) => j !== i))}>Remove</button></td></tr>
            <tr><td /><td colSpan={7}><div className="g g2"><input className="in" aria-label="Item code" placeholder="Item code or SKU" value={l.code || ""} onChange={(ev) => upd(i, { code: ev.target.value })} /><textarea className="in" aria-label="Description" placeholder="Description (printed on the quotation)" value={l.desc || ""} onChange={(ev) => upd(i, { desc: ev.target.value })} /></div></td></tr>
          </Fragment>))}</tbody></table></div>
      {e.lines && <div className="err">{e.lines}</div>}
      <p><button type="button" className="btn" onClick={() => set("lines", [...L, { item: "", qty: 1, rate: "", disc: 0, code: "", desc: "", inc: false }])}>Add item</button></p>
      <div className="g g2" style={{ marginTop: 8 }}>
        <div className="card"><h3>Tax</h3>
          {TX.map((x, i) => (
            <div className="row" key={x.n} style={{ marginBottom: 6 }}>
              <label><input type="checkbox" checked={x.on} onChange={() => setTx(i, { on: !x.on })} /> {x.n}</label>
              <span><input className="in" type="number" min="0" max="100" aria-label={`${x.n} rate`} style={{ width: 80 }} value={x.rate} disabled={!x.on} onChange={(ev) => setTx(i, { rate: ev.target.value })} /> %</span>
            </div>))}
          {e.taxes && <div className="err">{e.taxes}</div>}
          <small style={{ color: "var(--mut)" }}>Tick the taxes that apply. Leave all unticked for no tax.</small></div>
        <div className="card tot" style={{ width: "100%" }}>
          <div className="row"><span>Total</span><span>{money(t.gross)}</span></div>
          {t.disc > 0 && <div className="row"><span>Discount</span><span>- {money(t.disc)}</span></div>}
          {t.tl.map((x) => <div className="row" key={x.n}><span>{x.n} ({x.rate}%)</span><span>{money(x.amt)}</span></div>)}
          <div className="row"><b>Grand total</b><b>{money(t.total)}</b></div></div>
      </div>
    </div>
  );
}
const lineCheck = (v) => {
  const L = v.lines || [], er = {};
  if (!L.some((l) => l.item && !l.inc)) er.lines = "Add at least one priced item";
  else if (L.some((l) => l.item && (!(+l.qty > 0) || (!l.inc && !(+l.rate > 0)) || +l.disc < 0 || +l.disc > 100))) er.lines = "Each item needs a quantity above 0 and a rate above 0 (or tick Included). Discount must be 0 to 100";
  if ((v.taxes || []).some((t) => t.on && (t.rate === "" || isNaN(+t.rate) || +t.rate < 0 || +t.rate > 100))) er.taxes = "Each selected tax needs a rate from 0 to 100";
  return er;
};

/* ---------- printable quotation (one layout per company) ---------- */
function QPrint({ q, onClose }) {
  const co = COMP[q.company] || COMP[Object.keys(COMP)[0]];
  const sci = co.key === "S";
  const t = calc(q), sym = SYM[q.currency] || "";
  const m = (n) => `${sym} ${money(n)}`;
  const days = Math.max(0, Math.round((new Date(q.due) - new Date(q.date)) / 864e5));
  const gst = t.tl.filter((x) => x.n !== "VAT"), vat = t.tl.filter((x) => x.n === "VAT");
  const gr = gst.reduce((s, x) => s + x.rate, 0);
  const tot = [["Total:", t.gross]];
  if (t.disc > 0) tot.push(["Discount:", t.disc], ["Final Total:", t.sub]);
  if (gst.length) tot.push([`GST ${gr}% Extra:`, gst.reduce((s, x) => s + x.amt, 0)]);
  vat.forEach((x) => tot.push([`VAT ${x.rate}% Extra:`, x.amt]));
  if (t.tl.length) tot.push(["Final Total:", t.total]);
  const terms = (q.terms || "").trim() ? q.terms.split("\n").filter((x) => x.trim()) : co.terms(q, days, gr);
  const extra = sci ? [`Validity of Quotation: ${days} Days`, `GST No: ${q.clientGst || ""}`, `PAN No: ${q.clientPan || ""}`] : [];
  const n = sci ? 5 : 4;
  return createPortal(
    <div className="qover">
      <div className="qbar"><button className="btn" onClick={onClose}>Close</button><button className="btn p" onClick={() => window.print()}>Print or save as PDF</button></div>
      <div className="qsheet">
        {sci ? (<><div style={{ textAlign: "center" }}><img src={logo} alt="" style={{ width: 130 }} /></div><div style={{ textAlign: "right", fontSize: 11, color: "#555", marginBottom: 8 }}>{co.addr.map((a) => <div key={a}>{a}</div>)}</div></>)
          : <div style={{ textAlign: "center", fontSize: 30, letterSpacing: 3, margin: "4px 0 8px" }}>MassTech<span style={{ color: "#e0252b" }}> ●</span></div>}
        <table><colgroup><col style={{ width: "52%" }} /><col style={{ width: "28%" }} /><col style={{ width: "20%" }} /></colgroup><tbody>
          <tr><td colSpan={3} className="ttl">QUOTATION</td></tr>
          <tr><td colSpan={3} className="b">TO,</td></tr>
          <tr><td rowSpan={2 + extra.length}><div className="b">{q.party}</div>{(q.clientAddress || "").split("\n").map((a, i) => <div key={i}>{a}</div>)}</td><td className="c b">Quotation No</td><td className="c b">DATE</td></tr>
          <tr><td className="c">{q.qno || q.code}</td><td className="c">{fd(q.date)}</td></tr>
          {extra.map((x) => <tr key={x}><td colSpan={2}>{x}</td></tr>)}
          {q.contact && <tr><td colSpan={3}>Kind Attn: {q.contact}</td></tr>}
          <tr><td colSpan={3} className="c b u">SUBJECT: {q.subject}</td></tr>
        </tbody></table>
        <table><colgroup>{(sci ? [9, 41, 17, 8, 25] : [10, 56, 10, 24]).map((w, i) => <col key={i} style={{ width: w + "%" }} />)}</colgroup><tbody>
          <tr><td className="c b">Serial #</td><td className="c b">ITEM DESCRIPTION</td>{sci && <td className="c b">Unit Price</td>}<td className="c b">{sci ? "Qty" : "Quantity"}</td><td className="c b">Amount In INR</td></tr>
          {(q.lines || []).map((l, i) => (
            <tr key={i}><td className="c">{i + 1}</td>
              <td>{l.code && <div className="b">{sci ? "" : "SKU : "}{l.code}</div>}<div>{l.item}</div>{l.desc && <div className="pre">{l.desc}</div>}</td>
              {sci && <td className="c">{l.inc ? "" : m(l.rate)}</td>}<td className="c">{l.qty}</td>
              <td className="c">{l.inc ? "INCLUDED" : m((+l.qty || 0) * (+l.rate || 0))}</td></tr>))}
          {tot.map(([a, b], i) => <tr key={i}><td colSpan={n - 1} className="r b">{a}</td><td className="b">{m(b)}</td></tr>)}
          <tr><td colSpan={n} className="b">INR In Words: {words(t.total)}.</td></tr>
        </tbody></table>
        <table><tbody>
          <tr><td colSpan={2} className="c b hd">TERMS &amp;CONDITIONS</td></tr>
          {terms.map((x, i) => <tr key={i}><td colSpan={2}>{i + 1}. {x}</td></tr>)}
          <tr><td colSpan={2} className="r b">{co.sign}</td></tr>
          <tr><td style={{ height: 90, width: "60%" }} /><td /></tr>
          <tr><td colSpan={2} className="r b">Authorized Signatory</td></tr>
        </tbody></table>
        {!sci && <div className="qfoot">{co.foot.map((x) => <div key={x}>{x}</div>)}</div>}
      </div>
    </div>, document.body);
}

function DocItems({ r }) {
  const t = calc(r);
  return (
    <>
      <p style={{ margin: "14px 0 0" }}>Status: <Bdg s={r.status} /></p>
      <h3 style={{ margin: "14px 0 6px" }}>Items</h3>
      <Tbl h={["#", "Item", "Code", "Qty", "Rate", "Disc %", "Amount"]} r={(r.lines || []).map((l, i) => [i + 1, <div style={{ maxWidth: 380, whiteSpace: "normal" }}>{l.item}{l.desc && <small style={{ display: "block", color: "var(--mut)" }}>{l.desc}</small>}</div>, l.code || "-", l.qty, l.inc ? "-" : money(l.rate), l.inc ? "-" : l.disc, l.inc ? "Included" : money((+l.qty || 0) * (+l.rate || 0) * (1 - (+l.disc || 0) / 100))])} />
      <div className="card tot" style={{ marginLeft: "auto", marginTop: 10 }}>
        <div className="row"><span>Total</span><span>{money(t.gross)}</span></div>
        {t.disc > 0 && <div className="row"><span>Discount</span><span>- {money(t.disc)}</span></div>}
        {t.tl.map((x) => <div className="row" key={x.n}><span>{x.n} ({x.rate}%)</span><span>{money(x.amt)}</span></div>)}
        <div className="row"><b>Grand total</b><b>{money(t.total)}</b></div></div>
    </>
  );
}

/* Quotation screen (purchase orders now use the dedicated PurchaseOrders screen below) */
function Doc({ mod, title, one, prefix, party, rowsKey, flow }) {
  const { db, up } = useContext(Ctx);
  const [pr, setPr] = useState(null);
  const isQ = rowsKey === "quotations";
  const common = [T("date", "Date", { type: "date", req: 1 }), T("due", isQ ? "Valid until" : "Delivery date", { type: "date", req: 1, check: (x, v) => (x < v.date ? "Must be on or after the date" : "") }), D("currency", "Currency", ["INR", "USD", "EUR"], 1)];
  const f = isQ
    ? [D("company", "Issuing company", Object.keys(COMP), 1), T("party", "Client name", { req: 1 }), T("clientAddress", "Client address (one line per row)", { ta: 1, req: 1 }), T("contact", "Kind attention"),
      T("clientGst", "Client GST number", { up: 1, re: RE.gst, msg: "Enter a valid 15-character GSTIN" }), T("clientPan", "Client PAN", { up: 1, re: RE.pan, msg: "Enter a valid PAN, for example ABCDE1234F" }),
      T("clientCode", "Client code for quotation number", { up: 1, p: "Auto, for example IISC", re: /^[A-Z0-9]{2,8}$/, msg: "Use 2 to 8 letters or numbers" }), T("subject", "Subject", { req: 1, p: "Our Offer for ..." }), T("hsn", "HSN code"),
      ...common, T("terms", "Terms and conditions (one per line)", { ta: 1, p: "Leave blank to use the default terms of the selected company" })]
    : [D("party", "Vendor", db.vendors.map((x) => x.name), 1), T("contact", "Contact person"), ...common, T("terms", "Terms and notes", { ta: 1 })];
  const before = (v, rs) => {
    const lines = v.lines.filter((l) => l.item);
    const o = { ...v, lines, total: calc({ ...v, lines }).total };
    if (isQ && !v.qno) {
      o.clientCode = (v.clientCode || initials(v.party)).toUpperCase();
      const seq = Math.max(0, ...rs.filter((r) => r.company === v.company && r.qno).map((r) => parseInt(r.qno.split("/")[2]) || 0)) + 1;
      o.qno = `${COMP[v.company].code}/${o.clientCode}/${String(seq).padStart(3, "0")}/${fy(v.date)}`;
    }
    return o;
  };
  return (
    <>
      <Crud mod={mod} title={title} one={one} rows={db[rowsKey]} setRows={up(rowsKey)} fields={f} prefix={prefix} flow={flow} filter={{ k: "status", l: "Status", opts: Object.keys(flow).concat(["Accepted", "Approved", "Rejected"]).filter((x, i, a) => a.indexOf(x) === i) }}
        seed={{ date: today(), currency: "INR", taxes: DEFTAX(), status: "Draft", ...(isQ ? { company: Object.keys(COMP)[0] } : {}), lines: [{ item: "", qty: 1, rate: "", disc: 0, code: "", desc: "", inc: false }] }}
        before={before} vx={lineCheck} viewExtra={(r) => <DocItems r={r} />} extra={(v, set, e) => <Lines v={v} set={set} e={e} />}
        noExport={isQ} xcols={isQ ? undefined : [["Code", (r) => r.code], ["Vendor", (r) => r.party], ["Contact", (r) => r.contact || ""], ["Date", (r) => r.date], ["Delivery date", (r) => r.due], ["Currency", (r) => r.currency], ["Status", (r) => r.status], ["Total", (r) => r.total, true], ["Items", (r) => (r.lines || []).map((l) => `${l.item} x ${l.qty}`).join("; ")], ["Terms", (r) => r.terms || ""]]}
        onSaved={isQ ? setPr : undefined} rowAct={isQ ? (r) => <button className="btn mini" onClick={() => setPr(r)}>Print</button> : undefined}
        list={[["No.", (r) => (isQ ? r.qno || r.code : r.code)], [party === "client" ? "Client" : "Vendor", (r) => r.party], ["Date", (r) => r.date], [isQ ? "Valid until" : "Delivery", (r) => r.due], ["Total", (r) => `${r.currency} ${money(r.total)}`], ["Status", (r) => <Bdg s={r.status} />]]} />
      {pr && <QPrint q={pr} onClose={() => setPr(null)} />}
    </>
  );
}

/* ---------- purchase order (create form + recent list) ---------- */
const PO_CATS = {
  "Columns and consumables": ["Performance Column - 60/100 SPD", "Sample preparation kit"],
  "Instruments": ["MT Explorer 30 Elite 2000 Pharma Mass Analyzer", "HPLC system", "UV-Vis spectrophotometer", "Analytical balance"],
  "Services": ["Maintenance contract"],
};
const PO_GST = ["0", "5", "12", "18", "28"];
const OWN_STATE = "27"; // Maharashtra: vendor GSTIN starting with 27 means CGST + SGST, otherwise IGST
const r2 = (x) => Math.round((+x || 0) * 100) / 100;
const rupee = (n) => "₹ " + money(n);

const poNumber = (rows, date) => {
  const y = String(date || today()).slice(0, 4);
  const n = Math.max(0, ...rows.filter((r) => String(r.poNo || "").startsWith(`PO-${y}-`)).map((r) => parseInt(r.poNo.split("-")[2]) || 0)) + 1;
  return `PO-${y}-${String(n).padStart(4, "0")}`;
};

/* Discount is optional: either a % or a flat amount per item (the form allows only one of them) */
const lineVal = (l) => (+l.qty || 0) * (+l.rate || 0);
const lineDisc = (l) => r2((lineVal(l) * (+l.discPct || 0)) / 100 + (+l.discAmt || 0));
const lineNet = (l) => r2(lineVal(l) - lineDisc(l));

const poCalc = (items, vendorGst) => {
  const L = items || [];
  const gross = r2(L.reduce((s, l) => s + lineVal(l), 0));
  const disc = r2(L.reduce((s, l) => s + lineDisc(l), 0));
  const taxable = r2(gross - disc);
  const tax = r2(L.reduce((s, l) => s + (lineNet(l) * (+l.gst || 0)) / 100, 0));
  const intra = !vendorGst || String(vendorGst).slice(0, 2) === OWN_STATE;
  return { gross, disc, taxable, intra, cgst: intra ? r2(tax / 2) : 0, sgst: intra ? r2(tax / 2) : 0, igst: intra ? 0 : tax, tax, total: r2(taxable + tax) };
};

function PoSheet({ po, vendor, onClose }) {
  const t = poCalc(po.items, vendor && vendor.gst);
  return createPortal(
    <div className="qover">
      <div className="qbar"><button className="btn" onClick={onClose}>Close</button><button className="btn p" onClick={() => window.print()}>Print or save as PDF</button></div>
      <div className="qsheet">
        <table><colgroup><col style={{ width: "50%" }} /><col style={{ width: "50%" }} /></colgroup><tbody>
          <tr><td colSpan={2} className="ttl">PURCHASE ORDER</td></tr>
          <tr><td><div className="b">PO number</div>{po.poNo}</td><td><div className="b">Date</div>{fd(po.date)}</td></tr>
          <tr><td><div className="b">Vendor</div>{po.vendor}{vendor && vendor.gst && <div>GST: {vendor.gst}</div>}</td><td><div className="b">Expected delivery</div>{po.due ? fd(po.due) : "-"}</td></tr>
          <tr><td colSpan={2}><div className="b">Deliver to</div><div className="pre">{po.address}</div></td></tr>
        </tbody></table>
        <table><colgroup>{[6, 36, 8, 14, 10, 12, 14].map((w, i) => <col key={i} style={{ width: w + "%" }} />)}</colgroup><tbody>
          <tr>{["#", "Item", "Qty", "Rate", "Discount", "GST %", "Amount"].map((h) => <td key={h} className="c b hd">{h}</td>)}</tr>
          {(po.items || []).map((l, i) => <tr key={i}><td className="c">{i + 1}</td><td><div>{l.item}</div><small>{l.cat}</small></td><td className="c">{l.qty}</td><td className="r">{money(l.rate)}</td><td className="c">{(+l.discPct || 0) > 0 && <div>{l.discPct}%</div>}{(+l.discAmt || 0) > 0 && <div>{money(l.discAmt)}</div>}{!(+l.discPct > 0) && !(+l.discAmt > 0) && "-"}</td><td className="c">{l.gst}</td><td className="r">{money(lineNet(l))}</td></tr>)}
          {[["Subtotal", t.gross], ["Discount", t.disc], ["Taxable amount", t.taxable], ...(t.intra ? [["CGST", t.cgst], ["SGST", t.sgst]] : [["IGST", t.igst]]), ["Final PO amount", t.total]].map(([a, b]) => <tr key={a}><td colSpan={6} className="r b">{a}</td><td className="r b">{money(b)}</td></tr>)}
          <tr><td colSpan={7} className="b">In words: {words(t.total)}.</td></tr>
        </tbody></table>
        <table><tbody>
          <tr><td className="c b hd">TERMS &amp; CONDITIONS</td></tr>
          <tr><td className="pre" style={{ minHeight: 60 }}>{po.terms || "-"}</td></tr>
          {po.attach && <tr><td>Attachment: {po.attach.name}</td></tr>}
          <tr><td className="r b">For Scientia Life Technologies LLP</td></tr>
          <tr><td style={{ height: 80 }} /></tr>
          <tr><td className="r b">Authorized Signatory</td></tr>
        </tbody></table>
      </div>
    </div>, document.body);
}

function PurchaseOrders() {
  const { db, up, can, notify } = useContext(Ctx);
  const blank = () => ({ date: today(), vendor: "", items: [], address: "", due: "", terms: "", attach: null });
  const none = { cat: "", item: "", qty: "", rate: "", discPct: "", discAmt: "", gst: "" };
  const [f, setF] = useState(blank);
  const [it, setIt] = useState(none);
  const [ed, setEd] = useState(null);
  const [er, setEr] = useState({});
  const [ie, setIe] = useState({});
  const [pv, setPv] = useState(null);
  const [q, setQ] = useState("");
  const [st, setSt] = useState("");
  const [ps, setPs] = useState(10);
  const [pg, setPg] = useState(1);
  const top = useRef(null);

  const rows = db.pos;
  const vendor = db.vendors.find((v) => v.name === f.vendor);
  const t = poCalc(f.items, vendor && vendor.gst);
  const setField = (k, v) => { setF((p) => ({ ...p, [k]: v })); setEr((p) => ({ ...p, [k]: undefined })); };

  /* item entry: discount % and discount amount are optional; entering one disables the other */
  const chg = (k, val) => setIt((p) => {
    const n = { ...p, [k]: val };
    if (k === "cat") n.item = "";
    if (k === "item") { const pr = PRODUCTS.find((x) => x.n === val); if (pr) n.rate = String(pr.r); }
    return n;
  });
  const field = (k) => (ev) => { chg(k, ev.target.value); setIe((p) => ({ ...p, [k]: undefined })); };

  const addItem = () => {
    const e = {}, base = (+it.qty || 0) * (+it.rate || 0);
    if (!it.cat) e.cat = "Select a category";
    if (!it.item) e.item = it.cat ? "Select an inventory item" : "Select a category first";
    if (!(+it.qty > 0)) e.qty = "Enter a quantity above 0";
    if (!(+it.rate > 0)) e.rate = "Enter a rate above 0";
    // discounts are optional; only check them when something is entered
    if (it.discPct !== "" && (isNaN(+it.discPct) || +it.discPct < 0 || +it.discPct > 100)) e.discPct = "Enter 0 to 100";
    if (it.discAmt !== "" && (isNaN(+it.discAmt) || +it.discAmt < 0)) e.discAmt = "Enter 0 or more";
    if (!e.discPct && !e.discAmt && lineDisc({ ...it }) > base) e.discAmt = "Total discount is more than the item value";
    if (it.gst === "") e.gst = "Select GST";
    setIe(e);
    if (Object.keys(e).length) return notify("Please fix the highlighted fields", "bad");
    setF((p) => ({ ...p, items: [...p.items, { ...it, discAmt: it.discAmt || "0", discPct: it.discPct || "0" }] }));
    setEr((p) => ({ ...p, items: undefined }));
    setIt(none);
  };

  const attach = (ev) => {
    const file = ev.target.files[0];
    if (!file) return;
    if (!/\.(pdf|png|jpe?g|docx?|xlsx?)$/i.test(file.name)) { ev.target.value = ""; return setEr((p) => ({ ...p, attach: "Use a PDF, image, Word or Excel file" })); }
    if (file.size > 4194304) { ev.target.value = ""; return setEr((p) => ({ ...p, attach: "File must be 4 MB or smaller" })); }
    setField("attach", { name: file.name, size: file.size });
  };

  const check = (draft) => {
    const e = {};
    if (!f.vendor) e.vendor = "Select a vendor";
    if (!f.date) e.date = "Purchase date is required";
    if (!f.items.length) e.items = "Add at least one item";
    if (!draft) {
      if (!f.address.trim()) e.address = "Delivery address is required";
      if (!f.due) e.due = "Expected delivery date is required";
    }
    if (f.due && f.date && f.due < f.date) e.due = "Must be on or after the purchase date";
    setEr(e);
    if (Object.keys(e).length) { notify("Please fix the highlighted fields", "bad"); return false; }
    return true;
  };

  const reset = () => { setF(blank()); setIt(none); setEd(null); setEr({}); setIe({}); };
  const save = (status) => {
    if (!check(status === "Draft")) return;
    const rec = { ...f, total: t.total, status };
    if (ed) { up("pos")((all) => all.map((x) => (x.id === ed.id ? { ...ed, ...rec } : x))); notify(`${ed.poNo} ${status === "Draft" ? "saved as draft" : "submitted"}`); }
    else { const nw = { ...rec, id: Date.now(), code: nextCode(rows, "PO-"), poNo: poNumber(rows, f.date) }; up("pos")((all) => [...all, nw]); notify(`${nw.poNo} ${status === "Draft" ? "saved as draft" : "submitted"}`); }
    reset();
  };

  const edit = (r) => { setEd(r); setF({ date: r.date, vendor: r.vendor, items: r.items || [], address: r.address || "", due: r.due || "", terms: r.terms || "", attach: r.attach || null }); setEr({}); setIe({}); setTimeout(() => top.current && top.current.scrollIntoView({ behavior: "smooth" }), 30); };
  const move = (r, s) => { up("pos")((x) => x.map((y) => (y.id === r.id ? { ...y, status: s } : y))); notify(`${r.poNo} marked ${s}`); };
  const del = (r) => { if (window.confirm(`Delete ${r.poNo}?`)) { up("pos")((x) => x.filter((y) => y.id !== r.id)); if (ed && ed.id === r.id) reset(); notify("Purchase order deleted"); } };

  const shown = rows.filter((r) => (!q || `${r.poNo} ${r.vendor}`.toLowerCase().includes(q.toLowerCase())) && (!st || r.status === st)).sort((a, b) => b.id - a.id);
  const pages = Math.max(1, Math.ceil(shown.length / ps));
  const cur = Math.min(pg, pages);
  const slice = shown.slice((cur - 1) * ps, cur * ps);
  const exportIt = () => {
    if (!shown.length) return notify("There are no purchase orders to export yet", "bad");
    exportXlsx("Purchase orders", ["PO number", "Date", "Vendor", "Delivery date", "Status", "Amount", "Items"], shown.map((r) => [r.poNo, r.date, r.vendor, r.due || "", r.status, r.total, (r.items || []).map((l) => `${l.item} x ${l.qty}`).join("; ")]), [0, 0, 0, 0, 0, 1, 0]);
    notify(`Exported ${shown.length} record${shown.length > 1 ? "s" : ""} to Excel`);
  };

  const Er = ({ k, o = er }) => (o[k] ? <div className="err">{o[k]}</div> : null);
  const cls = (bad) => "in" + (bad ? " bad" : "");
  const canMake = can("po", "create") || (ed && can("po", "edit"));

  return (
    <>
      <Head t={ed ? `Edit purchase order ${ed.poNo}` : "Create purchase order"}><button className="btn" onClick={exportIt}>Export to Excel</button></Head>
      <div ref={top} />
      {canMake && (
        <>
          <div className="card">
            <h3 className="po-h">PO details</h3>
            <div className="po-grid">
              <div className="f"><label>PO ID</label><input className="in" disabled readOnly value={ed ? ed.code : "Auto-generated"} /></div>
              <div className="f"><label>PO number</label><input className="in" disabled readOnly value={ed ? ed.poNo : `Auto-generated (next: ${poNumber(rows, f.date)})`} /></div>
              <div className="f"><label htmlFor="po-date">Purchase date <span className="req">*</span></label><input id="po-date" type="date" className={cls(er.date)} value={f.date} onChange={(e) => setField("date", e.target.value)} /><Er k="date" /></div>
              <div className="f"><label htmlFor="po-vendor">Vendor name <span className="req">*</span></label>
                <select id="po-vendor" className={cls(er.vendor)} value={f.vendor} onChange={(e) => setField("vendor", e.target.value)}><option value="">Select vendor</option>{db.vendors.filter((v) => v.status === "Active" || v.name === f.vendor).map((v) => <option key={v.id}>{v.name}</option>)}</select><Er k="vendor" /></div>
            </div>
          </div>

          <div className="card">
            <h3 className="po-h">Inventory details</h3>
            <div className="po-grid five">
              <div className="f"><label htmlFor="i-cat">Product category <span className="req">*</span></label><select id="i-cat" className={cls(ie.cat)} value={it.cat} onChange={field("cat")}><option value="">Select category</option>{Object.keys(PO_CATS).map((c) => <option key={c}>{c}</option>)}</select><Er k="cat" o={ie} /></div>
              <div className="f" style={{ gridColumn: "span 2" }}><label htmlFor="i-item">Inventory <span className="req">*</span></label><select id="i-item" className={cls(ie.item)} value={it.item} disabled={!it.cat} onChange={field("item")}><option value="">{it.cat ? "Select inventory" : "Select category first"}</option>{(PO_CATS[it.cat] || []).map((n) => <option key={n}>{n}</option>)}</select><Er k="item" o={ie} /></div>
              <div className="f"><label htmlFor="i-qty">Quantity <span className="req">*</span></label><input id="i-qty" type="number" min="0" className={cls(ie.qty)} placeholder="0" value={it.qty} onChange={field("qty")} /><Er k="qty" o={ie} /></div>
              <div className="f"><label htmlFor="i-rate">Rate <span className="req">*</span></label><input id="i-rate" type="number" min="0" step="any" className={cls(ie.rate)} placeholder="0.00" value={it.rate} onChange={field("rate")} /><Er k="rate" o={ie} /></div>
              <div className="f"><label htmlFor="i-dp">Discount (%)</label><input id="i-dp" type="number" min="0" max="100" step="any" className={cls(ie.discPct)} placeholder="0" value={it.discPct} disabled={it.discAmt !== ""} onChange={field("discPct")} /><Er k="discPct" o={ie} /></div>
              <div className="f"><label htmlFor="i-da">Discount amount</label><input id="i-da" type="number" min="0" step="any" className={cls(ie.discAmt)} placeholder="0.00" value={it.discAmt} disabled={it.discPct !== ""} onChange={field("discAmt")} /><Er k="discAmt" o={ie} /></div>
              <div className="f"><label htmlFor="i-gst">GST (%) <span className="req">*</span></label><select id="i-gst" className={cls(ie.gst)} value={it.gst} onChange={field("gst")}><option value="">Select</option>{PO_GST.map((g) => <option key={g} value={g}>{g}%</option>)}</select><Er k="gst" o={ie} /></div>
              <div className="f" style={{ alignSelf: "end" }}><button type="button" className="btn blue w" onClick={addItem}>+ Add item</button></div>
            </div>
            {f.items.length > 0 && (
              <div style={{ marginTop: 12 }}><Tbl h={["#", "Category", "Item", "Qty", "Rate", "Disc", "GST %", "Amount", ""]}
                r={f.items.map((l, i) => [i + 1, l.cat, <div style={{ maxWidth: 320, whiteSpace: "normal" }}>{l.item}</div>, l.qty, money(l.rate), [(+l.discPct || 0) > 0 ? `${l.discPct}%` : null, (+l.discAmt || 0) > 0 ? money(l.discAmt) : null].filter(Boolean).join(" + ") || "-", l.gst, money(lineNet(l)),
                  <button type="button" className="btn mini" onClick={() => setField("items", f.items.filter((_, j) => j !== i))}>Remove</button>])} /></div>)}
            <Er k="items" />
          </div>

          <div className="po-split">
            <div className="card">
              <h3 className="po-h">Additional details</h3>
              <div className="f"><label htmlFor="po-addr">Delivery address <span className="req">*</span></label><textarea id="po-addr" className={cls(er.address)} placeholder="Where the goods should be delivered" value={f.address} onChange={(e) => setField("address", e.target.value)} /><Er k="address" /></div>
              <div className="g g2">
                <div className="f"><label htmlFor="po-due">Expected delivery date <span className="req">*</span></label><input id="po-due" type="date" className={cls(er.due)} value={f.due} onChange={(e) => setField("due", e.target.value)} /><Er k="due" /></div>
                <div className="f"><label htmlFor="po-att">Quotation attachment</label><input id="po-att" type="file" accept=".pdf,.png,.jpg,.jpeg,.doc,.docx,.xls,.xlsx" onChange={attach} />
                  {f.attach && <div style={{ fontSize: 12, marginTop: 4 }}>{f.attach.name} ({Math.round(f.attach.size / 1024)} KB) <button type="button" className="lnk" onClick={() => setField("attach", null)}>Remove</button></div>}
                  <small style={{ color: "var(--mut)" }}>PDF, image, Word or Excel, up to 4 MB. Only the file name is kept in this demo.</small><Er k="attach" /></div>
              </div>
              <div className="f"><label htmlFor="po-terms">Terms &amp; conditions</label><textarea id="po-terms" className="in" style={{ minHeight: 90 }} placeholder="Payment terms, delivery terms, warranty, penalties ..." value={f.terms} onChange={(e) => setField("terms", e.target.value)} /></div>
            </div>
            <div className="card po-sum">
              <h3 className="po-h">Summary</h3>
              <div className="row"><span>Subtotal</span><b>{money(t.gross)}</b></div>
              <div className="row"><span>Discount amount</span><b>{money(t.disc)}</b></div>
              <div className="row"><span>Taxable amount</span><b>{money(t.taxable)}</b></div>
              <div className={"row" + (t.intra ? "" : " off")}><span>CGST</span><b>{money(t.cgst)}</b></div>
              <div className={"row" + (t.intra ? "" : " off")}><span>SGST</span><b>{money(t.sgst)}</b></div>
              <div className={"row" + (t.intra ? " off" : "")}><span>IGST</span><b>{money(t.igst)}</b></div>
              <div className="po-final"><span>Final PO amount</span><span>{rupee(t.total)}</span></div>
              <small style={{ color: "var(--mut)", display: "block", marginTop: 8 }}>{f.vendor ? (t.intra ? "Vendor is in Maharashtra, so CGST and SGST apply." : "Vendor is outside Maharashtra, so IGST applies.") : "Select a vendor to decide between CGST/SGST and IGST."}</small>
            </div>
          </div>

          <div className="card po-bar">
            <button type="button" className="btn" onClick={reset}>Cancel</button>
            <button type="button" className="btn" onClick={() => save("Draft")}>Save as draft</button>
            <button type="button" className="btn" onClick={() => { if (check(false)) setPv({ ...f, poNo: ed ? ed.poNo : poNumber(rows, f.date) }); }}>Preview PO</button>
            <button type="button" className="btn blue" onClick={() => save("Submitted")}>Submit PO</button>
          </div>
        </>
      )}

      <div className="card">
        <h3 className="po-h" style={{ border: 0, margin: 0, paddingBottom: 8 }}>Recent purchase orders</h3>
        <div className="po-tool">
          <span />
          <input className="in" placeholder="Search by PO number or vendor" aria-label="Search" value={q} onChange={(e) => { setQ(e.target.value); setPg(1); }} />
          <span />
          <select className="in" aria-label="Status" value={st} onChange={(e) => { setSt(e.target.value); setPg(1); }}><option value="">All statuses</option>{["Draft", "Submitted", "Approved", "Rejected"].map((s) => <option key={s}>{s}</option>)}</select>
          <select className="in" aria-label="Rows per page" value={ps} onChange={(e) => { setPs(+e.target.value); setPg(1); }}>{[10, 25, 50].map((n) => <option key={n} value={n}>{n} / page</option>)}</select>
        </div>
        {slice.length ? (
          <Tbl h={["PO number", "Date", "Vendor", "Amount", "Status", "Actions"]} r={slice.map((r) => [r.poNo, r.date, r.vendor, rupee(r.total), <Bdg s={r.status} />,
            <span className="row" style={{ justifyContent: "flex-start", gap: 4 }}>
              <button className="btn mini" onClick={() => setPv(r)}>View</button>
              {r.status === "Draft" && can("po", "edit") && <button className="btn mini" onClick={() => edit(r)}>Edit</button>}
              {r.status === "Draft" && can("po", "edit") && <button className="btn mini" onClick={() => move(r, "Submitted")}>Submit</button>}
              {r.status === "Submitted" && can("po", "approve") && <button className="btn mini" onClick={() => move(r, "Approved")}>Approve</button>}
              {r.status === "Submitted" && can("po", "approve") && <button className="btn mini" onClick={() => move(r, "Rejected")}>Reject</button>}
              {can("po", "delete") && <button className="btn mini" onClick={() => del(r)}>Delete</button>}
            </span>])} />
        ) : <div className="po-empty">No purchase orders yet.</div>}
        <div className="po-pager">
          <small>Showing <b>{shown.length ? (cur - 1) * ps + 1 : 0}</b> to <b>{Math.min(cur * ps, shown.length)}</b> of <b>{shown.length}</b></small>
          <span className="row" style={{ gap: 4 }}>
            <button className="btn mini" disabled={cur <= 1} onClick={() => setPg(cur - 1)} aria-label="Previous page">‹</button>
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => <button key={n} className={"btn mini" + (n === cur ? " on" : "")} onClick={() => setPg(n)}>{n}</button>)}
            <button className="btn mini" disabled={cur >= pages} onClick={() => setPg(cur + 1)} aria-label="Next page">›</button>
          </span>
        </div>
      </div>
      {pv && <PoSheet po={pv} vendor={db.vendors.find((v) => v.name === pv.vendor)} onClose={() => setPv(null)} />}
    </>
  );
}

/* ---------- screens ---------- */
function Dashboard() {
  const { db, notify } = useContext(Ctx);
  const L = db.leads, st = ["New", "Contacted", "Qualified", "Quoted", "Won"], cl = [C.pink, C.orange, C.yellow, C.lime, C.cyan];
  const cnt = st.map((s) => L.filter((l) => l.status === s).length), mx = Math.max(1, ...cnt);
  const src = SOURCES.map((s) => L.filter((l) => l.source === s).length), tot = src.reduce((a, b) => a + b, 0);
  let acc = 0; const grad = src.map((n, i) => { const a = acc; acc += (n / Math.max(1, tot)) * 100; return `${cl[i]} ${a}% ${acc}%`; }).join(",");
  const kp = [["New leads", L.filter((l) => l.status === "New").length, C.pink], ["Hot leads (score 70+)", L.filter((l) => +l.score >= 70).length, C.orange], ["Open quotations", db.quotations.filter((q) => ["Draft", "Sent"].includes(q.status)).length, C.yellow], ["Pending purchase orders", db.pos.filter((p) => p.status !== "Approved" && p.status !== "Rejected").length, C.cyan]];
  return (
    <>
      <Head t="Dashboard"><button className="btn" onClick={() => {
        const rowsX = [
          ...kp.map(([a, b]) => ["Key figures", a, b]),
          ...st.map((x, i) => ["Leads by status", x, cnt[i]]),
          ...SOURCES.map((x, i) => ["Leads by source", x, src[i]]),
          ...L.filter((l) => ["New", "Contacted", "Qualified"].includes(l.status)).map((l) => ["Follow-ups due", `${l.code} ${l.firstName} ${l.lastName}`, l.action || "Follow up"]),
          ...db.quotations.map((q) => ["Quotations", `${q.qno || q.code} ${q.party}`, q.status]),
        ];
        exportXlsx("Dashboard", ["Section", "Item", "Value"], rowsX);
        notify("Dashboard exported to Excel");
      }}>Export to Excel</button></Head>
      <div className="g g4" style={{ marginBottom: 12 }}>{kp.map(([a, b, c]) => <div key={a} className="card kpi" style={{ "--c": c, marginBottom: 0 }}><small>{a}</small><b>{b}</b></div>)}</div>
      <div className="g g2">
        <div className="card"><h3>Leads by status</h3><div className="bars">{cnt.map((n, i) => <i key={i} style={{ height: `${(n / mx) * 100}%`, minHeight: 3, "--c": cl[i] }} title={`${st[i]}: ${n}`} />)}</div><small>{st.map((s, i) => `${s} ${cnt[i]}`).join(", ")}</small></div>
        <div className="card"><h3>Leads by source</h3><div className="row" style={{ justifyContent: "flex-start", gap: 20 }}><div className="donut" style={{ background: tot ? `conic-gradient(${grad})` : "#ddd" }} /><small>{SOURCES.map((s, i) => <div key={s}><i style={{ background: cl[i], display: "inline-block", width: 8, height: 8, borderRadius: "50%", marginRight: 6 }} />{s} {src[i]}</div>)}</small></div></div>
        <div className="card"><h3>Follow-ups due</h3><Tbl h={["Lead", "Name", "Action"]} r={L.filter((l) => ["New", "Contacted", "Qualified"].includes(l.status)).slice(0, 4).map((l) => [l.code, `${l.firstName} ${l.lastName}`, l.action || "Follow up"])} /></div>
        <div className="card"><h3>Recent quotations</h3><Tbl h={["Quote", "Client", "Status"]} r={[...db.quotations].reverse().slice(0, 4).map((q) => [q.code, q.party, <Bdg s={q.status} />])} /></div>
      </div>
    </>
  );
}

function Leads() {
  const { db, up } = useContext(Ctx);
  const mo = (n) => LISTS[n];
  const mob = { re: RE.mobile, msg: "Enter a 10-digit mobile number starting with 6 to 9" };
  const f = [T("firstName", "First name", { req: 1 }), T("lastName", "Last name", { req: 1 }), T("company", "Company name", { req: 1 }), T("jobTitle", "Job title"), D("dept", "Department", mo("Department")), D("segment", "Segment", mo("Segment")),
    T("email", "Email", { type: "email", req: 1 }), T("mobile", "Mobile", { req: 1, ...mob }), T("altMobile", "Alternate mobile", mob), D("country", "Country", ["India", "USA", "UK", "UAE"]), T("state", "State"), T("city", "City"),
    D("product", "Product", PRODUCTS.map((p) => p.n), 1), D("source", "Lead source", SOURCES, 1), D("intent", "Buying intent", ["High", "Medium", "Low"], 1), D("action", "Lead action", mo("Lead action")),
    D("status", "Lead status", ["New", "Contacted", "Qualified", "Quoted", "Won", "Lost"], 1), T("score", "Lead score (0 to 100)", { type: "number", min: 0, max: 100 }), T("tags", "Campaign tags"),
    D("sample", "Sample preparation interest", ["Yes", "No"]), D("meeting", "Meeting required", ["Yes", "No"]), T("notes", "Notes", { ta: 1 })];
  return <Crud mod="leads" title="Lead generation" one="Lead" rows={db.leads} setRows={up("leads")} fields={f} prefix="LD-" seed={{ status: "New" }}
    filter={{ k: "status", l: "Statuses", opts: ["New", "Contacted", "Qualified", "Quoted", "Won", "Lost"] }}
    list={[["Code", (r) => r.code], ["Name", (r) => `${r.firstName} ${r.lastName}`], ["Company", (r) => r.company], ["Product", (r) => r.product], ["Source", (r) => r.source], ["Intent", (r) => r.intent], ["Score", (r) => r.score], ["Status", (r) => <Bdg s={r.status} />]]} />;
}

function Vendors() {
  const { db, up } = useContext(Ctx);
  const mob = { re: RE.mobile, msg: "Enter a 10-digit mobile number starting with 6 to 9" };
  const g = (tab, a) => a.map((x) => ({ ...x, tab }));
  const f = [...g("General", [T("name", "Vendor name", { req: 1 }), D("type", "Vendor type", LISTS["Vendor type"], 1), T("gst", "GST number", { req: 1, up: 1, re: RE.gst, msg: "Enter a valid 15-character GSTIN, for example 27ABCDE1234F1Z5" }), T("pan", "PAN number", { req: 1, up: 1, re: RE.pan, msg: "Enter a valid PAN, for example ABCDE1234F" }), D("status", "Status", ["Active", "Inactive"], 1)]),
    ...g("Contacts", [T("contact", "Contact person", { req: 1 }), T("email", "Email", { type: "email", req: 1 }), T("mobile", "Mobile", { req: 1, ...mob }), T("altMobile", "Alternate number", mob), T("address", "Address"), T("city", "City"), T("state", "State"), T("pincode", "Pincode", { re: RE.pin, msg: "Pincode must be 6 digits" })]),
    ...g("Bank details", [T("bank", "Bank name"), T("holder", "Account holder name"), T("account", "Account number", { re: RE.acc, msg: "Account number must be 9 to 18 digits" }), T("ifsc", "IFSC code", { up: 1, re: RE.ifsc, msg: "Enter a valid IFSC, for example HDFC0001234" }), T("branch", "Branch name")]),
    ...g("Features", [T("item", "Inventory item"), T("desc", "Feature description"), D("warranty", "Warranty", ["Yes", "No"]), D("install", "Installation", ["Yes", "No"]), D("maint", "Maintenance", ["Yes", "No"])])];
  return <Crud mod="vendors" title="Vendors" one="Vendor" rows={db.vendors} setRows={up("vendors")} fields={f} tabs={["General", "Contacts", "Bank details", "Features"]} prefix="VN-" seed={{ status: "Active" }}
    filter={{ k: "status", l: "Statuses", opts: ["Active", "Inactive"] }}
    list={[["Code", (r) => r.code], ["Name", (r) => r.name], ["Type", (r) => r.type], ["GST", (r) => r.gst], ["PAN", (r) => r.pan], ["Status", (r) => <Bdg s={r.status} />]]} />;
}

function Employees() {
  const { db, up } = useContext(Ctx);
  const f = [T("code", "Employee code", { ro: 1, p: "Generated on save" }), T("username", "Username", { req: 1, re: RE.user, msg: "4 to 20 letters, numbers, dots or underscores", check: (x, v, c) => (c.rows.some((r) => r.username.toLowerCase() === x.toLowerCase() && r.id !== v.id) ? "Username is already taken" : "") }),
    T("firstName", "First name", { req: 1 }), T("lastName", "Last name", { req: 1 }), T("displayName", "Display name", { p: "Defaults to first + last name" }), D("gender", "Gender", ["Male", "Female", "Other"], 1),
    T("dob", "Date of birth", { type: "date", req: 1, past: 1, adult: 1 }), { ...D("manager", "Reporting manager", db.employees.map((x) => x.displayName)), check: (x, v) => (x === (v.displayName || `${v.firstName} ${v.lastName}`).trim() ? "An employee cannot report to themselves" : "") },
    T("photo", "Photo (JPG or PNG, max 2 MB)", { type: "photo" })];
  return <Crud mod="employees" title="Employees" one="Employee" rows={db.employees} setRows={up("employees")} fields={f} prefix="EMP-" cols={2}
    filter={{ k: "gender", l: "Genders", opts: ["Male", "Female", "Other"] }}
    before={(v) => ({ ...v, displayName: (v.displayName || "").trim() || `${v.firstName} ${v.lastName}` })}
    list={[["Photo", (r) => (r.photo ? <img src={r.photo} alt="" style={{ width: 28, height: 28, borderRadius: "50%", objectFit: "cover" }} /> : "-")], ["Code", (r) => r.code], ["Username", (r) => r.username], ["Display name", (r) => r.displayName], ["Gender", (r) => r.gender], ["DOB", (r) => r.dob], ["Reporting manager", (r) => r.manager || "-"]]} />;
}

function Roles() {
  const { db, up, notify } = useContext(Ctx);
  const [t, setT] = useState("Permissions");
  const [role, setRole] = useState("HR");
  const roles = ["Admin", ...Object.keys(db.perms)];
  const has = (m, a) => role === "Admin" || (db.perms[role][m] || []).includes(a);
  const toggle = (m, a) => up("perms")((p) => { const cur = p[role][m] || []; return { ...p, [role]: { ...p[role], [m]: cur.includes(a) ? cur.filter((x) => x !== a) : [...cur, a] } }; });
  const setUser = (id, o) => up("users")((us) => us.map((u) => (u.id === id ? { ...u, ...o } : u)));
  return (
    <>
      <Head t="Roles and access" />
      <div className="tabs">{["Permissions", "Users"].map((x) => <button key={x} className={"tab" + (t === x ? " on" : "")} onClick={() => setT(x)}>{x}{x === "Users" && db.users.some((u) => !u.active) ? <span className="dot" /> : null}</button>)}</div>
      {t === "Permissions" ? (
        <>
          <div className="card" style={{ maxWidth: 280 }}><div className="f" style={{ marginBottom: 0 }}><label htmlFor="role">Role</label><select id="role" className="in" value={role} onChange={(e) => setRole(e.target.value)}>{roles.map((r) => <option key={r}>{r}</option>)}</select></div></div>
          <div className="card">{role === "Admin" && <p className="sub">Admin always has full access.</p>}
            <Tbl h={["Module", ...ACTS.map((a) => a[0].toUpperCase() + a.slice(1))]} r={MODS.map(([m, n]) => [n, ...ACTS.map((a) => <input key={a} type="checkbox" aria-label={`${n} ${a}`} checked={has(m, a)} disabled={role === "Admin"} onChange={() => { toggle(m, a); }} />)])} /></div>
        </>
      ) : (
        <div className="card"><Tbl h={["Name", "Email", "Role", "Status", "Action"]} r={db.users.map((u) => [u.name, u.email, <select className="in" aria-label="Role" value={u.role} disabled={u.id === 1} onChange={(e) => { setUser(u.id, { role: e.target.value }); notify("Role updated"); }}>{roles.map((r) => <option key={r}>{r}</option>)}</select>, <Bdg s={u.active ? "Active" : "Pending approval"} />,
          u.id === 1 ? "-" : <button className="btn mini" onClick={() => { setUser(u.id, { active: !u.active }); notify(u.active ? "User deactivated" : "User approved"); }}>{u.active ? "Deactivate" : "Approve"}</button>])} /></div>
      )}
    </>
  );
}

const SCREENS = { dashboard: Dashboard, leads: Leads, quotation: () => <Doc mod="quotation" title="Quotations" one="Quotation" prefix="QT-" party="client" rowsKey="quotations" flow={{ Draft: [["Mark sent", "Sent"]], Sent: [["Accept", "Accepted", "approve"], ["Reject", "Rejected", "approve"]] }} />, vendors: Vendors,
  po: PurchaseOrders, employees: Employees, roles: Roles };

/* ---------- auth + shell ---------- */
const SEGS = [
  { n: "Employees", t: "#c2167f", ic: "person", g: ["#ee3aa8", "#bd137e"] },
  { n: "Quotations", t: "#d95a00", ic: "puzzle", g: ["#ff9a3a", "#f0560e"] },
  { n: "Purchase orders", t: "#b98300", ic: "gears", g: ["#ffd84a", "#fbb200"] },
  { n: "Vendors", t: "#5b9418", ic: "handshake", g: ["#c4e81a", "#7ec21f"] },
  { n: "Lead generation", t: "#0a89aa", ic: "phone", g: ["#4fd9e6", "#12a6d6"] },
];
function Hero({ side }) {
  const R = side === "right" ? 1 : -1, cx = side === "right" ? 150 : 410, cy = 240, rO = 215, rI = 100, rc = 120, id = "h" + side;
  const pt = (r, a) => [cx + R * r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
  const wedge = (a0, a1) => {
    const [x1, y1] = pt(rO, a0), [x2, y2] = pt(rO, a1), [x3, y3] = pt(rI, a1), [x4, y4] = pt(rI, a0), sw = R === 1 ? 1 : 0;
    return `M${x1} ${y1}A${rO} ${rO} 0 0 ${sw} ${x2} ${y2}L${x3} ${y3}A${rI} ${rI} 0 0 ${1 - sw} ${x4} ${y4}Z`;
  };
  return (
    <div className="hero">
      <svg className="sym" viewBox="0 0 560 480" role="img" aria-label="Scientia Life Technologies LLP">
        <defs>
          {SEGS.map((s, i) => <linearGradient key={i} id={`${id}g${i}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={s.g[0]} /><stop offset="1" stopColor={s.g[1]} /></linearGradient>)}
          <filter id={id + "s"} x="-25%" y="-25%" width="150%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="5" floodOpacity=".3" /></filter>
          <clipPath id={id + "c"}><circle cx={cx} cy={cy} r={rc - 1} /></clipPath>
        </defs>
        {SEGS.map((s, i) => {
          const a0 = -90 + 36 * i + 0.8, a1 = -90 + 36 * (i + 1) - 0.8, am = -90 + 36 * i + 18, [ix, iy] = pt(168, am), [lx, ly] = pt(rO + 14, am);
          return (
            <g key={s.n} className="wedge" style={{ animationDelay: `${i * 0.09}s`, transformOrigin: `${cx}px ${cy}px` }}>
              <path d={wedge(a0, a1)} fill={`url(#${id}g${i})`} filter={`url(#${id}s)`} />
              <svg x={ix - 23} y={iy - 23} width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">{ICONS[s.ic]}</svg>
              <text x={lx} y={ly + 6} textAnchor={R === 1 ? "start" : "end"} fill={s.t} fontSize="19" fontWeight="700">{s.n}</text>
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r={rc} fill="#fff" filter={`url(#${id}s)`} />
        <image href={logo} x={cx - rc} y={cy - rc} width={rc * 2} height={rc * 2} clipPath={`url(#${id}c)`} />
      </svg>
      <h1 className="htitle">Scientia CRM</h1>
      <p className="hsub">Leads, quotations, vendors and purchase orders in one place.</p>
    </div>
  );
}

const getRoute = () => String(window.location.hash || "").replace(/^#\/?/, "").split("?")[0];
const saveUid = (id) => { try { if (id) sessionStorage.setItem("scientia_uid", id); else sessionStorage.removeItem("scientia_uid"); } catch { /* storage unavailable */ } };

export default function App() {
  const [db, setDb] = usePersist("scientia_crm_v4", SEED);
  const [route, setRoute] = useState(getRoute);
  const [uid, setUid] = useState(() => { try { return Number(sessionStorage.getItem("scientia_uid")) || null; } catch { return null; } });
  const nextRef = useRef(null);
  const [regKey, setRegKey] = useState(0);
  const [toast, setToast] = useState(null);
  const [authErr, setAuthErr] = useState("");
  const user = db.users.find((u) => u.id === uid);
  const tRef = useRef(null);
  const notify = (m, k = "ok") => { clearTimeout(tRef.current); setToast({ m, k }); tRef.current = setTimeout(() => setToast(null), 2800); };
  const up = (k) => (fn) => setDb((d) => ({ ...d, [k]: typeof fn === "function" ? fn(d[k]) : fn }));
  const can = (m, a) => !!user && (user.role === "Admin" || !!(db.perms[user.role] && db.perms[user.role][m] || []).includes(a));
  const allowed = NAV.filter(([k]) => can(k, "view"));
  const view = !user ? (route === "register" ? "register" : "login") : "app";
  const Page = user && can(route, "view") ? SCREENS[route] : null;
  const accent = (NAV.find(([k]) => k === route) || [])[2];
  const ctx = { db, up, can, notify, route };
  const redirect = (r) => { window.location.replace("#/" + r); setRoute(r); };
  useEffect(() => { const h = () => setRoute(getRoute()); window.addEventListener("hashchange", h); return () => window.removeEventListener("hashchange", h); }, []);
  useEffect(() => {
    if (!user) { if (route !== "login" && route !== "register") { if (SCREENS[route]) nextRef.current = route; redirect("login"); } }
    else if (!SCREENS[route] || !can(route, "view")) redirect(allowed[0] ? allowed[0][0] : "dashboard");
  });
  useEffect(() => {
    const t = view === "login" ? "Sign in" : view === "register" ? "Create account" : (NAV.find(([k]) => k === route) || [0, "Scientia CRM"])[1];
    document.title = `${t} | Scientia CRM`;
  });
  const login = (v) => {
    const u = db.users.find((x) => x.email.toLowerCase() === v.email.trim().toLowerCase() && x.pass === v.password);
    if (!u) return setAuthErr("Incorrect email or password");
    if (!u.active) return setAuthErr("Your account is waiting for admin approval");
    setAuthErr(""); saveUid(u.id); setUid(u.id); redirect(nextRef.current || "dashboard"); nextRef.current = null; notify(`Welcome, ${u.name}`);
  };
  const reg = (v) => {
    up("users")((us) => [...us, { id: Date.now(), name: `${v.first} ${v.last}`, email: v.email.trim(), mobile: v.mobile, dept: v.dept, pass: v.password, role: v.role, active: false }]);
    setRegKey((k) => k + 1); redirect("login"); setAuthErr(""); notify("Registered. An admin must approve your account before you can sign in.");
  };
  const pw = { type: "password", req: 1 };
  const regF = [T("first", "First name", { req: 1 }), T("last", "Last name", { req: 1 }), T("email", "Email", { type: "email", req: 1, check: (x, v, c) => (c.rows.some((u) => u.email.toLowerCase() === x.toLowerCase()) ? "This email is already registered" : "") }),
    T("mobile", "Mobile", { req: 1, re: RE.mobile, msg: "Enter a 10-digit mobile number starting with 6 to 9" }), D("dept", "Department", LISTS.Department, 1), D("role", "Requested role", Object.keys(db.perms), 1),
    T("password", "Password", { ...pw, check: (x) => (/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(x) ? "" : "Use 8 or more characters with upper case, lower case and a number") }), T("confirm", "Confirm password", { ...pw, check: (x, v) => (x === v.password ? "" : "Passwords do not match") })];
  return (
    <Ctx.Provider value={ctx}>
      <div className="sc"><style>{css}</style>
        {toast && <div className={"toast " + toast.k} role="status">{toast.m}</div>}
        {view !== "app" && (
          <div className="book">
            <div className="pg"><Hero side="right" /></div>
            <div className="pg"><Hero side="left" /></div>
            <div className="spine" />
            <div className={"leaf" + (view === "register" ? " flip" : "")}>
              <div className="face front formside" aria-hidden={view === "register"}>
                <div className="formbox"><img className="mlogo" src={logo} alt="Scientia Life Technologies LLP" />
                  <h2>Welcome back</h2><p className="sub">Sign in to continue to your Scientia CRM workspace.</p>
                  {authErr && <div className="banner" role="alert">{authErr}</div>}
                  <Form fields={[T("email", "Email", { type: "email", req: 1, p: "you@scientia.com" }), T("password", "Password", { ...pw, p: "Enter password" })]} init={{}} onSave={login} cols={1} label="Sign in" block />
                  <p className="sub" style={{ marginTop: 14 }}>New here? <a className="lnk" href="#/register" onClick={() => setAuthErr("")}>Create an account</a></p>
                  <div className="hint"><b>Demo accounts</b><br />admin@scientia.com / Admin@123<br />hr@scientia.com / Hr@12345<br />infra@scientia.com / Infra@123<br />sales@scientia.com / Sales@123</div>
                </div>
              </div>
              <div className="face back formside" aria-hidden={view !== "register"}>
                <div className="formbox wide"><img className="mlogo" src={logo} alt="Scientia Life Technologies LLP" />
                  <h2>Create account</h2><p className="sub">An admin approves your account and assigns a role.</p>
                  <Form key={regKey} idp="r-" fields={regF} init={{}} onSave={reg} cols={2} ctx={{ rows: db.users }} label="Register" block />
                  <p className="sub" style={{ marginTop: 14 }}>Already registered? <a className="lnk" href="#/login">Sign in</a></p>
                </div>
              </div>
            </div>
          </div>
        )}
        {view === "app" && user && (
          <div className="shell">
            <aside className="side"><div className="brand"><img src={logo} alt="" />Scientia CRM</div>
              {allowed.map(([k, n, c, ic]) => <a key={k} href={"#/" + k} style={{ "--c": c }} className={"nv" + (route === k ? " on" : "")} aria-current={route === k ? "page" : undefined}><span className="ic" style={{ background: c }}><Icon name={ic} /></span>{n}</a>)}</aside>
            <div className="main">
              <header className="top"><span>Scientia Life Technologies LLP</span>
                <div className="who"><div className="av">{user.name.split(" ").map((x) => x[0]).join("").slice(0, 2)}</div>{user.name} ({user.role})
                  {user.role === "Admin" && <button className="lnk" onClick={() => { if (window.confirm("Reset all demo data?")) { setDb(SEED); notify("Demo data reset"); } }}>Reset data</button>}
                  <button className="lnk" onClick={() => { saveUid(null); setUid(null); redirect("login"); }}>Sign out</button></div></header>
              <div className="ribbon" />
              <div className="page" style={{ "--acc": accent }}>{Page ? <Page /> : <p>You do not have access to any module. Ask an admin.</p>}</div>
            </div>
          </div>
        )}
      </div>
    </Ctx.Provider>
  );
}
