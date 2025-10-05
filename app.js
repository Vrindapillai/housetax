function HouseTaxCalculator() {
  const [houseValue, setHouseValue] = React.useState("");
  const [taxRate, setTaxRate] = React.useState("");

  const house = parseFloat(houseValue) || 0;
  const rate = parseFloat(taxRate) || 0;

  const taxAmount = (house * rate) / 100;
  const totalPayable = house + taxAmount;

  return (
    <div className="container">
      <h1>House Tax Calculator</h1>

      <label>House Value (₹):</label>
      <input
        type="number"
        value={houseValue}
        onChange={(e) => setHouseValue(e.target.value)}
        placeholder="Enter house value"
      />

      <label>Tax Rate (%):</label>
      <input
        type="number"
        value={taxRate}
        onChange={(e) => setTaxRate(e.target.value)}
        placeholder="Enter tax percentage"
      />

      <div className="result">
        <p><strong>House Value:</strong> ₹ {house.toFixed(2)}</p>
        <p><strong>Tax Amount:</strong> ₹ {taxAmount.toFixed(2)}</p>
        <p><strong>Total Payable:</strong> ₹ {totalPayable.toFixed(2)}</p>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<HouseTaxCalculator />);
