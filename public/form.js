// Sends the project form to Web3Forms.
document.getElementById('f').addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target, s = document.getElementById('s'), d = new FormData(f);
  const tools = d.getAll('tool'); d.delete('tool');
  d.append('power_tools', tools.length ? tools.join(', ') : 'none ticked');
  d.append('access_key', '0cb697bf-313d-40d3-b626-92957b841922');
  d.append('subject', 'The Power of Documentation: project enquiry');
  d.append('from_name', 'The Power of Documentation');
  s.textContent = 'Sending…';
  try {
    const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: d });
    const j = await r.json();
    if (j.success) { f.reset(); s.textContent = 'Thank you. Your message is on its way. I\'ll reply within 2 business days.'; }
    else { s.textContent = 'That did not go through. Please try again in a minute.'; }
  } catch (x) { s.textContent = 'That did not go through. Please check your connection and try again.'; }
});
