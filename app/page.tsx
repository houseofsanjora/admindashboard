'use client';

import { useState } from "react";
import {
  LayoutDashboard, ShoppingBag, Package, Users, ChartNoAxesCombined,
  Megaphone, Star, Settings, Search, Bell, ChevronDown, ArrowUpRight,
  ArrowDownRight, CalendarDays, CircleAlert, Clock3, Truck, CheckCircle2,
  Menu, X, Plus, MoreHorizontal, Sparkles, Wallet, IndianRupee
} from "lucide-react";

const navItems = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Orders", icon: ShoppingBag, badge: "8" },
  { label: "Products", icon: Package },
  { label: "Customers", icon: Users },
  { label: "Analytics", icon: ChartNoAxesCombined },
  { label: "Marketing", icon: Megaphone },
  { label: "Reviews", icon: Star },
];
const secondaryItems = [{ label: "Settings", icon: Settings }];

const orders = [
  { id: "#SJ-1048", customer: "Aarav Mehta", item: "Velvet Rose Candle · 2 items", date: "Today, 11:42 AM", amount: "₹2,450", status: "Processing", tone: "processing" },
  { id: "#SJ-1047", customer: "Ishita Kapoor", item: "Sculpted Bloom Vase · 1 item", date: "Today, 10:18 AM", amount: "₹1,850", status: "Paid", tone: "paid" },
  { id: "#SJ-1046", customer: "Rhea Sharma", item: "Custom Resin Tray · 1 item", date: "Today, 9:56 AM", amount: "₹3,200", status: "Ready to ship", tone: "shipping" },
  { id: "#SJ-1045", customer: "Kabir Nair", item: "Amber Glow Candle Set · 1 item", date: "Yesterday", amount: "₹2,100", status: "Delivered", tone: "delivered" },
];

export default function DashboardPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [range, setRange] = useState("Last 7 days");

  return (
    <main className="app-shell">
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand-lockup">
          <div className="brand-symbol">S</div>
          <div><div className="brand-name">sanjora</div><div className="brand-sub">ADMIN STUDIO</div></div>
          <button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X size={18}/></button>
        </div>
        <div className="store-switcher">
          <div className="store-avatar">S</div>
          <div className="store-info"><strong>Sanjora Store</strong><span>Online storefront</span></div>
          <ChevronDown size={16} className="muted"/>
        </div>
        <div className="nav-caption">WORKSPACE</div>
        <nav className="nav-list">
          {navItems.map(({ label, icon: Icon, active, badge }) => (
            <a key={label} className={`nav-item ${active ? "active" : ""}`} href="#">
              <Icon size={18}/><span>{label}</span>{badge && <span className="nav-badge">{badge}</span>}
            </a>
          ))}
        </nav>
        <div className="nav-caption nav-caption-bottom">PREFERENCES</div>
        {secondaryItems.map(({ label, icon: Icon }) => <a key={label} className="nav-item" href="#"><Icon size={18}/><span>{label}</span></a>)}
        <div className="sidebar-footer">
          <div className="help-card"><Sparkles size={17}/><strong>Made with care</strong><p>Your creative studio, all in one place.</p></div>
          <div className="profile-row"><div className="profile-avatar">NR</div><div><strong>Store Admin</strong><span>Administrator</span></div><MoreHorizontal size={18} className="muted"/></div>
        </div>
      </aside>

      {mobileOpen && <div className="mobile-overlay" onClick={() => setMobileOpen(false)} />}
      <section className="main-panel">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={21}/></button>
          <div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><strong>Overview</strong></div>
          <div className="topbar-actions">
            <button className="icon-button" aria-label="Search"><Search size={18}/></button>
            <button className="icon-button notification" aria-label="Notifications"><Bell size={18}/><i/></button>
            <div className="top-admin"><div className="profile-avatar small">NR</div><ChevronDown size={15} className="muted"/></div>
          </div>
        </header>

        <div className="content">
          <div className="welcome-row">
            <div><div className="eyebrow">SUNDAY, 20 DECEMBER 2026</div><h1>Good afternoon, Admin <span>✦</span></h1><p>Here’s what’s happening with your store today.</p></div>
            <div className="welcome-actions"><button className="outline-button"><CalendarDays size={16}/>{range}<ChevronDown size={15}/></button><button className="primary-button"><Plus size={17}/> Add product</button></div>
          </div>

          <div className="notice"><div className="notice-icon"><Sparkles size={17}/></div><div><strong>Your creative business at a glance</strong><p>These dashboard figures are demo placeholders for layout preview. Connect your store database to show live data.</p></div><button aria-label="Dismiss notice"><X size={16}/></button></div>

          <div className="section-heading"><div><h2>Store performance</h2><p>A quick snapshot of your sales and store activity.</p></div><span className="live-label"><span/> DEMO DATA</span></div>
          <div className="metrics-grid">
            <Metric title="Gross sales" value="₹48,650" change="+12.8%" positive detail="vs. previous 7 days" icon={IndianRupee}/>
            <Metric title="Orders" value="32" change="+8.3%" positive detail="vs. previous 7 days" icon={ShoppingBag}/>
            <Metric title="Average order value" value="₹1,520" change="+4.6%" positive detail="vs. previous 7 days" icon={Wallet}/>
            <Metric title="Pending fulfilment" value="8" change="2 need attention" positive={false} detail="Orders awaiting dispatch" icon={Truck}/>
          </div>

          <div className="dashboard-grid">
            <section className="card sales-card">
              <div className="card-header"><div><h3>Sales overview</h3><p>Revenue performance over time</p></div><button className="dots-button"><MoreHorizontal size={19}/></button></div>
              <div className="sales-summary"><strong>₹48,650</strong><span className="trend"><ArrowUpRight size={15}/> 12.8%</span><span className="summary-note">compared to last week</span></div>
              <div className="chart-wrap">
                <div className="chart-y-labels"><span>₹15k</span><span>₹10k</span><span>₹5k</span><span>₹0</span></div>
                <svg viewBox="0 0 650 190" className="chart" role="img" aria-label="Illustrative weekly sales trend chart">
                  <defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#8D4549" stopOpacity=".20"/><stop offset="100%" stopColor="#8D4549" stopOpacity="0"/></linearGradient></defs>
                  {[20,70,120,170].map(y => <line key={y} x1="0" y1={y} x2="650" y2={y} stroke="#eee5df" strokeDasharray="4 5"/>)}
                  <path d="M0,142 C45,130 55,115 95,125 S145,95 190,105 S240,70 285,90 S330,110 380,75 S430,55 475,67 S530,35 570,50 S615,20 650,28 L650,170 L0,170 Z" fill="url(#area)"/>
                  <path d="M0,142 C45,130 55,115 95,125 S145,95 190,105 S240,70 285,90 S330,110 380,75 S430,55 475,67 S530,35 570,50 S615,20 650,28" fill="none" stroke="#8D4549" strokeWidth="3" strokeLinecap="round"/>
                  <circle cx="475" cy="67" r="5" fill="#8D4549" stroke="#fff" strokeWidth="3"/>
                </svg>
                <div className="chart-x-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
              </div>
            </section>

            <section className="card alerts-card">
              <div className="card-header"><div><h3>Studio alerts</h3><p>Things that may need your attention</p></div><span className="alert-count">3</span></div>
              <div className="alert-item"><div className="alert-icon rose"><Package size={17}/></div><div><strong>Low stock items</strong><p>3 products are running low</p><a href="#">Review inventory <ArrowUpRight size={13}/></a></div></div>
              <div className="alert-item"><div className="alert-icon gold"><Clock3 size={17}/></div><div><strong>Orders to fulfil</strong><p>8 orders are awaiting dispatch</p><a href="#">View orders <ArrowUpRight size={13}/></a></div></div>
              <div className="alert-item"><div className="alert-icon green"><Star size={17}/></div><div><strong>New product reviews</strong><p>5 reviews need a response</p><a href="#">Manage reviews <ArrowUpRight size={13}/></a></div></div>
              <div className="alerts-footer"><CircleAlert size={14}/> Keep your studio running smoothly.</div>
            </section>
          </div>

          <section className="card orders-card">
            <div className="card-header orders-heading"><div><h3>Recent orders</h3><p>Track and manage the latest customer orders.</p></div><button className="text-button">View all orders <ArrowUpRight size={15}/></button></div>
            <div className="table-scroll"><table><thead><tr><th>ORDER</th><th>CUSTOMER</th><th>ITEMS</th><th>DATE</th><th>AMOUNT</th><th>STATUS</th><th></th></tr></thead><tbody>
              {orders.map(o => <tr key={o.id}><td className="order-id">{o.id}</td><td className="customer-name">{o.customer}</td><td>{o.item}</td><td>{o.date}</td><td className="amount">{o.amount}</td><td><span className={`status ${o.tone}`}>{o.status}</span></td><td><button className="row-more" aria-label={`More options for ${o.id}`}><MoreHorizontal size={17}/></button></td></tr>)}
            </tbody></table></div>
            <div className="table-footer"><span>Showing 4 of 32 demo orders</span><button className="text-button">View order list <ArrowUpRight size={14}/></button></div>
          </section>

          <footer className="page-footer"><span>© 2026 Sanjora Admin Studio</span><span>Thoughtfully made for your creative business <span className="footer-heart">♥</span></span></footer>
        </div>
      </section>
    </main>
  );
}

function Metric({ title, value, change, positive, detail, icon: Icon }: { title: string; value: string; change: string; positive: boolean; detail: string; icon: React.ElementType }) {
  return <div className="metric-card"><div className="metric-top"><span>{title}</span><div className="metric-icon"><Icon size={18}/></div></div><div className="metric-value">{value}</div><div className="metric-bottom"><span className={positive ? "metric-change" : "metric-neutral"}>{positive ? <ArrowUpRight size={14}/> : <CircleAlert size={13}/>} {change}</span><span>{detail}</span></div></div>;
}
