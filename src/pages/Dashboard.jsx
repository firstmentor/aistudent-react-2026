import { useEffect, useState } from "react";
import axios from "../api/axios";
import "./dashboard.css";

const Dashboard = () => {
  const [results, setResults] = useState([]);
  const [average, setAverage] = useState(0);
  const [aiStatus, setAiStatus] = useState("Average");

  useEffect(() => {
    axios
      .get("/my-results")
      .then((res) => {
        setResults(res.data);

        // 🔢 Average Marks
        if (res.data.length > 0) {
          const total = res.data.reduce(
            (sum, item) => sum + item.marks,
            0
          );
          const avg = total / res.data.length;
          setAverage(avg.toFixed(1));

          // 🤖 Simple AI Logic
          if (avg >= 75) setAiStatus("Excellent");
          else if (avg >= 60) setAiStatus("Good");
          else setAiStatus("Needs Improvement");
        }
      })
      .catch(() => console.log("Unauthorized"));
  }, []);

  return (
    <section className="dashboard">
      <div className="container">
        <h1>Student Dashboard</h1>
        <p className="subtitle">
          Overview of your academic performance and AI-driven insights.
        </p>

        {/* Top Stats */}
        <div className="dash-cards">
          <div className="dash-card">
            <h3>Overall Score</h3>
            <p>{average}%</p>
          </div>

          <div className="dash-card">
            <h3>Total Subjects</h3>
            <p>{results.length}</p>
          </div>

          <div className="dash-card">
            <h3>AI Performance</h3>
            <p className="good">{aiStatus}</p>
          </div>

          <div className="dash-card">
            <h3>Weekly Progress</h3>
            <p>+{Math.floor(average / 10)}%</p>
          </div>
        </div>

        {/* Performance Summary */}
        <div className="dash-section">
          <h2>Performance Summary</h2>
          <div className="summary-box">
            {average >= 70 && <p>✔ Strong overall performance</p>}
            {average < 70 && <p>⚠ Needs improvement in some subjects</p>}
            <p>✔ Keep practicing consistently</p>
          </div>
        </div>

        {/* AI Recommendation Preview */}
        <div className="dash-section">
          <h2>AI Recommendations</h2>
          <div className="recommend-preview">
            {average < 60 && <p>📘 Focus more on weak subjects</p>}
            {average >= 60 && <p>🎥 Continue learning with practice</p>}
            <p>🧪 Attempt weekly mock tests</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
