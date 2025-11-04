'use client';
import React from 'react';

type RouteItem = { id: string; flightNo: string; origin: string; dest: string; dep: string; blockMins: number; freq: string; };
type FlightToday = { id: string; flightNo: string; route: string; dep: string; arr: string; status: 'ON TIME'|'DELAYED'|'CANCELLED'; };
type FleetItem = { id: string; type: string; tail: string; lease: 'OPERATING'|'FINANCE'; ageYears: number; };

export default function Page() {
  // Local placeholder data so you can deploy with NO database.
  const [cash, setCash] = React.useState(50_000_000);
  const [otp, setOtp] = React.useState(92);
  const [lf, setLf] = React.useState(74);
  const [fleet, setFleet] = React.useState<FleetItem[]>([
    { id:'1', type:'A320-200', tail:'ZK-JB1', lease:'OPERATING', ageYears: 4.2 },
    { id:'2', type:'B737-800', tail:'ZK-JB2', lease:'FINANCE', ageYears: 9.1 },
  ]);
  const [routes, setRoutes] = React.useState<RouteItem[]>([
    { id:'r1', flightNo:'JB101', origin:'AKL', dest:'WLG', dep:'07:00', blockMins: 65, freq:'Daily' },
    { id:'r2', flightNo:'JB212', origin:'AKL', dest:'CHC', dep:'08:30', blockMins: 85, freq:'Daily' },
    { id:'r3', flightNo:'JB301', origin:'AKL', dest:'SYD', dep:'10:15', blockMins: 210, freq:'Mon/Wed/Fri' },
  ]);
  const [today, setToday] = React.useState<FlightToday[]>([
    { id:'t1', flightNo:'JB101', route:'AKL → WLG', dep:'07:00', arr:'08:05', status:'ON TIME' },
    { id:'t2', flightNo:'JB212', route:'AKL → CHC', dep:'08:30', arr:'09:55', status:'DELAYED' },
    { id:'t3', flightNo:'JB301', route:'AKL → SYD', dep:'10:15', arr:'14:45', status:'ON TIME' },
  ]);

  // Super simple interactions for the demo
  const addCash = () => setCash(cash + 250000);
  const newRoute = () => {
    const id = Math.random().toString(36).slice(2,8);
    setRoutes([{ id, flightNo:`JB${100+routes.length}`, origin:'WLG', dest:'CHC', dep:'13:45', blockMins: 70, freq:'Tue/Thu' }, ...routes]);
    setLf(Math.min(95, lf + 1));
  };

  return (
    <div className="container">
      <div className="nav">
        <div className="brand">✈️ <strong>Airline Sim</strong> — Starter</div>
        <div className="badges">
          <div className="badge">Demo build (no DB)</div>
          <div className="badge">Vercel-ready</div>
        </div>
      </div>

      <div className="kpi" style={{marginBottom:16}}>
        <div className="pill">Cash: <strong>${cash.toLocaleString()}</strong></div>
        <div className="pill">On-time: <strong>{otp}%</strong></div>
        <div className="pill">Load factor: <strong>{lf}%</strong></div>
      </div>

      <div className="grid">
        <div className="card">
          <h3>Fleet</h3>
          <table className="table">
            <thead><tr><th>Type</th><th>Tail</th><th>Lease</th><th>Age</th></tr></thead>
            <tbody>
              {fleet.map(f => (
                <tr key={f.id}>
                  <td>{f.type}</td><td>{f.tail}</td><td><span className="tag">{f.lease}</span></td><td>{f.ageYears.toFixed(1)}y</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{marginTop:12}} className="row">
            <button className="btn" onClick={addCash}>+ $250k (test)</button>
          </div>
        </div>

        <div className="card">
          <h3>Routes</h3>
          <table className="table">
            <thead><tr><th>Flight</th><th>From</th><th>To</th><th>Dep</th><th>Block</th><th>Freq</th></tr></thead>
            <tbody>
              {routes.map(r => (
                <tr key={r.id}>
                  <td>{r.flightNo}</td><td>{r.origin}</td><td>{r.dest}</td><td>{r.dep}</td><td>{r.blockMins} min</td><td>{r.freq}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{marginTop:12}} className="row">
            <button className="btn" onClick={newRoute}>Add sample route</button>
          </div>
        </div>

        <div className="card">
          <h3>Today’s Operations</h3>
          <table className="table">
            <thead><tr><th>Flight</th><th>Route</th><th>Dep</th><th>Arr</th><th>Status</th></tr></thead>
            <tbody>
              {today.map(t => (
                <tr key={t.id}>
                  <td>{t.flightNo}</td><td>{t.route}</td><td>{t.dep}</td><td>{t.arr}</td>
                  <td>
                    <span className="tag" style={{borderColor: t.status==='ON TIME' ? '#2f946d' : (t.status==='DELAYED' ? '#a8771b' : '#a33a3a')}}>{t.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h3>What this is</h3>
          <p>This is a minimal, no-database demo so you can get your airline sim <strong>online fast</strong>. It shows the layout and core screens (Fleet, Routes, Ops) using in-memory data.</p>
          <p>Once deployed, we can upgrade it to use a real database (Supabase) and a worker that runs the world every minute.</p>
          <div className="hr"></div>
          <h3>Next upgrades</h3>
          <ul>
            <li>Hook to a real DB (Supabase) and save routes/fleet</li>
            <li>Add a tick worker for delays, demand, fuel, revenue</li>
            <li>Overlay live traffic (OpenSky) and weather-based delays</li>
          </ul>
        </div>
      </div>

      <div className="footer">Made for Jack • v0.1 demo</div>
    </div>
  );
}
