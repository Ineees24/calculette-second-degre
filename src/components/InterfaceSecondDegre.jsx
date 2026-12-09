import { useState } from "react";
import { solveQuadratic } from "../logic/CalculSecondDegre";
import "./InterfaceSecondDegre.css";
 
// Arrondi à 4 décimales pour l'affichage
const format = (n) => Number.parseFloat(n.toFixed(4));
 
export default function CalculSecondDegre() {
  const [values, setValues] = useState({ a: "", b: "", c: "" });
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
 
  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };
 
  const handleSubmit = (event) => {
    event.preventDefault();
    setResult(null);
    setError("");
 
    const { a, b, c } = values;
    // Number("") vaut 0
    if ([a, b, c].some((v) => v.trim() === "")) {
      setError("Veuillez renseigner a, b et c.");
      return;
    }
 
    try {
      setResult(solveQuadratic(Number(a), Number(b), Number(c)));
    } catch (err) {
      setError(err.message);
    }
  };
 
  return (
    <section className="calculator">
      {/* Écran */}
      <div className="screen" aria-live="polite">
        <p className="screen__equation">ax² + bx + c = 0</p>
 
        {error && (
          <p className="screen__error" role="alert">
            {error}
          </p>
        )}
 
        {!error && !result && <p className="screen__idle">0</p>}
 
        {!error && result && (
          <div className="screen__result">
            <p className="screen__delta">Δ = {format(result.delta)}</p>
 
            {result.type === "two" && (
              <>
                <p className="screen__row">
                  <span>x₁</span>
                  <strong>{format(result.x1)}</strong>
                </p>
                <p className="screen__row">
                  <span>x₂</span>
                  <strong>{format(result.x2)}</strong>
                </p>
              </>
            )}
 
            {result.type === "one" && (
              <p className="screen__row">
                <span>x</span>
                <strong>{format(result.x1)}</strong>
              </p>
            )}
 
            {result.type === "none" && (
              <p className="screen__none">Pas de solution réelle</p>
            )}
          </div>
        )}
      </div>
 
      {/* Touches */}
      <form onSubmit={handleSubmit}>
        <div className="keys">
          {["a", "b", "c"].map((name) => (
            <label key={name} className="key">
              <span className="key__name">{name}</span>
              <input
                type="number"
                step="any"
                inputMode="decimal"
                name={name}
                value={values[name]}
                placeholder="0"
                onChange={handleChange}
              />
            </label>
          ))}
        </div>
        <button type="submit" className="calculate">
          Calculer
        </button>
      </form>
    </section>
  );
}

