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

    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    document.getElementById('rolePreferenceStatus').textContent =
      "An email draft has been prepared without a recipient. Add Joy's address privately if you choose to send it.";
  });
}

const progressForm = document.getElementById('progressForm');

if (progressForm) {
  const storageKey = 'conglomerateProgress';
  const progressList = document.getElementById('progressList');
  const progressStatus = document.getElementById('progressStatus');
  const progressName = document.getElementById('progressName');
  const progressType = document.getElementById('progressType');
  const progressStages = document.getElementById('progressStages');
  let trackers = [];
  let storageAvailable = true;

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (!Array.isArray(saved) || !saved.every((tracker) =>
      tracker && typeof tracker.name === 'string' &&
      ['project', 'routine'].includes(tracker.type) &&
      Array.isArray(tracker.stages) && tracker.stages.length > 0 &&
      tracker.stages.every((stage) => stage && typeof stage.name === 'string' && typeof stage.done === 'boolean')
    )) {
      throw new Error('Invalid saved progress');
    }
    trackers = saved;
  } catch (error) {
    storageAvailable = false;
    progressStatus.textContent = 'Saved progress could not be read. Changes will only last for this page session.';
  }

  function saveProgress() {
    if (!storageAvailable) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(trackers));
    } catch (error) {
      storageAvailable = false;
      progressStatus.textContent = 'Progress could not be saved. Changes will only last for this page session.';
    }
  }

  function renderProgress() {
    progressList.replaceChildren();

    trackers.forEach((tracker, trackerIndex) => {
      const card = document.createElement('article');
      card.className = 'progress-card';
      const heading = document.createElement('h4');
      heading.textContent = `${tracker.name} (${tracker.type})`;
      const summary = document.createElement('p');
      summary.setAttribute('role', 'status');
      const bar = document.createElement('progress');
      bar.max = tracker.stages.length;
      function updateSummary() {
        const completed = tracker.stages.filter((stage) => stage.done).length;
        const percentage = Math.round(completed / tracker.stages.length * 100);
        summary.textContent = `${completed} of ${tracker.stages.length} stages complete (${percentage}%)${completed === tracker.stages.length ? ' — complete' : ''}`;
        bar.value = completed;
        bar.setAttribute('aria-label', `${tracker.name}: ${summary.textContent}`);
      }
      updateSummary();
      const stages = document.createElement('div');
      stages.className = 'progress-stages';

      tracker.stages.forEach((stage, stageIndex) => {
        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = stage.done;
        checkbox.addEventListener('change', () => {
          tracker.stages[stageIndex].done = checkbox.checked;
          saveProgress();
          updateSummary();
        });
        label.append(checkbox, document.createTextNode(stage.name));
        stages.append(label);
      });

      const actions = document.createElement('div');
      actions.className = 'progress-actions';
      if (tracker.type === 'routine') {
        const reset = document.createElement('button');
        reset.type = 'button';
        reset.className = 'button secondary';
        reset.textContent = 'Start next cycle';
        reset.addEventListener('click', () => {
          if (!window.confirm('Clear this routine’s checked stages for a new cycle?')) return;
          tracker.stages.forEach((stage) => { stage.done = false; });
          saveProgress();
          renderProgress();
        });
        actions.append(reset);
      }
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'button secondary';
      remove.textContent = 'Delete tracker';
      remove.addEventListener('click', () => {
        if (!window.confirm(`Delete "${tracker.name}" and its progress?`)) return;
        trackers.splice(trackerIndex, 1);
        saveProgress();
        renderProgress();
      });
      actions.append(remove);
      card.append(heading, summary, bar, stages, actions);
      progressList.append(card);
    });
  }

  progressForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = progressName.value.trim();
    const stages = progressStages.value.split('\n').map((stage) => stage.trim()).filter(Boolean);
    if (!name || stages.length === 0) {
      progressStatus.textContent = 'Enter a name and at least one non-empty stage.';
      return;
    }
    trackers.push({ name, type: progressType.value, stages: stages.map((stage) => ({ name: stage, done: false })) });
    saveProgress();
    progressStatus.textContent = storageAvailable ? '' : 'Progress is not saved and will only last for this page session.';
    progressForm.reset();
    renderProgress();
  });

  renderProgress();
}

const emailCeoUpdate = document.getElementById('emailCeoUpdate');

if (emailCeoUpdate) {
  const subject = 'Conglomerate concept — CEO direction requested';
  const body = [
    'Dear Joy,',
    '',
    'The initial conglomerate concept, website and decision brief are ready for review. The proposed model is a multi-sector ecosystem with shared revenue loops and demand.',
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

  emailCeoUpdate.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
