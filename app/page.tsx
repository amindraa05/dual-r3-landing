"use client";

import { useMemo } from "react";
import data from "../public/data/r3_full.json";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

/** GitHub Pages serves under /dual-r3-landing */
const BP = process.env.NEXT_PUBLIC_BASE_PATH || "";
const asset = (path: string) => `${BP}${path.startsWith("/") ? path : `/${path}`}`;

function money(n: number) {
  const abs = Math.abs(n);
  const s =
    abs >= 1_000_000
      ? `$${(n / 1_000_000).toFixed(2)}M`
      : abs >= 1_000
        ? `$${Math.round(n).toLocaleString("en-US")}`
        : `$${n.toFixed(2)}`;
  return s;
}

function pct(n: number | null | undefined, digits = 1) {
  if (n == null || Number.isNaN(n)) return "—";
  return `${n.toFixed(digits)}%`;
}

export default function HomePage() {
  const k = data.kpis;
  const years = data.years;
  const signals = data.signals;
  const equity = data.equity_curve;

  const yearChart = useMemo(
    () =>
      years.map((y) => ({
        year: String(y.year),
        return_pct: y.return_pct,
        pnl: y.pnl,
        fill: y.return_pct >= 0 ? "#d4af37" : "#6b5a32",
      })),
    [years]
  );

  const signalChart = useMemo(
    () =>
      signals.map((s) => ({
        name: s.name.replace("BULL_", "B ").replace("BEAR_", "S "),
        full: s.name,
        pnl: s.pnl,
        trades: s.trades,
        fill: s.pnl >= 0 ? "#d4af37" : "#6b5a32",
      })),
    [signals]
  );

  return (
    <div className="page">
      <div className="bg-grid" />
      <div className="wrap">
        <header className="nav">
          <div className="brand">
            <div className="brand-mark" />
            <div>
              Dual R3
              <div style={{ fontSize: "0.75rem", color: "var(--muted)", fontWeight: 500 }}>
                NAS100 · Elev8 research
              </div>
            </div>
          </div>
          <nav className="nav-links">
            <a href="#performance">Performance</a>
            <a href="#engine">Engine</a>
            <a href="#years">Years</a>
            <a href="#honest">Honesty</a>
            <a href="#cta">Get it</a>
          </nav>
          <span className="pill live">● MT5 validated</span>
        </header>

        <section className="hero">
          <div>
            <div className="eyebrow">Expert Advisor portfolio · Project archive</div>
            <h1>
              One system for <span>bull runs and real bears</span> — built for Elev8 NAS100
            </h1>
            <p className="lead">
              Dual R3 is not a “hope the market only goes up” bot. In bull regimes it rides
              structured breakouts. When the daily trend flips bear, it switches to a dedicated
              short engine — the same idea that kept 2022 from being a graveyard year in our
              research. This page is the real MT5 Every-tick story, not a teaser screenshot.
            </p>
            <div className="cta-row">
              <a className="btn btn-primary" href="#cta">
                Request Dual R3 access
              </a>
              <a className="btn btn-ghost" href="#performance">
                See full sample results
              </a>
            </div>
            <div className="hero-meta">
              <span className="pill">Magic {data.meta.magic}</span>
              <span className="pill">{data.meta.period}</span>
              <span className="pill">H1 · session 15:00–21:00</span>
              <span className="pill">Deposit model ${k ? data.meta.deposit.toLocaleString() : "4,000"}</span>
            </div>
          </div>

          <aside className="hero-card">
            <div className="big-stat">
              {k.multiplier.toFixed(0)}×
              <small>
                growth on ${data.meta.deposit.toLocaleString()} → {money(k.final_balance)}
              </small>
            </div>
            <div className="hero-card-grid">
              <div className="mini">
                <div className="k">Net profit</div>
                <div className="v pos">{money(k.net_profit)}</div>
              </div>
              <div className="mini">
                <div className="k">Profit factor</div>
                <div className="v">{k.profit_factor?.toFixed(2)}</div>
              </div>
              <div className="mini">
                <div className="k">Trades</div>
                <div className="v">{k.total_trades}</div>
              </div>
              <div className="mini">
                <div className="k">Sharpe</div>
                <div className="v">{k.sharpe?.toFixed(2)}</div>
              </div>
            </div>
            <p style={{ marginTop: "1rem", color: "var(--muted)", fontSize: "0.85rem" }}>
              Window: {data.meta.period}. Model: Every-tick class history on Elev8 NAS100.
              Past research ≠ live guarantee.
            </p>
          </aside>
        </section>

        <section id="performance">
          <div className="section-head">
            <h2>The number that matters is the path</h2>
            <p>
              Anyone can paste a multiplier. Here is the shape of the equity, the drawdowns we
              actually saw, and where the money came from — long donchian stack still pays the
              bills; the bear module is the insurance policy.
            </p>
          </div>

          <div className="kpis" style={{ marginBottom: "1.25rem" }}>
            <div className="kpi good">
              <div className="label">Final equity</div>
              <div className="value">{money(k.final_balance)}</div>
              <div className="hint">From ${data.meta.deposit.toLocaleString()}</div>
            </div>
            <div className="kpi good">
              <div className="label">Multiplier</div>
              <div className="value">{k.multiplier.toFixed(1)}×</div>
              <div className="hint">Full sample R3</div>
            </div>
            <div className="kpi warn">
              <div className="label">Max equity DD</div>
              <div className="value">{pct(k.eq_dd_max_pct)}</div>
              <div className="hint">MT5 maximal drawdown</div>
            </div>
            <div className="kpi warn">
              <div className="label">Relative DD</div>
              <div className="value">{pct(k.eq_dd_rel_pct)}</div>
              <div className="hint">Early-path honesty metric</div>
            </div>
          </div>

          <div className="chart-box tall" style={{ marginBottom: "1rem" }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={equity} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="eqFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d4af37" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#d4af37" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(212,175,55,0.08)" vertical={false} />
                <XAxis
                  dataKey="t"
                  tick={{ fill: "#a89878", fontSize: 11 }}
                  minTickGap={40}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fill: "#a89878", fontSize: 11 }}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                  width={56}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "#111111",
                    border: "1px solid rgba(212,175,55,0.25)",
                    borderRadius: 12,
                  }}
                  labelStyle={{ color: "#a89878" }}
                  formatter={(v: number) => [money(v), "Balance"]}
                />
                <Area
                  type="monotone"
                  dataKey="balance"
                  stroke="#d4af37"
                  fill="url(#eqFill)"
                  strokeWidth={2}
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="cards-2">
            <div className="chart-box">
              <div style={{ padding: "0 0.75rem 0.25rem", color: "var(--muted)", fontSize: "0.85rem" }}>
                Calendar year return % (closed-trade path)
              </div>
              <ResponsiveContainer width="100%" height="90%">
                <BarChart data={yearChart} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(212,175,55,0.08)" vertical={false} />
                  <XAxis dataKey="year" tick={{ fill: "#a89878", fontSize: 11 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fill: "#a89878", fontSize: 11 }} tickLine={false} axisLine={false} unit="%" />
                  <Tooltip
                    contentStyle={{
                      background: "#111111",
                      border: "1px solid rgba(212,175,55,0.25)",
                      borderRadius: 12,
                    }}
                    formatter={(v: number) => [`${v.toFixed(1)}%`, "Return"]}
                  />
                  <Bar dataKey="return_pct" radius={[6, 6, 0, 0]}>
                    {yearChart.map((e, i) => (
                      <Cell key={i} fill={e.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="chart-box">
              <div style={{ padding: "0 0.75rem 0.25rem", color: "var(--muted)", fontSize: "0.85rem" }}>
                PnL by signal engine
              </div>
              <ResponsiveContainer width="100%" height="90%">
                <BarChart data={signalChart} layout="vertical" margin={{ top: 8, right: 16, left: 8, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(212,175,55,0.08)" horizontal={false} />
                  <XAxis type="number" tick={{ fill: "#a89878", fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                  <YAxis type="category" dataKey="name" width={88} tick={{ fill: "#a89878", fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      background: "#111111",
                      border: "1px solid rgba(212,175,55,0.25)",
                      borderRadius: 12,
                    }}
                    formatter={(v: number, _n, p) => [money(v), (p?.payload as { full?: string })?.full || "PnL"]}
                  />
                  <Bar dataKey="pnl" radius={[0, 6, 6, 0]}>
                    {signalChart.map((e, i) => (
                      <Cell key={i} fill={e.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section id="engine">
          <div className="section-head">
            <h2>How Dual R3 thinks</h2>
            <p>
              Simple regime, two engines. No “sit out forever” chop band that starves a bull market
              — we already burned that idea in research.
            </p>
          </div>
          <div className="cards-2">
            <article className="card">
              <span className="tag bull">Bull regime</span>
              <h3>When daily close is above the 200 EMA</h3>
              <p>
                The system behaves like a mid-density trend stack: EMA structure plus Donchian
                breakouts in the US cash window. Longs carry full risk weight; soft shorts stay
                small so a bull market is not strangled by noise fades.
              </p>
              <div className="flow">
                <div className="flow-item">
                  <strong style={{ color: "var(--gold-bright)" }}>PORT</strong>
                  <div>
                    <strong>Cross + Donchian stack</strong>
                    <span style={{ color: "var(--muted)", display: "block" }}>
                      Classic continuation logic on H1 — this is where most historical profit printed.
                    </span>
                  </div>
                </div>
                <div className="flow-item">
                  <strong style={{ color: "var(--gold)" }}>Risk</strong>
                  <div>
                    <strong>~5.5% base · SL 1.8 ATR · TP 3R</strong>
                    <span style={{ color: "var(--muted)", display: "block" }}>
                      Session 15:00–21:00 · max 1 new trade/day · Elev8-style sizing.
                    </span>
                  </div>
                </div>
              </div>
            </article>
            <article className="card">
              <span className="tag bear">Bear regime</span>
              <h3>When daily close is below the 200 EMA</h3>
              <p>
                Longs switch off. A dedicated short engine waits for failed bounces — price losing
                the H1 trend EMA again — instead of blindly mirroring the bull rules.
              </p>
              <div className="flow">
                <div className="flow-item">
                  <strong style={{ color: "var(--gold)" }}>break_et</strong>
                  <div>
                    <strong>Short the reclaim failure</strong>
                    <span style={{ color: "var(--muted)", display: "block" }}>
                      Built for multi-month bears (think 2022-type years), not one-candle panic.
                    </span>
                  </div>
                </div>
                <div className="flow-item">
                  <strong style={{ color: "var(--gold-bright)" }}>R3 only</strong>
                  <div>
                    <strong>Thin damage control</strong>
                    <span style={{ color: "var(--muted)", display: "block" }}>
                      After two bear losses, pause bear entries briefly. In high ATR, size steps down
                      — still trades, never “hard chop lockout.”
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section id="years">
          <div className="section-head">
            <h2>Year by year — including the awkward ones</h2>
            <p>
              Sales pages love green bars only. We keep the ugly years visible: chop inside bulls and
              recovery markets hurt trend systems. Real bears are where the dual design earns its
              keep.
            </p>
          </div>
          <div className="table-wrap" style={{ marginBottom: "1.25rem" }}>
            <table>
              <thead>
                <tr>
                  <th>Year</th>
                  <th>Trades</th>
                  <th>Long / Short</th>
                  <th>PnL</th>
                  <th>Return</th>
                  <th>Win rate</th>
                  <th>Max lot</th>
                  <th>End bal</th>
                </tr>
              </thead>
              <tbody>
                {years.map((y) => (
                  <tr key={y.year}>
                    <td>
                      <strong>{y.year}</strong>
                    </td>
                    <td>{y.trades}</td>
                    <td>
                      {y.long}/{y.short}
                    </td>
                    <td className={y.pnl >= 0 ? "pos" : "neg"}>{money(y.pnl)}</td>
                    <td className={y.return_pct >= 0 ? "pos" : "neg"}>{y.return_pct.toFixed(1)}%</td>
                    <td>{y.win_rate}%</td>
                    <td>{y.max_lot}</td>
                    <td>{money(y.end_balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="weather">
            <article className="card">
              <h3>
                <span className="dot amber" /> 2017-like weather
              </h3>
              <p>
                Not a crash year — a rising market that still chews breakout longs. Dual can look
                “asleep” or mildly red. That is drizzle, not proof the engine is broken.
              </p>
            </article>
            <article className="card">
              <h3>
                <span className="dot amber" /> 2019-like weather
              </h3>
              <p>
                Violent bounce after a selloff. Price can sit under the 200 while ripping higher —
                early shorts get punished. R3’s short pause is aimed at that bruise, not at printing
                a miracle year.
              </p>
            </article>
            <article className="card">
              <h3>
                <span className="dot green" /> 2022-like weather
              </h3>
              <p>
                Multi-month tech bear. This is why Dual exists: flip to the short engine and stop
                insisting on bull rules while Nasdaq bleeds.
              </p>
            </article>
          </div>
        </section>

        <section>
          <div className="section-head">
            <h2>From the Strategy Tester — the charts MT5 drew</h2>
            <p>Raw report visuals from the 2016→now R3 run, kept beside the interactive series.</p>
          </div>
          <div className="img-grid">
            <figure className="img-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/reports/equity-history.png")} alt="Balance and equity history from MT5" />
              <figcaption>Balance / equity history (tester export)</figcaption>
            </figure>
            <figure className="img-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/reports/mfe-mae.png")} alt="MFE MAE distribution" />
              <figcaption>MFE / MAE — how trades develop before exit</figcaption>
            </figure>
            <figure className="img-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/reports/holding.png")} alt="Holding time distribution" />
              <figcaption>Holding time distribution</figcaption>
            </figure>
            <figure className="img-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/reports/overview.png")} alt="Tester overview chart" />
              <figcaption>Overview strip from the same report pack</figcaption>
            </figure>
          </div>
        </section>

        <section>
          <div className="section-head">
            <h2>Side & signal split</h2>
            <p>If you only buy “win rate,” you’ll miss the point. This book is asymmetric on purpose.</p>
          </div>
          <div className="cards-3">
            {data.sides.map((s) => (
              <div className="card" key={s.side}>
                <span className={`tag ${s.side === "long" ? "bull" : "bear"}`}>{s.side}</span>
                <h3>{money(s.pnl)}</h3>
                <p>
                  {s.trades} trades · win rate {s.win_rate}%
                </p>
              </div>
            ))}
            {signals.map((s) => (
              <div className="card" key={s.name}>
                <span className={`tag ${s.pnl >= 0 ? "bull" : "note"}`}>{s.name}</span>
                <h3 className={s.pnl >= 0 ? "pos" : "neg"}>{money(s.pnl)}</h3>
                <p>
                  {s.trades} trades · win rate {s.win_rate}%
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="honest">
          <div className="section-head">
            <h2>What we will not sell you</h2>
            <p>Trust is the only moat that matters when the next chop year shows up.</p>
          </div>
          <div className="cards-2">
            <article className="card honest">
              <span className="tag note">Drawdowns are real</span>
              <h3>Relative DD on the long sample still hurts early</h3>
              <p>
                MT5 relative equity drawdown printed around {pct(k.eq_dd_rel_pct)} on this run.
                Peak-to-trough pain clustered in the late-2018 / early-2019 path — the awkward
                recovery market, not a clean 2022-style bear. If someone promises “smooth 500× with
                5% DD,” hang up.
              </p>
            </article>
            <article className="card honest">
              <span className="tag note">Size & fills</span>
              <h3>Elev8 allows up to 100 lots — fantasy fills are still a risk</h3>
              <p>
                This research hits large size when equity compounds. That is allowed on Elev8’s
                volume limit, but live slippage and psychology get louder as the account grows.
                Dual R3 is an edge story first; risk sizing for your own sleep is still your job.
              </p>
            </article>
            <article className="card">
              <span className="tag bull">What R3 adds</span>
              <h3>Damage control, not a new religion</h3>
              <p>
                After two bear losses, R3 pauses new bear entries for a short window. When
                volatility spikes, risk steps down. Same Dual DNA — no hard “no trade forever”
                chop filter that already failed in research.
              </p>
            </article>
            <article className="card">
              <span className="tag bull">Built for a purpose</span>
              <h3>Project 1: survive Elev8 path toward serious capital</h3>
              <p>
                The research goal was simple: make serious money on NAS100 without pretending
                bears never happen. Real futures / “Project 2” is a different product later — this
                page is the Elev8 chapter.
              </p>
            </article>
          </div>
        </section>

        <section id="cta" className="cta-band">
          <div>
            <h2>Want Dual R3 on your Elev8 book?</h2>
            <p>
              You’re looking at a closed research archive turned product page: full-sample R3,
              Every-tick style validation, dual regimes, and the scars left visible. If you want
              the EA package, setup guide, and parameter defaults — reach out and we’ll walk
              through fit (capital, risk tolerance, and whether you can sit through chop years).
            </p>
          </div>
          <div className="cta-row">
            <a className="btn btn-primary" href="mailto:amindraa05@gmail.com?subject=Dual%20R3%20Elev8%20access">
              Email amindraa05@gmail.com
            </a>
            <a className="btn btn-ghost" href={asset("/data/r3_full.json")} target="_blank" rel="noreferrer">
              Download JSON stats
            </a>
          </div>
        </section>

        <footer>
          <div>
            <strong style={{ color: "var(--text)" }}>NAS100 Elev8 Dual R3</strong> · Magic{" "}
            {data.meta.magic} · {data.meta.company}
          </div>
          <p className="fine">
            Hypothetical / backtest performance from MetaTrader 5 Strategy Tester. Results depend
            on modelling quality, spreads, latency, and operator discipline. Trading CFDs involves
            substantial risk of loss. This page is a research portfolio showcase, not personalized
            investment advice. Contact: amindraa05@gmail.com.
          </p>
        </footer>
      </div>
    </div>
  );
}
