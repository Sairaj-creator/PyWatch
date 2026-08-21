import React from 'react';
import { FileText, ShieldAlert, Rocket, Hash } from 'lucide-react';

export default function StatsStrip({ stats }) {
  const cards = [
    {
      label: 'Total Posts',
      value: stats?.total_posts ?? '—',
      icon: FileText,
      rule: 'border-t-rule',
      tone: 'text-ink-muted',
    },
    {
      label: 'Security Alerts',
      value: stats?.security_alerts ?? '—',
      icon: ShieldAlert,
      rule: 'border-t-security',
      tone: 'text-security',
    },
    {
      label: 'Releases',
      value: stats?.releases ?? '—',
      icon: Rocket,
      rule: 'border-t-release',
      tone: 'text-release',
    },
    {
      label: 'Latest Version',
      value: stats?.latest_version || 'N/A',
      icon: Hash,
      rule: 'border-t-accent',
      tone: 'text-accent',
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
            className={`p-5 rounded-lg border border-rule border-t-2 ${card.rule} bg-surface flex items-center justify-between`}
          >
            <div>
              <p className="font-mono text-[11px] font-medium text-ink-muted uppercase tracking-widest mb-1.5">
                {card.label}
              </p>
              <p className={`font-mono text-2xl font-semibold text-ink ${card.mono ? 'tracking-tight' : ''}`}>
                {card.value}
              </p>
            </div>
            <Icon className={`w-5 h-5 ${card.tone}`} aria-hidden="true" />
          </div>
        );
      })}
    </div>
  );
}
