// LLM stub for MVP: deterministic questions based on role title
export function generateQuestions(roleTitle) {
  // For MVP, always return 6 questions based on roleTitle
  return [
    { q_id: 'q1', text: `Describe your experience with ${roleTitle}.`, type: 'technical' },
    { q_id: 'q2', text: `What is the most challenging project you've done as a ${roleTitle}?`, type: 'technical' },
    { q_id: 'q3', text: `How do you stay updated in your field as a ${roleTitle}?`, type: 'behavioral' },
    { q_id: 'q4', text: `Tell us about a time you solved a difficult problem.`, type: 'behavioral' },
    { q_id: 'q5', text: `How do you handle feedback and criticism?`, type: 'behavioral' },
    { q_id: 'q6', text: `Why do you want this ${roleTitle} role?`, type: 'general' }
  ];
}
