export const TYPES = {
  web: { label: "Web app / SaaS", scope: ["User accounts and roles", "Core workflow screens", "Database and API", "Cloud deployment"], ask: "How many users do you expect at launch?" },
  mobile: { label: "Mobile app", scope: ["Android / iOS screens", "Sign-in", "Backend API", "App store release"], ask: "Do you need Android, iOS or both?" },
  ai: { label: "AI automation", scope: ["Workflow mapping", "AI agent or LLM integration", "Human review step", "Usage monitoring"], ask: "What data or documents will the AI work with?" },
  marketing: { label: "Digital marketing / SEO", scope: ["Current-state audit", "Technical SEO fixes", "Conversion tracking", "Monthly reporting"], ask: "Which channels bring you customers today?" }
};
export const TIMELINES = ["Within 1 month", "1-3 months", "3+ months", "Not sure"];

export function validate(d = {}) {
  const s = (v, max) => String(v ?? "").trim().slice(0, max);
  const lead = { name: s(d.name, 80), email: s(d.email, 120), type: s(d.type, 20), problem: s(d.problem, 1500), features: s(d.features, 800), timeline: s(d.timeline, 30) };
  const errors = [];
  if (!Object.hasOwn(TYPES, lead.type)) errors.push("Choose a project type.");
  if (lead.problem.length < 20) errors.push("Describe the problem in at least 20 characters.");
  if (!TIMELINES.includes(lead.timeline)) errors.push("Choose a timeline.");
  if (!lead.name) errors.push("Enter your name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) errors.push("Enter a valid email.");
  return { lead, errors };
}

export function makeBrief(l) {
  const t = TYPES[l.type];
  const wanted = l.features.split(/[\n,]/).map(x => x.trim()).filter(Boolean);
  const list = a => a.map(x => "- " + x).join("\n");
  return `PROJECT BRIEF: ${t.label}\n\nProblem\n${l.problem}\n\nRequested features\n${wanted.length ? list(wanted) : "- To be discussed"}\n\nSuggested starting scope\n${list(t.scope)}\n\nTimeline: ${l.timeline}\n\nQuestions for the discovery call\n${list([t.ask, "What does success look like after launch?", "What budget range have you set aside?"])}`;
}
