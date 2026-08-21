import React from 'react';
import { FileText, ShieldAlert, Rocket, Hash } from 'lucide-react';

export default function StatsStrip({ stats }) {
  const cards = [
    {
      label: 'Total Posts',
      value: stats?.total_posts || 0,
      icon: <FileText className="w-5 h-5 text-slate-400" />,
      color: 'border-slate-600'
    },
    {
      label: 'Security Alerts',
      value: stats?.security_alerts || 0,
      icon: <ShieldAlert className="w-5 h-5 text-red-400" />,
      color: 'border-red-500/30 bg-red-500/5'
    },
    {
      label: 'Releases',
      value: stats?.releases || 0,
      icon: <Rocket className="w-5 h-5 text-emerald-400" />,
      color: 'border-emerald-500/30 bg-emerald-500/5'
    },
    {
      label: 'Latest Version',
      value: stats?.latest_version || 'N/A',
      icon: <Hash className="w-5 h-5 text-sky-400" />,
      color: 'border-sky-500/30 bg-sky-500/5',
      isMonospace: true
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-6">
      {cards.map((card, i) => (
        <div 
          key={i} 
          className={`p-5 rounded-xl border bg-slate-800/50 shadow-sm backdrop-blur-sm flex items-center justify-between transition-all hover:bg-slate-800 ${card.color}`}
        >
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">{card.label}</p>
            <p className={`text-2xl font-bold text-slate-100 ${card.isMonospace ? 'font-mono' : ''}`}>
              {card.value}
            </p>
          </div>
          <div className="p-3 bg-slate-900/50 rounded-lg">
            {card.icon}
          </div>
        </div>
      ))}
    </div>
  );
}
