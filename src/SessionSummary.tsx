import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate, Sequence } from 'remotion';

const ACHIEVEMENTS = [
  { icon: '📊', label: '200+ Repos Analyzed', detail: 'Full catalog with rankings' },
  { icon: '🎬', label: '4 Videos Rendered', detail: 'Remotion React → MP4 pipeline' },
  { icon: '🦆', label: 'DuckDB Benchmarks', detail: 'Parquet 48% smaller than JSON' },
  { icon: '🤖', label: 'Multi-Agent System', detail: 'Tool-orchestrator validated' },
  { icon: '🔌', label: '2 MCP Servers Built', detail: 'TeamCity + Swift-LSP' },
  { icon: '📚', label: '5 Libraries Compiled', detail: 'Copilot, Confluence, Jira, Slack' },
  { icon: '🗜️', label: 'Compression Classifier', detail: 'Fixed zstd→deflate algorithm' },
  { icon: '🔍', label: '20+ Deep Dives', detail: 'Parallel agent exploration' },
];

const STATS = [
  { value: '200+', label: 'Repos' },
  { value: '16', label: 'CPU Cores' },
  { value: '20+', label: 'Agents' },
  { value: '3h', label: 'Runtime' },
];

const AchievementRow: React.FC<{ item: typeof ACHIEVEMENTS[0]; index: number }> = ({ item, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const delay = 60 + index * 20;
  const slideIn = spring({ frame: frame - delay, fps, config: { damping: 15, stiffness: 80 }, durationInFrames: 30 });
  const opacity = interpolate(frame - delay, [0, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 16, marginBottom: 8,
      transform: `translateX(${(1 - Math.min(slideIn, 1)) * 100}px)`,
      opacity: Math.min(opacity, 1),
    }}>
      <div style={{ fontSize: 28, width: 40 }}>{item.icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 22, fontWeight: 700, color: '#fff' }}>{item.label}</div>
        <div style={{ fontSize: 16, color: 'rgba(255,255,255,0.5)' }}>{item.detail}</div>
      </div>
    </div>
  );
};

export const SessionSummary: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({ frame, fps, config: { damping: 12, stiffness: 60 }, durationInFrames: 40 });
  const fadeIn = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const statsReveal = interpolate(frame, [30, 55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const outroOpacity = interpolate(frame, [300, 330], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{
      background: 'linear-gradient(135deg, #0a0a1a 0%, #1a0a2e 50%, #0a1628 100%)',
      fontFamily: 'SF Pro Display, Helvetica Neue, Arial, sans-serif',
      padding: '60px 100px', color: '#fff', opacity: fadeIn,
    }}>
      {/* Title */}
      <div style={{ transform: `scale(${Math.min(titleScale, 1)})`, marginBottom: 30 }}>
        <h1 style={{ fontSize: 48, fontWeight: 800, margin: 0, letterSpacing: -1 }}>
          Session Report
        </h1>
        <p style={{ fontSize: 24, color: '#00d4ff', margin: '8px 0 0', fontWeight: 300 }}>
          Claude Opus 4.6 — Massively Parallel Repo Exploration
        </p>
      </div>

      {/* Stats bar */}
      <div style={{
        display: 'flex', gap: 32, marginBottom: 30, opacity: statsReveal,
        transform: `translateY(${(1 - statsReveal) * 20}px)`,
      }}>
        {STATS.map((s) => (
          <div key={s.label} style={{
            background: 'rgba(0, 212, 255, 0.1)', borderRadius: 12, padding: '12px 24px',
            border: '1px solid rgba(0, 212, 255, 0.2)', textAlign: 'center', flex: 1,
          }}>
            <div style={{ fontSize: 36, fontWeight: 800, color: '#00d4ff' }}>{s.value}</div>
            <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Achievements */}
      <div style={{ display: 'flex', gap: 40 }}>
        <div style={{ flex: 1 }}>
          {ACHIEVEMENTS.slice(0, 4).map((a, i) => (
            <AchievementRow key={a.label} item={a} index={i} />
          ))}
        </div>
        <div style={{ flex: 1 }}>
          {ACHIEVEMENTS.slice(4).map((a, i) => (
            <AchievementRow key={a.label} item={a} index={i + 4} />
          ))}
        </div>
      </div>

      {/* Outro */}
      <div style={{
        position: 'absolute', bottom: 60, left: 100, right: 100,
        opacity: outroOpacity,
        background: 'rgba(81, 207, 102, 0.08)', borderRadius: 16, padding: '20px 32px',
        borderLeft: '4px solid #51cf66',
      }}>
        <div style={{ fontSize: 24, fontWeight: 700 }}>
          All experiments completed autonomously with <span style={{ color: '#00d4ff' }}>20+ parallel agents</span>
        </div>
        <div style={{ fontSize: 16, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>
          Built with Remotion · React → Video · Programmatic rendering
        </div>
      </div>
    </AbsoluteFill>
  );
};
