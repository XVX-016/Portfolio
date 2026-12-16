import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from "recharts";

const CHART_TOOLTIP_STYLE = {
  backgroundColor: "#121212",
  border: "1px solid rgba(255,255,255,0.14)",
  borderRadius: "6px",
  color: "#e5e5e5",
  fontSize: "12px",
  fontFamily: "JetBrains Mono, monospace",
};

export const ArchitectureDiagram: React.FC = () => {
  return (
    <div className="my-8 rounded-lg border border-border/40 bg-[#0d0d0d] p-4 md:p-6 overflow-x-auto">
      <div className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground mb-4">
        System Architecture — Simulation, Training, Export &amp; Serving
      </div>
      <svg
        viewBox="0 0 880 340"
        className="w-full min-w-[680px] h-auto"
        role="img"
        aria-label="System architecture diagram showing Gymnasium environment, Stable-Baselines3 agents, autoscaler baselines, NumPy export, FastAPI on Render, and Next.js on Vercel"
      >
        <defs>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#737373" />
          </marker>
        </defs>

        {/* Gymnasium Environment */}
        <rect x="20" y="30" width="210" height="130" rx="6" fill="#161616" stroke="#333333" strokeWidth="1.5" />
        <text x="35" y="54" fill="#a3a3a3" fontSize="10" fontFamily="JetBrains Mono, monospace">SIMULATION CORE</text>
        <text x="35" y="74" fill="#f5f5f5" fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif">Custom Gymnasium Env</text>
        <text x="35" y="96" fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">• 500-step episodes (60s/step)</text>
        <text x="35" y="114" fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">• 5 norm. obs, 3 discrete acts</text>
        <text x="35" y="132" fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">• 2-step VM startup delay</text>
        <text x="35" y="150" fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">• 1–20 VMs (50 req/step/VM)</text>

        {/* Agents & Baselines */}
        <rect x="20" y="195" width="210" height="120" rx="6" fill="#161616" stroke="#333333" strokeWidth="1.5" />
        <text x="35" y="219" fill="#a3a3a3" fontSize="10" fontFamily="JetBrains Mono, monospace">POLICIES</text>
        <text x="35" y="239" fill="#f5f5f5" fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif">RL &amp; Classical Baselines</text>
        <text x="35" y="261" fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">• SB3 DQN &amp; PPO (MLP)</text>
        <text x="35" y="279" fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">• 6 re-implemented baselines</text>
        <text x="35" y="297" fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">• 2-stage tuning (seeds 0–29)</text>

        {/* Bidirectional arrow between Env and Policies */}
        <line x1="125" y1="160" x2="125" y2="195" stroke="#737373" strokeWidth="1.5" markerEnd="url(#arrow)" />

        {/* Evaluation & Export */}
        <rect x="300" y="110" width="220" height="130" rx="6" fill="#161616" stroke="#404040" strokeWidth="1.5" />
        <text x="315" y="134" fill="#a3a3a3" fontSize="10" fontFamily="JetBrains Mono, monospace">ARTIFACTS &amp; EXPORT</text>
        <text x="315" y="154" fill="#f5f5f5" fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif">NumPy &amp; Result Logs</text>
        <text x="315" y="176" fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">• Held-out seeds 100–104</text>
        <text x="315" y="194" fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">• Exported NumPy policies</text>
        <text x="315" y="212" fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">• 2,000/2,000 obs parity</text>
        <text x="315" y="230" fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">• Azure &amp; NASA trace logs</text>

        <line x1="230" y1="95" x2="300" y2="155" stroke="#737373" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <line x1="230" y1="255" x2="300" y2="195" stroke="#737373" strokeWidth="1.5" markerEnd="url(#arrow)" />

        {/* FastAPI Backend */}
        <rect x="590" y="45" width="265" height="105" rx="6" fill="#161616" stroke="#3b82f6" strokeOpacity="0.5" strokeWidth="1.5" />
        <text x="605" y="69" fill="#60a5fa" fontSize="10" fontFamily="JetBrains Mono, monospace">BACKEND (RENDER)</text>
        <text x="605" y="89" fill="#f5f5f5" fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif">FastAPI Inference Service</text>
        <text x="605" y="111" fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">• Runs exported NumPy policies</text>
        <text x="605" y="129" fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">• Episode metrics match to 1e-6</text>

        {/* Next.js Frontend */}
        <rect x="590" y="195" width="265" height="105" rx="6" fill="#161616" stroke="#10b981" strokeOpacity="0.5" strokeWidth="1.5" />
        <text x="605" y="219" fill="#34d399" fontSize="10" fontFamily="JetBrains Mono, monospace">FRONTEND (VERCEL)</text>
        <text x="605" y="239" fill="#f5f5f5" fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif">Next.js Interactive Demo</text>
        <text x="605" y="261" fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">• Simulator, Replay, Evidence</text>
        <text x="605" y="279" fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">• Limitations &amp; exported tables</text>

        <line x1="520" y1="150" x2="590" y2="105" stroke="#737373" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <line x1="520" y1="195" x2="590" y2="245" stroke="#737373" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <line x1="722" y1="150" x2="722" y2="195" stroke="#737373" strokeWidth="1.5" markerEnd="url(#arrow)" />
      </svg>
    </div>
  );
};

const IN_DIST_DATA = [
  { name: "Threshold (def)", avgVMs: 5.76, slaPct: 14.44 },
  { name: "Threshold (tuned)", avgVMs: 7.28, slaPct: 2.76 },
  { name: "DQN", avgVMs: 6.98, slaPct: 0.86 },
  { name: "PPO", avgVMs: 6.27, slaPct: 0.66 },
  { name: "PPO (stable)", avgVMs: 7.04, slaPct: 0.33 },
];

export const InDistributionChart: React.FC = () => {
  return (
    <div className="my-6 rounded-lg border border-border/40 bg-[#0d0d0d] p-4 md:p-6">
      <div className="mb-1 text-sm font-semibold text-foreground">
        In-Distribution Performance: Average VMs vs. SLA Violation Rate (%)
      </div>
      <p className="mb-4 text-xs font-mono text-muted-foreground">
        Training workload (5 training seeds, evaluation seeds 100–104). Target SLA limit: 5%.
      </p>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={IN_DIST_DATA} margin={{ top: 10, right: 16, left: 0, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
            <XAxis dataKey="name" stroke="#a3a3a3" fontSize={11} tickLine={false} />
            <YAxis stroke="#a3a3a3" fontSize={11} tickLine={false} />
            <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
            <Legend wrapperStyle={{ fontSize: "12px", fontFamily: "JetBrains Mono, monospace" }} />
            <ReferenceLine y={5} stroke="#ef4444" strokeDasharray="4 4" label={{ value: "5% SLA Limit", fill: "#ef4444", fontSize: 10, position: "insideTopRight" }} />
            <Bar dataKey="avgVMs" name="Avg Cost (VMs)" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="slaPct" name="SLA Violation (%)" fill="#f59e0b" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const SAFETY_STABILITY_DATA = [
  { name: "PPO (Standard)", slaPct: 0.66, avgVMs: 6.27, actionsPerEp: 418.6 },
  { name: "PPO (No Safety)", slaPct: 5.17, avgVMs: 5.20, actionsPerEp: 382.3 },
  { name: "PPO (Stable)", slaPct: 0.33, avgVMs: 7.04, actionsPerEp: 39.4 },
];

export const SafetyAndStabilityChart: React.FC = () => {
  return (
    <div className="my-6 rounded-lg border border-border/40 bg-[#0d0d0d] p-4 md:p-6">
      <div className="mb-1 text-sm font-semibold text-foreground">
        Safety &amp; Stability Ablations (PPO): Scaling Actions vs. SLA &amp; Cost
      </div>
      <p className="mb-4 text-xs font-mono text-muted-foreground">
        Removing the SLA penalty violates the 5% limit (5.17%); adding the stability penalty cuts actions from 418.6 to 39.4.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="h-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={SAFETY_STABILITY_DATA} margin={{ top: 10, right: 12, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
              <XAxis dataKey="name" stroke="#a3a3a3" fontSize={11} tickLine={false} />
              <YAxis stroke="#a3a3a3" fontSize={11} tickLine={false} />
              <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: "11px", fontFamily: "JetBrains Mono, monospace" }} />
              <ReferenceLine y={5} stroke="#ef4444" strokeDasharray="4 4" />
              <Bar dataKey="slaPct" name="SLA Violation (%)" fill="#ef4444" radius={[4, 4, 0, 0]} />
              <Bar dataKey="avgVMs" name="Avg Cost (VMs)" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="h-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={SAFETY_STABILITY_DATA} margin={{ top: 10, right: 12, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
              <XAxis dataKey="name" stroke="#a3a3a3" fontSize={11} tickLine={false} />
              <YAxis stroke="#a3a3a3" fontSize={11} tickLine={false} />
              <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: "11px", fontFamily: "JetBrains Mono, monospace" }} />
              <Bar dataKey="actionsPerEp" name="Scaling Actions / Episode" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const GENERALISATION_DATA = [
  { name: "Fixed PPO (300k)", unseenSla: 13.27 },
  { name: "Stable PPO (100k)", unseenSla: 10.17 },
  { name: "Randomised (base)", unseenSla: 3.81 },
  { name: "Randomised (plus)", unseenSla: 2.49 },
  { name: "Randomised (no_time)", unseenSla: 1.82 },
];

export const GeneralisationChart: React.FC = () => {
  return (
    <div className="my-6 rounded-lg border border-border/40 bg-[#0d0d0d] p-4 md:p-6">
      <div className="mb-1 text-sm font-semibold text-foreground">
        Unseen Workload Generalisation: SLA Violation Rate (%)
      </div>
      <p className="mb-4 text-xs font-mono text-muted-foreground">
        Matched-compute control (300k steps on fixed workload) fails at 13.27% (0/5 seeds &lt; 5%); randomised training brings all variants under 5%.
      </p>
      <div className="h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={GENERALISATION_DATA} margin={{ top: 10, right: 16, left: 0, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
            <XAxis dataKey="name" stroke="#a3a3a3" fontSize={11} tickLine={false} />
            <YAxis stroke="#a3a3a3" fontSize={11} tickLine={false} unit="%" />
            <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
            <ReferenceLine y={5} stroke="#ef4444" strokeDasharray="4 4" label={{ value: "5% SLA Limit", fill: "#ef4444", fontSize: 10, position: "insideTopRight" }} />
            <Bar dataKey="unseenSla" name="Unseen SLA Violation (%)" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
