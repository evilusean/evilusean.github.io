'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const letters = [
    { upper: 'А', lower: 'а', name: 'a', cue: 'ah, as in father', note: 'A clear open vowel.' },
    { upper: 'Б', lower: 'б', name: 'be', cue: 'beh; the sound b', note: 'Like b in “book”.' },
    { upper: 'В', lower: 'в', name: 've', cue: 'veh; the sound v', note: 'Like v in “voice”.' },
    { upper: 'Г', lower: 'г', name: 'ge', cue: 'geh; the sound g', note: 'Like g in “go”.' },
    { upper: 'Д', lower: 'д', name: 'de', cue: 'deh; the sound d', note: 'Like d in “day”.' },
    { upper: 'Е', lower: 'е', name: 'ye', cue: 'yeh', note: 'Often sounds like “ye” at the start of a word.' },
    { upper: 'Ё', lower: 'ё', name: 'yo', cue: 'yo', note: 'Like “yo” in “yoga”.' },
    { upper: 'Ж', lower: 'ж', name: 'zhe', cue: 'zheh', note: 'Like the s in “measure”.' },
    { upper: 'З', lower: 'з', name: 'ze', cue: 'zeh; the sound z', note: 'Like z in “zoo”.' },
    { upper: 'И', lower: 'и', name: 'i', cue: 'ee', note: 'Like ee in “see”.' },
    { upper: 'Й', lower: 'й', name: 'i kratkoye', cue: 'short y glide', note: 'Like y at the end of “boy”.' },
    { upper: 'К', lower: 'к', name: 'ka', cue: 'kah; the sound k', note: 'Like k in “kite”.' },
    { upper: 'Л', lower: 'л', name: 'el', cue: 'el; the sound l', note: 'Like l in “lamp”.' },
    { upper: 'М', lower: 'м', name: 'em', cue: 'em; the sound m', note: 'Like m in “map”.' },
    { upper: 'Н', lower: 'н', name: 'en', cue: 'en; the sound n', note: 'Like n in “name”.' },
    { upper: 'О', lower: 'о', name: 'o', cue: 'oh', note: 'Like o in “more” when stressed.' },
    { upper: 'П', lower: 'п', name: 'pe', cue: 'peh; the sound p', note: 'Like p in “spot”.' },
    { upper: 'Р', lower: 'р', name: 'er', cue: 'rolled r', note: 'Tap or trill the tongue near the front of the mouth.' },
    { upper: 'С', lower: 'с', name: 'es', cue: 'ess; the sound s', note: 'Like s in “sun”.' },
    { upper: 'Т', lower: 'т', name: 'te', cue: 'teh; the sound t', note: 'Like t in “stop”.' },
    { upper: 'У', lower: 'у', name: 'u', cue: 'oo', note: 'Like oo in “moon”.' },
    { upper: 'Ф', lower: 'ф', name: 'ef', cue: 'ef; the sound f', note: 'Like f in “fish”.' },
    { upper: 'Х', lower: 'х', name: 'kha', cue: 'khah', note: 'A breathy sound made at the back of the mouth.' },
    { upper: 'Ц', lower: 'ц', name: 'tse', cue: 'tseh; the sound ts', note: 'Like ts at the end of “cats”.' },
    { upper: 'Ч', lower: 'ч', name: 'che', cue: 'cheh; the sound ch', note: 'Like ch in “chat”.' },
    { upper: 'Ш', lower: 'ш', name: 'sha', cue: 'shah; the sound sh', note: 'Like sh in “ship”, pronounced firmly.' },
    { upper: 'Щ', lower: 'щ', name: 'shcha', cue: 'shchah', note: 'A long, soft sh-like sound.' },
    { upper: 'Ъ', lower: 'ъ', name: 'tvyordy znak', cue: 'hard sign; no sound', note: 'Separates a consonant from a following softened vowel.' },
    { upper: 'Ы', lower: 'ы', name: 'y', cue: 'a firm central vowel', note: 'There is no exact English equivalent; keep the tongue back.' },
    { upper: 'Ь', lower: 'ь', name: 'myagky znak', cue: 'soft sign; no sound', note: 'Softens the consonant before it.' },
    { upper: 'Э', lower: 'э', name: 'e', cue: 'eh', note: 'Like e in “met”, without a y-glide.' },
    { upper: 'Ю', lower: 'ю', name: 'yu', cue: 'yoo', note: 'Like “you”.' },
    { upper: 'Я', lower: 'я', name: 'ya', cue: 'yah', note: 'Like “ya” in “yard”.' }
  ];
  const trueFriends = ['А', 'К', 'М', 'О', 'Т'];
  const falseFriends = ['В', 'Е', 'Н', 'Р', 'С', 'У', 'Х'];
  const selectionGroups = {
    trueFriends,
    falseFriends,
    newShapes: letters
      .filter((letter) => !trueFriends.includes(letter.upper) && !falseFriends.includes(letter.upper))
      .map((letter) => letter.upper),
    all: letters.map((letter) => letter.upper)
  };
  const storageKey = 'cyrillic-drop-progress-v1';
  const app = document.getElementById('app');
  const elements = {
    tabs: [...document.querySelectorAll('.mode-tab')],
    saverTab: document.getElementById('saver-tab'),
    quizTab: document.getElementById('quiz-tab'),
    panel: document.getElementById('practice-panel'),
    stage: document.querySelector('.letter-stage'),
    stageLabel: document.getElementById('stage-label'),
    count: document.getElementById('letter-count'),
    letterWrap: document.getElementById('letter-wrap'),
    mainLetter: document.getElementById('letter-main'),
    lowerLetter: document.getElementById('letter-lower'),
    answer: document.getElementById('answer'),
    letterName: document.getElementById('letter-name'),
    soundCue: document.getElementById('sound-cue'),
    soundNote: document.getElementById('sound-note'),
    recallPrompt: document.getElementById('recall-prompt'),
    saverControls: document.getElementById('saver-controls'),
    quizControls: document.getElementById('quiz-controls'),
    playButton: document.getElementById('play-button'),
    delaySelect: document.getElementById('delay-select'),
    markCurrent: document.getElementById('mark-current'),
    sequenceSelect: document.getElementById('sequence-select'),
    autoAudio: document.getElementById('auto-audio'),
    audioButton: document.getElementById('audio-button'),
    fullscreen: document.getElementById('fullscreen-button'),
    reveal: document.getElementById('reveal-button'),
    needsWork: document.getElementById('needs-work-button'),
    know: document.getElementById('know-button'),
    skip: document.getElementById('skip-button'),
    practiceFilter: document.getElementById('practice-filter'),
    practiceCount: document.getElementById('practice-count'),
    practiceList: document.getElementById('practice-list'),
    practiceListEmpty: document.getElementById('practice-list-empty'),
    copyPracticeList: document.getElementById('copy-practice-list'),
    clearPracticeList: document.getElementById('clear-practice-list'),
    knownCount: document.getElementById('known-count'),
    remainingCount: document.getElementById('remaining-count'),
    grid: document.getElementById('alphabet-grid'),
    selectionPresets: [...document.querySelectorAll('.selection-preset')],
    selectionStatus: document.getElementById('selection-status'),
    progressHint: document.getElementById('progress-hint')
  };

  let saved = { practice: [], known: [] };
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (stored && Array.isArray(stored.practice) && Array.isArray(stored.known)) {
      saved = { ...stored, selected: Array.isArray(stored.selected) ? stored.selected : [] };
    }
  } catch {
    saved = { practice: [], known: [] };
  }

  if (!Array.isArray(saved.selected)) saved.selected = [];
  saved.selected = [...new Set(saved.selected.filter((upper) => letters.some((letter) => letter.upper === upper)))];

  let mode = 'saver';
  let currentIndex = saved.selected.length > 0
    ? letters.findIndex((letter) => saved.selected.includes(letter.upper))
    : 0;
  let isRunning = true;
  let isRevealed = false;
  let practiceOnly = false;
  let revealTimer;
  let nextTimer;
  const letterAudio = new Audio();
  letterAudio.preload = 'none';
  app.dataset.mode = mode;

  function persistProgress() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(saved));
    } catch {
      elements.progressHint.textContent = 'Progress could not be saved in this browser session.';
    }
    renderProgress();
  }

  function saveForPractice(letter) {
    saved.practice = [...new Set([...saved.practice, letter.upper])];
    saved.known = saved.known.filter((item) => item !== letter.upper);
    persistProgress();
    elements.progressHint.textContent = `${letter.upper} is saved in your practice list.`;
  }

  function removeFromPractice(upper) {
    saved.practice = saved.practice.filter((item) => item !== upper);
    if (mode === 'quiz' && practiceOnly) {
      if (saved.practice.length === 0) {
        practiceOnly = false;
      } else if (!saved.practice.includes(letters[currentIndex].upper)) {
        currentIndex = letters.findIndex((letter) => saved.practice.includes(letter.upper));
      }
    }
    persistProgress();
    if (mode === 'quiz') showLetter();
  }

  function clearPracticeList() {
    if (saved.practice.length === 0) return;
    saved.practice = [];
    practiceOnly = false;
    persistProgress();
    if (mode === 'quiz') showLetter();
    elements.progressHint.textContent = 'Practice list cleared.';
  }

  function applySelectionGroup(groupName) {
    const group = selectionGroups[groupName];
    if (!group) return;
    saved.selected = [...group];
    practiceOnly = false;
    currentIndex = groupName === 'all' ? 0 : letters.findIndex((letter) => letter.upper === group[0]);
    persistProgress();
    showLetter();
  }

  function renderProgress() {
    const practice = new Set(saved.practice);
    const known = new Set(saved.known);
    const selected = new Set(saved.selected);
    elements.selectionPresets.forEach((button) => {
      const group = selectionGroups[button.dataset.selectionGroup];
      const isAll = button.dataset.selectionGroup === 'all';
      const isActive = isAll
        ? selected.size === 0 || selected.size === group.length
        : selected.size === group.length && group.every((upper) => selected.has(upper));
      button.setAttribute('aria-pressed', String(isActive));
    });
    elements.practiceCount.textContent = practice.size;
    elements.knownCount.textContent = known.size;
    elements.remainingCount.textContent = letters.length - known.size;
    elements.practiceFilter.disabled = practice.size === 0 || selected.size > 0;
    elements.practiceFilter.setAttribute('aria-pressed', String(practiceOnly));
    elements.practiceFilter.classList.toggle('is-active', practiceOnly);
    const practiceLetters = letters.filter((letter) => practice.has(letter.upper));
    elements.copyPracticeList.disabled = practiceLetters.length === 0;
    elements.clearPracticeList.disabled = practiceLetters.length === 0;
    elements.practiceListEmpty.hidden = practiceLetters.length > 0;
    elements.practiceList.replaceChildren(...practiceLetters.map((letter) => {
      const index = letters.indexOf(letter);
      const entry = document.createElement('div');
      entry.className = 'practice-entry';
      const reviewButton = document.createElement('button');
      reviewButton.type = 'button';
      reviewButton.className = 'practice-entry-review';
      reviewButton.disabled = selected.size > 0 && !selected.has(letter.upper);
      reviewButton.setAttribute('aria-label', `Review ${letter.upper}, ${letter.cue}`);
      reviewButton.innerHTML = `<span class="practice-entry-letters">${letter.upper} ${letter.lower}</span><span class="practice-entry-cue">${letter.cue}</span>`;
      reviewButton.addEventListener('click', () => {
        currentIndex = index;
        if (mode !== 'quiz') setMode('quiz');
        else showLetter();
      });
      const removeButton = document.createElement('button');
      removeButton.type = 'button';
      removeButton.className = 'practice-entry-remove';
      removeButton.textContent = '×';
      removeButton.setAttribute('aria-label', `Remove ${letter.upper} from practice list`);
      removeButton.title = `Remove ${letter.upper}`;
      removeButton.addEventListener('click', () => removeFromPractice(letter.upper));
      entry.append(reviewButton, removeButton);
      return entry;
    }));
    elements.grid.replaceChildren(...letters.map((letter, index) => {
      const button = document.createElement('button');
      const state = practice.has(letter.upper) ? 'practice' : known.has(letter.upper) ? 'known' : 'new';
      button.type = 'button';
      button.className = `alphabet-letter${selected.has(letter.upper) ? ' is-selected' : ''}${index === currentIndex ? ' is-current' : ''}`;
      button.dataset.state = state;
      button.textContent = letter.upper;
      button.setAttribute('aria-label', `${letter.upper}, ${selected.has(letter.upper) ? 'selected to learn' : 'not selected'}; ${state === 'practice' ? 'needs practice' : state === 'known' ? 'known' : 'not rated'}`);
      button.setAttribute('aria-pressed', String(selected.has(letter.upper)));
      button.addEventListener('click', () => {
        if (selected.has(letter.upper)) {
          saved.selected = saved.selected.filter((item) => item !== letter.upper);
        } else {
          saved.selected = [...saved.selected, letter.upper];
        }
        practiceOnly = false;
        currentIndex = index;
        persistProgress();
        showLetter();
      });
      return button;
    }));
    elements.selectionStatus.textContent = selected.size > 0
      ? `${selected.size} ${selected.size === 1 ? 'letter' : 'letters'} selected · selection overrides practice review`
      : 'No selection · all letters included';
    const currentLetter = letters[currentIndex];
    const isInPractice = practice.has(currentLetter.upper);
    elements.markCurrent.textContent = isInPractice ? '✓ In practice list' : '＋ Practise this';
    elements.markCurrent.setAttribute('aria-pressed', String(isInPractice));
    if (practiceOnly && practice.size === 0) {
      practiceOnly = false;
      elements.practiceFilter.setAttribute('aria-pressed', 'false');
    }
  }

  async function copyPracticeList() {
    const practiceLetters = letters.filter((letter) => saved.practice.includes(letter.upper));
    if (practiceLetters.length === 0) return;
    const text = practiceLetters.map((letter) => `${letter.upper} ${letter.lower} - ${letter.cue}`).join('\n');
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.setAttribute('readonly', '');
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.select();
      const copied = document.execCommand('copy');
      textArea.remove();
      if (!copied) {
        elements.progressHint.textContent = 'Could not copy the practice list in this browser.';
        return;
      }
    }
    elements.progressHint.textContent = `Copied ${practiceLetters.length} ${practiceLetters.length === 1 ? 'letter' : 'letters'} to your clipboard.`;
  }

  function revealAnswer() {
    isRevealed = true;
    const letter = letters[currentIndex];
    elements.letterName.textContent = letter.name;
    elements.soundCue.textContent = letter.cue;
    elements.soundNote.textContent = letter.note;
    elements.answer.hidden = false;
    elements.recallPrompt.hidden = true;
    elements.reveal.hidden = true;
    elements.know.hidden = false;
    elements.letterWrap.classList.add('is-revealed');
    if (elements.autoAudio.checked) playLetterAudio();
  }

  function playLetterAudio() {
    const letter = letters[currentIndex];
    const fileName = `Ru-${String(currentIndex + 1).padStart(2, '0')}-буква-${letter.upper}.ogg`;
    letterAudio.pause();
    letterAudio.src = `https://commons.wikimedia.org/wiki/Special:Redirect/file/${encodeURIComponent(fileName)}`;
    letterAudio.currentTime = 0;
    letterAudio.play().catch(() => {
      elements.progressHint.textContent = 'Audio could not load. Check your internet connection and try again.';
    });
  }

  function clearTimers() {
    window.clearTimeout(revealTimer);
    window.clearTimeout(nextTimer);
  }

  function getCandidates() {
    const selected = new Set(saved.selected);
    let candidates = letters.map((_, index) => index);
    if (selected.size > 0) {
      return candidates.filter((index) => selected.has(letters[index].upper));
    }
    if (mode === 'quiz' && practiceOnly) {
      const practiceSet = new Set(saved.practice);
      candidates = candidates.filter((index) => practiceSet.has(letters[index].upper));
    }
    return candidates;
  }

  function showLetter() {
    clearTimers();
    isRevealed = false;
    const letter = letters[currentIndex];
    elements.mainLetter.textContent = letter.upper;
    elements.lowerLetter.textContent = letter.lower;
    const candidates = getCandidates();
    const position = candidates.indexOf(currentIndex);
    elements.count.textContent = `${String(position === -1 ? currentIndex + 1 : position + 1).padStart(2, '0')} / ${candidates.length}`;
    elements.answer.hidden = true;
    elements.recallPrompt.hidden = false;
    elements.reveal.hidden = false;
    elements.know.hidden = true;
    elements.letterWrap.classList.remove('is-revealed', 'drop-in');
    void elements.letterWrap.offsetWidth;
    elements.letterWrap.classList.toggle('drop-in', mode === 'saver' && isRunning);
    elements.stageLabel.textContent = mode === 'saver' ? 'Falling letter' : practiceOnly ? 'Practice letter' : 'Your turn';
    elements.recallPrompt.textContent = mode === 'saver'
      ? 'Try to name it before the sound appears.'
      : 'What sound does this letter make?';
    renderProgress();

    if (mode === 'saver' && isRunning) {
      const revealDelay = Number(elements.delaySelect.value) * 1000;
      revealTimer = window.setTimeout(revealAnswer, revealDelay);
      nextTimer = window.setTimeout(nextLetter, revealDelay + 3000);
    }
  }

  function nextLetter() {
    let candidates = getCandidates();
    if (candidates.length === 0) return;
    if (mode === 'saver' && elements.sequenceSelect.value === 'sequential') {
      const currentPosition = candidates.indexOf(currentIndex);
      currentIndex = candidates[currentPosition < 0 ? 0 : (currentPosition + 1) % candidates.length];
      showLetter();
      return;
    }
    if (candidates.length > 1) {
      candidates = candidates.filter((index) => index !== currentIndex);
    }
    currentIndex = candidates[Math.floor(Math.random() * candidates.length)] ?? 0;
    showLetter();
  }

  function moveLetter(direction) {
    const candidates = getCandidates();
    if (candidates.length === 0) return;
    const currentPosition = candidates.indexOf(currentIndex);
    const nextPosition = currentPosition === -1
      ? direction > 0 ? 0 : candidates.length - 1
      : (currentPosition + direction + candidates.length) % candidates.length;
    currentIndex = candidates[nextPosition];
    showLetter();
  }

  function setMode(nextMode) {
    mode = nextMode;
    app.dataset.mode = mode;
    clearTimers();
    isRunning = mode === 'saver';
    elements.saverTab.classList.toggle('is-active', mode === 'saver');
    elements.quizTab.classList.toggle('is-active', mode === 'quiz');
    elements.saverTab.setAttribute('aria-selected', String(mode === 'saver'));
    elements.quizTab.setAttribute('aria-selected', String(mode === 'quiz'));
    elements.panel.setAttribute('aria-labelledby', mode === 'saver' ? 'saver-tab' : 'quiz-tab');
    elements.saverControls.hidden = mode !== 'saver';
    elements.quizControls.hidden = mode !== 'quiz';
    elements.playButton.textContent = isRunning ? 'Pause sequence' : 'Start sequence';
    elements.stage.classList.toggle('is-quiz', mode === 'quiz');
    showLetter();
  }

  elements.tabs.forEach((tab) => tab.addEventListener('click', () => setMode(tab.dataset.mode)));
  elements.selectionPresets.forEach((button) => {
    button.addEventListener('click', () => applySelectionGroup(button.dataset.selectionGroup));
  });
  elements.playButton.addEventListener('click', () => {
    isRunning = !isRunning;
    elements.playButton.textContent = isRunning ? 'Pause sequence' : 'Start sequence';
    showLetter();
  });
  elements.delaySelect.addEventListener('change', () => {
    if (mode === 'saver' && isRunning) showLetter();
  });
  elements.sequenceSelect.addEventListener('change', () => {
    if (mode === 'saver' && isRunning) showLetter();
  });
  elements.reveal.addEventListener('click', revealAnswer);
  elements.audioButton.addEventListener('click', playLetterAudio);
  elements.skip.addEventListener('click', () => {
    revealAnswer();
    if (!elements.autoAudio.checked) playLetterAudio();
  });
  elements.needsWork.addEventListener('click', () => {
    saveForPractice(letters[currentIndex]);
    nextLetter();
  });
  elements.know.addEventListener('click', () => {
    const letter = letters[currentIndex].upper;
    saved.known = [...new Set([...saved.known, letter])];
    saved.practice = saved.practice.filter((item) => item !== letter);
    persistProgress();
    nextLetter();
  });
  elements.markCurrent.addEventListener('click', () => {
    const letter = letters[currentIndex].upper;
    if (saved.practice.includes(letter)) {
      saved.practice = saved.practice.filter((item) => item !== letter);
    } else {
      saved.practice = [...new Set([...saved.practice, letter])];
      saved.known = saved.known.filter((item) => item !== letter);
    }
    persistProgress();
  });
  elements.practiceFilter.addEventListener('click', () => {
    practiceOnly = !practiceOnly;
    if (practiceOnly) {
      if (mode !== 'quiz') setMode('quiz');
      nextLetter();
    } else {
      showLetter();
    }
    renderProgress();
  });
  elements.copyPracticeList.addEventListener('click', copyPracticeList);
  elements.clearPracticeList.addEventListener('click', clearPracticeList);
  elements.fullscreen.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await app.requestFullscreen();
    } catch {
      elements.progressHint.textContent = 'Full screen is not available in this browser.';
    }
  });
  document.addEventListener('keydown', (event) => {
    const target = event.target;
    const isFormControl = target instanceof HTMLElement && target.closest('input, select, textarea');
    if (event.code === 'Space' && !event.repeat) {
      if (isFormControl) return;
      event.preventDefault();
      saveForPractice(letters[currentIndex]);
      return;
    }
    if (isFormControl) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      moveLetter(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  document.addEventListener('fullscreenchange', () => {
    const active = Boolean(document.fullscreenElement);
    elements.fullscreen.textContent = active ? '×' : '⛶';
    elements.fullscreen.setAttribute('aria-label', active ? 'Exit full screen' : 'Enter full screen');
    elements.fullscreen.title = active ? 'Exit full screen' : 'Enter full screen';
  });

  renderProgress();
  showLetter();
});