export const JOBS = [
  { id: 1, role: 'AI Product Engineer', company: 'Vertex Labs', required: ['python','react','llm','prompt engineering','rest api'], nice: ['typescript','vercel','docker'] },
  { id: 2, role: 'Creative 3D Frontend Developer', company: 'Kinetix Studio', required: ['react','typescript','three.js','gsap','css'], nice: ['webgl','framer motion','figma'] },
  { id: 3, role: 'Full-Stack Web Builder', company: 'NovaStack', required: ['react','typescript','node.js','sql','git'], nice: ['vercel','rest api','docker'] },
  { id: 4, role: 'Applied ML / NLP Intern', company: 'DeepCraft AI', required: ['python','nlp','pytorch','sql'], nice: ['llm','hugging face','fastapi'] },
  { id: 5, role: 'Data Analytics Engineer', company: 'PulseMetrics', required: ['sql','python','data visualization','statistics'], nice: ['postgresql','dashboard','forecasting'] },
  { id: 6, role: 'AI Automation Specialist', company: 'FlowOps', required: ['prompt engineering','rest api','automation','python'], nice: ['javascript','webhooks','llm'] },
];
export function matchJobs(skillsInput) {
  const userSet = new Set((Array.isArray(skillsInput) ? skillsInput : String(skillsInput || '').split(',')).map((s) => s.trim().toLowerCase()).filter(Boolean));
  if (!userSet.size) throw new Error('Enter at least one skill');
  return JOBS.map((j) => {
    const reqHit = j.required.filter((s) => userSet.has(s));
    const niceHit = j.nice.filter((s) => userSet.has(s));
    const reqMiss = j.required.filter((s) => !userSet.has(s));
    const fit = Math.round((reqHit.length / j.required.length) * 75 + (niceHit.length / Math.max(1, j.nice.length)) * 25);
    return { ...j, fitScore: fit, matched: [...reqHit, ...niceHit], missing: reqMiss };
  }).sort((a, b) => b.fitScore - a.fitScore);
}