const allowed = new Set(['offer_view', 'demo_start', 'reviewer_interaction', 'pilot_cta_click', 'pilot_request_qualified', 'demo_feedback_submit']);
const displayFields = ['module', 'surface', 'action', 'qualified'];

export function track(event, context = {}) {
  if (!allowed.has(event)) return;
  const properties = Object.fromEntries(displayFields.flatMap((field) => field in context ? [[field, context[field]]] : []));
  try {
    const key = 'leasetrigger-preview-events';
    const previous = JSON.parse(sessionStorage.getItem(key) || '[]');
    sessionStorage.setItem(key, JSON.stringify([...previous.slice(-99), { event, ...properties, time: new Date().toISOString() }]));
  } catch {
    // Analytics must never interrupt the walkthrough.
  }
}
