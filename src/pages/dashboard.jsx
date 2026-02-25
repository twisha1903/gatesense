import React from 'react';
import { Shield, CreditCard, AlertTriangle, Users, TrendingUp } from 'lucide-react';

const stats = [
  { icon: Shield,        iconBg: 'var(--teal-dim)',   iconColor: 'var(--teal)',   value: '24',    label: 'Visitors Today',        change: '+6 since yesterday', glow: 'var(--teal-glow)' },
  { icon: CreditCard,    iconBg: 'var(--blue-dim)',   iconColor: 'var(--blue)',   value: '₹1.8L', label: 'Collected This Month',  change: '82% collection rate', glow: 'rgba(59,130,246,0.3)' },
  { icon: AlertTriangle, iconBg: 'var(--amber-dim)',  iconColor: 'var(--amber)',  value: '7',     label: 'Open Complaints',       change: '-3 resolved today',  glow: 'rgba(245,158,11,0.3)' },
  { icon: Users,         iconBg: 'var(--purple-dim)', iconColor: 'var(--purple)', value: '248',   label: 'Total Residents',       change: '3 new this month',   glow: 'rgba(168,85,247,0.3)' },
];

const recentActivity = [
  { icon: '🚗', color: 'var(--teal-dim)',   text: 'Swiggy delivery approved',       sub: 'Flat 402 – Tower B', time: '2 min ago' },
  { icon: '⚠️', color: 'var(--amber-dim)',  text: 'Water leakage reported',         sub: 'Flat 210 – Tower A', time: '18 min ago' },
  { icon: '✅', color: 'var(--green-dim)',  text: 'Maintenance bill paid',           sub: 'Flat 304 – ₹2,800',  time: '45 min ago' },
  { icon: '🔧', color: 'var(--blue-dim)',   text: 'Lift maintenance scheduled',     sub: 'Tower B – Tomorrow 10AM', time: '1 hr ago' },
  { icon: '🏊', color: 'var(--purple-dim)', text: 'Pool booked for Sunday',         sub: 'Flat 101 – 6-8 AM',  time: '2 hr ago' },
  { icon: '👷', color: 'var(--red-dim)',    text: 'Guard shift change logged',      sub: 'Main Gate – Ramesh Kumar', time: '3 hr ago' },
];

const pendingActions = [
  { label: 'Visitor waiting at gate', sub: 'Rajesh Verma for Flat 501',    action: 'Approve',       color: 'teal' },
  { label: 'Payment overdue',         sub: '12 flats – Aug maintenance',   action: 'Send Reminder', color: 'amber' },
  { label: 'Complaint unassigned',    sub: 'Electrical issue – Flat 308',  action: 'Assign',        color: 'red' },
];

const collectionData = [
  { month: 'Mar', pct: 72 },
  { month: 'Apr', pct: 80 },
  { month: 'May', pct: 68 },
  { month: 'Jun', pct: 90 },
  { month: 'Jul', pct: 85 },
  { month: 'Aug', pct: 82 },
];

export default function Dashboard() {
  return (
    <div>
      {/* Stats */}
      <div className="stats-grid">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="stat-card">
              <div className="card-glow" style={{ background: s.glow }} />
              <div className="stat-icon" style={{ background: s.iconBg }}>
                <Icon size={20} color={s.iconColor} strokeWidth={2} />
              </div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-change up">
                <TrendingUp size={11} /> {s.change}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>

        {/* Recent Activity */}
        <div className="card">
          <div className="section-title">
            Recent Activity
            <button>View all</button>
          </div>
          <div className="timeline">
            {recentActivity.map((item, i) => (
              <div key={i} className="timeline-item">
                <div className="timeline-dot" style={{ background: item.color, fontSize: 16 }}>
                  {item.icon}
                </div>
                <div className="timeline-body">
                  <strong>{item.text}</strong>
                  <p>{item.sub}</p>
                  <div className="timeline-time">{item.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Pending Actions */}
          <div className="card">
            <div className="section-title">
              Action Required
              <span style={{ fontSize: 12, fontFamily: 'var(--font-body)', color: 'var(--red)', fontWeight: 600 }}>
                {pendingActions.length} items
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {pendingActions.map((a, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--bg-secondary)', borderRadius: 10, padding: '12px 14px', border: '1px solid var(--border)' }}>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }}>{a.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{a.sub}</div>
                  </div>
                  <button className="btn btn-sm" style={{ background: `var(--${a.color}-dim)`, color: `var(--${a.color})`, border: '1px solid rgba(0,0,0,0.1)', flexShrink: 0 }}>
                    {a.action}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Collection Chart */}
          <div className="card">
            <div className="section-title">Monthly Collection Rate</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 100 }}>
              {collectionData.map((d) => (
                <div key={d.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: '100%', height: d.pct, background: d.month === 'Aug' ? 'linear-gradient(to top, var(--teal), #63b3ed)' : 'var(--border)', borderRadius: '4px 4px 0 0', maxHeight: 100, position: 'relative' }}>
                    <div style={{ position: 'absolute', top: -18, left: '50%', transform: 'translateX(-50%)', fontSize: 10, color: d.month === 'Aug' ? 'var(--teal)' : 'var(--text-muted)', fontWeight: 600, whiteSpace: 'nowrap' }}>
                      {d.pct}%
                    </div>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{d.month}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Society Status */}
          <div className="card">
            <div className="section-title">Society Status</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { label: 'Flats Occupied', value: 234, total: 248, color: 'var(--teal)' },
                { label: 'Bills Paid',     value: 192, total: 248, color: 'var(--green)' },
                { label: 'Staff Present',  value: 8,   total: 10,  color: 'var(--blue)' },
              ].map(s => (
                <div key={s.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 4 }}>
                    <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{s.label}</span>
                    <span style={{ color: s.color, fontWeight: 600 }}>{s.value}/{s.total}</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${(s.value / s.total) * 100}%`, background: s.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}