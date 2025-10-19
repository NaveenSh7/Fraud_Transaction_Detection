import { useState ,useRef , useEffect} from "react";
import { Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";
import FraudMeter from "./FraudMeter";

export default function FraudPage() {
  const [form, setForm] = useState({
    Transaction_Amount: "",
    Transaction_Type: "",
    Account_Balance: "",
    Device_Type: "",
    Location: "",
    IP_Address_Flag: 0,
    Daily_Transaction_Count: "",
    Avg_Transaction_Amount_7d: "",
    Failed_Transaction_Count_7d: "",
    Card_Type: "",
    Card_Age: "",
    Authentication_Method: "",
  });

  const [result, setResult] = useState(null);
  const [gaugeValue, setGaugeValue] = useState(0);
  const meterRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Validate Float32 numeric range
    const numericFields = [
      "Transaction_Amount",
      "Account_Balance",
      "Card_Age",
      "Daily_Transaction_Count",
      "Avg_Transaction_Amount_7d",
      "Failed_Transaction_Count_7d",
    ];

    if (numericFields.includes(name)) {
      const num = parseFloat(value);
      if (!isNaN(num) && (num < -3.4e38 || num > 3.4e38)) {
        alert("⚠️ Value exceeds 32-bit float limit!");
        return;
      }
    }
    
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.Card_Age > 120) {
  alert("⚠️ Card seems to be expired (age cannot exceed 120 months)");
  return;
}
console.log(import.meta.env.VITE_API_URL)
    const res = await fetch(`${import.meta.env.VITE_API_URL}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setResult(data);
    animateGauge(data.Fraud_Probability * 100);
  };
    

  const animateGauge = (target) => {
    setGaugeValue(0);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 1;
      if (progress >= target) {
        progress = target;
        clearInterval(interval);
      }
      setGaugeValue(progress);
    }, 10);

        // meterRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
  };
 const navigate = useNavigate();

 useEffect(() => {
  if (result && meterRef.current) {
    meterRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}, [result]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-violet-700 via-indigo-800 to-fuchsia-700 p-6 text-slate-100">
      
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold flex items-center justify-center gap-2">
          <Shield className="w-8 h-8 text-fuchsia-400" />
          Fraud Transaction Detector
        </h1>
        <p className="text-slate-300 mt-2">
          Enter transaction details to predict the fraud probability
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-2 gap-4 bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/30 w-[750px]"
      >
        {/* Transaction Amount */}
        <input
          type="number"
          name="Transaction_Amount"
          placeholder="Transaction Amount (in Rs)"
          value={form.Transaction_Amount}
          onChange={handleChange}
          required
          className="border border-white/40 p-3 rounded-lg focus:ring-2 focus:ring-fuchsia-400 outline-none bg-white/10 text-slate-100"
        />

        {/* Transaction Type */}
        <select
          required
          name="Transaction_Type"
          value={form.Transaction_Type}
          onChange={handleChange}
          className="border border-white/40 p-3 rounded-lg focus:ring-2 focus:ring-fuchsia-400 outline-none bg-white/10 text-slate-100"
        >
          <option value="" className="text-black">Select Transaction Type</option>
          <option className="text-black">POS</option>
          <option className="text-black">Bank Transfer</option>
          <option className="text-black">Online</option>
          <option className="text-black">ATM Withdrawal</option>
        </select>

        {/* Account Balance */}
        <input
          type="number"
          name="Account_Balance"
          placeholder="Account Balance"
          value={form.Account_Balance}
          onChange={handleChange}
          required
          className="border border-white/40 p-3 rounded-lg focus:ring-2 focus:ring-fuchsia-400 outline-none bg-white/10 text-slate-100"
        />

        {/* Device Type */}
        <select
          required
          name="Device_Type"
          value={form.Device_Type}
          onChange={handleChange}
          className="border border-white/40 p-3 rounded-lg focus:ring-2 focus:ring-fuchsia-400 outline-none bg-white/10 text-slate-100"
        >
          <option value="" className="text-black">Select Device Type</option>
          <option className="text-black">Laptop</option>
          <option className="text-black">Mobile</option>
          <option className="text-black">Tablet</option>
        </select>

        {/* Location (Dropdown + manual typing allowed) */}
        <input
          list="city-options"
          type="text"
          name="Location"
          placeholder="Location (city name)"
          value={form.Location}
          onChange={handleChange}
          required
          className="col-span-2 border border-white/40 p-3 rounded-lg focus:ring-2 focus:ring-fuchsia-400 outline-none bg-white/10 text-slate-100"
        />
        <datalist id="city-options">
          <option value="Sydney" />
          <option value="New York" />
          <option value="Mumbai" />
          <option value="Tokyo" />
          <option value="London" />
        </datalist>

        {/* Card Type */}
        <select
          required
          name="Card_Type"
          value={form.Card_Type}
          onChange={handleChange}
          className="border border-white/40 p-3 rounded-lg focus:ring-2 focus:ring-fuchsia-400 outline-none bg-white/10 "
        >
          <option value="" className="text-black">Select Card Type</option>
          <option className="text-black">Amex</option>
          <option className="text-black">Mastercard</option>
          <option className="text-black"> Visa</option>
          <option className="text-black">Discover</option>
           <option className="text-black">Other</option>
        </select>

        {/* Card Age */}
        <input
          type="number"
          name="Card_Age"
          placeholder="Card Age (months)"
          value={form.Card_Age}
          onChange={handleChange}
          required
          className="border border-white/40 p-3 rounded-lg focus:ring-2 focus:ring-fuchsia-400 outline-none bg-white/10 text-slate-100"
        />

        {/* Authentication Method */}
        <select
          required
          name="Authentication_Method"
          value={form.Authentication_Method}
          onChange={handleChange}
          className="border border-white/40 p-3 rounded-lg focus:ring-2 focus:ring-fuchsia-400 outline-none bg-white/10 text-slate-100"
        >
          <option value="" className="text-black">Authentication Method</option>
          <option className="text-black">Biometric</option>
          <option className="text-black">Password</option>
          <option className="text-black">OTP</option>
          <option className="text-black">PIN</option>
        </select>

        {/* Daily Transaction Count */}
        <input
          type="number"
          name="Daily_Transaction_Count"
          placeholder="Daily Transaction Count"
          value={form.Daily_Transaction_Count}
          onChange={handleChange}
          required
          className="border border-white/40 p-3 rounded-lg focus:ring-2 focus:ring-fuchsia-400 outline-none bg-white/10 text-slate-100"
        />

        {/* Avg Transaction (7d) */}
        <input
          type="number"
          name="Avg_Transaction_Amount_7d"
          placeholder="Avg Transaction Amount (7d)"
          value={form.Avg_Transaction_Amount_7d}
          onChange={handleChange}
          required
          className="border border-white/40 p-3 rounded-lg focus:ring-2 focus:ring-fuchsia-400 outline-none bg-white/10 text-slate-100"
        />

        {/* Failed Transactions (7d) */}
        <input
          type="number"
          name="Failed_Transaction_Count_7d"
          placeholder="Failed Transaction Count (7d)"
          value={form.Failed_Transaction_Count_7d}
          onChange={handleChange}
          required
          className="border border-white/40 p-3 rounded-lg focus:ring-2 focus:ring-fuchsia-400 outline-none bg-white/10 text-slate-100"
        />

        {/* Submit Button */}
        <div className="col-span-2 flex justify-center pt-4">
          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-violet-700 hover:bg-fuchsia-700 text-white text-lg px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-fuchsia-400/40"
          >
            Predict Fraud
            <Shield className="w-5 h-5" />
          </button>
        </div>
      </form>

      {/* Result Gauge */}
      {result && (
        <div className="mt-16 w-full h-full" ref={meterRef}>
                <FraudMeter probability={gaugeValue} />

          {/* <div className="relative w-40 h-40">
            <svg className="w-full h-full" viewBox="0 0 36 36">
              <path
                className="text-slate-800"
                d="M18 2.0845
                   a 15.9155 15.9155 0 0 1 0 31.831
                   a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#444"
                strokeWidth="2"
              />
              <path
                className="text-fuchsia-400"
                d="M18 2.0845
                   a 15.9155 15.9155 0 0 1 0 31.831"
                fill="none"
                stroke="#ec4899"
                strokeWidth="2"
                strokeDasharray={`${gaugeValue}, 100`}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-xl font-bold text-slate-100">
              {gaugeValue.toFixed(0)}%
            </div>
          </div>
          <p className="text-slate-100 font-semibold">
            {gaugeValue > 50 ? "High Fraud Risk" : "Low Fraud Risk"}
          </p> */}
          
        </div>


      )}

      
    </div>
  );
}
