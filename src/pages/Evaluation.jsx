import { useEffect, useState } from "react";
import axios from "../api/axios";
import "./evaluation.css";

const Evaluation = () => {
  const [results, setResults] = useState([]);
  const [average, setAverage] = useState(0);
  const [aiStatus, setAiStatus] = useState("Average");

  useEffect(() => {
    axios.get("/my-results")
      .then((res) => {
        setResults(res.data);

        if (res.data.length > 0) {
          const total = res.data.reduce(
            (sum, item) => sum + item.marks,
            0
          );
          const avg = total / res.data.length;
          setAverage(avg.toFixed(1));

          // 🤖 Simple AI Index
          if (avg >= 75) setAiStatus("Excellent");
          else if (avg >= 60) setAiStatus("Good");
          else setAiStatus("Needs Improvement");
        }
      })
      .catch(() => console.log("Unauthorized"));
  }, []);

  // 🎓 Grade Logic
  const getGrade = (marks) => {
    if (marks >= 80) return "A";
    if (marks >= 70) return "B+";
    if (marks >= 60) return "B";
    if (marks >= 50) return "C";
    return "Fail";
  };

  // 🤖 AI Remark
  const getRemark = (marks) => {
    if (marks >= 75) return "Strong";
    if (marks >= 60) return "Average";
    return "Needs Practice";
  };

  return (
    <section className="evaluation">
      <div className="container">
        <h1>Student Evaluation</h1>
        <p className="subtitle">
          AI evaluates student performance based on academics and skills.
        </p>

        {/* Summary Cards */}
        <div className="eval-cards">
          <div className="eval-card">
            <h3>Academic Score</h3>
            <p>{average}%</p>
          </div>

          <div className="eval-card">
            <h3>Total Subjects</h3>
            <p>{results.length}</p>
          </div>

          <div className="eval-card">
            <h3>AI Performance Index</h3>
            <p className="ai-score">{aiStatus}</p>
          </div>
        </div>

        {/* Table */}
        <div className="table-box">
          <h2>Subject-wise Evaluation</h2>
          <table>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Marks</th>
                <th>Grade</th>
                <th>AI Remark</th>
              </tr>
            </thead>
            <tbody>
              {results.map((item) => (
                <tr key={item._id}>
                  <td>{item.subject}</td>
                  <td>{item.marks}</td>
                  <td>{getGrade(item.marks)}</td>
                  <td>{getRemark(item.marks)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* AI Insight */}
        <div className="ai-insight">
          🤖 <strong>AI Insight:</strong>{" "}
          {average >= 70
            ? "Student is performing well overall. Maintain consistency."
            : "Student should focus more on practice and weak subjects."}
        </div>
      </div>
    </section>
  );
};

export default Evaluation;
