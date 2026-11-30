import React from 'react';
import {
  ChartBarIcon,
  CircleStackIcon,
  ClockIcon,
  CpuChipIcon,
  CommandLineIcon,
  SparklesIcon,
  SignalIcon,
  DocumentMagnifyingGlassIcon,
  ShieldCheckIcon,
  PlayCircleIcon,
  ArrowTopRightOnSquareIcon,
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { APP_RELEASE_DATE, APP_RELEASE_VERSION } from '../utils/release-info';

// @group Types
interface ChangeItem {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  tag: 'New' | 'Improved' | 'Fix';
}

interface Release {
  version: string;
  date: string;
  headline: string;
  changes: ChangeItem[];
}

// @group Constants : Changelog data
const PREVIOUS_RELEASES: Release[] = [
  {
    version: '1.16.0',
    date: 'November 2026',
    headline: "Featured PM2 modules",
    changes: [
      {
        title: "Featured PM2 modules",
        description: "Install or configure the featured pm2-notifier module, open its setup guide, and manage modules with scoped package names.",
        icon: CpuChipIcon,
        color: 'text-[#22d3ee]',
        tag: 'New',
      },
    ],
  },
  {
    version: '1.15.0',
    date: 'November 2026',
    headline: "Command palette",
    changes: [
      {
        title: "Command palette",
        description: "Use Cmd+K or Ctrl+K to find pages and processes on the selected server. Open logs or confirm a restart or stop for a specific PM2 instance.",
        icon: DocumentMagnifyingGlassIcon,
        color: 'text-[#22d3ee]',
        tag: 'New',
      },
    ],
  },
  {
    version: '1.14.0',
    date: 'November 2026',
    headline: "Health & alerts",
    changes: [
      {
        title: "Health & alerts",
        description: "Run HTTP and TCP checks in the background, set alert rules for local or connected remote processes, and review alert history or send webhook notifications.",
        icon: SignalIcon,
        color: 'text-[#22d3ee]',
        tag: 'New',
      },
    ],
  },
  {
    version: '1.13.1',
    date: 'November 2026',
    headline: 'Server selection for process controls',
    changes: [
      {
        title: 'Metrics process actions',
        description: 'Start, restart, stop, and delete target the selected server. A pending confirmation keeps its original server and process.',
        icon: ChartBarIcon,
        color: 'text-[#22d3ee]',
        tag: 'Fix',
      },
      {
        title: 'Cluster Management',
        description: 'Details, scaling, execution mode, and reload use the selected server, including when local and remote processes share a PM2 ID.',
        icon: CpuChipIcon,
        color: 'text-[#22c55e]',
        tag: 'Fix',
      },
    ],
  },
  {
    version: '1.13.0',
    date: 'October 2026',
    headline: 'Saved AI Conversations & TSLN',
    changes: [
      {
        title: 'Persistent AI Conversations',
        description:
          'Investigate logs in a right sidebar with separate Markdown chats, suggested follow-up questions, and SQLite history that can be reopened later.',
        icon: SparklesIcon,
        color: 'text-[#a78bfa]',
        tag: 'New',
      },
      {
        title: 'Local and Cloud Model Selection',
        description:
          'Select Ollama local or cloud models and optional models for installed CLI providers, with explicit consent before cloud analysis.',
        icon: CpuChipIcon,
        color: 'text-[#22c55e]',
        tag: 'Improved',
      },
      {
        title: 'TSLN Log Evidence',
        description:
          'Reduce repeated prompt fields with a reversible TSLN-based profile. Every prepared evidence row stays intact, and JSON is kept when it is smaller.',
        icon: DocumentMagnifyingGlassIcon,
        color: 'text-[#22d3ee]',
        tag: 'New',
      },
      {
        title: 'Cached Provider Discovery',
        description:
          'Installed providers are scanned once by the backend. Refresh providers manually after installing a tool or adding a model.',
        icon: ClockIcon,
        color: 'text-[#f59e0b]',
        tag: 'Improved',
      },
      {
        title: 'Sidebar Server Connections',
        description:
          'Connect disconnected servers from the process sidebar and see their processes immediately. Repeated outage notifications no longer stack.',
        icon: SignalIcon,
        color: 'text-[#22d3ee]',
        tag: 'Fix',
      },
      {
        title: 'TSLN Guide and Research Paper',
        description:
          'Open Help for the rendered implementation guide and TSLN paper, with documentation hosted at ezpm2gui.chandanbhagat.com.np.',
        icon: PlayCircleIcon,
        color: 'text-[#a78bfa]',
        tag: 'New',
      },
    ],
  },
  {
    version: '1.12.0',
    date: 'October 2026',
    headline: 'AI Log Analysis & Demo Library',
    changes: [
      {
        title: 'Installed CLI Log Analysis',
        description:
          'Analyze application logs with installed Claude, Codex, Cursor, or GitHub Copilot CLIs, reusing their existing sign-in.',
        icon: SparklesIcon,
        color: 'text-[#a78bfa]',
        tag: 'New',
      },
      {
        title: 'Review Redacted Snapshots',
        description:
          'Preview a bounded snapshot of raw stdout and stderr logs with detected secrets redacted before requesting an analysis.',
        icon: DocumentMagnifyingGlassIcon,
        color: 'text-[#22d3ee]',
        tag: 'New',
      },
      {
        title: 'Local Ollama Models',
        description:
          'Run analysis through the installed Ollama CLI using a downloaded local model.',
        icon: CpuChipIcon,
        color: 'text-[#22c55e]',
        tag: 'New',
      },
      {
        title: 'Explicit Cloud Consent',
        description:
          'Cloud-backed CLI providers require your consent before sending the reviewed log snapshot for analysis.',
        icon: ShieldCheckIcon,
        color: 'text-[#f59e0b]',
        tag: 'New',
      },
      {
        title: 'Help & Demo Videos',
        description:
          'The new Help page brings together the application walkthrough and AI log analysis demo, with YouTube playback inside the app.',
        icon: PlayCircleIcon,
        color: 'text-[#a78bfa]',
        tag: 'New',
      },
    ],
  },
  {
    version: '1.11.4',
    date: 'June 2026',
    headline: 'Live Metrics & Remote Monitoring',
    changes: [
      {
        title: 'Live Metrics Page',
        description:
          'Per-process rolling 1-hour CPU and memory sparklines, updated every 3 seconds from the Metrics page.',
        icon: SignalIcon,
        color: 'text-[#a78bfa]',
        tag: 'New',
      },
      {
        title: 'Metrics History',
        description:
          'Remote process metrics are recorded to local SQLite history so CPU and memory trends can be reviewed over time.',
        icon: ChartBarIcon,
        color: 'text-[#22d3ee]',
        tag: 'New',
      },
      {
        title: 'Inline Sparklines',
        description:
          'Rows in the Metrics table include compact CPU and memory micro-graphs for quick scanning without opening another view.',
        icon: CpuChipIcon,
        color: 'text-[#22c55e]',
        tag: 'Improved',
      },
      {
        title: 'Background Metrics Poller',
        description:
          'The server samples connected remote servers every 30 seconds, even when you are working on a different page.',
        icon: ClockIcon,
        color: 'text-[#f59e0b]',
        tag: 'Improved',
      },
      {
        title: '30-Day Retention',
        description:
          'Historical metrics are automatically purged after 30 days, with downsampling when large result sets are requested.',
        icon: CircleStackIcon,
        color: 'text-[#a78bfa]',
        tag: 'Improved',
      },
      {
        title: 'Theme Polish',
        description:
          'Light mode and accent colors now apply across more of the app shell and settings-driven UI surfaces.',
        icon: SparklesIcon,
        color: 'text-[#22d3ee]',
        tag: 'Fix',
      },
    ],
  },
];

// @group Helpers : Tag badge styles
const TAG_STYLES: Record<ChangeItem['tag'], string> = {
  New:      'text-[9px] font-mono text-[#22c55e] border border-[#22c55e]/30 bg-[#022c00] px-1.5 py-0.5 rounded-sm',
  Improved: 'text-[9px] font-mono text-[#22d3ee] border border-[#22d3ee]/30 bg-[#001a1f] px-1.5 py-0.5 rounded-sm',
  Fix:      'text-[9px] font-mono text-[#f59e0b] border border-[#f59e0b]/30 bg-[#1a0e00] px-1.5 py-0.5 rounded-sm',
};

// @group Component : What's New changelog page
const WhatsNew: React.FC = () => {
  const { t } = useTranslation();
  const pythonDeployTitle = t('whatsNew.pythonDeployTitle');
  const currentRelease: Release = {
    version: APP_RELEASE_VERSION,
    date: APP_RELEASE_DATE,
    headline: pythonDeployTitle,
    changes: [{
      title: pythonDeployTitle,
      description: t('whatsNew.pythonDeployDesc'),
      icon: CommandLineIcon,
      color: 'text-[#22d3ee]',
      tag: 'Fix',
    }],
  };
  return (
    <div className="max-w-3xl mx-auto px-4 py-6">

      {/* ── Page header ── */}
      <div className="mb-8">
        <p className="text-[9px] uppercase tracking-[0.2em] text-[#555] mb-1">▸ WHAT'S NEW</p>
        <p className="text-[10px] font-mono text-[#555]">
          {t('whatsNew.pageSubtitle')}
        </p>
      </div>

      {/* ── Releases ── */}
      {[currentRelease, ...PREVIOUS_RELEASES].map((release) => (
        <div key={release.version} className="mb-10">

          {/* Version header */}
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-[9px] font-bold px-2 py-0.5 border border-[#a78bfa]/30 text-[#a78bfa] bg-[#16003a] rounded-sm">
              v{release.version}
            </span>
            <span className="text-[11px] font-mono font-bold text-[#888] uppercase tracking-[0.1em]">
              {release.headline}
            </span>
            <span className="ml-auto text-[10px] font-mono text-[#444]">
              {release.date}
            </span>
          </div>

          {/* Divider */}
          <div className="h-px bg-[#1e1e1e] mb-4" />

          {/* Change cards grid */}
          <div className="grid gap-3 sm:grid-cols-2">
            {release.changes.map((change) => {
              const Icon = change.icon;
              return (
                <div
                  key={change.title}
                  className="border border-[#1e1e1e] bg-[#111] rounded-sm p-3
                             hover:border-[#333] transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 shrink-0 w-7 h-7 flex items-center justify-center bg-[#1a1a1a] rounded-sm">
                      <Icon className={`h-3.5 w-3.5 ${change.color}`} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[11px] font-mono font-semibold text-[#e8e8e8]">
                          {change.title}
                        </span>
                        <span className={`shrink-0 ${TAG_STYLES[change.tag]}`}>
                          {change.tag}
                        </span>
                      </div>
                      <p className="text-[10px] font-mono text-[#555] leading-relaxed mt-0.5">
                        {change.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* ── Footer CTA ── */}
      <div className="mt-6 border border-[#1e1e1e] bg-[#0d0d0d] rounded-sm p-4 flex items-center justify-between">
        <div>
          <p className="text-[11px] font-mono font-bold text-[#e8e8e8] mb-0.5">
            {t('whatsNew.configureSecurity')}
          </p>
          <p className="text-[10px] font-mono text-[#555]">
            {t('whatsNew.configureSecurityDesc')}
          </p>
        </div>
        <Link
          to="/settings"
          className="flex items-center gap-1.5 bg-[#e8e8e8] text-[#0a0a0a] font-mono text-xs font-semibold px-3 py-1.5 rounded-sm
                     hover:bg-[#ccc] transition-colors"
        >
          {t('whatsNew.openSettings')}
          <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5" />
        </Link>
      </div>

    </div>
  );
};

export default WhatsNew;
