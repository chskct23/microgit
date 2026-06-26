import { useState } from "react";

// ─── Icons ───────────────────────────────────────────────────────────────────
const HomeIcon = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill={active ? "#3B5BDB" : "none"} stroke={active ? "#3B5BDB" : "#9CA3AF"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);
const BillingIcon = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "#3B5BDB" : "#9CA3AF"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="2" width="14" height="20" rx="2"/><line x1="9" y1="7" x2="15" y2="7"/><line x1="9" y1="11" x2="15" y2="11"/><line x1="9" y1="15" x2="12" y2="15"/>
  </svg>
);
const PayIcon = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "#3B5BDB" : "#9CA3AF"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>
  </svg>
);
const HistoryIcon = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "#3B5BDB" : "#9CA3AF"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 102.13-9.36L1 10"/>
    <polyline points="12 7 12 12 15 14"/>
  </svg>
);
const ProfileIcon = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? "#3B5BDB" : "#9CA3AF"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);
const BoltIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="#F59E0B" stroke="#D97706" strokeWidth="1">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);
const DropIcon = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#38BDF8" stroke="#0EA5E9" strokeWidth="1">
    <path d="M12 2C6 8 4 12 4 15a8 8 0 0016 0c0-3-2-7-8-13z"/>
  </svg>
);
const CheckIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const ChevronRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);
const BackIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1F2937" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);

// ─── Data ────────────────────────────────────────────────────────────────────
const electricityHistory = [
  { month: "May 2026", kwh: 183, amount: 1250, reading: { date: "May 15, 2026", next: "June 15, 2026", current: 12563, previous: 12380, consumption: 183 } },
  { month: "April 2026", kwh: 210, amount: 1380, reading: { date: "Apr 15, 2026", next: "May 15, 2026", current: 12380, previous: 12170, consumption: 210 } },
  { month: "March 2026", kwh: 198, amount: 1300, reading: { date: "Mar 15, 2026", next: "Apr 15, 2026", current: 12170, previous: 11972, consumption: 198 } },
  { month: "February 2026", kwh: 175, amount: 1160, reading: { date: "Feb 15, 2026", next: "Mar 15, 2026", current: 11972, previous: 11797, consumption: 175 } },
  { month: "January 2026", kwh: 160, amount: 1080, reading: { date: "Jan 15, 2026", next: "Feb 15, 2026", current: 11797, previous: 11637, consumption: 160 } },
];
const waterHistory = [
  { month: "May 2026", cum: 27, amount: 1100, reading: { present: 358, previous: 331, area: "Quezon City", meter: "B - 1234567", period: "May 01 - May 31, 2026", consumption: 27 } },
  { month: "April 2026", cum: 25, amount: 1050, reading: { present: 331, previous: 306, area: "Quezon City", meter: "B - 1234567", period: "Apr 01 - Apr 30, 2026", consumption: 25 } },
  { month: "March 2026", cum: 32, amount: 1200, reading: { present: 306, previous: 274, area: "Quezon City", meter: "B - 1234567", period: "Mar 01 - Mar 31, 2026", consumption: 32 } },
  { month: "February 2026", cum: 22, amount: 980, reading: { present: 274, previous: 252, area: "Quezon City", meter: "B - 1234567", period: "Feb 01 - Feb 28, 2026", consumption: 22 } },
  { month: "January 2026", cum: 20, amount: 900, reading: { present: 252, previous: 232, area: "Quezon City", meter: "B - 1234567", period: "Jan 01 - Jan 31, 2026", consumption: 20 } },
];

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// ─── Screens ─────────────────────────────────────────────────────────────────

// Splash / Login
function SplashScreen({ onGetStarted }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", background: "#fff", padding: "0 32px" }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ width: 100, height: 100, position: "relative", margin: "0 auto 16px" }}>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="100" height="100" viewBox="0 0 100 100">
              <circle cx="62" cy="52" r="36" fill="#38BDF8" opacity="0.9"/>
              <path d="M62 16c-20 18-20 40-20 40a20 20 0 0040 0c0-10-8-22-20-40z" fill="#38BDF8"/>
              <path d="M62 16c-8 12-12 22-14 30" stroke="#0EA5E9" strokeWidth="2" fill="none"/>
              <circle cx="38" cy="50" r="28" fill="none" stroke="#F59E0B" strokeWidth="5" strokeDasharray="none"/>
              <polygon points="38,22 28,50 38,50 36,78 48,50 38,50" fill="#F59E0B"/>
            </svg>
          </div>
        </div>
        <div style={{ textAlign: "center" }}>
          <span style={{ fontSize: 32, fontWeight: 900, letterSpacing: 1 }}>
            <span style={{ color: "#3B5BDB" }}>TALA</span>
            <span style={{ color: "#F59E0B" }}>K</span>
            <span style={{ color: "#3B5BDB" }}>ONSUMO</span>
          </span>
          <p style={{ margin: "6px 0 0", color: "#6B7280", fontSize: 14, letterSpacing: 0.5 }}>Smart living, Smart consuming</p>
        </div>
      </div>

      <button onClick={onGetStarted} style={{ width: "100%", padding: "15px", background: "#3B5BDB", color: "#fff", border: "none", borderRadius: 28, fontSize: 16, fontWeight: 700, cursor: "pointer", marginBottom: 16 }}>
        Get Started
      </button>

      <div style={{ width: "100%", marginTop: 8 }}>
        <button style={{ width: "100%", padding: "14px", background: "#1877F2", color: "#fff", border: "none", borderRadius: 28, fontSize: 15, fontWeight: 600, cursor: "pointer", marginBottom: 10, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
          Continue with Facebook
        </button>
        <button style={{ width: "100%", padding: "14px", background: "#fff", color: "#374151", border: "1.5px solid #E5E7EB", borderRadius: 28, fontSize: 15, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
          <svg width="20" height="20" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
          Continue with Gmail
        </button>
        <p style={{ textAlign: "center", fontSize: 12, color: "#9CA3AF", marginTop: 10 }}>
          By Continuing, you agree to our <span style={{ color: "#3B5BDB" }}>Terms and Privacy Policy.</span>
        </p>
      </div>
    </div>
  );
}

// Analytics Helper Functions
function calculateAverageConsumption(data, key) {
  const sum = data.reduce((acc, item) => acc + item[key], 0);
  return (sum / data.length).toFixed(1);
}

function calculateTotalCost(data) {
  return data.reduce((acc, item) => acc + item.amount, 0);
}

function getHighestConsumption(data, key) {
  return Math.max(...data.map(item => item[key]));
}

function getLowestConsumption(data, key) {
  return Math.min(...data.map(item => item[key]));
}

// Simple Bar Chart Component
function BarChart({ data, dataKey, unit, color, backgroundColor }) {
  const values = data.slice().reverse();
  const monthLabels = values.map(item => item.month.split(" ")[0]);
  const maxValue = Math.max(...values.map(v => v[dataKey]));
  const barWidth = 100 / values.length - 2;

  return (
    <svg width="100%" height="180" viewBox="0 0 320 180" style={{ background: backgroundColor, borderRadius: 12 }}>
      {/* Grid lines */}
      {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
        <line key={i} x1="30" y1={160 - ratio * 140} x2="310" y2={160 - ratio * 140} stroke="#E5E7EB" strokeWidth="0.5" />
      ))}
      
      {/* Bars */}
      {values.map((item, i) => {
        const barHeight = (item[dataKey] / maxValue) * 140;
        const x = 35 + i * (260 / values.length);
        return (
          <g key={i}>
            <rect x={x} y={160 - barHeight} width={barWidth} height={barHeight} fill={color} rx="2" />
            <text x={x + barWidth / 2} y={170} textAnchor="middle" fontSize="11" fill="#6B7280" fontWeight="500">
              {monthLabels[i]}
            </text>
            <text x={x + barWidth / 2} y={160 - barHeight - 8} textAnchor="middle" fontSize="10" fill={color} fontWeight="700">
              {item[dataKey]}
            </text>
          </g>
        );
      })}

      {/* Y-axis label */}
      <text x="10" y="170" fontSize="10" fill="#9CA3AF" fontWeight="500">{unit}</text>
    </svg>
  );
}

// Home Dashboard
function HomeScreen({ onNavigate }) {
  const latestElec = electricityHistory[0];
  const latestWater = waterHistory[0];
  
  // Calculate analytics
  const avgElec = calculateAverageConsumption(electricityHistory, "kwh");
  const avgWater = calculateAverageConsumption(waterHistory, "cum");
  const totalElecCost = calculateTotalCost(electricityHistory);
  const totalWaterCost = calculateTotalCost(waterHistory);
  const maxElec = getHighestConsumption(electricityHistory, "kwh");
  const maxWater = getHighestConsumption(waterHistory, "cum");
  const minElec = getLowestConsumption(electricityHistory, "kwh");
  const minWater = getLowestConsumption(waterHistory, "cum");

  return (
    <div style={{ padding: "24px 20px 20px", overflowY: "auto", height: "100%" }}>
      <div style={{ marginBottom: 24 }}>
        <p style={{ margin: 0, color: "#6B7280", fontSize: 14 }}>Welcome back,</p>
        <h2 style={{ margin: "2px 0 0", fontSize: 22, fontWeight: 800, color: "#1F2937" }}>Juan Dela Cruz 👋</h2>
      </div>

      <h3 style={{ fontSize: 13, fontWeight: 700, color: "#9CA3AF", letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>Latest Bills</h3>

      {/* Electricity Card */}
      <div style={{ background: "linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)", borderRadius: 20, padding: "20px", marginBottom: 14, boxShadow: "0 4px 12px rgba(245,158,11,0.15)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 48, height: 48, background: "#fff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
              <BoltIcon />
            </div>
            <div>
              <p style={{ margin: 0, fontWeight: 700, color: "#92400E", fontSize: 15 }}>Electricity</p>
              <p style={{ margin: "2px 0 0", color: "#B45309", fontSize: 13 }}>{latestElec.month} · {latestElec.kwh} KWh</p>
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <p style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "#065F46" }}>₱{latestElec.amount.toLocaleString()}</p>
            <button onClick={() => onNavigate("payment", { type: "electricity" })} style={{ marginTop: 4, padding: "4px 14px", background: "#F59E0B", color: "#fff", border: "none", borderRadius: 12, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Pay Now</button>
          </div>
        </div>
      </div>

      {/* Water Card */}
      <div style={{ background: "linear-gradient(135deg, #E0F2FE 0%, #BAE6FD 100%)", borderRadius: 20, padding: "20px", marginBottom: 24, boxShadow: "0 4px 12px rgba(56,189,248,0.15)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 48, height: 48, background: "#fff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
              <DropIcon />
            </div>
            <div>
              <p style={{ margin: 0, fontWeight: 700, color: "#0C4A6E", fontSize: 15 }}>Water</p>
              <p style={{ margin: "2px 0 0", color: "#0369A1", fontSize: 13 }}>{latestWater.month} · {latestWater.cum} cu. m</p>
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <p style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "#065F46" }}>₱{latestWater.amount.toLocaleString()}</p>
            <button onClick={() => onNavigate("payment", { type: "water" })} style={{ marginTop: 4, padding: "4px 14px", background: "#38BDF8", color: "#fff", border: "none", borderRadius: 12, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Pay Now</button>
          </div>
        </div>
      </div>

      <h3 style={{ fontSize: 13, fontWeight: 700, color: "#9CA3AF", letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>Quick Actions</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
        {[
          { label: "Add Bill", icon: "📋", action: () => onNavigate("billing") },
          { label: "Pay Bill", icon: "💳", action: () => onNavigate("payment") },
          { label: "History", icon: "📊", action: () => onNavigate("history") },
          { label: "Profile", icon: "👤", action: () => onNavigate("profile") },
        ].map(({ label, icon, action }) => (
          <button key={label} onClick={action} style={{ background: "#F9FAFB", border: "1.5px solid #F3F4F6", borderRadius: 16, padding: "18px 12px", cursor: "pointer", textAlign: "center", transition: "all 0.15s" }}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>{icon}</div>
            <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "#374151" }}>{label}</p>
          </button>
        ))}
      </div>

      {/* Analytics Section */}
      <h3 style={{ fontSize: 13, fontWeight: 700, color: "#9CA3AF", letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>Consumption Analytics</h3>

      {/* Electricity Consumption Chart */}
      <div style={{ background: "#fff", border: "1.5px solid #F3F4F6", borderRadius: 16, padding: "16px", marginBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
          <div style={{ width: 36, height: 36, background: "#FEF3C7", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <BoltIcon />
          </div>
          <h4 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#1F2937" }}>Electricity Consumption (5 Months)</h4>
        </div>
        <BarChart data={electricityHistory} dataKey="kwh" unit="KWh" color="#F59E0B" backgroundColor="#FFFBEB" />
        <div style={{ marginTop: 12, padding: "12px", background: "#FEF3C7", borderRadius: 10, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div>
            <p style={{ margin: "0 0 4px", fontSize: 12, color: "#92400E", fontWeight: 600 }}>Average</p>
            <p style={{ margin: 0, fontSize: 18, fontWeight: 800, color: "#D97706" }}>{avgElec} KWh</p>
          </div>
          <div>
            <p style={{ margin: "0 0 4px", fontSize: 12, color: "#92400E", fontWeight: 600 }}>Range</p>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#D97706" }}>{minElec} - {maxElec} KWh</p>
          </div>
        </div>
      </div>

      {/* Water Consumption Chart */}
      <div style={{ background: "#fff", border: "1.5px solid #F3F4F6", borderRadius: 16, padding: "16px", marginBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
          <div style={{ width: 36, height: 36, background: "#E0F2FE", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <DropIcon size={20} />
          </div>
          <h4 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#1F2937" }}>Water Consumption (5 Months)</h4>
        </div>
        <BarChart data={waterHistory} dataKey="cum" unit="cu.m" color="#38BDF8" backgroundColor="#F0F9FF" />
        <div style={{ marginTop: 12, padding: "12px", background: "#E0F2FE", borderRadius: 10, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div>
            <p style={{ margin: "0 0 4px", fontSize: 12, color: "#0C4A6E", fontWeight: 600 }}>Average</p>
            <p style={{ margin: 0, fontSize: 18, fontWeight: 800, color: "#0284C7" }}>{avgWater} cu.m</p>
          </div>
          <div>
            <p style={{ margin: "0 0 4px", fontSize: 12, color: "#0C4A6E", fontWeight: 600 }}>Range</p>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#0284C7" }}>{minWater} - {maxWater} cu.m</p>
          </div>
        </div>
      </div>

      {/* Cost Analysis */}
      <h3 style={{ fontSize: 13, fontWeight: 700, color: "#9CA3AF", letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>Cost Analysis (5 Months)</h3>
      
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
        {/* Electricity Cost */}
        <div style={{ background: "linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)", borderRadius: 16, padding: "16px", boxShadow: "0 2px 8px rgba(245,158,11,0.12)" }}>
          <p style={{ margin: "0 0 8px", fontSize: 12, color: "#92400E", fontWeight: 600 }}>Electricity Cost</p>
          <p style={{ margin: "0 0 8px", fontSize: 20, fontWeight: 800, color: "#D97706" }}>₱{totalElecCost.toLocaleString()}</p>
          <p style={{ margin: 0, fontSize: 12, color: "#B45309" }}>Avg. ₱{(totalElecCost / electricityHistory.length).toFixed(0)}/month</p>
        </div>

        {/* Water Cost */}
        <div style={{ background: "linear-gradient(135deg, #E0F2FE 0%, #BAE6FD 100%)", borderRadius: 16, padding: "16px", boxShadow: "0 2px 8px rgba(56,189,248,0.12)" }}>
          <p style={{ margin: "0 0 8px", fontSize: 12, color: "#0C4A6E", fontWeight: 600 }}>Water Cost</p>
          <p style={{ margin: "0 0 8px", fontSize: 20, fontWeight: 800, color: "#0284C7" }}>₱{totalWaterCost.toLocaleString()}</p>
          <p style={{ margin: 0, fontSize: 12, color: "#0369A1" }}>Avg. ₱{(totalWaterCost / waterHistory.length).toFixed(0)}/month</p>
        </div>
      </div>

      {/* Combined Usage Statistics */}
      <h3 style={{ fontSize: 13, fontWeight: 700, color: "#9CA3AF", letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>Usage Statistics</h3>
      
      <div style={{ background: "#fff", border: "1.5px solid #F3F4F6", borderRadius: 16, padding: "16px", marginBottom: 24 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {/* Electricity Stats */}
          <div>
            <p style={{ margin: "0 0 12px", fontSize: 13, fontWeight: 700, color: "#1F2937", display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 12, height: 12, background: "#F59E0B", borderRadius: 2 }} />
              Electricity
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                <span style={{ color: "#6B7280", fontWeight: 500 }}>Current Month</span>
                <span style={{ color: "#1F2937", fontWeight: 700 }}>{latestElec.kwh} KWh</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                <span style={{ color: "#6B7280", fontWeight: 500 }}>Total (5M)</span>
                <span style={{ color: "#1F2937", fontWeight: 700 }}>{electricityHistory.reduce((a, i) => a + i.kwh, 0)} KWh</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                <span style={{ color: "#6B7280", fontWeight: 500 }}>Highest</span>
                <span style={{ color: "#D97706", fontWeight: 700 }}>{maxElec} KWh</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                <span style={{ color: "#6B7280", fontWeight: 500 }}>Lowest</span>
                <span style={{ color: "#B45309", fontWeight: 700 }}>{minElec} KWh</span>
              </div>
            </div>
          </div>

          {/* Water Stats */}
          <div>
            <p style={{ margin: "0 0 12px", fontSize: 13, fontWeight: 700, color: "#1F2937", display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 12, height: 12, background: "#38BDF8", borderRadius: 2 }} />
              Water
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                <span style={{ color: "#6B7280", fontWeight: 500 }}>Current Month</span>
                <span style={{ color: "#1F2937", fontWeight: 700 }}>{latestWater.cum} cu.m</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                <span style={{ color: "#6B7280", fontWeight: 500 }}>Total (5M)</span>
                <span style={{ color: "#1F2937", fontWeight: 700 }}>{waterHistory.reduce((a, i) => a + i.cum, 0)} cu.m</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                <span style={{ color: "#6B7280", fontWeight: 500 }}>Highest</span>
                <span style={{ color: "#0284C7", fontWeight: 700 }}>{maxWater} cu.m</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                <span style={{ color: "#6B7280", fontWeight: 500 }}>Lowest</span>
                <span style={{ color: "#0369A1", fontWeight: 700 }}>{minWater} cu.m</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Keep original Quick Actions section removed from bottom

// Billing Screen
function BillingScreen() {
  const [tab, setTab] = useState("electricity");
  const [showSuccess, setShowSuccess] = useState(false);

  // Water fields (for manual entry)
  const [wFields, setWFields] = useState({ present: "", previous: "", area: "", meter: "", periodFrom: "", periodTo: "" });
  
  // Upload bill fields
  const [uploadedImage, setUploadedImage] = useState(null);
  const [billFields, setBillFields] = useState({
    billingPeriodFrom: "",
    billingPeriodTo: "",
    billDate: "",
    dateReading: "",
    dateNextReading: "",
    meterNumber: "",
    currentReading: "",
    previousReading: "",
    consumption: "",
    customerType: "",
    ratePerKwh: "",
    charges: {
      generation: "",
      transmission: "",
      systemLoss: "",
      distribution: "",
      subsidies: "",
      governmentTaxes: "",
      universalCharges: "",
      fitAll: "",
      appliedCredits: "",
      otherCharges: ""
    },
    totalAmount: ""
  });

  const wConsumption = wFields.present && wFields.previous ? Math.max(0, parseInt(wFields.present) - parseInt(wFields.previous)) : null;

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target.result);
        // Simulate OCR extraction
        simulateOCRExtraction();
      };
      reader.readAsDataURL(file);
    }
  };

  const simulateOCRExtraction = () => {
    // Simulate extracting bill details from image - based on sample bill provided
    setBillFields({
      billingPeriodFrom: "07 Sep 2021",
      billingPeriodTo: "06 Oct 2021",
      billDate: "06 Oct 2021",
      dateReading: "06 Oct 2021",
      dateNextReading: "06 Nov 2021",
      meterNumber: "123AB456789",
      currentReading: "3,055",
      previousReading: "2,855",
      consumption: "200",
      customerType: "Residential",
      ratePerKwh: "8.59",
      charges: {
        generation: "909.48",
        transmission: "149.72",
        systemLoss: "81.34",
        distribution: "335.99",
        subsidies: "13.35",
        governmentTaxes: "169.05",
        universalCharges: "59.44",
        fitAll: "19.66",
        appliedCredits: "0.00",
        otherCharges: "626.85"
      },
      totalAmount: "3364.86"
    });
  };

  const handleSave = () => setShowSuccess(true);

  if (showSuccess) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%" }}>
        <div style={{ background: "#fff", borderRadius: 24, padding: "40px 32px", textAlign: "center", boxShadow: "0 8px 32px rgba(0,0,0,0.08)", maxWidth: 280, width: "100%" }}>
          <div style={{ width: 80, height: 80, background: "#DCFCE7", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
            <CheckIcon />
          </div>
          <h3 style={{ margin: "0 0 8px", fontSize: 20, fontWeight: 800, color: "#1F2937" }}>Saved Successfully!</h3>
          <p style={{ margin: "0 0 24px", color: "#6B7280", fontSize: 14 }}>Your changes have been saved.</p>
          <button onClick={() => setShowSuccess(false)} style={{ width: "100%", padding: "14px", background: "#16A34A", color: "#fff", border: "none", borderRadius: 28, fontSize: 16, fontWeight: 700, cursor: "pointer" }}>OK</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ padding: "20px 20px 0" }}>
        <h2 style={{ margin: "0 0 16px", fontSize: 20, fontWeight: 800, textAlign: "center", color: "#1F2937" }}>Billing</h2>
        {/* Main Tabs: Electricity vs Water */}
        <div style={{ display: "flex", borderBottom: "2px solid #F3F4F6", marginBottom: 16 }}>
          {["electricity", "water"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: "10px", background: "none", border: "none", cursor: "pointer", fontSize: 15, fontWeight: 600, color: tab === t ? (t === "electricity" ? "#D97706" : "#0284C7") : "#9CA3AF", borderBottom: tab === t ? `2.5px solid ${t === "electricity" ? "#F59E0B" : "#38BDF8"}` : "2.5px solid transparent", transition: "all 0.2s", textTransform: "capitalize" }}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "0 20px 20px" }}>
        {/* Electricity - Upload Bill Only */}
        {tab === "electricity" && (
          <>
            {/* Upload Area */}
            {!uploadedImage ? (
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", border: "2.5px dashed #D97706", borderRadius: 16, padding: "40px 20px", textAlign: "center", cursor: "pointer", background: "#FFFBEB", transition: "all 0.2s" }}>
                  <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: "none" }} />
                  <div style={{ fontSize: 48, marginBottom: 12 }}>📸</div>
                  <p style={{ margin: "0 0 8px", fontSize: 15, fontWeight: 700, color: "#92400E" }}>Upload Your Electricity Bill</p>
                  <p style={{ margin: 0, fontSize: 13, color: "#B45309" }}>Click to upload an image of your bill (PNG, JPG, or PDF)</p>
                </label>
              </div>
            ) : (
              <div style={{ marginBottom: 20 }}>
                <div style={{ position: "relative", borderRadius: 16, overflow: "hidden", background: "#F3F4F6", height: 200, marginBottom: 12 }}>
                  <img src={uploadedImage} alt="Uploaded bill" style={{ width: "100%", height: "100%", objectFit: "contain", padding: 10 }} />
                  <button onClick={() => setUploadedImage(null)} style={{ position: "absolute", top: 8, right: 8, background: "rgba(0,0,0,0.6)", color: "#fff", border: "none", borderRadius: 50, width: 32, height: 32, fontSize: 20, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
                </div>
                <p style={{ margin: 0, fontSize: 12, color: "#6B7280", textAlign: "center" }}>Bill uploaded successfully. Details extracted below.</p>
              </div>
            )}

            {uploadedImage && (
              <div style={{ background: "linear-gradient(135deg,#FEF3C7,#FDE68A)", borderRadius: 16, padding: "14px 16px", marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 44, height: 44, background: "rgba(255,255,255,0.7)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <BoltIcon />
                </div>
                <div>
                  <p style={{ margin: "0 0 4px", fontWeight: 700, fontSize: 14, color: "#92400E" }}>Bill Details Extracted</p>
                  <p style={{ margin: 0, fontSize: 12, color: "#B45309" }}>Review and edit the extracted information</p>
                </div>
              </div>
            )}

            {uploadedImage && (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {/* Billing Period Section */}
                <div style={{ background: "#fff", border: "1.5px solid #F3F4F6", borderRadius: 14, padding: 14 }}>
                  <h4 style={{ margin: "0 0 12px", fontSize: 13, fontWeight: 700, color: "#1F2937" }}>Billing Period</h4>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 600, color: "#6B7280", marginBottom: 4, display: "block" }}>From</label>
                      <input type="text" style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #E5E7EB", borderRadius: 8, fontSize: 13, color: "#374151", boxSizing: "border-box", outline: "none" }} value={billFields.billingPeriodFrom} onChange={e => setBillFields({ ...billFields, billingPeriodFrom: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 600, color: "#6B7280", marginBottom: 4, display: "block" }}>To</label>
                      <input type="text" style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #E5E7EB", borderRadius: 8, fontSize: 13, color: "#374151", boxSizing: "border-box", outline: "none" }} value={billFields.billingPeriodTo} onChange={e => setBillFields({ ...billFields, billingPeriodTo: e.target.value })} />
                    </div>
                  </div>
                </div>

                {/* Bill Information Section */}
                <div style={{ background: "#fff", border: "1.5px solid #F3F4F6", borderRadius: 14, padding: 14 }}>
                  <h4 style={{ margin: "0 0 12px", fontSize: 13, fontWeight: 700, color: "#1F2937" }}>Bill Information</h4>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 600, color: "#6B7280", marginBottom: 4, display: "block" }}>Bill Date</label>
                      <input type="text" style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #E5E7EB", borderRadius: 8, fontSize: 13, color: "#374151", boxSizing: "border-box", outline: "none" }} value={billFields.billDate} onChange={e => setBillFields({ ...billFields, billDate: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 600, color: "#6B7280", marginBottom: 4, display: "block" }}>Meter Number</label>
                      <input type="text" style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #E5E7EB", borderRadius: 8, fontSize: 13, color: "#374151", boxSizing: "border-box", outline: "none" }} value={billFields.meterNumber} onChange={e => setBillFields({ ...billFields, meterNumber: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 600, color: "#6B7280", marginBottom: 4, display: "block" }}>Date of Meter Reading</label>
                      <input type="text" style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #E5E7EB", borderRadius: 8, fontSize: 13, color: "#374151", boxSizing: "border-box", outline: "none" }} value={billFields.dateReading} onChange={e => setBillFields({ ...billFields, dateReading: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 600, color: "#6B7280", marginBottom: 4, display: "block" }}>Date of Next Reading</label>
                      <input type="text" style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #E5E7EB", borderRadius: 8, fontSize: 13, color: "#374151", boxSizing: "border-box", outline: "none" }} value={billFields.dateNextReading} onChange={e => setBillFields({ ...billFields, dateNextReading: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 600, color: "#6B7280", marginBottom: 4, display: "block" }}>Customer Type</label>
                      <input type="text" style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #E5E7EB", borderRadius: 8, fontSize: 13, color: "#374151", boxSizing: "border-box", outline: "none" }} value={billFields.customerType} onChange={e => setBillFields({ ...billFields, customerType: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 600, color: "#6B7280", marginBottom: 4, display: "block" }}>Rate per KWh (₱)</label>
                      <input type="text" style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #E5E7EB", borderRadius: 8, fontSize: 13, color: "#374151", boxSizing: "border-box", outline: "none" }} value={billFields.ratePerKwh} onChange={e => setBillFields({ ...billFields, ratePerKwh: e.target.value })} />
                    </div>
                  </div>
                </div>

                {/* Meter Readings Section */}
                <div style={{ background: "#fff", border: "1.5px solid #F3F4F6", borderRadius: 14, padding: 14 }}>
                  <h4 style={{ margin: "0 0 12px", fontSize: 13, fontWeight: 700, color: "#1F2937" }}>Meter Readings</h4>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 600, color: "#6B7280", marginBottom: 4, display: "block" }}>Current Reading (KWh)</label>
                      <input type="text" style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #E5E7EB", borderRadius: 8, fontSize: 13, color: "#374151", boxSizing: "border-box", outline: "none" }} value={billFields.currentReading} onChange={e => setBillFields({ ...billFields, currentReading: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ fontSize: 12, fontWeight: 600, color: "#6B7280", marginBottom: 4, display: "block" }}>Previous Reading (KWh)</label>
                      <input type="text" style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #E5E7EB", borderRadius: 8, fontSize: 13, color: "#374151", boxSizing: "border-box", outline: "none" }} value={billFields.previousReading} onChange={e => setBillFields({ ...billFields, previousReading: e.target.value })} />
                    </div>
                    <div style={{ gridColumn: "1 / -1" }}>
                      <label style={{ fontSize: 12, fontWeight: 600, color: "#6B7280", marginBottom: 4, display: "block" }}>Consumption (KWh)</label>
                      <input type="text" style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #E5E7EB", borderRadius: 8, fontSize: 13, color: "#374151", boxSizing: "border-box", outline: "none" }} value={billFields.consumption} onChange={e => setBillFields({ ...billFields, consumption: e.target.value })} />
                    </div>
                  </div>
                </div>

                {/* Charges Breakdown Section */}
                <div style={{ background: "#fff", border: "1.5px solid #F3F4F6", borderRadius: 14, padding: 14 }}>
                  <h4 style={{ margin: "0 0 12px", fontSize: 13, fontWeight: 700, color: "#1F2937" }}>Charge Breakdown</h4>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {[
                      ["Generation", "generation"],
                      ["Transmission", "transmission"],
                      ["System Loss", "systemLoss"],
                      ["Distribution (Meralco)", "distribution"],
                      ["Subsidies", "subsidies"],
                      ["Government Taxes", "governmentTaxes"],
                      ["Universal Charges", "universalCharges"],
                      ["FIT-All (Renewable)", "fitAll"],
                      ["Applied Credits", "appliedCredits"],
                      ["Other Charges", "otherCharges"],
                    ].map(([label, key]) => (
                      <div key={key} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <label style={{ fontSize: 12, fontWeight: 500, color: "#6B7280", flex: 1 }}>{label}</label>
                        <div style={{ position: "relative", flex: 0.5 }}>
                          <span style={{ position: "absolute", left: 8, top: 8, fontSize: 12, fontWeight: 600, color: "#6B7280" }}>₱</span>
                          <input type="number" step="0.01" style={{ width: "100%", padding: "8px 8px 8px 24px", border: "1.5px solid #E5E7EB", borderRadius: 8, fontSize: 13, color: "#374151", boxSizing: "border-box", outline: "none" }} value={billFields.charges[key]} onChange={e => setBillFields({ ...billFields, charges: { ...billFields.charges, [key]: e.target.value } })} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Total Amount Section */}
                <div style={{ background: "linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)", borderRadius: 14, padding: 16, boxShadow: "0 4px 12px rgba(245,158,11,0.15)" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                    <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#92400E" }}>Please Pay</p>
                  </div>
                  <div style={{ position: "relative" }}>
                    <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 16, fontWeight: 800, color: "#D97706" }}>₱</span>
                    <input type="number" step="0.01" style={{ width: "100%", padding: "16px 14px 16px 32px", border: "2px solid #F59E0B", borderRadius: 12, fontSize: 24, fontWeight: 800, color: "#D97706", boxSizing: "border-box", outline: "none", background: "#fff" }} value={billFields.totalAmount} onChange={e => setBillFields({ ...billFields, totalAmount: e.target.value })} placeholder="0.00" />
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* Water Tab - Manual Entry */}
        {tab === "water" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {/* Header card */}
            <div style={{ background: "linear-gradient(135deg,#E0F2FE,#BAE6FD)", borderRadius: 16, padding: "14px 16px", marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 44, height: 44, background: "rgba(255,255,255,0.7)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <DropIcon />
              </div>
              <span style={{ fontWeight: 700, fontSize: 15, color: "#0C4A6E" }}>SELECT MONTH:</span>
              <select style={{ flex: 1, padding: "8px 12px", border: "none", borderRadius: 20, background: "#fff", fontSize: 14, fontWeight: 600, color: "#374151" }}>
                <option>Select month</option>
                {months.map(m => <option key={m}>{m}</option>)}
              </select>
            </div>

            <div><label style={{ fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6, display: "block" }}>Present Reading:</label><input type="number" placeholder="Enter present reading" style={{ width: "100%", padding: "12px 14px", border: "1.5px solid #E5E7EB", borderRadius: 10, fontSize: 14, color: "#374151", boxSizing: "border-box", outline: "none" }} value={wFields.present} onChange={e => setWFields({ ...wFields, present: e.target.value })} /></div>
            <div><label style={{ fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6, display: "block" }}>Previous Reading:</label><input type="number" placeholder="Enter previous reading" style={{ width: "100%", padding: "12px 14px", border: "1.5px solid #E5E7EB", borderRadius: 10, fontSize: 14, color: "#374151", boxSizing: "border-box", outline: "none" }} value={wFields.previous} onChange={e => setWFields({ ...wFields, previous: e.target.value })} /></div>
            <div><label style={{ fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6, display: "block" }}>Business Area:</label><input type="text" placeholder="e.g. Quezon City" style={{ width: "100%", padding: "12px 14px", border: "1.5px solid #E5E7EB", borderRadius: 10, fontSize: 14, color: "#374151", boxSizing: "border-box", outline: "none" }} value={wFields.area} onChange={e => setWFields({ ...wFields, area: e.target.value })} /></div>
            <div><label style={{ fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6, display: "block" }}>Meter No.:</label><input type="text" placeholder="e.g. B - 1234567" style={{ width: "100%", padding: "12px 14px", border: "1.5px solid #E5E7EB", borderRadius: 10, fontSize: 14, color: "#374151", boxSizing: "border-box", outline: "none" }} value={wFields.meter} onChange={e => setWFields({ ...wFields, meter: e.target.value })} /></div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6, display: "block" }}>Billing Period:</label>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <input type="date" style={{ flex: 1, padding: "12px 14px", border: "1.5px solid #E5E7EB", borderRadius: 10, fontSize: 14, color: "#374151", boxSizing: "border-box", outline: "none" }} value={wFields.periodFrom} onChange={e => setWFields({ ...wFields, periodFrom: e.target.value })} />
                <span style={{ color: "#6B7280", fontSize: 13 }}>to</span>
                <input type="date" style={{ flex: 1, padding: "12px 14px", border: "1.5px solid #E5E7EB", borderRadius: 10, fontSize: 14, color: "#374151", boxSizing: "border-box", outline: "none" }} value={wFields.periodTo} onChange={e => setWFields({ ...wFields, periodTo: e.target.value })} />
              </div>
            </div>
            {wConsumption !== null && (
              <div style={{ background: "#E0F2FE", borderRadius: 14, padding: "14px 16px" }}>
                <p style={{ margin: 0, fontSize: 13, color: "#0C4A6E", fontWeight: 600 }}>Consumption: <span style={{ fontSize: 18, fontWeight: 800 }}>{wConsumption} cu.m</span></p>
              </div>
            )}
          </div>
        )}
      </div>

      <div style={{ padding: "12px 20px 20px" }}>
        <button onClick={handleSave} style={{ width: "100%", padding: "15px", background: "#3B5BDB", color: "#fff", border: "none", borderRadius: 28, fontSize: 16, fontWeight: 700, cursor: "pointer" }}>Save</button>
      </div>
    </div>
  );
}

// History Screen
function HistoryScreen({ onViewDetail }) {
  const [tab, setTab] = useState("electricity");
  const data = tab === "electricity" ? electricityHistory : waterHistory;

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ padding: "20px 20px 0" }}>
        <h2 style={{ margin: "0 0 16px", fontSize: 20, fontWeight: 800, textAlign: "center", color: "#1F2937" }}>History</h2>
        <div style={{ display: "flex", borderBottom: "2px solid #F3F4F6", marginBottom: 16 }}>
          {["electricity", "water"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: "10px", background: "none", border: "none", cursor: "pointer", fontSize: 15, fontWeight: 600, color: tab === t ? (t === "electricity" ? "#D97706" : "#0284C7") : "#9CA3AF", borderBottom: tab === t ? `2.5px solid ${t === "electricity" ? "#F59E0B" : "#38BDF8"}` : "2.5px solid transparent", transition: "all 0.2s", textTransform: "capitalize" }}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "0 20px 20px" }}>
        {data.map((item, i) => (
          <button key={i} onClick={() => onViewDetail(tab, item)} style={{ width: "100%", background: "#fff", border: "1.5px solid #F3F4F6", borderRadius: 16, padding: "16px", marginBottom: 10, display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", textAlign: "left" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {tab === "electricity" ? <BoltIcon /> : <DropIcon size={24} />}
              </div>
              <div>
                <p style={{ margin: 0, fontWeight: 700, color: "#1F2937", fontSize: 15 }}>{item.month}</p>
                <p style={{ margin: "2px 0 0", color: tab === "electricity" ? "#D97706" : "#0284C7", fontSize: 13, fontWeight: 600 }}>
                  {tab === "electricity" ? `${item.kwh} KWh` : `${item.cum} cu. m`}
                </p>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 15, fontWeight: 700, color: "#059669" }}>₱{item.amount.toLocaleString()}.00</span>
              <ChevronRight />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// History Detail Screen
function HistoryDetailScreen({ type, item, onBack, onPay }) {
  const isElec = type === "electricity";
  const r = item.reading;
  const rows = isElec
    ? [
        ["Date of Meter Reading", r.date],
        ["Date of Next Meter Reading", r.next],
        ["Current Reading (KWh)", r.current],
        ["Previous Reading (KWh)", r.previous],
        ["Actual Consumption", `${r.consumption} KWh`],
        ["Amount", null],
      ]
    : [
        ["Present Reading", r.present],
        ["Previous Reading", r.previous],
        ["Business Area", r.area],
        ["Meter No.", r.meter],
        ["Billing Period", r.period],
        ["Consumption (cu.m)", `${r.consumption} cu.m`],
        ["Amount", null],
      ];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", padding: "16px 20px 0" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", padding: "4px", marginRight: 8 }}><BackIcon /></button>
        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: "#1F2937" }}>History Details</h2>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "20px" }}>
        <div style={{ background: isElec ? "linear-gradient(135deg,#FEF3C7,#FDE68A)" : "linear-gradient(135deg,#E0F2FE,#BAE6FD)", borderRadius: 20, padding: "20px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
          <div style={{ width: 64, height: 64, background: "#fff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }}>
            {isElec ? <BoltIcon /> : <DropIcon />}
          </div>
        </div>
        <div style={{ background: "#fff", border: "1.5px solid #F3F4F6", borderRadius: 16, overflow: "hidden" }}>
          {rows.map(([label, val], i) => (
            <div key={i} style={{ padding: "14px 16px", borderBottom: i < rows.length - 1 ? "1px solid #F3F4F6" : "none" }}>
              <p style={{ margin: 0, fontSize: 13, color: "#6B7280", fontWeight: 600 }}>{label}</p>
              {val !== null ? (
                <p style={{ margin: "3px 0 0", fontSize: 15, color: "#1F2937", fontWeight: 600 }}>{val}</p>
              ) : (
                <p style={{ margin: "3px 0 0", fontSize: 22, color: "#059669", fontWeight: 800 }}>₱{item.amount.toLocaleString()}.00</p>
              )}
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: "12px 20px 20px" }}>
        <button onClick={onPay} style={{ width: "100%", padding: "15px", background: "#3B5BDB", color: "#fff", border: "none", borderRadius: 28, fontSize: 16, fontWeight: 700, cursor: "pointer" }}>Pay This Bill</button>
      </div>
    </div>
  );
}

// Payment Choose Method
function PaymentScreen({ type = "electricity", onBack, onConfirm }) {
  const [selected, setSelected] = useState("");
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", padding: "16px 20px 0" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", padding: "4px", marginRight: 8 }}><BackIcon /></button>
        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: "#1F2937" }}>Payment</h2>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "24px 20px" }}>
        <p style={{ textAlign: "center", fontWeight: 700, fontSize: 16, color: "#1F2937", margin: "0 0 4px" }}>Choose Payment Method</p>
        <p style={{ textAlign: "center", color: "#6B7280", fontSize: 14, margin: "0 0 24px" }}>Select how you want to pay.</p>
        {[
          { id: "gcash", name: "GCash", sub: "0917 123 4567", color: "#1B5EF7", icon: "G" },
          { id: "maya", name: "Maya", sub: "0918 123 4567", color: "#0D7D56", icon: "m" },
        ].map(method => (
          <button key={method.id} onClick={() => setSelected(method.id)} style={{ width: "100%", border: `2px solid ${selected === method.id ? (method.id === "gcash" ? "#1B5EF7" : "#0D7D56") : "#E5E7EB"}`, borderRadius: 16, padding: "16px", marginBottom: 12, display: "flex", alignItems: "center", gap: 14, cursor: "pointer", background: selected === method.id ? (method.id === "gcash" ? "#EEF2FF" : "#ECFDF5") : "#fff", textAlign: "left" }}>
            <div style={{ width: 52, height: 40, background: method.id === "gcash" ? "#1B5EF7" : "#1C1C1C", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "#fff", fontWeight: 900, fontSize: method.id === "gcash" ? 18 : 16 }}>{method.icon}</span>
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, fontWeight: 700, color: "#1F2937" }}>{method.name}</p>
              <p style={{ margin: "2px 0 0", color: "#6B7280", fontSize: 13 }}>{method.sub}</p>
            </div>
            <div style={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${selected === method.id ? (method.id === "gcash" ? "#1B5EF7" : "#0D7D56") : "#D1D5DB"}`, background: selected === method.id ? (method.id === "gcash" ? "#1B5EF7" : "#0D7D56") : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {selected === method.id && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#fff" }} />}
            </div>
          </button>
        ))}
      </div>
      <div style={{ padding: "12px 20px 20px" }}>
        <button onClick={() => selected && onConfirm(selected)} style={{ width: "100%", padding: "15px", background: selected ? "#3B5BDB" : "#D1D5DB", color: "#fff", border: "none", borderRadius: 28, fontSize: 16, fontWeight: 700, cursor: selected ? "pointer" : "not-allowed" }}>Confirm</button>
      </div>
    </div>
  );
}

// Receipt Screen
function ReceiptScreen({ type, payMethod, amount, onDone }) {
  const isElec = type === "electricity";
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  const timeStr = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  const isGcash = payMethod === "gcash";

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#3B5BDB" }}>
      <div style={{ display: "flex", alignItems: "center", padding: "16px 20px 0" }}>
        <button onClick={onDone} style={{ background: "rgba(255,255,255,0.2)", border: "none", cursor: "pointer", padding: "6px 10px", borderRadius: 12 }}><span style={{ color: "#fff", fontSize: 18 }}>‹</span></button>
        <h2 style={{ margin: "0 0 0 12px", fontSize: 18, fontWeight: 800, color: "#fff" }}>Receipt</h2>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "20px" }}>
        <div style={{ background: "#fff", borderRadius: 24, padding: "28px 24px", boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}>
          <div style={{ textAlign: "center", marginBottom: 20 }}>
            <div style={{ width: 60, height: 60, background: "#3B5BDB", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h3 style={{ margin: "0 0 4px", fontSize: 20, fontWeight: 800, color: "#1F2937" }}>Payment Successful</h3>
            <p style={{ margin: 0, color: "#6B7280", fontSize: 13 }}>{dateStr} · {timeStr}</p>
            <div style={{ marginTop: 12, padding: "8px 16px", background: isGcash ? "#EEF2FF" : "#ECFDF5", borderRadius: 20, display: "inline-block" }}>
              <span style={{ fontWeight: 800, fontSize: 15, color: isGcash ? "#1B5EF7" : "#0D7D56" }}>{isGcash ? "⚡ GCash" : "🌿 Maya"}</span>
            </div>
          </div>
          <div style={{ borderTop: "1px dashed #E5E7EB", paddingTop: 16, marginBottom: 16 }}>
            <p style={{ margin: "0 0 8px", fontSize: 12, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: 0.8 }}>Paid to</p>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, background: isElec ? "#FEF3C7" : "#E0F2FE", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {isElec ? <BoltIcon /> : <DropIcon size={20} />}
              </div>
              <div>
                <p style={{ margin: 0, fontWeight: 700, color: "#1F2937" }}>TalaKonsumo Bills Payment</p>
                <p style={{ margin: "2px 0 0", fontSize: 13, color: "#6B7280", textTransform: "capitalize" }}>{type}</p>
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px dashed #E5E7EB", paddingTop: 16, marginBottom: 16 }}>
            <p style={{ margin: "0 0 10px", fontSize: 12, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: 0.8 }}>Payment Details</p>
            {[
              ["Account Name", "Juan Dela Cruz"],
              ["Customer ID", "1234 5678 9012"],
              ["Payment Method", isGcash ? "GCash" : "Maya"],
              ["Reference No.", "GC-4589-1234-5678"],
              ["Transaction No.", "1234 5678 9012 3456"],
              ["Date & Time", `${dateStr} ${timeStr}`],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ color: "#9CA3AF", fontSize: 13 }}>{k}</span>
                <span style={{ color: "#1F2937", fontSize: 13, fontWeight: 600, textAlign: "right", maxWidth: "55%" }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px dashed #E5E7EB", paddingTop: 16, marginBottom: 16 }}>
            <p style={{ margin: "0 0 10px", fontSize: 12, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: 0.8 }}>Bill Details</p>
            <p style={{ margin: "0 0 8px", fontWeight: 700, color: "#1F2937", textTransform: "capitalize" }}>{type}</p>
            {[
              ["Billing Period", "May 1 - May 31, 2026"],
              ["Consumption", isElec ? "183 KWh" : "27 cu.m"],
              ["Amount", `₱${(amount || (isElec ? 1250 : 1100)).toLocaleString()}`],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ color: "#9CA3AF", fontSize: 13 }}>{k}</span>
                <span style={{ color: k === "Amount" ? "#1F2937" : "#1F2937", fontSize: k === "Amount" ? 16 : 13, fontWeight: k === "Amount" ? 800 : 600 }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ background: "#EEF2FF", borderRadius: 14, padding: "14px", textAlign: "center" }}>
            <p style={{ margin: 0, color: "#3B5BDB", fontSize: 13 }}>This serves as your official receipt.</p>
            <p style={{ margin: "4px 0 0", color: "#3B5BDB", fontWeight: 800, fontSize: 14 }}>Thank You!</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Profile Screen
function ProfileScreen() {
  return (
    <div style={{ overflowY: "auto", height: "100%", padding: "20px" }}>
      <h2 style={{ margin: "0 0 24px", fontSize: 20, fontWeight: 800, textAlign: "center", color: "#1F2937" }}>Profile & Settings</h2>

      {[
        {
          title: "Account Settings",
          rows: [
            { label: "Email", value: "juan.delacruz@gmail.com" },
            { label: "Password", value: "••••••••••••••" },
          ],
        },
        {
          title: "Payment Settings",
          rows: [
            { label: "GCash", value: "0917 123 4567", icon: "G", iconBg: "#1B5EF7" },
            { label: "Maya", value: "0918 765 4321", icon: "m", iconBg: "#1C1C1C" },
          ],
        },
      ].map(section => (
        <div key={section.title} style={{ background: "#fff", border: "1.5px solid #F3F4F6", borderRadius: 16, overflow: "hidden", marginBottom: 14 }}>
          <div style={{ padding: "12px 16px", background: "#F9FAFB", borderBottom: "1px solid #F3F4F6" }}>
            <p style={{ margin: 0, fontWeight: 800, color: "#1F2937", fontSize: 14 }}>{section.title}</p>
          </div>
          {section.rows.map((row, i) => (
            <div key={i} style={{ padding: "14px 16px", borderBottom: i < section.rows.length - 1 ? "1px solid #F3F4F6" : "none", display: "flex", alignItems: "center", gap: 10 }}>
              {row.icon && (
                <div style={{ width: 32, height: 26, background: row.iconBg, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ color: "#fff", fontWeight: 900, fontSize: 13 }}>{row.icon}</span>
                </div>
              )}
              <div>
                <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: "#1F2937" }}>{row.label}</p>
                <p style={{ margin: "2px 0 0", fontSize: 13, color: "#6B7280" }}>{row.value}</p>
              </div>
            </div>
          ))}
        </div>
      ))}

      <div style={{ background: "#fff", border: "1.5px solid #F3F4F6", borderRadius: 16, overflow: "hidden" }}>
        {["Help & Support", "Privacy & Policy"].map((item, i) => (
          <button key={i} style={{ width: "100%", padding: "16px", border: "none", borderBottom: "1px solid #F3F4F6", background: "none", textAlign: "left", fontSize: 14, fontWeight: 600, color: "#1F2937", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            {item} <ChevronRight />
          </button>
        ))}
        <button style={{ width: "100%", padding: "16px", border: "none", background: "none", textAlign: "left", fontSize: 14, fontWeight: 700, color: "#EF4444", cursor: "pointer" }}>Log Out</button>
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("splash"); // splash | main | historyDetail | payment | receipt
  const [activeTab, setActiveTab] = useState("home");
  const [detailData, setDetailData] = useState(null);
  const [paymentData, setPaymentData] = useState(null);
  const [receiptData, setReceiptData] = useState(null);

  const navItems = [
    { id: "home", label: "Home", Icon: HomeIcon },
    { id: "billing", label: "Billing", Icon: BillingIcon },
    { id: "payment", label: "Payments", Icon: PayIcon },
    { id: "history", label: "History", Icon: HistoryIcon },
    { id: "profile", label: "Profile", Icon: ProfileIcon },
  ];

  const handleNavigate = (tab, data = {}) => {
    if (tab === "payment") {
      setPaymentData({ type: data.type || "electricity", amount: data.amount });
      setScreen("payment");
    } else {
      setActiveTab(tab);
    }
  };

  const handleViewDetail = (type, item) => {
    setDetailData({ type, item });
    setScreen("historyDetail");
  };

  const handlePayFromDetail = () => {
    setPaymentData({ type: detailData.type, amount: detailData.item.amount });
    setScreen("payment");
  };

  const handleConfirmPayment = (method) => {
    setReceiptData({ ...paymentData, payMethod: method });
    setScreen("receipt");
  };

  if (screen === "splash") {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#F1F5F9" }}>
        <div style={{ width: 390, height: 844, background: "#fff", borderRadius: 40, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.18)", position: "relative" }}>
          <SplashScreen onGetStarted={() => setScreen("main")} />
        </div>
      </div>
    );
  }

  if (screen === "receipt") {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#F1F5F9" }}>
        <div style={{ width: 390, height: 844, background: "#fff", borderRadius: 40, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.18)" }}>
          <ReceiptScreen {...receiptData} onDone={() => { setScreen("main"); setActiveTab("home"); }} />
        </div>
      </div>
    );
  }

  if (screen === "payment") {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#F1F5F9" }}>
        <div style={{ width: 390, height: 844, background: "#fff", borderRadius: 40, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.18)" }}>
          <PaymentScreen {...paymentData} onBack={() => setScreen(detailData ? "historyDetail" : "main")} onConfirm={handleConfirmPayment} />
        </div>
      </div>
    );
  }

  if (screen === "historyDetail") {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#F1F5F9" }}>
        <div style={{ width: 390, height: 844, background: "#fff", borderRadius: 40, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.18)" }}>
          <HistoryDetailScreen {...detailData} onBack={() => setScreen("main")} onPay={handlePayFromDetail} />
        </div>
      </div>
    );
  }

  const renderTab = () => {
    switch (activeTab) {
      case "home": return <HomeScreen onNavigate={handleNavigate} />;
      case "billing": return <BillingScreen />;
      case "history": return <HistoryScreen onViewDetail={handleViewDetail} />;
      case "profile": return <ProfileScreen />;
      case "payment":
        return (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", padding: 24 }}>
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <div style={{ fontSize: 48, marginBottom: 8 }}>💳</div>
              <h3 style={{ margin: "0 0 8px", color: "#1F2937", fontWeight: 800 }}>Make a Payment</h3>
              <p style={{ margin: 0, color: "#6B7280", fontSize: 14 }}>Choose a bill to pay</p>
            </div>
            {["electricity", "water"].map(type => (
              <button key={type} onClick={() => { setPaymentData({ type }); setScreen("payment"); }} style={{ width: "100%", padding: "16px", border: "1.5px solid #F3F4F6", borderRadius: 16, marginBottom: 12, display: "flex", alignItems: "center", gap: 14, cursor: "pointer", background: "#fff", textAlign: "left" }}>
                <div style={{ width: 48, height: 48, background: type === "electricity" ? "#FEF3C7" : "#E0F2FE", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {type === "electricity" ? <BoltIcon /> : <DropIcon />}
                </div>
                <div>
                  <p style={{ margin: 0, fontWeight: 700, color: "#1F2937", textTransform: "capitalize" }}>{type}</p>
                  <p style={{ margin: "2px 0 0", fontSize: 13, color: "#059669", fontWeight: 700 }}>₱{type === "electricity" ? "1,250.00" : "1,100.00"}</p>
                </div>
                <ChevronRight />
              </button>
            ))}
          </div>
        );
      default: return null;
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#F1F5F9" }}>
      <div style={{ width: 390, height: 844, background: "#F9FAFB", borderRadius: 40, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.18)", display: "flex", flexDirection: "column" }}>
        {/* Status bar */}
        <div style={{ background: "#fff", padding: "12px 20px 0", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
          <span style={{ fontSize: 13, fontWeight: 700 }}>11:30</span>
          <div style={{ background: "#000", width: 100, height: 24, borderRadius: 12 }} />
          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
            <span style={{ fontSize: 11 }}>●●●</span>
            <span style={{ fontSize: 11 }}>▲</span>
            <span style={{ fontSize: 11 }}>■</span>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflow: "hidden", background: "#fff" }}>
          {renderTab()}
        </div>

        {/* Bottom nav */}
        <div style={{ background: "#fff", borderTop: "1px solid #F3F4F6", display: "flex", padding: "8px 0 12px", flexShrink: 0 }}>
          {navItems.map(({ id, label, Icon }) => (
            <button key={id} onClick={() => setActiveTab(id)} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, background: "none", border: "none", cursor: "pointer", padding: "4px 0" }}>
              <Icon active={activeTab === id} />
              <span style={{ fontSize: 10, fontWeight: activeTab === id ? 700 : 500, color: activeTab === id ? "#3B5BDB" : "#9CA3AF" }}>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
