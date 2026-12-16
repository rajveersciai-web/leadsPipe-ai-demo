import React, { useState } from 'react';
import { TrendingUp, DollarSign, Zap } from 'lucide-react';

interface AnalyticsChartsProps {
  queryTopic?: string;
}

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({ queryTopic }) => {
  // Simulator state for Interactive EPC Tender Win-Rate & Cost-Per-Lead Simulator
  const [activeTenders, setActiveTenders] = useState<number>(24);
  const [avgEpcContractM, setAvgEpcContractM] = useState<number>(45); // $10M to $250M
  const [manualBidCostK, setManualBidCostK] = useState<number>(45); // $15k to $120k
  const [aiPreTenderLiftPct, setAiPreTenderLiftPct] = useState<number>(35); // 10% to 75%

  // Calculations for Simulator
  const totalPipelineValue_M = activeTenders * avgEpcContractM;
  const projectedPipelineWon_M = totalPipelineValue_M * (aiPreTenderLiftPct / 100);
  const manualTotalCost_k = activeTenders * manualBidCostK;
  const aiTotalCost_k = manualTotalCost_k * 0.18; // 82% cost reduction via AI automation
  const bidPrepCostSavings_k = manualTotalCost_k - aiTotalCost_k;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%', marginTop: '1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '-0.5rem' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <TrendingUp size={22} color="#22d3ee" /> LeadsPipe Enterprise ARR, Competitive Matrix & EPC Simulator
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Interactive EPC tender win-rate simulator, token cost-per-lead optimization, and market benchmarking against Deltek GovWin, Dodge, and Apollo.io.
          {queryTopic ? <span style={{ display: 'block', marginTop: '0.3rem', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#22d3ee' }}>Active Intent Focus: "{queryTopic}"</span> : null}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        
        {/* Chart 1: LeadsPipe ARR Growth Trajectory ($1.2M in 2026 → $42.5M by 2031) */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <TrendingUp size={16} color="#c084fc" /> LeadsPipe ARR Growth Trajectory ($1.2M → $42.5M)
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(192, 132, 252, 0.1)', color: '#c084fc', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              64.2% CAGR
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Projected platform ARR scaling from $1.2M in 2026 to $42.5M by 2031 across global enterprise EPC contractors and infrastructure firms.
          </p>
          
          <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '10px', padding: '1rem 0 0 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            {[
              { year: '2026', arr: 1.2 },
              { year: '2027', arr: 3.8 },
              { year: '2028', arr: 9.4 },
              { year: '2029', arr: 18.5 },
              { year: '2030', arr: 29.8 },
              { year: '2031', arr: 42.5 },
            ].map((d, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: '6px' }}>
                <div style={{ width: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', height: '140px' }}>
                  <div
                    title={`ARR: $${d.arr}M`}
                    style={{
                      width: '22px',
                      height: `${(d.arr / 45) * 100}%`,
                      background: 'linear-gradient(180deg, #c084fc, #7e22ce)',
                      borderRadius: '6px 6px 0 0',
                    }}
                  />
                </div>
                <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>{d.year}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#c084fc' }}>
            <span>● LeadsPipe Projected ARR ($M)</span>
          </div>
        </div>

        {/* Chart 2: Latency & Token Cost Bar Chart vs Legacy Databases (Deltek GovWin, Dodge) & Generic B2B Tools (Apollo.io) */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Zap size={16} color="#22d3ee" /> Latency & Token Cost vs Legacy Platforms
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(34, 211, 238, 0.1)', color: '#22d3ee', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              Performance Benchmarks
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Comparing LeadsPipe's 14ms cached signal-to-proposal latency and low token cost-per-lead against legacy databases and B2B tools.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '0.5rem' }}>
            {[
              { name: 'LeadsPipe (14ms cached / $0.002 lead)', latencyMs: 14, color: '#22d3ee' },
              { name: 'Apollo.io (310ms / $0.045 lead)', latencyMs: 310, color: '#34d399' },
              { name: 'Deltek GovWin (850ms / manual)', latencyMs: 850, color: '#fbbf24' },
              { name: 'Dodge Construction (1,200ms / batch)', latencyMs: 1200, color: '#c084fc' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ fontWeight: 600, color: '#fff' }}>{item.name}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: item.color, fontWeight: 700 }}>
                    {item.latencyMs}ms lookup
                  </span>
                </div>
                <div style={{ width: '100%', height: '10px', background: 'rgba(255,255,255,0.06)', borderRadius: '5px', overflow: 'hidden' }}>
                  <div style={{ width: `${Math.min(100, (item.latencyMs / 1250) * 100)}%`, height: '100%', background: item.color, borderRadius: '5px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 3: Interactive EPC Tender Win-Rate & Cost-Per-Lead Simulator */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px', gridColumn: 'span 1' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <DollarSign size={16} color="#fbbf24" /> Interactive EPC Tender Win-Rate & Cost Simulator
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(251, 191, 36, 0.1)', color: '#fbbf24', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              ROI Model
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Adjust active quarterly tenders, EPC contract value, manual bid prep cost, and AI pre-tender lift to model pipeline won and cost savings.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', background: 'rgba(10,11,16,0.5)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Active Quarterly Tenders</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#22d3ee' }}>{activeTenders} tenders</span>
              </div>
              <input
                type="range"
                min="5"
                max="60"
                step="1"
                value={activeTenders}
                onChange={(e) => setActiveTenders(parseInt(e.target.value))}
                style={{ accentColor: '#22d3ee' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Average EPC Contract Value ($M)</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#c084fc' }}>${avgEpcContractM}M</span>
              </div>
              <input
                type="range"
                min="10"
                max="250"
                step="5"
                value={avgEpcContractM}
                onChange={(e) => setAvgEpcContractM(parseInt(e.target.value))}
                style={{ accentColor: '#c084fc' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Manual Bid Prep Cost ($k)</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#34d399' }}>${manualBidCostK}k / tender</span>
              </div>
              <input
                type="range"
                min="15"
                max="120"
                step="5"
                value={manualBidCostK}
                onChange={(e) => setManualBidCostK(parseInt(e.target.value))}
                style={{ accentColor: '#34d399' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>AI Pre-Tender Lift (%)</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#fbbf24' }}>{aiPreTenderLiftPct}% win lift</span>
              </div>
              <input
                type="range"
                min="10"
                max="75"
                step="5"
                value={aiPreTenderLiftPct}
                onChange={(e) => setAiPreTenderLiftPct(parseInt(e.target.value))}
                style={{ accentColor: '#fbbf24' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', textAlign: 'center' }}>
            <div style={{ background: 'rgba(34, 211, 238, 0.08)', border: '1px solid rgba(34, 211, 238, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>PROJECTED PIPELINE WON</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#22d3ee', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>${projectedPipelineWon_M.toFixed(1)}M</div>
            </div>
            <div style={{ background: 'rgba(52, 211, 153, 0.08)', border: '1px solid rgba(52, 211, 153, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>BID-PREP COST SAVINGS</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#34d399', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>${bidPrepCostSavings_k.toFixed(0)}k</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AnalyticsCharts;
