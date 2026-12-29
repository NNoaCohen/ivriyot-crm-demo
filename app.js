"use strict";
/* הדמיה בלבד: הכול בזיכרון של הדפדפן, בלי שרת, בלי שמירה ובלי שליחה */
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const P = {
  today: "M20 6 9 17l-5-5", users: "M16 20v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 20v-1a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  disc: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z", calendar: "M4 6h16a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM3 10h18M8 3v4M16 3v4",
  plus: "M12 5v14M5 12h14", mail: "M4 6h16v12H4zM4 7l8 6 8-6", back: "M5 12h14M13 6l6 6-6 6", menu: "M4 7h16M4 12h16M4 17h16", copy: "M9 9h11v11H9zM5 15H4V4h11v1", external: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
};
const ico = (n, s = 18) => `<svg class="pn-ico" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;

/* ---- תאריכים ---- */
const T0 = new Date(); T0.setHours(0, 0, 0, 0);
const day = (n, from = T0) => { const d = new Date(from); d.setDate(d.getDate() + n); return d; };
const diff = (d) => Math.round((d - T0) / 864e5);
const DAYS = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
const dm = (d) => `${d.getDate()}.${d.getMonth() + 1}`;
const full = (d) => `${dm(d)}.${d.getFullYear()}`;
const heb = (d) => new Intl.DateTimeFormat("he-u-ca-hebrew-nu-hebr", { day: "numeric", month: "long" }).format(d);
const hr = (h) => `${h}:00`;
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const fromIso = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const week = (c) => 40 - Math.ceil(diff(c.due) / 7);
const plusMonth = (d) => { const x = new Date(d); x.setMonth(x.getMonth() + 1); return x; };
const START = day(14 - day(14).getDay()); // השבוע שחל שבועיים מהיום
const slotKey = (d, h) => `${iso(d)}|${h}`;

/* ---- נתונים מומצאים ---- */
const COURSE = "קורס לידה ראשונה";
const TAGS = [COURSE, "לידה חוזרת", "אימהות מלוות", "ליווי הריון", "הדרכות בהריון", "בדיקה", "בודקת טהרה", "ייעוץ בגיל הפריון", "עיבוד לידה", "הכנה פרונטלית"];
const KUPOT = ["מאוחדת", "כללית", "מכבי", "לאומית"];
let seq = 0;
const mk = (name, city, kupa, dueIn, more = {}) => {
  const id = ++seq, due = dueIn == null ? null : day(dueIn);
  return { id, name, city, street: "רחוב לדוגמה " + id, kupa, due, phone: `050-000-00${String(id).padStart(2, "0")}`, phone2: "", email: `demo${id}@example.com`, from: "המלצה של חברה", tags: [COURSE], notes: "", log: [], ret: due && plusMonth(due), ...more };
};
const paid = { paid: "אשראי" };
const kit = (disc) => ({ ...paid, kit: day(-40), disc, log: [["הנחיות לקורס", day(-40)], ["ברוכה הבאה וקבלה", day(-42)]] });
const met = (disc) => ({ ...kit(disc), met: day(-30) });
const C = [
  mk("הדס לדוגמה", "ירושלים", "מאוחדת", 130, { log: [["טופס ההרשמה", day(-3)]] }),
  mk("אפרת דמיוני", "בית שמש", "כללית", 112, { log: [["טופס ההרשמה", day(0)]] }),
  mk("מיכל ישראלי", "ירושלים", "מאוחדת", 98, { ...paid, log: [["ברוכה הבאה וקבלה", day(-1)]] }),
  mk("רבקה כהן-דוגמה", "אלעד", "מכבי", 104, { paid: "העברה בנקאית", log: [["ברוכה הבאה וקבלה", day(0)]] }),
  mk("נועה הלוי", "ירושלים", "מאוחדת", 55, kit(12)),
  mk("שירה אלמונית", "מודיעין עילית", "כללית", 53, kit(27)),
  mk("אסתר פלונית", "ירושלים", "לאומית", 50, kit(31)),
  mk("תמר דוגמן", "ביתר עילית", "מאוחדת", 47, kit(58)),
  mk("יעל מדומיין", "ירושלים", "מאוחדת", 36, { ...kit(64), meeting: { d: day(-1), h: 20, how: "בבית" }, invited: true }),
  mk("חנה למשל", "בני ברק", "מכבי", 33, { ...kit(73), meeting: { d: START, h: 19, how: "בזום" }, invited: true }),
  mk("לאה הדגמה", "ירושלים", "כללית", -23, { ...met(8), ret: day(7) }),
  mk("ברכה ניסיון", "צפת", "מאוחדת", -24, { ...met(45), ret: day(6) }),
  mk("דבורה לדוגמה", "ירושלים", "מכבי", -26, { ...met(90), ret: day(4) }),
  mk("מרים פלונית", "אשדוד", "כללית", -37, { ...met(101), ret: day(-6) }),
  mk("רחל דמיוני", "ירושלים", "לאומית", -50, { ...met(117), ret: day(-19), lateSent: true }),
  mk("אילה מדומיין", "ירושלים", "מאוחדת", 80, kit(133)),
  mk("גילה למשל", "נתיבות", "מכבי", -70, { ...met(null), back: day(-34), ret: day(-40) }),
  mk("צביה הדגמה", "ירושלים", "כללית", 60, { tags: ["לידה חוזרת"] }),
  mk("נעמי ניסיון", "ירושלים", "מאוחדת", null, { tags: ["עיבוד לידה"] }),
  mk("שולמית דוגמן", "גבעת זאב", "מכבי", null, { tags: ["בודקת טהרה", "ייעוץ בגיל הפריון"] }),
];
const bad = new Set([19, 84]), lost = new Set([5]);
const hist = {};
const openSlots = new Set([slotKey(START, 20), slotKey(START, 21)]);
const blocked = new Set();
const ui = { q: "", stage: "active", tag: "", disc: "all", off: new Set() };
const by = (id) => C.find((c) => c.id === +id);
const isCourse = (c) => c.tags.includes(COURSE);

const STAGES = {
  new: ["חדשה", "is-new"], paid: ["שילמה", "is-warn"], learn: ["הערכה אצלה", ""], meet: ["נקבע מפגש", "is-live"],
  after: ["מחכים לדיסק", ""], late: ["הדיסק באיחור", "is-bad"], done: ["סיימה", ""], stop: ["נעצרה", ""],
};
const stage = (c) => !isCourse(c) ? null : c.stop ? "stop" : !c.paid ? "new" : !c.kit ? "paid" : !c.met ? (c.meeting ? "meet" : "learn") : c.back ? "done" : diff(c.ret) < 0 ? "late" : "after";
const pill = (c) => { const s = STAGES[stage(c)]; return s ? `<span class="pn-pill ${s[1]}">${s[0]}</span>` : `<span class="pn-pill">שירות</span>`; };
const freeDiscs = () => Array.from({ length: 150 }, (_, i) => i + 1).filter((n) => discState(n).k === "free");
function discState(n) {
  const c = C.find((x) => x.disc === n);
  if (lost.has(n)) return { k: "lost", t: "לא חזר" };
  if (bad.has(n)) return { k: "bad", t: "תקול" };
  if (c) return diff(c.ret) < 0 ? { k: "late", t: "באיחור", c } : { k: "out", t: "אצל " + c.name.split(" ")[0], c };
  return { k: "free", t: "פנוי" };
}

/* ---- המיילים: הנוסחים שאושרו, עם הפרטים מהכרטיס ---- */
function mail(n, c, x = {}) {
  let t = MAILS[n];
  const m = x.meeting || c.meeting, ret = x.ret || c.ret;
  const vals = {
    "שם": c.name.split(" ")[0], "שם מלא": c.name, "מספר": x.disc || c.disc, "מספר חדש": x.disc, "תאריך החזרה": ret && full(ret), "מחיר": "1,665 ₪",
    "רשימת השעות": x.hours, "יום": m && DAYS[m.d.getDay()], "תאריך עברי": m && heb(m.d), "תאריך": m && full(m.d), "התחלה": m && hr(m.h), "סיום": m && hr(m.h + 1),
  };
  for (const [k, v] of Object.entries(vals)) if (v) t = t.replaceAll(`[${k}]`, v);
  t = t.replace(/\[(קישור אישי|קישור|טלפון|כתובת להחזרה|כתובת|דרכי הגעה[^\]]*)\]/g, "⟦$1⟧");
  const conds = { "רק למאוחדת": c.kupa === "מאוחדת" || c.cert, "אם הערכה נשלחה": !!c.kit, "בבית": m?.how !== "בזום", "בזום": m?.how === "בזום", "אם השעה הבאה תפוסה": m && C.some((o) => o !== c && o.meeting && +o.meeting.d === +m.d && o.meeting.h === m.h + 1) };
  for (const [k, on] of Object.entries(conds)) t = t.replace(new RegExp(`\\[${k}: ([^\\[\\]]*)\\]\\n?`, "g"), on ? "$1\n" : "");
  const subj = t.match(/\*\*נושא:\*\* (.*)/)[1];
  const att = t.match(/\*\*מצורף([^*]*):\*\* ?(.*)/);
  const showAtt = att && (!att[1].includes("מאוחדת") || conds["רק למאוחדת"]);
  const body = t.slice(t.indexOf('בס"ד'));
  const html = esc(body).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/⟦(.+?)⟧/g, "<mark>$1</mark>").replace(/\[([^\[\]]+)\]/g, "<mark>$1</mark>").replace(/\n{3,}/g, "\n\n");
  return `<div class="mail"><header><p>אל: ${esc(c.name)}</p><p><b>${esc(subj.replace(/⟦|⟧/g, ""))}</b></p>${showAtt ? `<p>מצורף: ${esc(att[2])}</p>` : ""}</header><div>${html}</div></div>`;
}
const sent = (c, what) => c.log.unshift([what, T0]);

/* ---- קבוצות "מה מחכה היום" ---- */
const active = (c) => isCourse(c) && !c.stop;
const GROUPS = [
  { k: "new", h: "חדשות, עוד לא נרשמו", sub: "קיבלו את טופס ההרשמה, ועוד לא מילאו ושילמו.", is: (c) => stage(c) === "new" && !c.again, info: (c) => `הטופס נשלח ${ago(c.log[0]?.[1])}`, m: 1, log: "טופס ההרשמה, שוב", btn: "לשלוח שוב את הטופס", call: 1, done: (c) => (c.again = true) },
  { k: "kit", h: "לשלוח ערכה", sub: "שילמו, ומחכות לערכה.", is: (c) => stage(c) === "paid", info: (c) => `${c.street}, ${c.city} · ${c.phone}`, each: (c) => `<button class="pn-btn main-btn" data-act="kit" data-id="${c.id}">הערכה נשלחה</button>` },
  { k: "meet", h: "לקבוע מפגש", sub: "הגיעו לשבוע 32, ועוד לא קבעו מפגש סיכום.", is: (c) => stage(c) === "learn" && week(c) >= 32 && !c.invited, info: (c) => `שבוע ${week(c)} · תאריך משוער ${full(c.due)}` },
  { k: "after", h: "אחרי המפגש", sub: "המפגש היה. לוחצים \"התקיים\" ומאשרים את מייל הסיכום.", is: (c) => stage(c) === "meet" && diff(c.meeting.d) < 0, info: (c) => `המפגש היה ביום ${DAYS[c.meeting.d.getDay()]}, ${dm(c.meeting.d)} בשעה ${hr(c.meeting.h)}${c.kupa === "מאוחדת" ? " · מאוחדת, יצורף אישור" : ""}`, each: (c) => `<button class="pn-btn main-btn" data-act="met" data-id="${c.id}">התקיים</button>` },
  { k: "remind", h: "להזכיר החזרה", sub: "הדיסק צריך לחזור בשבוע הקרוב.", is: (c) => stage(c) === "after" && diff(c.ret) <= 7 && !c.reminded, info: (c) => `דיסק ${c.disc} · להחזיר עד ${full(c.ret)}`, m: 8, log: "תזכורת להחזרת הדיסק", btn: "לשלוח תזכורת", done: (c) => (c.reminded = true) },
  { k: "late", h: "מאחרות", sub: "התאריך עבר, והדיסק עוד לא חזר.", is: (c) => stage(c) === "late" && diff(c.ret) > -14 && !c.lateSent, info: (c) => `דיסק ${c.disc} · ${-diff(c.ret)} ימי איחור`, m: 9, log: "תזכורת שנייה", btn: "לשלוח תזכורת שנייה", done: (c) => (c.lateSent = true), back: 1 },
  { k: "call", h: "להתקשר", sub: "יותר משבועיים של איחור.", is: (c) => stage(c) === "late" && diff(c.ret) <= -14, info: (c) => `דיסק ${c.disc} · ${-diff(c.ret)} ימי איחור`, call: 1, back: 1, each: (c) => `<button class="pn-btn pn-btn--ghost" data-act="lost" data-id="${c.id}">לא חזר</button>` },
];
const ago = (d) => { const n = d ? -diff(d) : 0; return n <= 0 ? "היום" : n === 1 ? "אתמול" : `לפני ${n} ימים`; };
const inGroup = (g) => C.filter((c) => active(c) && (!c.nomail || !g.m) && g.is(c));
const many = (n) => (n === 1 ? "ללקוחה אחת" : `ל-${n} לקוחות`);
const nameLink = (c) => `<a href="#/client/${c.id}">${esc(c.name)}</a>`;

function today() {
  const gs = GROUPS.map((g) => [g, inGroup(g)]).filter(([, l]) => l.length);
  const total = gs.reduce((n, [, l]) => n + l.length, 0);
  return head("מה מחכה היום", total ? `${DAYS[T0.getDay()] === "שבת" ? "שבת" : "יום " + DAYS[T0.getDay()]}, ${heb(T0)}. ${total} דברים מחכים לך.` : "", `<button class="pn-btn" data-act="add">${ico("plus", 16)} לקוחה חדשה</button>`) +
    (total ? `<div class="jump">${gs.map(([g, l]) => `<button class="chip" data-act="jump" data-k="${g.k}">${g.h} <span class="pn-count">${l.length}</span></button>`).join("")}</div>` : `<div class="pn-card pn-empty"><b>סיימת להיום</b>אין לקוחות שמחכות לך.</div>`) +
    gs.map(([g, l]) => {
      const on = l.filter((c) => !ui.off.has(g.k + c.id));
      const rows = l.map((c) => `<li class="row">${g.m ? `<input type="checkbox" data-act="tick" data-k="${g.k + c.id}" ${ui.off.has(g.k + c.id) ? "" : "checked"} aria-label="לשלוח ל${esc(c.name)}">` : ""}<div class="row__t">${nameLink(c)}<p>${esc(g.info(c))}</p></div><div class="row__do">${g.call ? `<a class="pn-btn pn-btn--ghost" href="tel:${c.phone}" data-act="tel" dir="ltr">${c.phone}</a>` : ""}${g.m ? `<button class="pn-btn pn-btn--ghost" data-act="read" data-m="${g.m}" data-id="${c.id}">לקרוא את המייל</button>` : ""}${g.back ? `<button class="pn-btn pn-btn--ghost" data-act="back" data-id="${c.id}">הדיסק חזר</button>` : ""}${g.each ? g.each(c) : ""}</div></li>`).join("");
      const foot = g.m ? `<button class="pn-btn main-btn" data-act="send" data-k="${g.k}" ${on.length ? "" : "disabled"}>${ico("mail", 16)} ${on.length ? `${g.btn} ${many(on.length)}` : "לא נבחרו לקוחות"}</button>`
        : g.k === "kit" ? `<button class="pn-btn pn-btn--ghost" data-act="copy">${ico("copy", 16)} להעתיק כתובות לשליח</button>`
        : g.k === "meet" ? `<a class="pn-btn main-btn" href="#/meetings">${ico("calendar", 16)} לסמן שעות ולשלוח הזמנה ${many(l.length)}</a>` : "";
      return `<section class="pn-card grp" id="g-${g.k}"><div class="pn-card__h"><h2>${g.h} <span class="pn-count">${l.length}</span></h2></div><p class="grp__sub">${g.sub}</p><ul>${rows}</ul>${foot ? `<div class="grp__foot">${foot}</div>` : ""}</section>`;
    }).join("");
}
const head = (h, sub, act = "") => `<div class="pn-head"><div><h1>${h}</h1><p class="pn-head__sub">${sub}</p></div><div class="pn-head__do">${act}</div></div>`;

/* ---- רשימת הלקוחות ---- */
const STAGE_F = [["active", "פעילות"], ["new", "חדשות"], ["paid", "שילמו"], ["learn", "הערכה אצלן"], ["meet", "נקבע מפגש"], ["after", "מחכים לדיסק"], ["done", "סיימו"], ["stop", "נעצרו"], ["all", "כולן"]];
function people() {
  const q = ui.q.trim();
  const l = C.filter((c) => {
    const s = stage(c);
    if (q && ![c.name, c.phone, c.email, c.city, c.disc].some((v) => String(v ?? "").includes(q))) return false;
    if (ui.tag && !c.tags.includes(ui.tag)) return false;
    if (q || ui.stage === "all") return true;
    if (ui.stage === "active") return s !== "done" && s !== "stop";
    return ui.stage === "after" ? s === "after" || s === "late" : s === ui.stage;
  });
  return l.length ? `<ul class="people">${l.map((c) => `<li><a href="#/client/${c.id}"><span class="pn-avatar" aria-hidden="true">${esc(c.name[0])}</span><span><b>${esc(c.name)}</b><small>${esc(c.tags.join(" · "))}</small></span><span>${pill(c)}</span><span>${c.due && isCourse(c) && !c.met ? `שבוע ${week(c)}` : ""}</span><span>${c.disc ? `דיסק ${c.disc}, עד ${dm(c.ret)}` : ""}</span></a></li>`).join("")}</ul>` : `<div class="pn-card pn-empty"><b>לא נמצאו לקוחות</b>אפשר לשנות את החיפוש או את הסינון.</div>`;
}
const clients = () => head("לקוחות", "לחיצה על שם פותחת את הכרטיס.", `<button class="pn-btn" data-act="add">${ico("plus", 16)} לקוחה חדשה</button>`) +
  `<div class="filters"><div class="pn-search"><input class="pn-input" id="q" type="search" placeholder="חיפוש לפי שם, טלפון או מספר דיסק" aria-label="חיפוש לקוחה" value="${esc(ui.q)}"></div>
  <div class="do" role="group" aria-label="סינון לפי שלב">${STAGE_F.map(([k, t]) => `<button class="chip" data-act="stage" data-k="${k}" aria-pressed="${ui.stage === k}">${t}</button>`).join("")}</div>
  <label class="pn-field" style="max-width:280px"><span class="pn-label">איזה קורס או שירות</span><select class="pn-input" id="tag"><option value="">הכול</option>${TAGS.map((t) => `<option ${ui.tag === t ? "selected" : ""}>${t}</option>`).join("")}</select></label></div><div id="people">${people()}</div>`;

/* ---- כרטיס לקוחה ---- */
function client(id) {
  const c = by(id);
  if (!c) return head("הכרטיס לא נמצא", "") + `<a class="pn-btn" href="#/clients">לכל הלקוחות</a>`;
  const course = isCourse(c), s = stage(c), b = (act, t, k = "pn-btn--ghost") => `<button class="pn-btn ${k}" data-act="${act}" data-id="${c.id}">${t}</button>`;
  const st = [["נרשמה ושילמה", c.paid, "הרשמה ותשלום"], ["הערכה נשלחה", c.kit, "שליחת ערכה"], ["נקבע מפגש", c.meeting || c.met, "קביעת מפגש"], ["המפגש התקיים", c.met, "מפגש סיכום"], [c.lostDisc ? "הדיסק לא חזר" : "הדיסק חזר", c.back, "החזרת הדיסק"]];
  const now = c.stop ? -1 : st.findIndex(([, v]) => !v);
  const next = !course ? "" : {
    new: ["מחכים שתמלא את הטופס ותשלם", b("transfer", "שילמה בהעברה") + b("phonepay", "תשלום בטלפון")],
    paid: ["לשלוח לה ערכה", b("kit", "הערכה נשלחה", "main-btn")],
    learn: [c.invited ? "קיבלה הזמנה, ועוד לא בחרה שעה" : week(c) >= 32 ? "לקבוע איתה מפגש" : `לומדת. ההזמנה למפגש בשבוע 32, עכשיו היא בשבוע ${week(c)}`, b("setmeet", "לקבוע מפגש ידנית")],
    meet: [c.meeting && `מפגש ביום ${DAYS[c.meeting.d.getDay()]}, ${dm(c.meeting.d)} בשעה ${hr(c.meeting.h)}, ${c.meeting.how}`, b("met", "התקיים", "main-btn") + b("setmeet", "לשנות מועד")],
    after: [`מחכים לדיסק ${c.disc}, עד ${full(c.ret)}`, b("back", "הדיסק חזר", "main-btn")],
    late: [`דיסק ${c.disc} באיחור של ${-diff(c.ret)} ימים`, b("back", "הדיסק חזר", "main-btn") + b("lost", "לא חזר")],
    done: ["סיימה. הכרטיס נשמר", ""],
    stop: [`נעצרה: ${c.stop}. לא יוצאים אליה מיילים`, b("refund", c.refund ? `הוחזרו ${c.refund} ₪` : "החזר כספי") + b("resume", "להחזיר לפעילות")],
  }[s];
  const fact = (k, v) => (v ? `<dt>${k}</dt><dd>${v}</dd>` : "");
  return `<a class="back" href="#/clients">${ico("back", 16)} לכל הלקוחות</a>
  <div class="cardhead"><span class="pn-avatar" aria-hidden="true">${esc(c.name[0])}</span><h1>${esc(c.name)}</h1>${pill(c)}<div class="do"><a class="pn-btn pn-btn--ghost" href="tel:${c.phone}" data-act="tel" dir="ltr">${esc(c.phone)}</a>${b("write", ico("mail", 16) + " לכתוב לה מייל")}</div></div>
  ${course ? `<ol class="steps">${st.map(([t, v, todo], i) => `<li class="${v ? "ok" : i === now ? "now" : ""}">${v ? "✓ " + t : i === now ? "עכשיו: " + todo : todo}</li>`).join("")}</ol><div class="next"><p>${esc(next[0])}</p><div class="do" style="margin:0">${next[1]}</div></div>` : ""}
  <div class="cols"><div>
    <section class="pn-card"><div class="pn-card__h"><h2>פרטים</h2>${b("edit", "לערוך", "pn-btn--ghost pn-btn--small")}</div><dl class="facts">
      ${fact("טלפון", `<bdi>${esc(c.phone)}</bdi>`)}${fact("טלפון נוסף", esc(c.phone2))}${fact("מייל", `<bdi>${esc(c.email)}</bdi>`)}${fact("כתובת", esc([c.street, c.city].filter(Boolean).join(", ")))}${fact("קופה", esc(c.kupa))}${c.due ? fact("תאריך משוער", `${full(c.due)}, ${heb(c.due)}`) : ""}${fact("איך הגיעה", esc(c.from))}${fact("תגיות", c.tags.map((t) => `<span class="pn-pill">${esc(t)}</span>`).join(" "))}</dl></section>
    <section class="pn-card"><div class="pn-card__h"><h2><label for="notes">הערות</label></h2></div><textarea class="pn-input" id="notes" data-id="${c.id}" placeholder="מה שחשוב לזכור עליה">${esc(c.notes)}</textarea></section>
  </div><div>${course ? `
    <section class="pn-card"><div class="pn-card__h"><h2>הדיסק</h2></div>${c.disc ? `<dl class="facts">${fact("מספר", `<b>${c.disc}</b>`)}${fact("להחזיר עד", full(c.ret))}${fact("נשלח", c.kit && full(c.kit) + (c.how ? `, ${c.how}` : ""))}</dl><div class="do">${b("swap", "להחליף דיסק")}${b("ret", "לשנות תאריך החזרה")}${b("back", "הדיסק חזר")}</div>` : `<p style="margin:0">${c.back ? `הדיסק חזר ב-${full(c.back)}.` : c.lostDisc ? `דיסק ${c.lostDisc} לא חזר.` : "עוד לא נשלח אליה דיסק."}</p>`}</section>
    <section class="pn-card"><div class="pn-card__h"><h2>תשלום</h2></div>${c.paid ? `<dl class="facts">${fact("סכום", "1,665 ₪")}${fact("איך שילמה", c.paid)}${c.refund ? fact("הוחזר", c.refund + " ₪") : ""}</dl><div class="do">${b("sumit", ico("external", 16) + " לפתוח ב-SUMIT")}</div>` : `<p style="margin:0">עוד לא שילמה.</p>`}</section>
    <section class="pn-card"><div class="pn-card__h"><h2>מיילים</h2></div>${c.log.length ? `<ul class="plain log">${c.log.map(([t, d]) => `<li>${esc(t)}<span>${full(d)}</span></li>`).join("")}</ul>` : `<p style="margin:0">עוד לא נשלחו מיילים.</p>`}
      ${c.kit ? `<div class="do">${b("ask", ico("external", 16) + " השאלות שלה")}</div>` : ""}
      <label class="pn-check"><input type="checkbox" data-act="nomail" data-id="${c.id}" ${c.nomail ? "checked" : ""}> לא לשלוח מיילים</label>${c.kupa !== "מאוחדת" ? `<br><label class="pn-check"><input type="checkbox" data-act="cert" data-id="${c.id}" ${c.cert ? "checked" : ""}> לצרף אישור סיום קורס</label>` : ""}</section>` : ""}
    <div class="do" style="margin:0">${course && !c.stop && s !== "done" ? b("stop", "לעצור טיפול", "pn-btn--danger") : ""}${b("del", "למחוק כרטיס", "pn-btn--danger")}</div>
  </div></div>`;
}

/* ---- דיסקים ---- */
function discs() {
  const all = Array.from({ length: 150 }, (_, i) => [i + 1, discState(i + 1)]);
  const n = (k) => all.filter(([, s]) => s.k === k).length;
  const F = [["all", "כולם", 150], ["free", "פנויים", n("free")], ["out", "אצל לקוחות", n("out")], ["late", "באיחור", n("late")], ["bad", "תקולים", n("bad")], ["lost", "לא חזרו", n("lost")]];
  return head("דיסקים", "150 דיסקים. לחיצה על מספר מראה אצל מי הוא ומה אפשר לעשות.") +
    `<div class="jump">${F.map(([k, t, x]) => `<button class="chip" data-act="discf" data-k="${k}" aria-pressed="${ui.disc === k}">${t} · ${x}</button>`).join("")}</div>
    <div class="discs">${all.filter(([, s]) => ui.disc === "all" || s.k === ui.disc).map(([i, s]) => `<button class="disc ${s.k}" data-act="disc" data-n="${i}"><b>${i}</b>${esc(s.t)}</button>`).join("")}</div>`;
}

/* ---- מפגשים ---- */
const HOURS = Array.from({ length: 13 }, (_, i) => i + 9);
const waiting = () => inGroup(GROUPS.find((g) => g.k === "meet"));
const takenBy = (d, h) => C.find((c) => c.meeting && !c.stop && +c.meeting.d === +d && c.meeting.h === h);
const isOff = (d, h) => d.getDay() === 6 || (d.getDay() === 5 && h > 12) || blocked.has(iso(d));
const freeSlots = () => [...openSlots].map((k) => { const [a, h] = k.split("|"); return { d: fromIso(a), h: +h }; }).filter((s) => !isOff(s.d, s.h) && !takenBy(s.d, s.h)).sort((a, b) => a.d - b.d || a.h - b.h);
const slotText = (s) => `יום ${DAYS[s.d.getDay()]}, ${dm(s.d)}, ${hr(s.h)}`;
function meetings() {
  const w = waiting(), free = freeSlots(), pend = C.filter((c) => active(c) && stage(c) === "learn" && c.invited), up = C.filter((c) => active(c) && stage(c) === "meet").sort((a, b) => a.meeting.d - b.meeting.d || a.meeting.h - b.meeting.h);
  const days = Array.from({ length: 7 }, (_, i) => day(i, START));
  return head("מפגשים", "לוחצים על השעות שנוחות לך. הלקוחות יבחרו רק מתוכן.") +
    `<section class="pn-card grp"><div class="pn-card__h"><h2>השבוע של ${dm(days[0])} עד ${dm(days[6])}</h2></div>
    <div class="cal"><span></span>${days.map((d) => `<button class="cal__d" data-act="block" data-d="${iso(d)}" ${d.getDay() === 6 ? "disabled" : ""} aria-pressed="${blocked.has(iso(d))}"><b>${DAYS[d.getDay()]}</b>${dm(d)}<br>${d.getDay() === 6 ? "" : blocked.has(iso(d)) ? "לפתוח" : "לחסום"}</button>`).join("")}
    ${HOURS.map((h) => `<span class="cal__h">${hr(h)}</span>` + days.map((d) => {
      const c = takenBy(d, h), k = slotKey(d, h), o = openSlots.has(k), off = isOff(d, h), lab = `יום ${DAYS[d.getDay()]} ${hr(h)}`;
      return c ? `<button class="slot taken" data-act="go" data-id="${c.id}" aria-label="${lab}, ${esc(c.name)}">${esc(c.name.split(" ")[0])}</button>` : off ? `<span class="slot off"></span>` : `<button class="slot ${o ? "open" : ""}" data-act="slot" data-k="${k}" aria-pressed="${o}" aria-label="${lab}">${o ? "פנוי" : ""}</button>`;
    }).join("")).join("")}</div>
    <p class="legend"><span><i style="background:#e3f3e9;border:1px solid #1f8a4c"></i>פתוח לבחירה</span><span><i style="background:var(--pn-accent)"></i>נקבע מפגש</span><span><i style="background:#ececec"></i>חסום</span></p>
    ${w.length && free.length < w.length ? `<p class="warn">סימנת ${free.length} שעות פנויות, ויש ${w.length} לקוחות שמחכות להזמנה. כדאי לסמן עוד.</p>` : ""}
    ${w.length ? `<div class="grp__foot" style="margin-top:14px"><button class="pn-btn main-btn" data-act="invite" ${free.length ? "" : "disabled"}>${ico("mail", 16)} לשלוח הזמנה ${many(w.length)}</button><button class="pn-btn pn-btn--ghost" data-act="read" data-m="5" data-id="${w[0].id}">לקרוא את המייל</button></div><p class="grp__sub" style="margin:10px 0 0">${w.map(nameLink).join(" · ")}</p>` : ""}</section>
    <section class="pn-card grp"><div class="pn-card__h"><h2>מפגשים שנקבעו</h2></div>${up.length ? `<ul>${up.map((c) => `<li class="row"><div class="row__t">${nameLink(c)}<p>${slotText(c.meeting)}, ${c.meeting.how}</p></div><div class="row__do"><button class="pn-btn pn-btn--ghost" data-act="setmeet" data-id="${c.id}">לשנות מועד</button><button class="pn-btn ${diff(c.meeting.d) < 0 ? "main-btn" : "pn-btn--ghost"}" data-act="met" data-id="${c.id}">התקיים</button></div></li>`).join("")}</ul>` : `<p class="grp__sub">אין מפגשים קרובים.</p>`}</section>
    ${pend.length ? `<section class="pn-card grp"><div class="pn-card__h"><h2>קיבלו הזמנה ועוד לא בחרו</h2></div><ul>${pend.map((c) => `<li class="row"><div class="row__t">${nameLink(c)}<p dir="ltr" style="text-align:right">${c.phone}</p></div><div class="row__do"><button class="pn-btn pn-btn--ghost" data-act="setmeet" data-id="${c.id}">לבחור בשבילה שעה</button></div></li>`).join("")}</ul></section>` : ""}`;
}

/* ---- ציור, חלונות והודעות ---- */
const route = () => (location.hash.replace(/^#\//, "") || "today").split("/");
function draw(top) {
  const [r, id] = route(), n = GROUPS.reduce((s, g) => s + inGroup(g).length, 0);
  const nav = [["today", "מה מחכה היום", "today", n], ["clients", "לקוחות", "users"], ["discs", "דיסקים", "disc"], ["meetings", "מפגשים", "calendar"]];
  $("#nav").innerHTML = `<div class="pn-nav__g">${nav.map(([k, t, i, c]) => `<div class="pn-nav__i"><a href="#/${k}" ${k === r || (k === "clients" && r === "client") ? 'aria-current="page"' : ""}>${ico(i)}<span class="pn-nav__t">${t}</span>${c ? `<span class="pn-count">${c}</span>` : ""}</a></div>`).join("")}</div>`;
  $("#main").innerHTML = ({ clients, discs, meetings, client: () => client(id) }[r] || today)();
  if (top) { scrollTo(0, 0); $("#nav").classList.remove("is-open"); $(".pn-menu").setAttribute("aria-expanded", "false"); }
}
let onOk = null;
function dialog(h, body, ok, fn, cls = "main-btn") {
  onOk = fn;
  $("#dlg").innerHTML = `<form method="dialog"><h2 id="dlg-h">${h}</h2>${body}<div class="pn-dialog__do">${ok ? `<button class="pn-btn ${cls}" value="ok">${ok}</button>` : ""}<button class="pn-btn pn-btn--ghost" value="no" formnovalidate>${ok ? "ביטול" : "סגירה"}</button></div></form>`;
  $("#dlg").showModal(); $("#dlg").scrollTop = 0;
}
$("#dlg").addEventListener("submit", (e) => {
  if (e.submitter?.value === "ok" && onOk) { const f = Object.fromEntries(new FormData(e.target)); const fn = onOk; onOk = null; setTimeout(() => { fn(f); draw(); }); }
});
function toast(t) { const d = document.createElement("div"); d.className = "pn-toast"; d.textContent = t; $("#toasts").append(d); setTimeout(() => d.remove(), 5000); }
const field = (n, l, v = "", type = "text", req = "") => `<label class="pn-field"><span class="pn-label">${l}</span><input class="pn-input" name="${n}" type="${type}" value="${esc(v)}" ${req}></label>`;
const select = (n, l, opts, v) => `<label class="pn-field"><span class="pn-label">${l}</span><select class="pn-input" name="${n}">${opts.map((o) => { const [k, t] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(k)}" ${String(k) === String(v) ? "selected" : ""}>${esc(t)}</option>`; }).join("")}</select></label>`;
const discPick = (l) => select("disc", l, freeDiscs().map((n) => [n, `דיסק ${n}`]));
const live = (fn) => { const f = $("#dlg form"), up = () => ($("#live").innerHTML = fn(Object.fromEntries(new FormData(f)))); f.addEventListener("input", up); up(); };
const form = (c) => `<div class="two">${field("name", "שם מלא, כמו בקופה", c.name, "text", "required")}${field("phone", "טלפון", c.phone, "tel")}${field("phone2", "טלפון נוסף", c.phone2, "tel")}${field("email", "מייל", c.email, "email")}${field("street", "רחוב ומספר", c.street)}${field("city", "עיר", c.city)}${select("kupa", "קופת חולים", ["", ...KUPOT], c.kupa)}${field("due", "תאריך לידה משוער", c.due ? iso(c.due) : "", "date")}${field("from", "איך הגיעה", c.from)}</div><fieldset style="border:0;padding:0;margin:0"><legend class="pn-label">קורס או שירות</legend>${TAGS.map((t) => `<label class="pn-check" style="margin-inline-end:16px"><input type="checkbox" name="t:${t}" ${c.tags.includes(t) ? "checked" : ""}> ${t}</label>`).join("")}</fieldset>`;
function save(c, f) {
  for (const k of ["name", "phone", "phone2", "email", "street", "city", "kupa", "from"]) c[k] = f[k].trim();
  const due = f.due ? fromIso(f.due) : null;
  if (+due !== +c.due) { c.due = due; c.ret = due && plusMonth(due); }
  c.tags = TAGS.filter((t) => f["t:" + t]);
}
const freeDisc = (c) => { (hist[c.disc] ??= []).push(c.name); c.disc = null; };

const ACT = {
  menu() { const o = $("#nav").classList.toggle("is-open"); $(".pn-menu").setAttribute("aria-expanded", o); },
  jump(_, d) { $("#g-" + d.k).scrollIntoView({ behavior: "smooth", block: "start" }); },
  tick(_, d) { ui.off.has(d.k) ? ui.off.delete(d.k) : ui.off.add(d.k); draw(); },
  stage(_, d) { ui.stage = d.k; draw(); }, discf(_, d) { ui.disc = d.k; draw(); },
  go(c) { location.hash = "#/client/" + c.id; },
  tel() { toast("בטלפון, לחיצה על המספר מחייגת"); },
  write() { toast("בפאנל האמיתי ייפתח מייל חדש אליה"); },
  ask(c) { toast(`בפאנל האמיתי ייפתח במייל השרשור "השאלות של ${c.name}"`); },
  sumit() { toast("בפאנל האמיתי ייפתח הכרטיס שלה ב-SUMIT"); },
  copy() { const l = inGroup(GROUPS[1]); navigator.clipboard?.writeText(l.map((c) => `${c.name}, ${c.street}, ${c.city}, ${c.phone}`).join("\n")).then(() => toast(`הועתקו ${l.length} כתובות`), () => toast("הדפדפן חסם את ההעתקה")); },
  read(c, d) { dialog("המייל שיישלח", mail(+d.m, c, { hours: freeSlots().map(slotText).join("\n") || undefined })); },
  send(_, d) { const g = GROUPS.find((x) => x.k === d.k), l = inGroup(g).filter((c) => !ui.off.has(g.k + c.id)); l.forEach((c) => { sent(c, g.log); g.done(c); }); draw(); toast(`נשלח ${many(l.length)} (בהדמיה בלבד)`); },
  add() { const c = mk("", "", "", null, { street: "", phone: "", email: "", from: "", tags: [COURSE] }); dialog("לקוחה חדשה", form(c), "לשמור", (f) => { save(c, f); C.unshift(c); location.hash = "#/client/" + c.id; toast("הכרטיס נפתח"); }); },
  edit(c) { dialog("עריכת הפרטים", form(c), "לשמור", (f) => { save(c, f); toast("הפרטים נשמרו"); }); },
  transfer(c) { dialog("שילמה בהעברה", `<p>${esc(c.name)} שילמה 1,665 ₪ בהעברה בנקאית?</p><p>אחרי האישור יוצאים אליה לבד הקבלה ומייל "ברוכה הבאה".</p>`, "כן, שילמה", () => { c.paid = "העברה בנקאית"; sent(c, "ברוכה הבאה וקבלה"); toast("סומן ששילמה"); }); },
  phonepay(c) { dialog("תשלום בטלפון", `<p>את פרטי הכרטיס מקלידים רק ב-SUMIT, ואף פעם לא כאן.</p><p>כשהתשלום עובר, הכרטיס של ${esc(c.name)} מתעדכן לבד.</p>`, "לפתוח ב-SUMIT", () => { c.paid = "אשראי בטלפון"; sent(c, "ברוכה הבאה וקבלה"); toast("בהדמיה: התשלום עבר, והכרטיס התעדכן"); }); },
  kit(c) {
    if (!c.ret) return toast("חסר תאריך לידה משוער. ממלאים אותו בפרטים");
    dialog(`הערכה נשלחה אל ${esc(c.name)}`, `<div class="two">${discPick("מספר הדיסק")}${select("how", "איך נשלחה", ["שליח", "דואר שליחים"])}${field("ret", "להחזיר עד", iso(c.ret), "date", "required")}${field("track", "מספר מעקב, אם יש")}</div><p style="margin:0">יחד עם ההנחיות יוצא גם המייל "השאלות של ${esc(c.name)}".</p><div id="live"></div>`, "לסמן ולשלוח את ההנחיות", (f) => {
      c.disc = +f.disc; c.how = f.how; c.ret = fromIso(f.ret); c.kit = T0; if (!c.nomail) { sent(c, "השאלות שלך"); sent(c, "הנחיות לקורס"); } toast(`דיסק ${c.disc} רשום אצל ${c.name}`);
    }); live((f) => mail(3, c, { disc: f.disc, ret: f.ret ? fromIso(f.ret) : c.ret }));
  },
  swap(c) {
    dialog(`להחליף את דיסק ${c.disc}`, `<div class="two">${discPick("הדיסק החדש")}${select("old", `מה קרה לדיסק ${c.disc}`, [["bad", "תקול"], ["ok", "תקין, חוזר למלאי"]])}</div><div id="live"></div>`, "להחליף ולשלוח את המייל", (f) => {
      const o = c.disc; freeDisc(c); if (f.old === "bad") bad.add(o); c.disc = +f.disc; if (!c.nomail) sent(c, "החלפת דיסק"); toast(`דיסק ${o} הוחלף בדיסק ${c.disc}`);
    }); live((f) => mail(10, c, { disc: f.disc }));
  },
  ret(c) { dialog("תאריך החזרה", field("ret", "להחזיר עד", iso(c.ret), "date", "required"), "לשמור", (f) => { c.ret = fromIso(f.ret); c.reminded = c.lateSent = false; toast("התאריך עודכן"); }); },
  back(c) { const n = c.disc; c.back = T0; freeDisc(c); draw(); toast(`דיסק ${n} חזר, והוא שוב פנוי`); },
  lost(c) { dialog("הדיסק לא חזר?", `<p>דיסק ${c.disc} יירד מהמלאי, והתזכורות ייפסקו.</p>`, "לסמן שלא חזר", () => { const n = c.disc; c.lostDisc = n; c.back = T0; freeDisc(c); lost.add(n); toast(`דיסק ${n} סומן "לא חזר"`); }); },
  met(c) { dialog("המפגש התקיים", `<p style="margin:0">המייל הזה יישלח אל ${esc(c.name)}.${c.kupa === "מאוחדת" || c.cert ? " מצורף אישור סיום קורס." : ""}</p>${mail(7, c)}`, "לסמן ולשלוח", () => { c.met = T0; if (!c.nomail) sent(c, "אחרי המפגש"); toast("המפגש סומן"); }); },
  setmeet(c) {
    const m = c.meeting || { d: START, h: 20, how: "בבית" };
    dialog(`מפגש עם ${esc(c.name)}`, `<div class="two">${field("d", "תאריך", iso(m.d), "date", "required")}${select("h", "שעה", Array.from({ length: 14 }, (_, i) => [i + 9, hr(i + 9)]), m.h)}${select("how", "איפה", [["בבית", "אצלי בבית"], ["בזום", "בזום"]], m.how)}</div><div id="live"></div>`, "לקבוע ולשלוח אישור", (f) => {
      const d = fromIso(f.d); if (d.getDay() === 6) return toast("אי אפשר לקבוע בשבת");
      c.meeting = { d, h: +f.h, how: f.how }; c.invited = true; if (!c.nomail) sent(c, "אישור המפגש"); toast("המפגש נקבע");
    }); live((f) => (f.d ? mail(6, c, { meeting: { d: fromIso(f.d), h: +f.h, how: f.how } }) : ""));
  },
  slot(_, d) { openSlots.has(d.k) ? openSlots.delete(d.k) : openSlots.add(d.k); draw(); },
  block(_, d) { blocked.has(d.d) ? blocked.delete(d.d) : blocked.add(d.d); draw(); },
  invite() {
    const w = waiting(); w.forEach((c) => { c.invited = true; sent(c, "הזמנה לקבוע מפגש"); }); draw(); toast(`ההזמנה נשלחה ${many(w.length)} (בהדמיה בלבד)`);
    setTimeout(() => { const s = freeSlots()[0], c = w[0]; if (!s || c.meeting) return; c.meeting = { ...s, how: "בבית" }; sent(c, "אישור המפגש"); if (!$("#dlg").open) draw(); toast(`הדמיה: ${c.name} בחרה ${slotText(s)}. אישור יצא אליה לבד`); }, 3000);
  },
  nomail(c) { c.nomail = !c.nomail; draw(); }, cert(c) { c.cert = !c.cert; draw(); },
  stop(c) {
    dialog("לעצור טיפול", `<div class="pick"><label><input type="radio" name="why" value="ביטול" checked><span><b>ביטול</b>יוצא מייל על ביטול ההרשמה.</span></label><label><input type="radio" name="why" value="סיבה אישית"><span><b>סיבה אישית</b>לא יוצא שום מייל ושום תזכורת.</span></label></div><p>היא יורדת מכל הרשימות. החזר כספי לא קורה לבד, רק בכפתור נפרד. אפשר להחזיר אותה לפעילות.</p><div id="live"></div>`, "לעצור", (f) => { c.stop = f.why; c.meeting = c.met ? c.meeting : null; if (f.why === "ביטול" && !c.nomail) sent(c, "ביטול"); toast("הטיפול נעצר"); }, "pn-btn--danger is-sure");
    live((f) => (f.why === "ביטול" ? mail(11, c) : ""));
  },
  resume(c) { c.stop = null; draw(); toast("חזרה לפעילות"); },
  refund(c) { if (!c.paid) return toast("היא עוד לא שילמה"); dialog("החזר כספי", `<p>את ההחזר עושים ב-SUMIT, ואז רושמים כאן כמה הוחזר.</p>${field("sum", "כמה הוחזר, בשקלים", c.refund || "", "number", 'required min="1" max="1665"')}`, "לשמור", (f) => { c.refund = f.sum; toast("ההחזר נרשם בכרטיס"); }); },
  del(c) { dialog("למחוק את הכרטיס?", `<p>הכרטיס של ${esc(c.name)} יימחק מהפאנל. הקבלה ב-SUMIT נשארת.</p>${c.disc ? `<p class="warn">דיסק ${c.disc} עדיין אצלה.</p>` : ""}`, "למחוק", () => { C.splice(C.indexOf(c), 1); location.hash = "#/clients"; toast("הכרטיס נמחק"); }, "pn-btn--danger is-sure"); },
  disc(_, d) {
    const n = +d.n, s = discState(n), h = hist[n] || [], b = (a, t) => `<button type="button" class="pn-btn pn-btn--ghost" data-act="${a}" data-n="${n}" ${s.c ? `data-id="${s.c.id}"` : ""}>${t}</button>`;
    dialog(`דיסק ${n}`, `<dl class="facts"><dt>מצב</dt><dd>${s.c ? "אצל לקוחה" : s.t}</dd>${s.c ? `<dt>אצל מי</dt><dd>${esc(s.c.name)}</dd><dt>להחזיר עד</dt><dd>${full(s.c.ret)}${s.k === "late" ? `, ${-diff(s.c.ret)} ימי איחור` : ""}</dd>` : ""}${h.length ? `<dt>היה אצל</dt><dd>${esc(h.join(", "))}</dd>` : ""}</dl><div class="do" style="margin-top:16px">${s.c ? b("dgo", "לכרטיס שלה") + b("dback", "הדיסק חזר") + b("dswap", "להחליף דיסק") : s.k === "free" ? b("dbad", "לסמן תקול") : s.k === "bad" ? b("dfix", "תוקן, חוזר למלאי") : b("dfound", "חזר בסוף")}</div>`);
  },
  dgo(c) { $("#dlg").close(); location.hash = "#/client/" + c.id; }, dback(c) { $("#dlg").close(); ACT.back(c); }, dswap(c) { $("#dlg").close(); ACT.swap(c); },
  dbad(_, d) { bad.add(+d.n); $("#dlg").close(); draw(); toast(`דיסק ${d.n} סומן תקול`); }, dfix(_, d) { bad.delete(+d.n); $("#dlg").close(); draw(); toast(`דיסק ${d.n} שוב פנוי`); }, dfound(_, d) { lost.delete(+d.n); $("#dlg").close(); draw(); toast(`דיסק ${d.n} שוב פנוי`); },
};
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]"); if (!b) return;
  if (b.dataset.act === "tel") e.preventDefault();
  ACT[b.dataset.act]?.(b.dataset.id && by(b.dataset.id), b.dataset);
});
document.addEventListener("input", (e) => {
  if (e.target.id === "q") { ui.q = e.target.value; $("#people").innerHTML = people(); }
  if (e.target.id === "tag") { ui.tag = e.target.value; $("#people").innerHTML = people(); }
  if (e.target.id === "notes") by(e.target.dataset.id).notes = e.target.value;
});
addEventListener("hashchange", () => draw(true));
$(".pn-menu").innerHTML = ico("menu", 22);
draw(true);
