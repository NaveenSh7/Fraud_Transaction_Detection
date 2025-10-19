import { useState } from "react";

export default function CreditPage() {
  const [form, setForm] = useState({
    Age: "",
    Income: "",
    LoanAmount: "",
    LoanDuration: "",
    CreditScore: "",
    EmploymentStatus: "",
    MaritalStatus: "",
    Dependents: "",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:8000/credit_predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setResult(data);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">
        Credit Risk Calculator
      </h1>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-2 gap-4 bg-white shadow-lg p-6 rounded-lg w-[700px]"
      >
        <input
          type="number"
          name="Age"
          placeholder="Age"
          value={form.Age}
          onChange={handleChange}
          className="border p-2 rounded-lg"
        />

        <input
          type="number"
          name="Income"
          placeholder="Monthly Income"
          value={form.Income}
          onChange={handleChange}
          className="border p-2 rounded-lg"
        />

        <input
          type="number"
          name="LoanAmount"
          placeholder="Loan Amount"
          value={form.LoanAmount}
          onChange={handleChange}
          className="border p-2 rounded-lg"
        />

        <input
          type="number"
          name="LoanDuration"
          placeholder="Loan Duration (months)"
          value={form.LoanDuration}
          onChange={handleChange}
          className="border p-2 rounded-lg"
        />

        <input
          type="number"
          name="CreditScore"
          placeholder="Credit Score"
          value={form.CreditScore}
          onChange={handleChange}
          className="border p-2 rounded-lg"
        />

        <select
          name="EmploymentStatus"
          value={form.EmploymentStatus}
          onChange={handleChange}
          className="border p-2 rounded-lg"
        >
          <option value="">Employment Status</option>
          <option>Employed</option>
          <option>Self-Employed</option>
          <option>Unemployed</option>
          <option>Student</option>
        </select>

        <select
          name="MaritalStatus"
          value={form.MaritalStatus}
          onChange={handleChange}
          className="border p-2 rounded-lg"
        >
          <option value="">Marital Status</option>
          <option>Single</option>
          <option>Married</option>
          <option>Divorced</option>
        </select>

        <input
          type="number"
          name="Dependents"
          placeholder="No. of Dependents"
          value={form.Dependents}
          onChange={handleChange}
          className="border p-2 rounded-lg"
        />

        <button
          type="submit"
          className="col-span-2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Calculate Risk
        </button>
      </form>

      {result && (
        <div className="mt-6 text-center">
          <p className="text-lg font-semibold">
            Credit Risk Score:{" "}
            <span className="text-blue-600">
              {(result.risk_score * 100).toFixed(2)}%
            </span>
          </p>
        </div>
      )}
    </div>
  );
}
