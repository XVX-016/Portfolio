import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Lenis from "lenis";
import { ArrowLeft, ExternalLink, Github, AlertTriangle, Info } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlinkText from "@/components/BlinkText";
import {
  ArchitectureDiagram,
  InDistributionChart,
  SafetyAndStabilityChart,
  GeneralisationChart,
} from "@/components/research/AutoscalingCharts";

const TOC_ITEMS = [
  { id: "introduction", label: "1. Introduction" },
  { id: "architecture", label: "2. System Architecture" },
  { id: "environment", label: "3. Simulation Environment" },
  { id: "agents-baselines", label: "4. Agents & Baselines" },
  { id: "results", label: "5. Experimental Results" },
  { id: "failure-analysis", label: "6. Failure Analysis & Lessons" },
  { id: "limitations", label: "7. Limitations" },
  { id: "future-work", label: "8. Future Work" },
  { id: "conclusion", label: "9. Conclusion" },
  { id: "reproducibility", label: "10. Reproducibility" },
];

const TECH_TAGS = [
  "Reinforcement Learning",
  "PPO / DQN",
  "Stable-Baselines3",
  "Gymnasium",
  "FastAPI",
  "Next.js",
  "Cloud Autoscaling",
];

const AdaptiveAutoscalingResearchPage: React.FC = () => {
  useEffect(() => {
    document.title =
      "Safe Multi-Objective Reinforcement Learning for Adaptive Cloud Autoscaling | Tanmmay Kanhaiya";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "A controlled simulation study comparing DQN and PPO reinforcement learning agents against six tuned autoscaler-style baselines for adaptive cloud autoscaling."
      );
    }

    window.scrollTo(0, 0);
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      <div>
        <Navbar />

        <main className="py-10 md:py-16 px-6 md:px-16 max-w-[1240px] mx-auto w-full">
          {/* Back link */}
          <div className="mb-8">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Writing
            </Link>
          </div>

          {/* Hero Section */}
          <header className="border-b border-border/20 pb-10 mb-12">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-widest rounded bg-secondary text-foreground border border-border/40">
                Research Case Study
              </span>
              <span className="px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-widest rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
                Draft Study · 5 Training Seeds
              </span>
            </div>

            <BlinkText
              as="h1"
              text="Safe Multi-Objective Reinforcement Learning for Adaptive Cloud Autoscaling"
              className="text-3xl md:text-5xl font-bold tracking-tight text-foreground leading-[1.12] mb-4"
              charDelay={12}
            />

            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed mb-6">
              A controlled simulation study comparing reinforcement learning agents against tuned
              autoscaler-style baselines.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-muted-foreground mb-6">
              <span>
                Author: <strong className="text-foreground">Tanmmay Kanhaiya</strong>
              </span>
              <span>VIT-AP University</span>
            </div>

            <div className="flex flex-wrap gap-3 mb-6">
              <a
                href="https://adaptive-cloud-autoscaling-583b3krsk-tanmmays-projects.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-foreground text-background text-xs font-mono font-semibold hover:opacity-90 transition-opacity"
              >
                Live Interactive Demo
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://github.com/XVX-016/Adaptive-Cloud-Autoscaling"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-border/60 bg-secondary/40 text-foreground text-xs font-mono hover:bg-secondary transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                GitHub Repository
              </a>
            </div>

            <div className="flex flex-wrap gap-2">
              {TECH_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 text-[11px] font-mono text-muted-foreground bg-secondary/50 border border-border/30 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Draft Notice */}
            <div className="mt-8 rounded-lg border border-border/40 overflow-hidden text-xs md:text-sm">
              <div className="bg-amber-400 text-black px-4 py-2.5 font-medium flex items-center gap-2.5">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>
                  Draft Status: All results reported below come from 5 training seeds. The final
                  paper will re-run PPO variants with 10 seeds and add confidence intervals.
                </span>
              </div>
              <div className="bg-[#0d0d0d] px-4 py-3 text-muted-foreground flex items-start gap-2.5">
                <Info className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                <span>
                  Certain paper fields (numeric reward weights from{" "}
                  <code className="text-foreground">configs/config.yaml</code>, key hyperparameters,
                  and exact tuned predictive parameters) are marked as{" "}
                  <code className="text-foreground">[TODO]</code> in the source draft and are not
                  fabricated here.
                </span>
              </div>
            </div>
          </header>

          {/* Main Grid: Sticky TOC + Article Content */}
          <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 lg:gap-14 items-start">
            {/* Sticky Table of Contents */}
            <aside className="lg:sticky lg:top-24 border border-border/30 rounded-lg p-4 bg-[#0d0d0d]">
              <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-3">
                Table of Contents
              </div>
              <nav aria-label="Table of contents">
                <ul className="space-y-1.5 text-xs font-mono">
                  {TOC_ITEMS.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block py-1 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            {/* Article Body */}
            <article className="space-y-14 max-w-3xl text-[15px] md:text-base leading-relaxed text-foreground/90">
              {/* 1. Introduction */}
              <section id="introduction" className="scroll-mt-24 space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground border-b border-border/20 pb-2">
                  1. Introduction
                </h2>
                <p>
                  Cloud services must keep enough virtual machines (VMs) running to meet a latency
                  target without paying for idle capacity. Production autoscalers are mostly
                  rule-based: the Kubernetes Horizontal Pod Autoscaler (HPA) scales replicas to the
                  ratio of observed to target utilisation, and EC2 target-tracking policies adjust
                  capacity to hold a metric near a target.
                </p>
                <p>
                  These rules are simple and robust, but they react to the present only, need
                  per-service tuning, and balance cost, latency, and stability through hand-set
                  thresholds. Reinforcement learning (RL) can in principle learn this balance
                  directly from a reward signal. However, three issues make many RL autoscaling
                  results hard to trust:
                </p>
                <ul className="list-disc pl-6 space-y-1.5 text-muted-foreground">
                  <li>Comparisons are often made against weakly tuned baselines.</li>
                  <li>
                    A policy that minimises cost may do so by violating the SLA or by changing
                    capacity constantly (thrashing), which an operator would not accept.
                  </li>
                  <li>An agent trained on one traffic pattern may fail on another.</li>
                </ul>
                <div className="rounded-lg border border-border/40 bg-[#0d0d0d] p-4 space-y-2">
                  <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                    Research Questions
                  </div>
                  <ul className="space-y-1.5 text-sm">
                    <li>
                      <strong className="font-mono text-foreground">RQ1:</strong> Does RL beat
                      well-tuned autoscaler-style policies on cost and SLA in distribution?
                    </li>
                    <li>
                      <strong className="font-mono text-foreground">RQ2:</strong> What do an
                      explicit SLA penalty and a scaling-stability penalty change?
                    </li>
                    <li>
                      <strong className="font-mono text-foreground">RQ3:</strong> Does the
                      advantage survive a change of workload, and can training on randomised
                      workloads fix it?
                    </li>
                  </ul>
                </div>
              </section>

              {/* 2. System Architecture */}
              <section id="architecture" className="scroll-mt-24 space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground border-b border-border/20 pb-2">
                  2. System Architecture
                </h2>
                <p>
                  The system separates simulation and training from inference serving so that
                  deployed models match research evaluations exactly:
                </p>
                <ul className="list-disc pl-6 space-y-1.5 text-muted-foreground">
                  <li>
                    <strong className="text-foreground">Custom Gymnasium Environment:</strong>{" "}
                    Simulates horizontal scaling with 500-step episodes, VM startup delay, and
                    stochastic workloads.
                  </li>
                  <li>
                    <strong className="text-foreground">RL Agents &amp; Baselines:</strong> DQN and
                    PPO with MLP policies via Stable-Baselines3, alongside six re-implemented
                    autoscaler-style baselines.
                  </li>
                  <li>
                    <strong className="text-foreground">Exported Artifacts:</strong> Trained
                    policies are exported to NumPy. Exported actions match the original
                    Stable-Baselines3 models on 2,000 of 2,000 test observations.
                  </li>
                  <li>
                    <strong className="text-foreground">FastAPI Backend (Render):</strong> Exposes
                    the simulator and exported NumPy policies; episode metrics match the research
                    code to <code className="font-mono text-xs">1e-6</code>. (Note: the free
                    hosting tier sleeps when idle, so the first request can take up to a minute.)
                  </li>
                  <li>
                    <strong className="text-foreground">Next.js Frontend (Vercel):</strong>{" "}
                    Provides Simulator, Replay, Evidence, and Limitations pages, reading every
                    reported number directly from exported result files.
                  </li>
                </ul>
                <ArchitectureDiagram />
              </section>

              {/* 3. Designing the Simulation Environment */}
              <section id="environment" className="scroll-mt-24 space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground border-b border-border/20 pb-2">
                  3. Designing the Simulation Environment
                </h2>
                <p>
                  Each episode runs for <strong className="text-foreground">500 steps</strong>,
                  where one step represents <strong className="text-foreground">60 seconds</strong>.
                  The cluster scales between <strong className="text-foreground">1 and 20 VMs</strong>,
                  each handling <strong className="text-foreground">50 requests per step</strong>{" "}
                  (maximum cluster capacity: 1,000 requests per step). A requested VM becomes active
                  after a <strong className="text-foreground">2-step startup delay</strong>.
                </p>
                <p>
                  CPU utilisation saturates at <code className="font-mono text-xs">1.0</code>, so
                  overload beyond full utilisation is not directly observable from CPU alone.
                  Latency grows with queueing; a step violates the SLA when latency exceeds{" "}
                  <strong className="text-foreground">100 ms</strong>. We report the SLA violation
                  rate as the percentage of violating steps and require it to stay below{" "}
                  <strong className="text-foreground">5%</strong>.
                </p>

                {/* State / Action / Reward Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
                  <div className="rounded-lg border border-border/40 bg-[#0d0d0d] p-4">
                    <div className="text-[11px] font-mono uppercase tracking-widest text-blue-400 mb-2">
                      State (5 Normalized Features)
                    </div>
                    <ul className="text-xs font-mono space-y-1.5 text-muted-foreground">
                      <li>1. CPU utilisation</li>
                      <li>2. Queue length</li>
                      <li>3. Active VM count</li>
                      <li>4. Time of day (load cycle pos.)</li>
                      <li>5. Recent load trend</li>
                    </ul>
                  </div>
                  <div className="rounded-lg border border-border/40 bg-[#0d0d0d] p-4">
                    <div className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 mb-2">
                      Actions (3 Discrete)
                    </div>
                    <ul className="text-xs font-mono space-y-1.5 text-muted-foreground">
                      <li>• 0: Remove one VM (scale down)</li>
                      <li>• 1: Do nothing (no-op)</li>
                      <li>• 2: Add one VM (scale up)</li>
                    </ul>
                  </div>
                  <div className="rounded-lg border border-border/40 bg-[#0d0d0d] p-4">
                    <div className="text-[11px] font-mono uppercase tracking-widest text-amber-400 mb-2">
                      Reward Function
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Negative sum of: VM resource cost (proportional to active VMs) + latency
                      term + fixed SLA-violation penalty. The <code className="text-foreground">stable</code>{" "}
                      variant subtracts an additional <code className="text-foreground">2.0</code>{" "}
                      for every non-no-op action.
                    </p>
                  </div>
                </div>

                <p className="text-xs font-mono text-muted-foreground">
                  Note: Exact numeric weights for the cost, latency, and SLA terms in{" "}
                  <code>configs/config.yaml</code> are marked <code>[TODO]</code> in the draft
                  paper. Rewards are reported in raw units; <code>reward_excl_scale</code> excludes
                  the stability penalty so all agents can be compared on the same quantity.
                </p>

                {/* Table 1: Workloads */}
                <div className="overflow-x-auto rounded-lg border border-border/40 my-6">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-secondary/60 text-muted-foreground uppercase">
                      <tr>
                        <th className="p-3">Workload</th>
                        <th className="p-3">Base</th>
                        <th className="p-3">Amplitude</th>
                        <th className="p-3">Period</th>
                        <th className="p-3">Spike Prob.</th>
                        <th className="p-3">Spike Size</th>
                        <th className="p-3">Spike Length</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/20">
                      <tr>
                        <td className="p-3 font-semibold text-foreground">Train</td>
                        <td className="p-3">120</td>
                        <td className="p-3">80</td>
                        <td className="p-3">100</td>
                        <td className="p-3">0.03</td>
                        <td className="p-3">200</td>
                        <td className="p-3">8</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-foreground">Unseen</td>
                        <td className="p-3">120</td>
                        <td className="p-3">130</td>
                        <td className="p-3">75</td>
                        <td className="p-3">0.06</td>
                        <td className="p-3">280</td>
                        <td className="p-3">10</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-foreground">Randomised (ranges)</td>
                        <td className="p-3">100–140</td>
                        <td className="p-3">60–140</td>
                        <td className="p-3">60–120</td>
                        <td className="p-3">0.02–0.08</td>
                        <td className="p-3">150–300</td>
                        <td className="p-3">5–15</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-amber-300">shift_a (held out)</td>
                        <td className="p-3">120</td>
                        <td className="p-3">170</td>
                        <td className="p-3">30</td>
                        <td className="p-3">0.10</td>
                        <td className="p-3">280</td>
                        <td className="p-3">10</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-amber-300">shift_b (held out)</td>
                        <td className="p-3">190</td>
                        <td className="p-3">80</td>
                        <td className="p-3">100</td>
                        <td className="p-3">0.05</td>
                        <td className="p-3">420</td>
                        <td className="p-3">12</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 4. Agents and Baselines */}
              <section id="agents-baselines" className="scroll-mt-24 space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground border-b border-border/20 pb-2">
                  4. Agents and Baselines
                </h2>
                <p>
                  We train <strong className="text-foreground">DQN</strong> and{" "}
                  <strong className="text-foreground">PPO</strong> with MLP policies
                  (Stable-Baselines3) for 100,000 steps across training seeds 0–4 (and 300,000 steps
                  for randomised training). Rewards are normalised during training only; evaluation
                  uses the raw environment.
                </p>
                <p>
                  To avoid comparing against strawman heuristics, we re-implement six
                  autoscaler-style baseline families inside the simulator from documented
                  behaviour.{" "}
                  <strong className="text-foreground">
                    None of these are actual AWS or Kubernetes software
                  </strong>
                  ; all baselines change capacity by one VM per step like the RL agents, track
                  their own pending scale requests, and see only the observation vector:
                </p>
                <ul className="list-disc pl-6 space-y-1.5 text-muted-foreground">
                  <li>
                    <strong className="text-foreground">Threshold:</strong> Scale up above one
                    utilisation level, down below another, with a cooldown.
                  </li>
                  <li>
                    <strong className="text-foreground">HPA-style:</strong>{" "}
                    <code className="font-mono text-xs">
                      desired VMs = ceil(current × utilisation / target)
                    </code>{" "}
                    with a tolerance band and scale-down stabilisation window.
                  </li>
                  <li>
                    <strong className="text-foreground">Target-tracking-style:</strong> Fast
                    scale-out, slow scale-in after several consecutive low readings.
                  </li>
                  <li>
                    <strong className="text-foreground">Step-scaling:</strong> Larger adjustments
                    at higher utilisation, executed one VM per step.
                  </li>
                  <li>
                    <strong className="text-foreground">Scheduled &amp; Predictive:</strong> A
                    time-of-day profile of required capacity fitted on training workloads;{" "}
                    <em>predictive</em> adds a reactive term.
                  </li>
                </ul>
                <p>
                  <strong className="text-foreground">Two-stage tuning protocol:</strong> Every
                  baseline is tuned with 300 random candidates (plus the full grid for threshold)
                  scored on seeds 0–9, then the top 10 are re-scored on seeds 10–29. Selection
                  picks the highest reward among candidates with mean SLA below 5%, otherwise the
                  lowest SLA. All policies are evaluated on held-out seeds{" "}
                  <strong className="text-foreground">100–104</strong>.
                </p>
              </section>

              {/* 5. Experimental Results */}
              <section id="results" className="scroll-mt-24 space-y-8">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground border-b border-border/20 pb-2">
                  5. Experimental Results
                </h2>

                {/* 5.1 In-distribution */}
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">
                    5.1 In-Distribution Performance (RQ1)
                  </h3>
                  <p>
                    Against the default threshold policy (5.76 VMs, 14.44% SLA), every RL agent
                    looks far better—but that comparison is misleading. After tuning, the
                    threshold policy reaches <strong className="text-foreground">7.28 VMs</strong>{" "}
                    and <strong className="text-foreground">2.76% SLA</strong>. Relative to tuned
                    threshold, PPO achieves <strong className="text-foreground">6.27 VMs</strong>{" "}
                    (~14% cheaper) and <strong className="text-foreground">0.66% SLA</strong>,
                    raising reward by ~862 points.
                  </p>
                  <p>
                    However, the tuned <strong className="text-foreground">predictive</strong>{" "}
                    baseline reaches <code className="font-mono text-xs">-2007.09 ± 61.84</code>{" "}
                    reward at <code className="font-mono text-xs">6.94 ± 0.22</code> VMs—a reward
                    gap of only 41 points against PPO&apos;s 124-point standard deviation, making it
                    indistinguishable from PPO under the paper&apos;s variability criterion.
                  </p>
                  <InDistributionChart />
                </div>

                {/* 5.2 Safety & Stability */}
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">
                    5.2 Safety Penalty &amp; Scaling Stability (RQ2)
                  </h3>
                  <p>
                    Removing the SLA penalty lowers PPO&apos;s cost from 6.27 to 5.20 VMs, but
                    raises its SLA violation rate from <strong className="text-foreground">0.66%</strong>{" "}
                    to <strong className="text-red-400">5.17% ± 2.87</strong>—above the 5% limit.
                    The explicit safety penalty therefore buys compliance at roughly 1 VM on
                    average.
                  </p>
                  <p>
                    Unpenalised RL agents also thrash capacity (300–420 scaling actions per
                    500-step episode). Adding the stability penalty cuts PPO&apos;s actions from{" "}
                    <strong className="text-foreground">418.6</strong> to{" "}
                    <strong className="text-foreground">39.4</strong> (and direction reversals
                    from 187.3 to 12.8), at the cost of higher VM usage (7.04 vs 6.27 VMs).
                  </p>
                  <SafetyAndStabilityChart />
                </div>

                {/* 5.3 Generalisation */}
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">
                    5.3 Workload Generalisation (RQ3)
                  </h3>
                  <p>
                    On the unseen workload (period 75, larger amplitude and spikes), all agents
                    trained on the fixed workload fail the 5% SLA limit (8.30%–10.30%), whereas the
                    reactive target-tracking baseline tuned on the training workload transfers at
                    1.80% SLA (albeit at 12.99 VMs).
                  </p>
                  <p>
                    Training PPO for 300,000 steps on{" "}
                    <strong className="text-foreground">randomised workloads</strong> fixes this
                    failure: <code className="font-mono text-xs">base</code> reaches 3.81% SLA,{" "}
                    <code className="font-mono text-xs">no_time</code> reaches 1.82% (5/5 seeds
                    &lt; 5%), and <code className="font-mono text-xs">plus</code> reaches 2.49% (5/5
                    seeds &lt; 5%). Crucially, a matched-compute control (PPO trained for 300,000
                    steps on the fixed workload) still fails at{" "}
                    <strong className="text-red-400">13.27% SLA</strong> (0/5 seeds &lt; 5%),
                    proving the gain comes from randomisation rather than longer training.
                  </p>
                  <GeneralisationChart />
                </div>

                {/* 5.4 Out-of-distribution & Shield */}
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">
                    5.4 Out-of-Range Evaluation &amp; The Utilisation Shield
                  </h3>
                  <p>
                    Because the unseen workload lies inside the randomised training ranges, it tests
                    interpolation. On two held-out out-of-range configurations (
                    <code className="font-mono text-xs">shift_a</code> and{" "}
                    <code className="font-mono text-xs">shift_b</code>), every randomised PPO
                    variant fails: <strong className="text-red-400">10.1–22.5% SLA</strong> on{" "}
                    <code className="font-mono text-xs">shift_a</code> and{" "}
                    <strong className="text-red-400">20.0–37.0% SLA</strong> on{" "}
                    <code className="font-mono text-xs">shift_b</code> (0/5 seeds &lt; 5%).
                  </p>
                  <p>
                    Wrapping a utilisation shield around the trained policy restores SLA compliance
                    (0.7% on <code className="font-mono text-xs">shift_a</code> and 2.0% on{" "}
                    <code className="font-mono text-xs">shift_b</code> for base and no_time), but
                    at <strong className="text-foreground">~25% higher resource cost</strong> than
                    the best fixed allocation (13.60–13.88 VMs vs 10.91 on{" "}
                    <code className="font-mono text-xs">shift_a</code>; 17.14–17.32 vs 13.85 on{" "}
                    <code className="font-mono text-xs">shift_b</code>). The shield acts mainly by
                    blocking scale-down (90–94% of steps), and a no-op guard-only control already
                    achieves 2.6% and 4.2% SLA—meaning the learned policy adds little beyond the
                    rule.
                  </p>
                </div>

                {/* 5.5 Real Traces */}
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground">
                    5.5 Real Trace Replay (Azure Functions &amp; NASA HTTP)
                  </h3>
                  <p>
                    Replaying a day of Azure Functions and NASA July 1995 HTTP logs under three
                    load mappings (<em>mean</em>, <em>peak</em>, and <em>percentile</em>) shows
                    that results depend heavily on how traces are scaled into the simulator&apos;s
                    load range. Within the training range (mean mapping), agents match or beat
                    hindsight fixed allocations on NASA (DQN 5.55 VMs at 0% SLA vs 6 VMs at 3.4%),
                    but above the training range (percentile mapping, 491–770 req/step), agents
                    fail badly (Azure DQN 98.4% SLA; PPO 56.0% SLA).
                  </p>
                </div>
              </section>

              {/* 6. Failure Analysis and Lessons */}
              <section id="failure-analysis" className="scroll-mt-24 space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground border-b border-border/20 pb-2">
                  6. Failure Analysis and Lessons
                </h2>
                <div className="space-y-3 text-muted-foreground">
                  <p>
                    <strong className="text-foreground">
                      1. Weak baselines create misleading comparisons:
                    </strong>{" "}
                    Against our first tuned threshold (8.80 VMs), PPO looked 29% cheaper; against
                    the final two-stage tuned threshold (7.28 VMs), PPO is 14% cheaper.
                  </p>
                  <p>
                    <strong className="text-foreground">
                      2. Tuning protocol &amp; seed contamination matter:
                    </strong>{" "}
                    A scheduled baseline that kept 0.00% SLA on the unseen workload under our first
                    protocol reached 7.68% under the final two-stage protocol. Evaluation seeds
                    (100–104) must remain strictly separated from tuning (0–29) and training (0–4).
                  </p>
                  <p>
                    <strong className="text-foreground">
                      3. Scaling stability must be explicit:
                    </strong>{" "}
                    Without an explicit per-action penalty, PPO changes capacity ~419 times per
                    500-step episode—unacceptable in real infrastructure.
                  </p>
                  <p>
                    <strong className="text-foreground">
                      4. Randomised training does not guarantee extrapolation:
                    </strong>{" "}
                    Randomisation solved interpolation (<code className="font-mono text-xs">unseen</code>
                    ) but failed completely on out-of-range shifts (<code className="font-mono text-xs">shift_a</code>,{" "}
                    <code className="font-mono text-xs">shift_b</code>).
                  </p>
                </div>
              </section>

              {/* 7. Limitations */}
              <section id="limitations" className="scroll-mt-24 space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground border-b border-border/20 pb-2">
                  7. Limitations
                </h2>
                <ul className="list-disc pl-6 space-y-1.5 text-muted-foreground">
                  <li>
                    The simulator is synthetic and uncalibrated (1 step = 60s); nothing shows
                    that policies transfer to a real cluster.
                  </li>
                  <li>
                    Baselines are re-implementations of documented behaviour, not actual AWS or
                    Kubernetes autoscaler software.
                  </li>
                  <li>
                    Five training seeds per variant (10 planned for final); DQN has one
                    randomised seed per variant.
                  </li>
                  <li>
                    Randomised training was evaluated on an in-range workload; extrapolation
                    (<code className="font-mono text-xs">shift_a</code>,{" "}
                    <code className="font-mono text-xs">shift_b</code>) remains unsolved.
                  </li>
                  <li>
                    The utilisation shield&apos;s tuned guards sit near a range edge and only
                    restore safety at ~25% higher cost.
                  </li>
                  <li>
                    &ldquo;Safe&rdquo; is a soft constraint enforced by a penalty, not a formal
                    guarantee.
                  </li>
                </ul>
              </section>

              {/* 8. Future Work */}
              <section id="future-work" className="scroll-mt-24 space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground border-b border-border/20 pb-2">
                  8. Future Work
                </h2>
                <ul className="list-disc pl-6 space-y-1.5 text-muted-foreground">
                  <li>Constraint-adaptive training (Lagrangian PPO) so the 5% SLA limit is learned as a constraint.</li>
                  <li>Training on wider ranges and testing on further out-of-range configurations.</li>
                  <li>Calibrating the simulator from real service metrics.</li>
                  <li>Shadow-mode deployment on a small Kubernetes cluster to compare recommendations with HPA.</li>
                  <li>Ten-seed runs with confidence intervals for all headline claims.</li>
                </ul>
              </section>

              {/* 9. Conclusion */}
              <section id="conclusion" className="scroll-mt-24 space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground border-b border-border/20 pb-2">
                  9. Conclusion
                </h2>
                <p>
                  <strong className="text-foreground">Supported:</strong> In simulation, PPO
                  matches or beats a well-tuned threshold policy in distribution; the SLA penalty is
                  necessary for safety; the stability penalty reduces scaling actions about tenfold;
                  and randomisation, not extra training, fixes the shifted workload for PPO.
                </p>
                <p>
                  <strong className="text-foreground">Not supported:</strong> That RL beats the
                  best classical policy (predictive baseline matches PPO&apos;s reward), that results
                  transfer to real clusters or to AWS/Kubernetes autoscalers, or that agents are
                  safe outside their training ranges.
                </p>
              </section>

              {/* 10. Reproducibility */}
              <section id="reproducibility" className="scroll-mt-24 space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground border-b border-border/20 pb-2">
                  10. Reproducibility &amp; Resources
                </h2>
                <pre className="rounded-lg border border-border/40 bg-[#0d0d0d] p-4 text-xs font-mono overflow-x-auto text-foreground/90 leading-relaxed">
{`# Tests
python -m pytest tests backend/tests -q

# Original & randomised agents
python -m src.agents.train_all --algo ppo
python -m src.agents.train_robust_all --algo ppo --timesteps 300000

# Evaluation
python -m src.eval.run_all_eval
python -m src.eval.robust_eval
python -m src.eval.shield_eval

# Export site data
python scripts/export_artifacts.py`}
                </pre>
              </section>
            </article>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default AdaptiveAutoscalingResearchPage;
