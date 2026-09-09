```jsx
import React, { useState } from "react";

function App() {

  const [car, setCar] = useState({
    brand: "",
    year: "",
    km: "",
    engine: "",
    mileage: "",
    fuel: "Petrol",
    transmission: "Manual"
  });

  const [price, setPrice] = useState(null);

  // Handle input values
  const handleChange = (e) => {
    setCar({
      ...car,
      [e.target.name]: e.target.value
    });
  };

  // Car price prediction
  const predictPrice = (e) => {
    e.preventDefault();

    const year = Number(car.year);
    const km = Number(car.km);
    const engine = Number(car.engine);
    const mileage = Number(car.mileage);

    /*
      Simple demonstration prediction formula.
      For a real ML project, replace this with
      a trained Python/Flask model.
    */

    let predictedPrice =
      (year - 2000) * 60000 +
      engine * 2500 +
      mileage * 10000 -
      km * 0.8;

    // Fuel adjustment
    if (car.fuel === "Diesel") {
      predictedPrice += 50000;
    }

    if (car.fuel === "Electric") {
      predictedPrice += 150000;
    }

    // Transmission adjustment
    if (car.transmission === "Automatic") {
      predictedPrice += 75000;
    }

    // Minimum price
    if (predictedPrice < 50000) {
      predictedPrice = 50000;
    }

    setPrice(Math.round(predictedPrice));
  };

  // Reset form
  const resetForm = () => {
    setCar({
      brand: "",
      year: "",
      km: "",
      engine: "",
      mileage: "",
      fuel: "Petrol",
      transmission: "Manual"
    });

    setPrice(null);
  };

  return (

    <div style={styles.page}>

      {/* Main Container */}

      <div style={styles.container}>

        {/* Header */}

        <div style={styles.header}>

          <h1>🚗 Car Price Prediction</h1>

          <p>
            Machine Learning Based Car Price Estimation
          </p>

        </div>


        {/* Input Form */}

        <form onSubmit={predictPrice}>

          <h2 style={styles.heading}>
            Enter Car Details
          </h2>


          {/* Brand */}

          <label style={styles.label}>
            Car Brand
          </label>

          <input
            type="text"
            name="brand"
            value={car.brand}
            onChange={handleChange}
            placeholder="Example: Toyota"
            required
            style={styles.input}
          />


          {/* Year */}

          <label style={styles.label}>
            Manufacturing Year
          </label>

          <input
            type="number"
            name="year"
            value={car.year}
            onChange={handleChange}
            placeholder="Example: 2022"
            min="1990"
            max="2026"
            required
            style={styles.input}
          />


          {/* Kilometers */}

          <label style={styles.label}>
            Kilometers Driven
          </label>

          <input
            type="number"
            name="km"
            value={car.km}
            onChange={handleChange}
            placeholder="Example: 25000"
            required
            style={styles.input}
          />


          {/* Engine */}

          <label style={styles.label}>
            Engine Capacity (CC)
          </label>

          <input
            type="number"
            name="engine"
            value={car.engine}
            onChange={handleChange}
            placeholder="Example: 1500"
            required
            style={styles.input}
          />


          {/* Mileage */}

          <label style={styles.label}>
            Mileage (KM/L)
          </label>

          <input
            type="number"
            name="mileage"
            value={car.mileage}
            onChange={handleChange}
            placeholder="Example: 18"
            required
            style={styles.input}
          />


          {/* Fuel */}

          <label style={styles.label}>
            Fuel Type
          </label>

          <select
            name="fuel"
            value={car.fuel}
            onChange={handleChange}
            style={styles.input}
          >

            <option value="Petrol">
              Petrol
            </option>

            <option value="Diesel">
              Diesel
            </option>

            <option value="Electric">
              Electric
            </option>

          </select>


          {/* Transmission */}

          <label style={styles.label}>
            Transmission
          </label>

          <select
            name="transmission"
            value={car.transmission}
            onChange={handleChange}
            style={styles.input}
          >

            <option value="Manual">
              Manual
            </option>

            <option value="Automatic">
              Automatic
            </option>

          </select>


          {/* Buttons */}

          <div style={styles.buttonContainer}>

            <button
              type="submit"
              style={styles.predictButton}
            >
              🔮 Predict Price
            </button>

            <button
              type="button"
              onClick={resetForm}
              style={styles.resetButton}
            >
              🔄 Reset
            </button>

          </div>

        </form>


        {/* Prediction Projection */}

        {price !== null && (

          <div style={styles.result}>

            <h2>
              📊 Prediction Result
            </h2>

            <p>
              Car Brand
            </p>

            <h3>
              {car.brand}
            </h3>

            <p>
              Estimated Market Price
            </p>

            <div style={styles.price}>

              ₹ {price.toLocaleString("en-IN")}

            </div>

            <p style={styles.note}>

              This is an estimated price based on
              the entered vehicle specifications.

            </p>

          </div>

        )}


        {/* Footer */}

        <div style={styles.footer}>

          <p>
            Car Price Prediction System
          </p>

          <p>
            Developed using React
          </p>

        </div>

      </div>

    </div>
  );
}


/* =========================
      CSS STYLES
   ========================= */

const styles = {

  page: {
    minHeight: "100vh",
    backgroundColor: "#eef2f7",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "30px",
    fontFamily: "Arial, sans-serif"
  },

  container: {
    width: "500px",
    backgroundColor: "#ffffff",
    padding: "35px",
    borderRadius: "15px",
    boxShadow: "0 5px 25px rgba(0,0,0,0.15)"
  },

  header: {
    textAlign: "center",
    marginBottom: "25px"
  },

  heading: {
    color: "#1e293b",
    marginBottom: "20px"
  },

  label: {
    display: "block",
    fontWeight: "bold",
    marginTop: "15px",
    marginBottom: "7px",
    color: "#334155"
  },

  input: {
    width: "100%",
    padding: "12px",
    border: "1px solid #cbd5e1",
    borderRadius: "7px",
    fontSize: "15px",
    boxSizing: "border-box"
  },

  buttonContainer: {
    display: "flex",
    gap: "10px",
    marginTop: "25px"
  },

  predictButton: {
    flex: 2,
    padding: "13px",
    border: "none",
    borderRadius: "7px",
    backgroundColor: "#2563eb",
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer"
  },

  resetButton: {
    flex: 1,
    padding: "13px",
    border: "none",
    borderRadius: "7px",
    backgroundColor: "#64748b",
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer"
  },

  result: {
    marginTop: "30px",
    padding: "25px",
    textAlign: "center",
    backgroundColor: "#eff6ff",
    borderRadius: "12px",
    border: "2px solid #2563eb"
  },

  price: {
    fontSize: "35px",
    fontWeight: "bold",
    color: "#16a34a",
    margin: "15px 0"
  },

  note: {
    fontSize: "13px",
    color: "#64748b"
  },

  footer: {
    marginTop: "30px",
    textAlign: "center",
    color: "#64748b",
    fontSize: "13px"
  }

};

export default App;
```
