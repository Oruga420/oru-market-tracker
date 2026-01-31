export default function Page() {
  return (
    <div className="container">
      <div className="card">
        <div className="badge">Market Tracker <span className="small">paper, live updates every 10m</span></div>
        <h1 className="h1" style={{ marginTop: 10 }}>Dashboard (MVP scaffold)</h1>
        <p className="small">This app will store updates and signals. Alerts are delivered in Discord separately.</p>
      </div>

      <div className="grid" style={{ marginTop: 12 }}>
        <div className="card kpi">
          <div className="small">Crypto watch</div>
          <div style={{ fontSize: 18, fontWeight: 800, marginTop: 6 }}>BTC / ETH / SOL</div>
          <div className="small" style={{ marginTop: 6 }}>Source: CoinGecko (free, no key)</div>
        </div>
        <div className="card kpi">
          <div className="small">Stocks watch</div>
          <div style={{ fontSize: 18, fontWeight: 800, marginTop: 6 }}>US + global (broad)</div>
          <div className="small" style={{ marginTop: 6 }}>Source: user-configured API key (TBD)</div>
        </div>
        <div className="card kpi">
          <div className="small">Alert policy</div>
          <div style={{ fontSize: 18, fontWeight: 800, marginTop: 6 }}>Text → 10m → voice</div>
          <div className="small" style={{ marginTop: 6 }}>Stops after 1 voice + 1 final text</div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <div className="small">Next</div>
        <ul className="list">
          <li>DB schema + Neon wiring</li>
          <li>10-minute cron job runner endpoint</li>
          <li>Signal scoring (breakout + volume + 2-day momentum)</li>
          <li>Alert escalations in Discord using ElevenLabs voice</li>
        </ul>
      </div>
    </div>
  )
}
