import { useState, useEffect } from 'react'
import './App.css'
import { tenureData } from './utiles/constants';

function App() {
  const [cost, setCost] = useState(0);
  const [Interest, setInterest] = useState(10);
  const [fee, setFee] = useState(1);
  const [downPayment, setDownPayment] = useState(0);
  const [tenure, setTenure] = useState(12);
  const [emi, setEmi] = useState(0);


  
  const calculateEMI = (downPayment) => {
    // EMI amount = [P x R x (1+R)^N]/[(1+R)^N-1]
    const P = cost - downPayment;
    const R = Interest / 100;
    const N = tenure/12;

    const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    return Number(emi/12).toFixed(2);
  }

  const calculateDp = (emi) => {
    if(!cost) return;

    const downPayment = 100 - (emi / calculateEMI(0)) * 100;
    return Number((downPayment/100) * cost).toFixed(0);
  }

  useEffect(() => {
    if(!cost < 0){
      setDownPayment(0);
      setEmi(0);
      return; 
    }

    const emi = calculateEMI(downPayment);
    setEmi(emi);
  }, [tenure])

  const updateEMI = (e) => {
    if(!cost){
      return;
    }
    const dp = Number(e.target.value);
    setDownPayment(dp.toFixed(0));

    //calculate emi and update it
    const emi = calculateEMI(dp);
    setEmi(emi);
  }


  const updateDownPayment = (e) => {
    if(!cost){
      return;
    }
    const emi = Number(e.target.value);
    setEmi(emi.toFixed(0));

    //calculate DP and update it
    const dp = calculateDp(emi);
    setDownPayment(dp);
  }


  return (
    <div className="App">
      <h1 className="title" style={{ fontSize: 30, marginTop: 0 }}>EMI Calculator</h1>

      <span className="title">Total cost of Asset:</span>
      <input
        type="number"
        value={cost}
        onChange={(e) => setCost(e.target.value)}
        placeholder="Total cost of Asset"
      ></input>

      <span className="title">Interest Rate (in %):</span>
      <input
        type="number"
        value={Interest}
        onChange={(e) => setInterest(e.target.value)}
        placeholder="Interest Rate (in %)"
      ></input>

      <span className="title">Processing Fee (in %):</span>
      <input
        type="number"
        value={fee}
        onChange={(e) => setFee(e.target.value)}
        placeholder="Processing Fee (in %)"
      ></input>


      <span className="title">Down Payment:</span>
      <span className="title" style={{ textDecoration: 'underline' }}>
      Total Downpayment - {" "}
      {(Number(downPayment) + (Number(cost) * Number(fee) / 100)).toFixed(0)}
      </span>
      <div>
        <input
          type="range"
          min="0"
          max={cost}
          className="slider"
          value={downPayment}
          onChange={updateEMI}
          ></input>

          <div className="labels">
            <label>0%</label>
            <b>{downPayment}</b>
            <label>100%</label>
          </div>

        </div>

      <span className="title">Loan per Month:</span>

      <span className="title" style={{ textDecoration: 'underline' }}>
      Total Loan Amount - {" "}
      {(emi * (tenure/12)).toFixed(0)}
      </span>

      <div>
        <input
          type="range"
          min={calculateEMI(cost)}
          max={calculateEMI(0)}
          className="slider"
          value={emi}
          onChange={updateDownPayment}
          ></input>

          <div className="labels">
            <label>{calculateEMI(cost)}</label>
            <b>{emi}</b>
            <label>{calculateEMI(0)}</label>
          </div>

      </div>


    <span className="title">Tenure</span>
    <div className="tenure-container">
      {tenureData.map((t) => {
        return <button className={`tenure ${tenure === t ? 'selected' : ''}`} key={t} onClick={() => setTenure(t)}>{t}</button>
      })}
    </div>


    </div>
  )
}

export default App
