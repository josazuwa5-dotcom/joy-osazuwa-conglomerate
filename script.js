const roleButton = document.getElementById('roleButton');

if (roleButton) {
  roleButton.addEventListener('click', () => {
    const roles = [
      'COO',
      'CFO',
      'Chief Strategy Officer',
      'Chief Growth Officer',
      'Chief Risk & Partnerships Officer',
      'Chief Operations Officer'
    ];

    const suggestions = [
      'Joel Osazuwa — COO',
      'Pearl Osazuwa — CFO',
      'Praiselove — Chief Growth Officer',
      'Gideon Ojala — Chief Risk & Partnerships Officer',
      'Joseph Osazuwa — Chief Operations Officer',
      'Joy Osazuwa — CEO'
    ];

    const roleSummary = `Suggested fit: ${suggestions.join(' | ')}`;
    const existing = roleButton.textContent;
    roleButton.textContent = 'Role preferences prepared';
    roleButton.setAttribute('title', roleSummary);
    roleButton.dataset.roles = roles.join(', ');

    if (existing === 'Assign role preferences') {
      console.log(roleSummary);
    }
  });
}
