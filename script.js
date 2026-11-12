const rolePreferenceForm = document.getElementById('rolePreferenceForm');

if (rolePreferenceForm) {
  rolePreferenceForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('stakeholderName').value;
    const role = document.getElementById('rolePreference').value;
    const strengths = document.getElementById('roleStrengths').value.trim();
    const subject = `C-suite role preference — ${name}`;
    const body = [
      `Name: ${name}`,
      `Preferred role area: ${role}`,
      `Strengths or experience: ${strengths || 'Not provided'}`,
      '',
      'I understand this is a preference for the CEO to consider, not a confirmed appointment.'
    ].join('\n');

    window.location.href = `mailto:joyosazuwa@yahoo.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    document.getElementById('rolePreferenceStatus').textContent =
      'Draft prepared in your email app. Review it and press Send to share your preference with Joy.';
  });
}

const emailCeoUpdate = document.getElementById('emailCeoUpdate');

if (emailCeoUpdate) {
  const subject = 'Conglomerate concept — CEO direction requested';
  const body = [
    'Dear Joy,',
    '',
    'The initial conglomerate concept, website, CEO brief, and private source repository are ready. The proposed model is a multi-sector ecosystem with shared revenue loops and demand.',
    'Repository: https://github.com/josazuwa5-dotcom/joy-osazuwa-conglomerate',
    'The site is not publicly deployed.',
    '',
    'No stakeholder preferences or decisions have been received yet, and no roles are assigned.',
    '',
    'Please advise:',
    '1. Should the first priority be profit capture, ecosystem value, or balanced growth?',
    '2. Which business cluster should we explore first?',
    '3. What changes would you like to the proposed operating model?',
    '',
    'C-suite members can send you their preferred role areas and strengths using the website form.',
    '',
    'Regards,',
    'The leadership design team'
  ].join('\n');

  emailCeoUpdate.href = `mailto:joyosazuwa@yahoo.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
