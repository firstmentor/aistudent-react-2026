import { useEffect, useState } from "react";
import axios from "../api/axios";
import "./recommendation.css";

const Recommendation = () => {
  const [results, setResults] = useState([]);
  const [strengths, setStrengths] = useState([]);
  const [weaknesses, setWeaknesses] = useState([]);

  useEffect(() => {
    axios.get("/my-results")
      .then((res) => {
        setResults(res.data);

        const strong = [];
        const weak = [];

        res.data.forEach((item) => {
          if (item.marks >= 70) {
            strong.push(item.subject);
          } else {
            weak.push(item.subject);
          }
        });

        setStrengths(strong);
        setWeaknesses(weak);
      })
      .catch(() => console.log("Unauthorized"));
  }, []);

  return (
    <section className="recommendation">
      <div className="container">
        <h1>AI Learning Recommendations</h1>
        <p className="subtitle">
          Personalized learning suggestions generated using AI based on student
          performance.
        </p>

        {/* Strength & Weakness */}
        <div className="summary">
          <div className="summary-box strength">
            <h3>Strengths</h3>
            <ul>
              {strengths.length > 0 ? (
                strengths.map((s, i) => (
                  <li key={i}>✔ Strong in {s}</li>
                ))
              ) : (
                <li>⚠ No strong subjects yet</li>
              )}
            </ul>
          </div>

          <div className="summary-box weakness">
            <h3>Weakness Areas</h3>
            <ul>
              {weaknesses.length > 0 ? (
                weaknesses.map((w, i) => (
                  <li key={i}>⚠ Needs improvement in {w}</li>
                ))
              ) : (
                <li>✔ No weak subjects</li>
              )}
            </ul>
          </div>
        </div>

        {/* Recommendations */}
        <div className="recommend-box">
          <h2>Recommended Learning Path</h2>

          {weaknesses.includes("Programming") && (
            <div className="recommend-card">
              <h3>📘 Programming Practice</h3>
              <p>
                Practice JavaScript & Python daily with mini projects and
                coding challenges.
              </p>
            </div>
          )}

          {weaknesses.length > 0 && (
            <div className="recommend-card">
              <h3>🧪 Weekly Practice Tests</h3>
              <p>
                Attempt weekly assessments to improve accuracy and confidence.
              </p>
            </div>
          )}

          <div className="recommend-card">
            <h3>🎥 Video Tutorials</h3>
            <p>
              Watch beginner to intermediate tutorials for better conceptual
              clarity.
            </p>
          </div>
        </div>

        {/* AI Tip */}
        <div className="ai-tip">
          🤖 <strong>AI Tip:</strong>{" "}
          {weaknesses.length > 0
            ? "Spend more time practicing weak subjects daily."
            : "Maintain your strong performance with regular revision."}
        </div>
      </div>
    </section>
  );
};

export default Recommendation;
