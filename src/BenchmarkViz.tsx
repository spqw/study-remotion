import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

const BAR_DATA = [
  { label: 'Parquet', clientMs: 1125, serverMs: 744, bytes: 2483339, color: '#51cf66' },
  { label: 'JSON', clientMs: 1076, serverMs: 793, bytes: 4744679, color: '#ff6b6b' },
];

const AnimatedNumber: React.FC<{ value: number; suffix?: string; delay: number }> = ({ value, suffix = '', delay }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame - delay, [0, 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <>{Math.round(value * progress)}{suffix}</>;
};

const Bar: React.FC<{ width: number; maxWidth: number; color: string; delay: number }> = ({ width, maxWidth, color, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({ frame: frame - delay, fps, config: { damping: 15, stiffness: 60 }, durationInFrames: 50 });
  const pct = (width / maxWidth) * 100;
  return (
    <div style={{
      height: 40, borderRadius: 8, background: color,
      width: `${pct * Math.min(scale, 1)}%`, opacity: 0.9,
      transition: 'none',
    }} />
  );
};

export const BenchmarkViz: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleScale = spring({ frame, fps, config: { damping: 15, stiffness: 60 }, durationInFrames: 40 });
  const fadeIn = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const savingsPct = ((4744679 - 2483339) / 4744679 * 100).toFixed(0);

  return (
    <AbsoluteFill style={{
      background: 'linear-gradient(135deg, #0a0a1a 0%, #1a0a2e 50%, #0a1628 100%)',
      fontFamily: 'SF Pro Display, Helvetica Neue, Arial, sans-serif',
      padding: '80px 120px', color: '#fff', opacity: fadeIn,
    }}>
      <div style={{ transform: `scale(${Math.min(titleScale, 1)})`, marginBottom: 50 }}>
        <h1 style={{ fontSize: 52, fontWeight: 800, margin: 0, letterSpacing: -1 }}>
          DuckDB-S3 Benchmark
        </h1>
        <p style={{ fontSize: 28, color: '#00d4ff', margin: '10px 0 0', fontWeight: 300 }}>
          JSON vs Parquet | LocalStack S3 | 30-day query window
        </p>
      </div>

      {/* Server Query Time */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ fontSize: 22, color: 'rgba(255,255,255,0.5)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 3 }}>
          Server Query Time (ms)
        </div>
        {BAR_DATA.map((d, i) => (
          <div key={d.label} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
            <div style={{ width: 80, fontSize: 20, fontWeight: 600, color: d.color }}>{d.label}</div>
            <div style={{ flex: 1 }}><Bar width={d.serverMs} maxWidth={800} color={d.color} delay={30 + i * 15} /></div>
            <div style={{ width: 100, fontSize: 24, fontWeight: 700, textAlign: 'right' }}>
              <AnimatedNumber value={d.serverMs} suffix="ms" delay={30 + i * 15} />
            </div>
          </div>
        ))}
      </div>

      {/* Storage Size */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ fontSize: 22, color: 'rgba(255,255,255,0.5)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 3 }}>
          Storage Size (MB)
        </div>
        {BAR_DATA.map((d, i) => (
          <div key={d.label} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
            <div style={{ width: 80, fontSize: 20, fontWeight: 600, color: d.color }}>{d.label}</div>
            <div style={{ flex: 1 }}><Bar width={d.bytes} maxWidth={5000000} color={d.color} delay={80 + i * 15} /></div>
            <div style={{ width: 120, fontSize: 24, fontWeight: 700, textAlign: 'right' }}>
              <AnimatedNumber value={Math.round(d.bytes / 1024 / 1024 * 10) / 10} suffix=" MB" delay={80 + i * 15} />
            </div>
          </div>
        ))}
      </div>

      {/* Verdict */}
      <div style={{
        opacity: interpolate(frame, [130, 160], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        background: 'rgba(81, 207, 102, 0.1)', borderRadius: 16, padding: '24px 32px',
        borderLeft: '4px solid #51cf66', marginTop: 20,
      }}>
        <div style={{ fontSize: 32, fontWeight: 700 }}>
          Parquet saves <span style={{ color: '#51cf66' }}>{savingsPct}%</span> storage with comparable query speed
        </div>
        <div style={{ fontSize: 20, color: 'rgba(255,255,255,0.5)', marginTop: 8 }}>
          30 objects queried from S3 via DuckDB httpfs extension
        </div>
      </div>
    </AbsoluteFill>
  );
};
