import React from 'react';
import { FileText, ShieldAlert, Rocket, GitBranch } from 'lucide-react';

export default function StatsStrip({ stats }) {
  const cards = [
    {
      label: 'Total Advisories',
      value: stats?.total_posts ?? '—',
      icon: FileText,
      iconBg: 'bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400 border border-blue-100 dark:border-blue-900/50',
    },
    {
      label: 'Security CVEs',
      value: stats?.security_alerts ?? '—',
      icon: ShieldAlert,
      iconBg: 'bg-red-50 text-red-600 dark:bg-red-950/60 dark:text-red-400 border border-red-100 dark:border-red-900/50',
    },
    {
      label: 'Python Releases',
      value: stats?.releases ?? '—',
      icon: Rocket,
      iconBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/50',
    },
    {
      label: 'Latest Stable',
      value: stats?.latest_version || 'N/A',
      icon: GitBranch,
      iconBg: 'bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400 border border-purple-100 dark:border-purple-900/50',
      mono: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-6">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="p-5 rounded-xl border border-rule bg-surface shadow-xs hover:shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 flex items-center justify-between group"
          >
            <div>
              <p className="text-xs font-semibold text-ink-muted uppercase tracking-wider mb-1">
                {card.label}
              </p>
              <p className={`text-2xl font-bold text-ink ${card.mono ? 'font-mono tracking-tight' : ''}`}>
                {card.value}
              </p>
            </div>
            <div className={`p-3 rounded-xl ${card.iconBg} transition-transform group-hover:scale-105 duration-200`}>
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
