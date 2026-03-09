const teamsInput = document.getElementById('teams');
const drawBtn = document.getElementById('drawBtn');
const matchupsList = document.getElementById('matchups');

function parseTeams(input) {
  return input
    .split('\n')
    .map((team) => team.trim())
    .filter(Boolean);
}

function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function drawMatchups(teams) {
  const shuffled = shuffle(teams);
  const pairs = [];

  while (shuffled.length > 1) {
    const teamA = shuffled.pop();
    const teamB = shuffled.pop();
    pairs.push(`${teamA} vs ${teamB}`);
  }

  if (shuffled.length === 1) {
    pairs.push(`${shuffled[0]} får walkover`);
  }

  return pairs;
}

function renderMatchups(matchups) {
  matchupsList.innerHTML = '';

  if (matchups.length === 0) {
    const li = document.createElement('li');
    li.textContent = 'Legg inn minst to lag for å trekke matchups.';
    matchupsList.append(li);
    return;
  }

  matchups.forEach((matchup) => {
    const li = document.createElement('li');
    li.textContent = matchup;
    matchupsList.append(li);
  });
}

drawBtn.addEventListener('click', () => {
  const teams = parseTeams(teamsInput.value);

  if (teams.length < 2) {
    renderMatchups([]);
    return;
  }

  const matchups = drawMatchups(teams);
  renderMatchups(matchups);
});
