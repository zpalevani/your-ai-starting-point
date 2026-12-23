const { questions, resources, linksChecked } = window.STARTING_POINT;
const PICK_COUNT = 3;

const find = selector => document.querySelector(selector);

let currentQuestion = 0;
let visitorAnswers = {};
let currentPicks = [];

function scoreResource(resource, answers) {
  const levelGap = Math.abs(resource.level - answers.level);
  const extraTime = Math.max(0, resource.time - answers.time);

  // The goal counts most: a resource for the wrong goal is no use, however well the rest fits.
  let score = resource.goals.includes(answers.goal) ? 6 : 0;
  if (resource.roles.includes(answers.role)) score += 2;
  score += [3, 1, -2][levelGap];
  score += resource.time === answers.time ? 2 : -2 * extraTime;
  return score;
}

function getPicks(answers) {
  return resources
    .filter(resource => resource.code <= answers.code)
    .map(resource => ({ resource, score: scoreResource(resource, answers) }))
    .sort((first, second) => second.score - first.score)
    .slice(0, PICK_COUNT)
    .map(pick => pick.resource);
}

function getFitNote(resource, answers) {
  if (resource.time > answers.time) return 'This takes longer than the time you chose, so do one part at a time.';
  if (resource.level > answers.level) return 'This is a small stretch. Save it for last.';
  if (!resource.goals.includes(answers.goal)) return 'This is a useful extra, not a direct match for your goal.';
  return '';
}

function showQuestion(moveFocus = true) {
  const question = questions[currentQuestion];
  find('#welcome').hidden = currentQuestion > 0;
  find('#back-button').hidden = currentQuestion === 0;
  find('#progress-label').textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  find('#progress-bar').max = questions.length;
  find('#progress-bar').value = currentQuestion + 1;
  find('#question-text').textContent = question.text;
  find('#question-error').textContent = '';
  find('#next-button').textContent = currentQuestion === questions.length - 1 ? 'See my three' : 'Next';

  find('#answers').replaceChildren(...question.answers.map((answer, index) => {
    const label = document.createElement('label');
    label.className = 'answer';
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'answer';
    radio.value = index;
    radio.checked = visitorAnswers[question.id] === answer.value;
    const text = document.createElement('span');
    text.textContent = answer.label;
    label.append(radio, text);
    return label;
  }));

  find('#result-screen').hidden = true;
  find('#question-screen').hidden = false;
  if (moveFocus) {
    window.scrollTo(0, 0);
    // Moving focus tells screen reader users that the question changed.
    find('#question-text').focus({ preventScroll: true });
  }
}

function addText(parent, tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  parent.append(element);
  return element;
}

function showResult() {
  currentPicks = getPicks(visitorAnswers);
  const goal = questions.find(question => question.id === 'goal').answers.find(answer => answer.value === visitorAnswers.goal);
  find('#result-summary').textContent = `You want to ${goal.summary}. Open the first one today. The other two can wait.`;
  find('#copy-status').textContent = '';

  find('#picks').replaceChildren(...currentPicks.map(resource => {
    const item = document.createElement('li');
    item.className = 'pick';
    addText(item, 'p', 'pick-format', resource.format);
    const heading = addText(item, 'h3', '', '');
    const link = addText(heading, 'a', '', resource.title);
    link.href = resource.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    addText(item, 'p', 'pick-by', `By ${resource.by}`);
    addText(item, 'p', 'pick-why', resource.why);
    const note = getFitNote(resource, visitorAnswers);
    if (note) addText(item, 'p', 'pick-note', note);
    return item;
  }));

  find('#question-screen').hidden = true;
  find('#result-screen').hidden = false;
  window.scrollTo(0, 0);
  find('#result-title').focus({ preventScroll: true });
}

async function copyList() {
  const text = currentPicks.map((resource, index) => `${index + 1}. ${resource.title} (${resource.by})\n${resource.url}`).join('\n\n');
  try {
    await navigator.clipboard.writeText(text);
    find('#copy-status').textContent = 'List copied.';
  } catch {
    find('#copy-status').textContent = 'Your browser blocked copying. Select the list on the page and copy it instead.';
  }
}

find('#answers').addEventListener('change', event => {
  const question = questions[currentQuestion];
  visitorAnswers[question.id] = question.answers[Number(event.target.value)].value;
  find('#question-error').textContent = '';
});

find('#question-form').addEventListener('submit', event => {
  event.preventDefault();
  if (visitorAnswers[questions[currentQuestion].id] === undefined) {
    find('#question-error').textContent = 'Choose the closest answer to continue.';
    return;
  }
  if (currentQuestion === questions.length - 1) {
    showResult();
    return;
  }
  currentQuestion += 1;
  showQuestion();
});

find('#back-button').addEventListener('click', () => {
  currentQuestion -= 1;
  showQuestion();
});

find('#restart-button').addEventListener('click', () => {
  currentQuestion = 0;
  visitorAnswers = {};
  showQuestion();
});

find('#copy-button').addEventListener('click', copyList);
find('#checked-date').textContent = linksChecked;
find('#year').textContent = new Date().getFullYear();
showQuestion(false);
