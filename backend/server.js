
import express from "express";
import { execSync } from "child_process";

const app = express();
app.use(express.json());

app.post("/execute", (req, res) => {
  const d = req.body;
  try {
    if (d.action === "create_task") {
      execSync(`jira issue create --project ${d.project} --summary "${d.summary}" --description "${d.description}"`);
    }
    if (d.action === "log_work") {
      execSync(`jira issue worklog add ${d.issue_key} --time ${d.time_spent} --comment "${d.description}"`);
    }
    res.json({ status: "ok" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(3001, () => console.log("Backend running on 3001"));
