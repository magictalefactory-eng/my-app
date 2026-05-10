import React from "react";
import { useState, useEffect } from "react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";

// ─── TRANSLATIONS ─────────────────────────────────────────────────────────────
const T = {
  en: {
    farmName: "AL Faisal Dairy Farms",
    location: "Burewala / Tufailabad",
    tagline: "Pure Milk, Pure Trust",
    dashboard: "Dashboard",
    wholesale: "Wholesale",
    retail: "Retail POS",
    analytics: "Analytics",
    users: "Users",
    signIn: "Sign In",
    signOut: "Sign Out",
    username: "Username",
    password: "Password",
    demoLogins: "Demo Logins",
    todayProduction: "Today's Production",
    retailSalesToday: "Retail Sales Today",
    pendingPayments: "Pending Payments",
    activeCows: "Active Cows",
    transactions: "transactions",
    milking: "milking",
    dry: "dry",
    fatAvg: "Fat avg",
    weekProduction: "7-Day Production",
    revenueSplit: "Revenue Split",
    recentDispatches: "Recent Dispatches",
    paid: "Paid",
    pending: "Pending",
    morning: "Morning",
    evening: "Evening",
    newDispatch: "+ New Dispatch",
    allDispatches: "All Dispatches",
    markPaid: "Mark Paid",
    buyer: "Buyer",
    date: "Date",
    litres: "Litres",
    fat: "Fat %",
    ratePerL: "Rate/L",
    amount: "Amount",
    status: "Status",
    retailPOS: "Retail POS",
    todaySales: "Today",
    sales: "sales",
    searchProducts: "Search products...",
    currentCart: "Current Cart",
    noItems: "No items added yet",
    subtotal: "Subtotal",
    checkoutPrint: "Checkout & Print Receipt",
    todaySalesLog: "Today's Sales Log",
    receipt: "Receipt",
    printReceipt: "🖨 Print Receipt",
    thankYou: "Thank you! شکریہ",
    analytics_title: "Analytics",
    analytics_sub: "Production, revenue & performance",
    monthlyRevenue: "Monthly Revenue",
    avgDailyProd: "Avg Daily Production",
    bestFatDay: "Best Fat Day",
    shopRevMTD: "Shop Revenue MTD",
    weeklyRevenue: "Weekly Revenue Breakdown",
    buyerSplit: "Buyer Split",
    fatTrend: "Fat % Trend",
    userMgmt: "User Management",
    accessControl: "Control who can access what",
    addUser: "+ Add User",
    accessTo: "Access to:",
    allUsers: "All Users",
    edit: "Edit",
    remove: "Remove",
    fullName: "Full Name",
    phone: "Phone",
    role: "Role",
    cancel: "Cancel",
    saveChanges: "Save Changes",
    createUser: "Create User",
    owner: "Owner",
    worker: "Worker",
    addNewUser: "Add New User",
    editUser: "Edit User",
    newMilkDispatch: "New Milk Dispatch",
    saveDispatch: "Save Dispatch",
    total: "Total",
    qty: "Qty",
    add: "+ Add",
    vsLastMonth: "vs last month",
    thisWeek: "This week",
    thisMonthTrans: "transactions",
  },
  ur: {
    farmName: "الفیصل ڈیری فارمز",
    location: "بورے والا / تفائل آباد",
    tagline: "خالص دودھ، خالص اعتماد",
    dashboard: "ڈیش بورڈ",
    wholesale: "تھوک",
    retail: "ریٹیل POS",
    analytics: "تجزیات",
    users: "صارفین",
    signIn: "لاگ ان",
    signOut: "لاگ آؤٹ",
    username: "صارف نام",
    password: "پاس ورڈ",
    demoLogins: "ڈیمو لاگ ان",
    todayProduction: "آج کی پیداوار",
    retailSalesToday: "آج کی ریٹیل فروخت",
    pendingPayments: "زیر التواء ادائیگیاں",
    activeCows: "فعال گائیں",
    transactions: "لین دین",
    milking: "دودھ دینے والی",
    dry: "خشک",
    fatAvg: "چکنائی اوسط",
    weekProduction: "7 دن کی پیداوار",
    revenueSplit: "آمدنی تقسیم",
    recentDispatches: "حالیہ ترسیل",
    paid: "ادا شدہ",
    pending: "زیر التواء",
    morning: "صبح",
    evening: "شام",
    newDispatch: "+ نئی ترسیل",
    allDispatches: "تمام ترسیل",
    markPaid: "ادا شدہ نشان",
    buyer: "خریدار",
    date: "تاریخ",
    litres: "لیٹر",
    fat: "چکنائی %",
    ratePerL: "قیمت/لیٹر",
    amount: "رقم",
    status: "حالت",
    retailPOS: "ریٹیل POS",
    todaySales: "آج",
    sales: "فروخت",
    searchProducts: "مصنوعات تلاش کریں...",
    currentCart: "موجودہ کارٹ",
    noItems: "ابھی کوئی آئٹم نہیں",
    subtotal: "کل",
    checkoutPrint: "چیک آؤٹ اور رسید پرنٹ",
    todaySalesLog: "آج کی فروخت",
    receipt: "رسید",
    printReceipt: "🖨 رسید پرنٹ",
    thankYou: "شکریہ! Thank you",
    analytics_title: "تجزیات",
    analytics_sub: "پیداوار، آمدنی اور کارکردگی",
    monthlyRevenue: "ماہانہ آمدنی",
    avgDailyProd: "اوسط یومیہ پیداوار",
    bestFatDay: "بہترین چکنائی دن",
    shopRevMTD: "دکان آمدنی ماہ تاریخ",
    weeklyRevenue: "ہفتہ وار آمدنی",
    buyerSplit: "خریدار تقسیم",
    fatTrend: "چکنائی % رجحان",
    userMgmt: "صارف انتظام",
    accessControl: "رسائی کنٹرول",
    addUser: "+ صارف شامل",
    accessTo: "رسائی:",
    allUsers: "تمام صارفین",
    edit: "ترمیم",
    remove: "ہٹائیں",
    fullName: "پورا نام",
    phone: "فون",
    role: "کردار",
    cancel: "منسوخ",
    saveChanges: "تبدیلیاں محفوظ",
    createUser: "صارف بنائیں",
    owner: "مالک",
    worker: "کارکن",
    addNewUser: "نیا صارف",
    editUser: "صارف ترمیم",
    newMilkDispatch: "نئی دودھ ترسیل",
    saveDispatch: "ترسیل محفوظ",
    total: "کل",
    qty: "مقدار",
    add: "+ شامل",
    vsLastMonth: "گزشتہ ماہ کے مقابلے",
    thisWeek: "اس ہفتے",
    thisMonthTrans: "لین دین",
  }
};

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const USERS_DB = [
  { id: 1, name: "Malik Asif", role: "owner", username: "owner", password: "1234", avatar: "MA", phone: "0300-1234567" },
  { id: 2, name: "Raza Ahmad", role: "worker", username: "worker", password: "1234", avatar: "RA", phone: "0311-9876543" },
  { id: 3, name: "Bilal Khan", role: "worker", username: "bilal", password: "1234", avatar: "BK", phone: "0321-5555123" },
];

const PRODUCTS = [
  { id: 1, name: "Loose Milk", nameUr: "تازہ دودھ", unit: "Litre", unitUr: "لیٹر", price: 130, category: "milk", icon: "🥛" },
  { id: 2, name: "Dahi", nameUr: "دہی", unit: "500g", unitUr: "500 گرام", price: 120, category: "dairy", icon: "🍶" },
  { id: 3, name: "Makhan", nameUr: "مکھن", unit: "250g", unitUr: "250 گرام", price: 360, category: "dairy", icon: "🧈" },
  { id: 4, name: "Cream (Malai)", nameUr: "ملائی", unit: "250g", unitUr: "250 گرام", price: 280, category: "dairy", icon: "🥣" },
  { id: 5, name: "Paneer", nameUr: "پنیر", unit: "500g", unitUr: "500 گرام", price: 450, category: "dairy", icon: "🧀" },
  { id: 6, name: "Lassi", nameUr: "لسی", unit: "500ml", unitUr: "500 ملی لیٹر", price: 80, category: "beverage", icon: "🥤" },
];

const DISPATCHES = [
  { id: 1, date: "2024-01-14", buyer: "Olpers (Engro)", liters: 320, fat: 3.9, rate: 95, paid: true, amount: 30400 },
  { id: 2, date: "2024-01-14", buyer: "Angrooh", liters: 108, fat: 4.1, rate: 98, paid: false, amount: 10584 },
  { id: 3, date: "2024-01-13", buyer: "Olpers (Engro)", liters: 315, fat: 3.8, rate: 95, paid: true, amount: 29925 },
  { id: 4, date: "2024-01-13", buyer: "Angrooh", liters: 102, fat: 4.0, rate: 98, paid: false, amount: 9996 },
  { id: 5, date: "2024-01-12", buyer: "Olpers (Engro)", liters: 322, fat: 4.0, rate: 95, paid: true, amount: 30590 },
];

const PROD_DATA = [
  { day: "Mon", dayUr: "پیر", morning: 215, evening: 198, fat: 3.8 },
  { day: "Tue", dayUr: "منگل", morning: 224, evening: 201, fat: 3.9 },
  { day: "Wed", dayUr: "بدھ", morning: 218, evening: 195, fat: 4.1 },
  { day: "Thu", dayUr: "جمعرات", morning: 231, evening: 208, fat: 3.7 },
  { day: "Fri", dayUr: "جمعہ", morning: 228, evening: 205, fat: 4.0 },
  { day: "Sat", dayUr: "ہفتہ", morning: 240, evening: 212, fat: 3.9 },
  { day: "Sun", dayUr: "اتوار", morning: 235, evening: 210, fat: 4.2 },
];

const REVENUE_WEEKLY = [
  { day: "Mon", wholesale: 38200, retail: 4200 },
  { day: "Tue", wholesale: 36800, retail: 3900 },
  { day: "Wed", wholesale: 39100, retail: 5100 },
  { day: "Thu", wholesale: 40580, retail: 4700 },
  { day: "Fri", wholesale: 38500, retail: 4400 },
  { day: "Sat", wholesale: 41200, retail: 6200 },
  { day: "Sun", wholesale: 39800, retail: 5800 },
];

const SALES_DATA = [
  { time: "09:12", item: "Loose Milk 3L", qty: 3, price: 390, cashier: "Raza Ahmad" },
  { time: "09:45", item: "Dahi 500g", qty: 2, price: 240, cashier: "Raza Ahmad" },
  { time: "10:30", item: "Makhan 250g", qty: 1, price: 360, cashier: "Bilal Khan" },
  { time: "11:15", item: "Loose Milk 5L", qty: 5, price: 650, cashier: "Raza Ahmad" },
  { time: "12:00", item: "Lassi 500ml", qty: 4, price: 320, cashier: "Bilal Khan" },
  { time: "13:20", item: "Paneer 500g", qty: 1, price: 450, cashier: "Raza Ahmad" },
];

// ─── STYLES ──────────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;500;600;700;800&family=Noto+Nastaliq+Urdu:wght@400;500;600;700&family=Poppins:wght@300;400;500;600;700;800&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg:       #fff8f0;
    --bg2:      #fff3e3;
    --bg3:      #fffaf4;
    --surface:  #ffffff;
    --border:   rgba(0,0,0,0.08);
    --border2:  rgba(0,0,0,0.13);
    --text:     #1a1207;
    --muted:    #7a6950;
    --green:    #00a550;
    --green2:   #007a3d;
    --teal:     #0097a7;
    --amber:    #f59e0b;
    --orange:   #ea6c00;
    --red:      #e53935;
    --blue:     #1565c0;
    --yellow:   #ffd600;
    --pink:     #e91e8c;
    --font-h:   'Baloo 2', cursive;
    --font-b:   'Poppins', sans-serif;
    --font-ur:  'Noto Nastaliq Urdu', serif;
    --shadow:   0 4px 24px rgba(0,0,0,0.08);
    --shadow2:  0 8px 40px rgba(0,0,0,0.13);
  }
  body { background: var(--bg); color: var(--text); font-family: var(--font-b); }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: var(--bg2); }
  ::-webkit-scrollbar-thumb { background: #f59e0b88; border-radius: 4px; }
  input, select { font-family: var(--font-b); }
  .ur { font-family: var(--font-ur); direction: rtl; }
  @keyframes fadeIn { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:none; } }
  @keyframes slideIn { from { opacity:0; transform:translateX(-16px); } to { opacity:1; transform:none; } }
  .fade-in { animation: fadeIn 0.35s ease both; }
  .slide-in { animation: slideIn 0.3s ease both; }
`;

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function Avatar({ name, size = 36, color = "#00a550" }) {
  const initials = name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: `${color}22`, border: `2px solid ${color}66`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.36, fontWeight: 700, color,
      fontFamily: "var(--font-h)", flexShrink: 0, letterSpacing: "-0.02em"
    }}>{initials}</div>
  );
}

function Badge({ children, color = "#00a550", isUr }) {
  return (
    <span className={isUr ? "ur" : ""} style={{
      background: `${color}18`, border: `1.5px solid ${color}44`,
      color, borderRadius: 20, padding: "3px 12px",
      fontSize: 11, fontWeight: 700,
      fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)",
      letterSpacing: isUr ? 0 : "0.04em", display: "inline-block"
    }}>{children}</span>
  );
}

function Card({ children, style = {}, accent }) {
  return (
    <div className="fade-in" style={{
      background: "var(--surface)",
      border: `1.5px solid var(--border)`,
      borderRadius: 18,
      padding: 20,
      boxShadow: "var(--shadow)",
      borderLeft: accent ? `5px solid ${accent}` : undefined,
      ...style
    }}>{children}</div>
  );
}

function StatCard({ label, value, sub, color = "#00a550", icon, isUr }) {
  return (
    <div className="fade-in" style={{
      flex: 1, minWidth: 160,
      background: "var(--surface)",
      border: `1.5px solid var(--border)`,
      borderRadius: 18, padding: 20,
      boxShadow: "var(--shadow)",
      borderTop: `4px solid ${color}`,
      display: "flex", flexDirection: "column", gap: 6
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 28 }}>{icon}</div>
        <div style={{ fontSize: 24, fontWeight: 800, fontFamily: "var(--font-h)", color, lineHeight: 1 }}>{value}</div>
      </div>
      <div className={isUr ? "ur" : ""} style={{
        fontSize: isUr ? 14 : 12, color: "var(--text)", fontWeight: 600,
        fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)",
        marginTop: 4
      }}>{label}</div>
      {sub && <div className={isUr ? "ur" : ""} style={{
        fontSize: isUr ? 12 : 11, color: "var(--muted)",
        fontFamily: isUr ? "var(--font-ur)" : "var(--font-b)"
      }}>{sub}</div>}
    </div>
  );
}

function Input({ label, value, onChange, type = "text", placeholder, style = {}, isUr }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, ...style }}>
      {label && <label className={isUr ? "ur" : ""} style={{
        fontSize: isUr ? 13 : 11, color: "var(--muted)", fontWeight: 600,
        letterSpacing: isUr ? 0 : "0.06em", textTransform: isUr ? undefined : "uppercase",
        fontFamily: isUr ? "var(--font-ur)" : "var(--font-b)"
      }}>{label}</label>}
      <input
        type={type} value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          background: "var(--bg2)", border: "1.5px solid var(--border2)",
          borderRadius: 10, padding: "10px 14px", color: "var(--text)",
          fontSize: 14, outline: "none", transition: "border-color 0.2s",
          fontFamily: isUr ? "var(--font-ur)" : "var(--font-b)",
          direction: isUr ? "rtl" : "ltr"
        }}
        onFocus={e => e.target.style.borderColor = "var(--orange)"}
        onBlur={e => e.target.style.borderColor = "rgba(0,0,0,0.13)"}
      />
    </div>
  );
}

function Select({ label, value, onChange, options, style = {}, isUr }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, ...style }}>
      {label && <label className={isUr ? "ur" : ""} style={{
        fontSize: isUr ? 13 : 11, color: "var(--muted)", fontWeight: 600,
        letterSpacing: isUr ? 0 : "0.06em", textTransform: isUr ? undefined : "uppercase",
        fontFamily: isUr ? "var(--font-ur)" : "var(--font-b)"
      }}>{label}</label>}
      <select value={value} onChange={e => onChange(e.target.value)} style={{
        background: "var(--bg2)", border: "1.5px solid var(--border2)",
        borderRadius: 10, padding: "10px 14px", color: "var(--text)",
        fontSize: 14, outline: "none", cursor: "pointer",
        fontFamily: isUr ? "var(--font-ur)" : "var(--font-b)",
        direction: isUr ? "rtl" : "ltr"
      }}>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

function Btn({ children, onClick, color = "#00a550", outline, small, full, style = {}, isUr }) {
  const [hov, setHov] = useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      className={isUr ? "ur" : ""}
      style={{
        background: outline ? "transparent" : hov ? color : color,
        border: `2px solid ${color}`,
        color: outline ? color : "#fff",
        borderRadius: 10, padding: small ? "7px 16px" : "10px 22px",
        fontSize: small ? 12 : 14, fontWeight: 700,
        fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)",
        cursor: "pointer", width: full ? "100%" : undefined,
        transition: "all 0.15s", letterSpacing: isUr ? 0 : "0.02em",
        boxShadow: !outline ? `0 4px 16px ${color}44` : "none",
        opacity: hov ? 0.88 : 1,
        ...style
      }}>{children}</button>
  );
}

function Modal({ title, children, onClose, isUr }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 1000, backdropFilter: "blur(6px)"
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="fade-in" style={{
        background: "var(--surface)", border: "1.5px solid var(--border2)",
        borderRadius: 22, padding: 30, width: "min(520px,94vw)", maxHeight: "90vh",
        overflowY: "auto", boxShadow: "var(--shadow2)",
        direction: isUr ? "rtl" : "ltr"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <div className={isUr ? "ur" : ""} style={{
            fontSize: 20, fontWeight: 800,
            fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)", color: "var(--orange)"
          }}>{title}</div>
          <button onClick={onClose} style={{
            background: "#fee2e2", border: "none", borderRadius: 8,
            width: 32, height: 32, color: "var(--red)", cursor: "pointer", fontSize: 16, fontWeight: 700
          }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ─── LANG TOGGLE ─────────────────────────────────────────────────────────────
function LangToggle({ lang, setLang }) {
  return (
    <div style={{
      display: "flex", background: "var(--bg2)",
      border: "1.5px solid var(--border2)", borderRadius: 10, overflow: "hidden"
    }}>
      {["en", "ur"].map(l => (
        <button key={l} onClick={() => setLang(l)} style={{
          padding: "6px 14px", background: lang === l ? "var(--orange)" : "transparent",
          color: lang === l ? "#fff" : "var(--muted)",
          border: "none", cursor: "pointer", fontWeight: 700,
          fontFamily: l === "ur" ? "var(--font-ur)" : "var(--font-h)",
          fontSize: l === "ur" ? 13 : 12, transition: "all 0.15s"
        }}>{l === "en" ? "English" : "اردو"}</button>
      ))}
    </div>
  );
}

// ─── LOGIN ────────────────────────────────────────────────────────────────────
function Login({ onLogin, lang, setLang }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const t = T[lang];
  const isUr = lang === "ur";

  const handleLogin = () => {
    const user = USERS_DB.find(u => u.username === username && u.password === password);
    if (user) onLogin(user);
    else setError(isUr ? "غلط صارف نام یا پاس ورڈ" : "Invalid username or password");
  };

  return (
    <div style={{
      minHeight: "100vh", background: "linear-gradient(135deg, #fff8f0 0%, #fff3e0 50%, #e8f5e9 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 20, direction: isUr ? "rtl" : "ltr"
    }}>
      <div className="fade-in" style={{
        width: "min(420px,96vw)",
        background: "var(--surface)",
        border: "2px solid var(--border2)",
        borderRadius: 28, padding: "40px 36px",
        boxShadow: "0 12px 60px rgba(234,108,0,0.12)"
      }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{
            width: 90, height: 90, borderRadius: 24, margin: "0 auto 16px",
            background: "linear-gradient(135deg, #00a550, #007a3d)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 44, boxShadow: "0 8px 32px #00a55044"
          }}>🐄</div>
          <div style={{
            fontSize: isUr ? 24 : 22, fontWeight: 800, letterSpacing: "-0.02em",
            fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)",
            color: "var(--green2)", lineHeight: 1.2
          }}>{t.farmName}</div>
          <div style={{
            fontSize: isUr ? 14 : 12, color: "var(--orange)", marginTop: 6, fontWeight: 600,
            fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)"
          }}>📍 {t.location}</div>
          <div style={{
            fontSize: isUr ? 13 : 11, color: "var(--muted)", marginTop: 4,
            fontFamily: isUr ? "var(--font-ur)" : "var(--font-b)"
          }}>{t.tagline}</div>
        </div>

        <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
          <LangToggle lang={lang} setLang={setLang} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Input label={t.username} value={username} onChange={setUsername} placeholder={isUr ? "صارف نام درج کریں" : "Enter username"} isUr={isUr} />
          <Input label={t.password} value={password} onChange={setPassword} type="password" placeholder={isUr ? "پاس ورڈ درج کریں" : "Enter password"} isUr={isUr} />
          {error && <div className={isUr ? "ur" : ""} style={{ color: "var(--red)", fontSize: 13, textAlign: "center", fontFamily: isUr ? "var(--font-ur)" : undefined }}>{error}</div>}
          <Btn onClick={handleLogin} full style={{ marginTop: 8 }} isUr={isUr}>{t.signIn} →</Btn>
        </div>

        <div style={{
          marginTop: 24, padding: "14px 16px",
          background: "linear-gradient(135deg, #f0fdf4, #ecfdf5)",
          borderRadius: 12, border: "1.5px solid #bbf7d0"
        }}>
          <div className={isUr ? "ur" : ""} style={{
            fontSize: 11, color: "var(--muted)", marginBottom: 8,
            textTransform: isUr ? undefined : "uppercase",
            letterSpacing: isUr ? 0 : "0.06em", fontWeight: 600,
            fontFamily: isUr ? "var(--font-ur)" : "var(--font-b)"
          }}>{t.demoLogins}</div>
          <div style={{ fontSize: 12, color: "var(--text)", lineHeight: 2 }}>
            <span style={{ color: "var(--green)", fontWeight: 700 }}>owner</span> / 1234 &nbsp;·&nbsp;
            <span style={{ color: "var(--blue)", fontWeight: 700 }}>worker</span> / 1234
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
function Sidebar({ active, onNav, user, onLogout, lang, setLang }) {
  const t = T[lang];
  const isUr = lang === "ur";
  const NAV_OWNER = [
    { id: "dashboard", label: t.dashboard, icon: "📊" },
    { id: "wholesale", label: t.wholesale, icon: "🚚" },
    { id: "retail", label: t.retail, icon: "🏪" },
    { id: "analytics", label: t.analytics, icon: "📈" },
    { id: "users", label: t.users, icon: "👥" },
  ];
  const NAV_WORKER = [
    { id: "retail", label: t.retail, icon: "🏪" },
  ];
  const nav = user.role === "owner" ? NAV_OWNER : NAV_WORKER;

  const COLORS = ["#00a550", "#ea6c00", "#1565c0", "#e91e8c", "#9c27b0"];

  return (
    <div style={{
      width: 230, background: "var(--surface)",
      borderRight: "2px solid var(--border)",
      display: "flex", flexDirection: "column",
      height: "100vh", position: "sticky", top: 0, flexShrink: 0,
      boxShadow: "4px 0 24px rgba(0,0,0,0.06)"
    }}>
      {/* Logo */}
      <div style={{
        padding: "20px 18px",
        background: "linear-gradient(135deg, #00a550, #007a3d)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 4
      }}>
        <div style={{ fontSize: 36 }}>🐄</div>
        <div style={{
          fontSize: isUr ? 14 : 13, fontWeight: 800, color: "#fff",
          fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)",
          textAlign: "center", lineHeight: 1.3
        }}>{t.farmName}</div>
        <div style={{
          fontSize: isUr ? 11 : 10, color: "rgba(255,255,255,0.75)",
          fontFamily: isUr ? "var(--font-ur)" : "var(--font-b)",
          textAlign: "center"
        }}>📍 {t.location}</div>
      </div>

      {/* Lang Toggle */}
      <div style={{ padding: "12px 14px", borderBottom: "1.5px solid var(--border)" }}>
        <LangToggle lang={lang} setLang={setLang} />
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 10px", display: "flex", flexDirection: "column", gap: 4 }}>
        {nav.map((item, i) => {
          const isActive = active === item.id;
          const col = COLORS[i % COLORS.length];
          return (
            <button key={item.id} onClick={() => onNav(item.id)} className={isUr ? "ur" : ""} style={{
              background: isActive ? `${col}14` : "transparent",
              border: isActive ? `1.5px solid ${col}33` : "1.5px solid transparent",
              borderRadius: 12, padding: "10px 14px",
              color: isActive ? col : "var(--muted)",
              fontSize: isUr ? 15 : 13, fontFamily: isUr ? "var(--font-ur)" : "var(--font-b)",
              fontWeight: isActive ? 700 : 400,
              cursor: "pointer",
              display: "flex", alignItems: "center",
              gap: 10, textAlign: isUr ? "right" : "left",
              flexDirection: isUr ? "row-reverse" : "row",
              transition: "all 0.15s",
            }}>
              <span style={{ fontSize: 18 }}>{item.icon}</span>
              {item.label}
              {isActive && <div style={{ marginLeft: isUr ? 0 : "auto", marginRight: isUr ? "auto" : 0, width: 6, height: 6, borderRadius: "50%", background: col }} />}
            </button>
          );
        })}
      </nav>

      {/* User */}
      <div style={{ padding: "14px 12px", borderTop: "1.5px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, flexDirection: isUr ? "row-reverse" : "row" }}>
          <Avatar name={user.name} size={36} color={user.role === "owner" ? "#00a550" : "#1565c0"} />
          <div style={{ textAlign: isUr ? "right" : "left" }}>
            <div style={{ fontSize: 13, fontWeight: 700 }}>{user.name}</div>
            <div style={{ fontSize: 11, color: "var(--muted)", textTransform: "capitalize" }}>{user.role}</div>
          </div>
        </div>
        <button onClick={onLogout} className={isUr ? "ur" : ""} style={{
          width: "100%", background: "#fee2e2", border: "none",
          borderRadius: 8, padding: "7px 12px", color: "var(--red)", fontSize: 12,
          cursor: "pointer", fontWeight: 600,
          fontFamily: isUr ? "var(--font-ur)" : "var(--font-b)"
        }}>{t.signOut}</button>
      </div>
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function Dashboard({ lang }) {
  const t = T[lang];
  const isUr = lang === "ur";
  const totalToday = PROD_DATA[PROD_DATA.length - 1];
  const todayLiters = totalToday.morning + totalToday.evening;
  const todaySales = SALES_DATA.reduce((a, s) => a + s.price, 0);
  const pendingAmount = DISPATCHES.filter(d => !d.paid).reduce((a, d) => a + d.amount, 0);

  const chartData = PROD_DATA.map(d => ({ ...d, day: isUr ? d.dayUr : d.day }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22, direction: isUr ? "rtl" : "ltr" }}>
      {/* Page header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <div>
          <div className={isUr ? "ur" : ""} style={{
            fontSize: isUr ? 26 : 24, fontWeight: 800,
            fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)", color: "var(--green2)"
          }}>{t.dashboard}</div>
          <div style={{ color: "var(--muted)", fontSize: 13, marginTop: 3 }}>
            {isUr ? "اتوار، 14 جنوری 2024" : "Sunday, 14 January 2024"}
          </div>
        </div>
        <div style={{
          background: "linear-gradient(135deg, #fff8f0, #fff3e0)",
          border: "1.5px solid #fcd34d",
          borderRadius: 14, padding: "8px 16px", fontSize: 13,
          fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)", fontWeight: 600,
          color: "var(--orange)", display: "flex", alignItems: "center", gap: 6
        }}>
          🌟 {isUr ? "الفیصل ڈیری فارمز — بورے والا" : "AL Faisal Dairy Farms — Burewala"}
        </div>
      </div>

      {/* Stat Cards */}
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <StatCard label={t.todayProduction} value={`${todayLiters}L`} sub={`${t.fatAvg}: ${totalToday.fat}%`} color="#00a550" icon="🥛" isUr={isUr} />
        <StatCard label={t.retailSalesToday} value={`Rs ${todaySales.toLocaleString()}`} sub={`${SALES_DATA.length} ${t.transactions}`} color="#ea6c00" icon="🏪" isUr={isUr} />
        <StatCard label={t.pendingPayments} value={`Rs ${pendingAmount.toLocaleString()}`} sub={isUr ? "2 بلز زیر التواء" : "2 invoices outstanding"} color="#f59e0b" icon="⏳" isUr={isUr} />
        <StatCard label={t.activeCows} value="412" sub={`388 ${t.milking}, 24 ${t.dry}`} color="#1565c0" icon="🐄" isUr={isUr} />
      </div>

      {/* Charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <Card>
          <div className={isUr ? "ur" : ""} style={{
            fontSize: isUr ? 15 : 13, fontWeight: 700, marginBottom: 16,
            color: "var(--green2)", fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)"
          }}>{t.weekProduction}</div>
          <ResponsiveContainer width="100%" height={190}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="gm" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00a550" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00a550" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="ge" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ea6c00" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ea6c00" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
              <XAxis dataKey="day" tick={{ fill: "#7a6950", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#7a6950", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#fff", border: "1.5px solid #e5e7eb", borderRadius: 10, color: "#1a1207" }} />
              <Area type="monotone" dataKey="morning" stroke="#00a550" fill="url(#gm)" strokeWidth={2.5} name={t.morning} />
              <Area type="monotone" dataKey="evening" stroke="#ea6c00" fill="url(#ge)" strokeWidth={2.5} name={t.evening} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <div className={isUr ? "ur" : ""} style={{
            fontSize: isUr ? 15 : 13, fontWeight: 700, marginBottom: 16,
            color: "var(--green2)", fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)"
          }}>{t.revenueSplit}</div>
          <ResponsiveContainer width="100%" height={190}>
            <BarChart data={REVENUE_WEEKLY.slice(-5)}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
              <XAxis dataKey="day" tick={{ fill: "#7a6950", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#7a6950", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${v / 1000}k`} />
              <Tooltip contentStyle={{ background: "#fff", border: "1.5px solid #e5e7eb", borderRadius: 10, color: "#1a1207" }} formatter={v => `Rs ${v.toLocaleString()}`} />
              <Bar dataKey="wholesale" fill="#00a550" radius={[6, 6, 0, 0]} name="Wholesale" />
              <Bar dataKey="retail" fill="#ea6c00" radius={[6, 6, 0, 0]} name="Retail" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Dispatches */}
      <Card>
        <div className={isUr ? "ur" : ""} style={{
          fontSize: isUr ? 15 : 13, fontWeight: 700, marginBottom: 16,
          color: "var(--green2)", fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)"
        }}>{t.recentDispatches}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {DISPATCHES.slice(0, 3).map(d => (
            <div key={d.id} style={{
              display: "flex", alignItems: "center", gap: 14,
              padding: "14px 16px",
              background: d.buyer === "Olpers (Engro)" ? "#f0fdf4" : "#eff6ff",
              borderRadius: 14,
              border: `1.5px solid ${d.buyer === "Olpers (Engro)" ? "#bbf7d0" : "#bfdbfe"}`,
              flexDirection: isUr ? "row-reverse" : "row"
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                background: d.buyer === "Olpers (Engro)" ? "#00a550" : "#1565c0",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, fontWeight: 800, color: "#fff", fontFamily: "var(--font-h)"
              }}>{d.buyer === "Olpers (Engro)" ? "OL" : "AN"}</div>
              <div style={{ flex: 1, textAlign: isUr ? "right" : "left" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text)" }}>{d.buyer}</div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>{d.date} · {d.liters}L · Fat {d.fat}%</div>
              </div>
              <div style={{ textAlign: isUr ? "left" : "right" }}>
                <div style={{ fontSize: 15, fontWeight: 800, color: "var(--green2)" }}>Rs {d.amount.toLocaleString()}</div>
                <Badge color={d.paid ? "#00a550" : "#f59e0b"} isUr={isUr}>{d.paid ? t.paid : t.pending}</Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ─── WHOLESALE ────────────────────────────────────────────────────────────────
function Wholesale({ lang }) {
  const t = T[lang];
  const isUr = lang === "ur";
  const [dispatches, setDispatches] = useState(DISPATCHES);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ buyer: "Olpers (Engro)", liters: "", fat: "", rate: "", date: "2024-01-15" });
  const [tab, setTab] = useState("log");

  const totalPending = dispatches.filter(d => !d.paid).reduce((a, d) => a + d.amount, 0);
  const totalPaid = dispatches.filter(d => d.paid).reduce((a, d) => a + d.amount, 0);

  const addDispatch = () => {
    if (!form.liters || !form.fat || !form.rate) return;
    const amount = parseInt(form.liters) * parseInt(form.rate);
    setDispatches([{ id: Date.now(), date: form.date, buyer: form.buyer, liters: parseInt(form.liters), fat: parseFloat(form.fat), rate: parseInt(form.rate), paid: false, amount }, ...dispatches]);
    setForm({ buyer: "Olpers (Engro)", liters: "", fat: "", rate: "", date: "2024-01-15" });
    setShowForm(false);
  };

  const markPaid = (id) => setDispatches(dispatches.map(d => d.id === id ? { ...d, paid: true } : d));

  const tabs = [
    { id: "log", label: t.allDispatches },
    { id: "olpers", label: "Olpers (Engro)" },
    { id: "angrooh", label: "Angrooh" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22, direction: isUr ? "rtl" : "ltr" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div className={isUr ? "ur" : ""} style={{
            fontSize: isUr ? 26 : 24, fontWeight: 800,
            fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)", color: "var(--green2)"
          }}>{t.wholesale}</div>
          <div className={isUr ? "ur" : ""} style={{ color: "var(--muted)", fontSize: isUr ? 14 : 13, marginTop: 3, fontFamily: isUr ? "var(--font-ur)" : undefined }}>
            {isUr ? "اولپرز اور انگرو دودھ ترسیل" : "Olpers & Angrooh milk dispatches"}
          </div>
        </div>
        <Btn onClick={() => setShowForm(true)} isUr={isUr}>{t.newDispatch}</Btn>
      </div>

      {/* Summary Cards */}
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 160, background: "linear-gradient(135deg, #f0fdf4, #dcfce7)", border: "1.5px solid #bbf7d0", borderRadius: 18, padding: 20, boxShadow: "var(--shadow)" }}>
          <div style={{ fontSize: 12, color: "var(--green2)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>{t.paid}</div>
          <div style={{ fontSize: 26, fontWeight: 800, fontFamily: "var(--font-h)", color: "#00a550" }}>Rs {(totalPaid / 1000).toFixed(1)}k</div>
        </div>
        <div style={{ flex: 1, minWidth: 160, background: "linear-gradient(135deg, #fffbeb, #fef3c7)", border: "1.5px solid #fcd34d", borderRadius: 18, padding: 20, boxShadow: "var(--shadow)" }}>
          <div style={{ fontSize: 12, color: "var(--orange)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>{t.pending}</div>
          <div style={{ fontSize: 26, fontWeight: 800, fontFamily: "var(--font-h)", color: "#f59e0b" }}>Rs {(totalPending / 1000).toFixed(1)}k</div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {tabs.map(tb => (
          <button key={tb.id} onClick={() => setTab(tb.id)} className={isUr ? "ur" : ""} style={{
            background: tab === tb.id ? "var(--green2)" : "var(--surface)",
            border: `1.5px solid ${tab === tb.id ? "var(--green2)" : "var(--border2)"}`,
            borderRadius: 10, padding: "8px 20px",
            color: tab === tb.id ? "#fff" : "var(--muted)",
            fontSize: isUr ? 14 : 13, fontWeight: 600, cursor: "pointer",
            fontFamily: isUr ? "var(--font-ur)" : "var(--font-b)",
            transition: "all 0.15s"
          }}>{tb.label}</button>
        ))}
      </div>

      <Card>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: "0 6px" }}>
            <thead>
              <tr>
                {[t.buyer, t.date, t.litres, t.fat, t.ratePerL, t.amount, t.status].map(h => (
                  <th key={h} className={isUr ? "ur" : ""} style={{
                    padding: "8px 12px", fontSize: 11, color: "var(--muted)", fontWeight: 700,
                    textTransform: isUr ? undefined : "uppercase", letterSpacing: isUr ? 0 : "0.06em",
                    textAlign: isUr ? "right" : "left",
                    fontFamily: isUr ? "var(--font-ur)" : "var(--font-b)"
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dispatches.filter(d => tab === "log" ? true : tab === "olpers" ? d.buyer === "Olpers (Engro)" : d.buyer === "Angrooh").map(d => (
                <tr key={d.id} style={{ background: "var(--bg2)", borderRadius: 12 }}>
                  <td style={{ padding: "13px 12px", borderRadius: "12px 0 0 12px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                        background: d.buyer === "Olpers (Engro)" ? "#00a550" : "#1565c0",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 10, fontWeight: 800, color: "#fff", fontFamily: "var(--font-h)"
                      }}>{d.buyer === "Olpers (Engro)" ? "OL" : "AN"}</div>
                      <span style={{ fontSize: 13, fontWeight: 600 }}>{d.buyer}</span>
                    </div>
                  </td>
                  <td style={{ padding: "13px 12px", fontSize: 12, color: "var(--muted)" }}>{d.date}</td>
                  <td style={{ padding: "13px 12px", fontSize: 14, fontWeight: 700 }}>{d.liters}L</td>
                  <td style={{ padding: "13px 12px", fontSize: 13, color: "var(--teal)", fontWeight: 600 }}>{d.fat}%</td>
                  <td style={{ padding: "13px 12px", fontSize: 12, color: "var(--muted)" }}>Rs {d.rate}/L</td>
                  <td style={{ padding: "13px 12px", fontSize: 14, fontWeight: 800, color: "var(--green2)" }}>Rs {(d.amount / 1000).toFixed(1)}k</td>
                  <td style={{ padding: "13px 12px", borderRadius: "0 12px 12px 0" }}>
                    {d.paid
                      ? <Badge color="#00a550" isUr={isUr}>{t.paid}</Badge>
                      : <button onClick={() => markPaid(d.id)} className={isUr ? "ur" : ""} style={{
                          background: "#fffbeb", border: "1.5px solid #fcd34d", color: "#f59e0b",
                          borderRadius: 8, padding: "4px 12px", fontSize: 11, fontWeight: 700,
                          cursor: "pointer", fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)"
                        }}>{t.markPaid}</button>
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {showForm && (
        <Modal title={t.newMilkDispatch} onClose={() => setShowForm(false)} isUr={isUr}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Select label={t.buyer} value={form.buyer} onChange={v => setForm({ ...form, buyer: v })} options={[{ value: "Olpers (Engro)", label: "Olpers (Engro)" }, { value: "Angrooh", label: "Angrooh" }]} isUr={isUr} />
            <Input label={t.date} value={form.date} onChange={v => setForm({ ...form, date: v })} type="date" isUr={isUr} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
              <Input label={t.litres} value={form.liters} onChange={v => setForm({ ...form, liters: v })} placeholder="320" type="number" isUr={isUr} />
              <Input label={t.fat} value={form.fat} onChange={v => setForm({ ...form, fat: v })} placeholder="3.9" type="number" isUr={isUr} />
              <Input label={t.ratePerL} value={form.rate} onChange={v => setForm({ ...form, rate: v })} placeholder="95" type="number" isUr={isUr} />
            </div>
            {form.liters && form.rate && (
              <div style={{ background: "#f0fdf4", borderRadius: 12, padding: "14px 16px", fontSize: 16, fontWeight: 800, color: "var(--green2)", border: "1.5px solid #bbf7d0" }}>
                {t.total}: Rs {(parseInt(form.liters || 0) * parseInt(form.rate || 0)).toLocaleString()}
              </div>
            )}
            <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
              <Btn onClick={() => setShowForm(false)} outline full isUr={isUr}>{t.cancel}</Btn>
              <Btn onClick={addDispatch} full color="#00a550" isUr={isUr}>{t.saveDispatch}</Btn>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── RETAIL POS ───────────────────────────────────────────────────────────────
function Retail({ user, lang }) {
  const t = T[lang];
  const isUr = lang === "ur";
  const [cart, setCart] = useState([]);
  const [sales, setSales] = useState(SALES_DATA);
  const [search, setSearch] = useState("");
  const [showReceipt, setShowReceipt] = useState(null);
  const [qtys, setQtys] = useState({});

  const filtered = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.nameUr.includes(search)
  );
  const cartTotal = cart.reduce((a, i) => a + i.price * i.qty, 0);

  const addToCart = (product) => {
    const qty = parseInt(qtys[product.id] || 1);
    setCart(prev => {
      const ex = prev.find(i => i.id === product.id);
      if (ex) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { ...product, qty }];
    });
  };

  const removeFromCart = (id) => setCart(cart.filter(i => i.id !== id));

  const checkout = () => {
    const receipt = { id: Date.now(), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), items: [...cart], total: cartTotal, cashier: user.name };
    setShowReceipt(receipt);
    setSales([{ time: receipt.time, item: cart.map(i => i.name).join(", "), qty: cart.reduce((a, i) => a + i.qty, 0), price: cartTotal, cashier: user.name }, ...sales]);
    setCart([]);
  };

  const todayTotal = sales.reduce((a, s) => a + s.price, 0);
  const CARD_COLORS = ["#00a550", "#ea6c00", "#1565c0", "#e91e8c", "#9c27b0", "#00838f"];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, direction: isUr ? "rtl" : "ltr" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div className={isUr ? "ur" : ""} style={{
            fontSize: isUr ? 26 : 24, fontWeight: 800,
            fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)", color: "var(--green2)"
          }}>{t.retailPOS}</div>
          <div className={isUr ? "ur" : ""} style={{
            fontSize: isUr ? 14 : 13, color: "var(--muted)", marginTop: 3,
            fontFamily: isUr ? "var(--font-ur)" : undefined
          }}>
            {t.todaySales}: <span style={{ color: "var(--orange)", fontWeight: 700 }}>Rs {todayTotal.toLocaleString()}</span> · {sales.length} {t.sales}
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 18, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Input placeholder={t.searchProducts} value={search} onChange={setSearch} isUr={isUr} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px,1fr))", gap: 14 }}>
            {filtered.map((product, i) => {
              const col = CARD_COLORS[i % CARD_COLORS.length];
              return (
                <div key={product.id} className="fade-in" style={{
                  background: "var(--surface)",
                  border: `2px solid ${col}33`,
                  borderRadius: 18, padding: 18, cursor: "pointer",
                  boxShadow: `0 4px 20px ${col}1a`,
                  transition: "transform 0.15s, box-shadow 0.15s",
                  borderTop: `4px solid ${col}`
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = `0 8px 28px ${col}33`; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = `0 4px 20px ${col}1a`; }}
                >
                  <div style={{ fontSize: 36, marginBottom: 10, textAlign: "center" }}>{product.icon}</div>
                  <div style={{ fontSize: 14, fontWeight: 800, fontFamily: "var(--font-h)", marginBottom: 2, color: "var(--text)" }}>{product.name}</div>
                  <div className="ur" style={{ fontSize: 14, fontWeight: 700, marginBottom: 2, color: col }}>{product.nameUr}</div>
                  <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 10 }}>
                    {product.unit} {isUr ? `· ${product.unitUr}` : ""}
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 800, fontFamily: "var(--font-h)", color: col, marginBottom: 12 }}>Rs {product.price}</div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <input type="number" min={1} defaultValue={1}
                      onChange={e => setQtys({ ...qtys, [product.id]: e.target.value })}
                      style={{
                        width: 50, background: "var(--bg2)", border: `1.5px solid ${col}44`,
                        borderRadius: 8, padding: "5px 8px", color: "var(--text)",
                        fontSize: 13, textAlign: "center", outline: "none"
                      }} />
                    <button onClick={() => addToCart(product)} className={isUr ? "ur" : ""} style={{
                      flex: 1, background: col, border: "none", borderRadius: 8,
                      padding: "7px 10px", color: "#fff", fontWeight: 700, fontSize: 12,
                      cursor: "pointer", fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)",
                      boxShadow: `0 3px 12px ${col}44`
                    }}>{t.add}</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cart */}
        <div style={{ display: "flex", flexDirection: "column", gap: 0, position: "sticky", top: 20 }}>
          <div style={{
            background: "linear-gradient(135deg, #00a550, #007a3d)",
            borderRadius: "18px 18px 0 0", padding: "16px 20px"
          }}>
            <div className={isUr ? "ur" : ""} style={{
              fontSize: isUr ? 16 : 14, fontWeight: 800, color: "#fff",
              fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)"
            }}>🛒 {t.currentCart}</div>
          </div>
          <div style={{ background: "var(--surface)", border: "1.5px solid var(--border)", borderTop: "none", padding: 16 }}>
            {cart.length === 0
              ? <div className={isUr ? "ur" : ""} style={{
                  color: "var(--muted)", fontSize: isUr ? 14 : 13, textAlign: "center",
                  padding: "24px 0", fontFamily: isUr ? "var(--font-ur)" : undefined
                }}>{t.noItems}</div>
              : cart.map(item => (
                <div key={item.id} style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "10px 0", borderBottom: "1px solid var(--border)",
                  flexDirection: isUr ? "row-reverse" : "row"
                }}>
                  <div style={{ fontSize: 24, flexShrink: 0 }}>{item.icon}</div>
                  <div style={{ flex: 1, textAlign: isUr ? "right" : "left" }}>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{isUr ? item.nameUr : item.name}</div>
                    <div style={{ fontSize: 12, color: "var(--muted)" }}>×{item.qty} · Rs {item.price}</div>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: "var(--green2)" }}>Rs {item.price * item.qty}</div>
                  <button onClick={() => removeFromCart(item.id)} style={{
                    background: "#fee2e2", border: "none", borderRadius: 6, width: 26, height: 26,
                    color: "var(--red)", cursor: "pointer", fontSize: 14, fontWeight: 700
                  }}>✕</button>
                </div>
              ))
            }
          </div>
          <div style={{
            background: "var(--surface)", border: "1.5px solid var(--border)",
            borderTop: "none", borderRadius: "0 0 18px 18px", padding: 16
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14, flexDirection: isUr ? "row-reverse" : "row" }}>
              <span className={isUr ? "ur" : ""} style={{ color: "var(--muted)", fontFamily: isUr ? "var(--font-ur)" : undefined }}>{t.subtotal}</span>
              <span style={{ fontWeight: 800, fontSize: 20, fontFamily: "var(--font-h)", color: "var(--green2)" }}>Rs {cartTotal.toLocaleString()}</span>
            </div>
            <Btn onClick={checkout} full color="#00a550" style={{ opacity: cart.length === 0 ? 0.4 : 1 }} isUr={isUr}>
              {t.checkoutPrint}
            </Btn>
          </div>

          <Card style={{ marginTop: 14 }}>
            <div className={isUr ? "ur" : ""} style={{
              fontSize: 12, fontWeight: 700, color: "var(--orange)",
              textTransform: isUr ? undefined : "uppercase",
              letterSpacing: isUr ? 0 : "0.06em", marginBottom: 12,
              fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)"
            }}>{t.todaySalesLog}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 220, overflowY: "auto" }}>
              {sales.map((s, i) => (
                <div key={i} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  fontSize: 12, flexDirection: isUr ? "row-reverse" : "row"
                }}>
                  <div style={{ textAlign: isUr ? "right" : "left" }}>
                    <div style={{ fontWeight: 600, fontSize: 12 }}>{s.item.length > 22 ? s.item.slice(0, 22) + "…" : s.item}</div>
                    <div style={{ color: "var(--muted)", fontSize: 11 }}>{s.time} · {s.cashier}</div>
                  </div>
                  <span style={{ color: "var(--green2)", fontWeight: 700 }}>Rs {s.price}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {showReceipt && (
        <Modal title={t.receipt} onClose={() => setShowReceipt(null)} isUr={isUr}>
          <div style={{ background: "var(--bg2)", borderRadius: 14, padding: 24, fontFamily: "monospace", border: "1.5px dashed #d1fae5" }}>
            <div style={{ textAlign: "center", marginBottom: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 6 }}>🐄</div>
              <div style={{ fontSize: 18, fontWeight: 800, fontFamily: "var(--font-h)", color: "var(--green2)" }}>AL Faisal Dairy Farms</div>
              <div style={{ fontSize: 12, color: "var(--orange)", fontWeight: 600 }}>Burewala / Tufailabad</div>
              <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 6 }}>Receipt #{showReceipt.id.toString().slice(-6)}</div>
              <div style={{ fontSize: 11, color: "var(--muted)" }}>{showReceipt.time} · {showReceipt.cashier}</div>
            </div>
            <div style={{ borderTop: "2px dashed #bbf7d0", borderBottom: "2px dashed #bbf7d0", padding: "12px 0", margin: "12px 0" }}>
              {showReceipt.items.map(item => (
                <div key={item.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                  <span>{item.icon} {isUr ? item.nameUr : item.name} × {item.qty}</span>
                  <span style={{ fontWeight: 700 }}>Rs {item.price * item.qty}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 800 }}>
              <span>{t.total}</span>
              <span style={{ color: "var(--green2)" }}>Rs {showReceipt.total.toLocaleString()}</span>
            </div>
            <div style={{ textAlign: "center", marginTop: 16, fontSize: 13, color: "var(--muted)", fontFamily: isUr ? "var(--font-ur)" : undefined }}>
              {t.thankYou}
            </div>
          </div>
          <Btn onClick={() => window.print()} full outline color="#00a550" style={{ marginTop: 14 }} isUr={isUr}>{t.printReceipt}</Btn>
        </Modal>
      )}
    </div>
  );
}

// ─── ANALYTICS ────────────────────────────────────────────────────────────────
function Analytics({ lang }) {
  const t = T[lang];
  const isUr = lang === "ur";
  const buyerSplit = [
    { name: "Olpers", value: 65, color: "#00a550" },
    { name: "Angrooh", value: 35, color: "#1565c0" },
  ];
  const chartData = PROD_DATA.map(d => ({ ...d, day: isUr ? d.dayUr : d.day }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22, direction: isUr ? "rtl" : "ltr" }}>
      <div>
        <div className={isUr ? "ur" : ""} style={{
          fontSize: isUr ? 26 : 24, fontWeight: 800,
          fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)", color: "var(--green2)"
        }}>{t.analytics_title}</div>
        <div className={isUr ? "ur" : ""} style={{
          color: "var(--muted)", fontSize: isUr ? 14 : 13, marginTop: 3,
          fontFamily: isUr ? "var(--font-ur)" : undefined
        }}>{t.analytics_sub}</div>
      </div>

      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <StatCard label={t.monthlyRevenue} value="Rs 8.4L" sub={`+12% ${t.vsLastMonth}`} color="#00a550" icon="💰" isUr={isUr} />
        <StatCard label={t.avgDailyProd} value="443L" sub={`${t.morning} + ${t.evening}`} color="#ea6c00" icon="🥛" isUr={isUr} />
        <StatCard label={t.bestFatDay} value="4.2%" sub={t.thisWeek} color="#f59e0b" icon="⭐" isUr={isUr} />
        <StatCard label={t.shopRevMTD} value="Rs 96k" sub={`241 ${t.thisMonthTrans}`} color="#1565c0" icon="🏪" isUr={isUr} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 14 }}>
        <Card>
          <div className={isUr ? "ur" : ""} style={{
            fontSize: isUr ? 15 : 13, fontWeight: 700, marginBottom: 16, color: "var(--green2)",
            fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)"
          }}>{t.weeklyRevenue}</div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={REVENUE_WEEKLY}>
              <defs>
                <linearGradient id="gw2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00a550" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00a550" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gr2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ea6c00" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ea6c00" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
              <XAxis dataKey="day" tick={{ fill: "#7a6950", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#7a6950", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${v / 1000}k`} />
              <Tooltip contentStyle={{ background: "#fff", border: "1.5px solid #e5e7eb", borderRadius: 10 }} formatter={v => `Rs ${v.toLocaleString()}`} />
              <Area type="monotone" dataKey="wholesale" stroke="#00a550" fill="url(#gw2)" strokeWidth={2.5} name="Wholesale" />
              <Area type="monotone" dataKey="retail" stroke="#ea6c00" fill="url(#gr2)" strokeWidth={2.5} name="Retail" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <div className={isUr ? "ur" : ""} style={{
            fontSize: isUr ? 15 : 13, fontWeight: 700, marginBottom: 16, color: "var(--green2)",
            fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)"
          }}>{t.buyerSplit}</div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={buyerSplit} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={4}>
                {buyerSplit.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "#fff", border: "1.5px solid #e5e7eb", borderRadius: 10 }} formatter={v => `${v}%`} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
            {buyerSplit.map(b => (
              <div key={b.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 12, height: 12, borderRadius: 3, background: b.color }} />
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{b.name}</span>
                </div>
                <span style={{ fontWeight: 800, color: b.color, fontSize: 14 }}>{b.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <div className={isUr ? "ur" : ""} style={{
          fontSize: isUr ? 15 : 13, fontWeight: 700, marginBottom: 16, color: "var(--green2)",
          fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)"
        }}>{t.fatTrend}</div>
        <ResponsiveContainer width="100%" height={170}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
            <XAxis dataKey="day" tick={{ fill: "#7a6950", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis domain={[3.5, 4.5]} tick={{ fill: "#7a6950", fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: "#fff", border: "1.5px solid #e5e7eb", borderRadius: 10 }} formatter={v => `${v}%`} />
            <Line type="monotone" dataKey="fat" stroke="#f59e0b" strokeWidth={3} dot={{ fill: "#f59e0b", r: 5, strokeWidth: 2, stroke: "#fff" }} name="Fat %" />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}

// ─── USERS ────────────────────────────────────────────────────────────────────
function Users({ lang }) {
  const t = T[lang];
  const isUr = lang === "ur";
  const [users, setUsers] = useState(USERS_DB);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", username: "", password: "", role: "worker", phone: "" });
  const [editId, setEditId] = useState(null);

  const saveUser = () => {
    if (!form.name || !form.username || !form.password) return;
    if (editId) {
      setUsers(users.map(u => u.id === editId ? { ...u, ...form } : u));
      setEditId(null);
    } else {
      setUsers([...users, { id: Date.now(), ...form, avatar: form.name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() }]);
    }
    setForm({ name: "", username: "", password: "", role: "worker", phone: "" });
    setShowForm(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22, direction: isUr ? "rtl" : "ltr" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div className={isUr ? "ur" : ""} style={{
            fontSize: isUr ? 26 : 24, fontWeight: 800,
            fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)", color: "var(--green2)"
          }}>{t.userMgmt}</div>
          <div className={isUr ? "ur" : ""} style={{
            color: "var(--muted)", fontSize: isUr ? 14 : 13, marginTop: 3,
            fontFamily: isUr ? "var(--font-ur)" : undefined
          }}>{t.accessControl}</div>
        </div>
        <Btn onClick={() => { setEditId(null); setForm({ name: "", username: "", password: "", role: "worker", phone: "" }); setShowForm(true); }} isUr={isUr}>{t.addUser}</Btn>
      </div>

      {/* Role info cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {["owner", "worker"].map(role => {
          const col = role === "owner" ? "#00a550" : "#1565c0";
          const ACCESS = {
            owner: ["Dashboard", "Wholesale", "Retail POS", "Analytics", "Users"],
            worker: ["Retail POS only"],
          };
          return (
            <Card key={role} accent={col}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexDirection: isUr ? "row-reverse" : "row" }}>
                <div className={isUr ? "ur" : ""} style={{
                  fontSize: 16, fontWeight: 800,
                  fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)", color: col, textTransform: "capitalize"
                }}>{isUr ? (role === "owner" ? t.owner : t.worker) : role}</div>
                <Badge color={col} isUr={isUr}>{isUr ? (role === "owner" ? t.owner : t.worker) : role}</Badge>
              </div>
              <div className={isUr ? "ur" : ""} style={{
                fontSize: 12, color: "var(--muted)", marginBottom: 8,
                fontFamily: isUr ? "var(--font-ur)" : undefined
              }}>{t.accessTo}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                {ACCESS[role].map(a => (
                  <div key={a} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, flexDirection: isUr ? "row-reverse" : "row" }}>
                    <span style={{ color: "#00a550", fontSize: 14 }}>✓</span> {a}
                  </div>
                ))}
                {role === "worker" && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, opacity: 0.45, flexDirection: isUr ? "row-reverse" : "row" }}>
                    <span style={{ color: "var(--red)", fontSize: 14 }}>✕</span>
                    {isUr ? "دیگر تمام حصے" : "All other sections"}
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      <Card>
        <div className={isUr ? "ur" : ""} style={{
          fontSize: 12, fontWeight: 700, color: "var(--orange)",
          textTransform: isUr ? undefined : "uppercase",
          letterSpacing: isUr ? 0 : "0.06em", marginBottom: 16,
          fontFamily: isUr ? "var(--font-ur)" : "var(--font-h)"
        }}>{t.allUsers}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {users.map(u => (
            <div key={u.id} style={{
              display: "flex", alignItems: "center", gap: 14, padding: "16px 18px",
              background: u.role === "owner" ? "#f0fdf4" : "#eff6ff",
              borderRadius: 14,
              border: `1.5px solid ${u.role === "owner" ? "#bbf7d0" : "#bfdbfe"}`,
              flexDirection: isUr ? "row-reverse" : "row"
            }}>
              <Avatar name={u.name} size={44} color={u.role === "owner" ? "#00a550" : "#1565c0"} />
              <div style={{ flex: 1, textAlign: isUr ? "right" : "left" }}>
                <div style={{ fontSize: 15, fontWeight: 700 }}>{u.name}</div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>@{u.username} · {u.phone}</div>
              </div>
              <Badge color={u.role === "owner" ? "#00a550" : "#1565c0"} isUr={isUr}>
                {isUr ? (u.role === "owner" ? t.owner : t.worker) : u.role}
              </Badge>
              <div style={{ display: "flex", gap: 8 }}>
                <Btn small outline onClick={() => { setForm({ name: u.name, username: u.username, password: u.password, role: u.role, phone: u.phone }); setEditId(u.id); setShowForm(true); }} color="var(--teal)" isUr={isUr}>{t.edit}</Btn>
                {u.role !== "owner" && <Btn small outline onClick={() => setUsers(users.filter(x => x.id !== u.id))} color="var(--red)" isUr={isUr}>{t.remove}</Btn>}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {showForm && (
        <Modal title={editId ? t.editUser : t.addNewUser} onClose={() => setShowForm(false)} isUr={isUr}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Input label={t.fullName} value={form.name} onChange={v => setForm({ ...form, name: v })} placeholder="Ali Hassan" isUr={isUr} />
            <Input label={t.phone} value={form.phone} onChange={v => setForm({ ...form, phone: v })} placeholder="0300-0000000" isUr={isUr} />
            <Input label={t.username} value={form.username} onChange={v => setForm({ ...form, username: v })} placeholder="username" isUr={isUr} />
            <Input label={t.password} value={form.password} onChange={v => setForm({ ...form, password: v })} type="password" placeholder="••••••••" isUr={isUr} />
            <Select label={t.role} value={form.role} onChange={v => setForm({ ...form, role: v })} options={[
              { value: "worker", label: isUr ? "کارکن — صرف ریٹیل POS" : "Worker — Retail POS only" },
              { value: "owner", label: isUr ? "مالک — مکمل رسائی" : "Owner — Full access" },
            ]} isUr={isUr} />
            <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
              <Btn onClick={() => setShowForm(false)} outline full isUr={isUr}>{t.cancel}</Btn>
              <Btn onClick={saveUser} full color="#00a550" isUr={isUr}>{editId ? t.saveChanges : t.createUser}</Btn>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");
  const [lang, setLang] = useState("en");

  const handleLogin = (u) => { setUser(u); setPage(u.role === "owner" ? "dashboard" : "retail"); };
  const handleLogout = () => { setUser(null); setPage("dashboard"); };

  if (!user) return (
    <>
      <style>{CSS}</style>
      <Login onLogin={handleLogin} lang={lang} setLang={setLang} />
    </>
  );

  const renderPage = () => {
    switch (page) {
      case "dashboard": return <Dashboard lang={lang} />;
      case "wholesale": return <Wholesale lang={lang} />;
      case "retail":    return <Retail user={user} lang={lang} />;
      case "analytics": return <Analytics lang={lang} />;
      case "users":     return <Users lang={lang} />;
      default:          return <Dashboard lang={lang} />;
    }
  };

  return (
    <>
      <style>{CSS}</style>
      <div style={{ display: "flex", minHeight: "100vh" }}>
        <Sidebar active={page} onNav={setPage} user={user} onLogout={handleLogout} lang={lang} setLang={setLang} />
        <main style={{ flex: 1, overflowY: "auto", padding: "28px 32px", background: "var(--bg)", minHeight: "100vh" }}>
          {renderPage()}
        </main>
      </div>
    </>
  );
}
