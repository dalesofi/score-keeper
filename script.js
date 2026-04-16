let teamAScore = 0;
let teamBScore = 0;

const teamAScoreDisplay = document.getElementById("score-a");
const teamBScoreDisplay = document.getElementById("score-b");
const teamANameDisplay = document.getElementById("team-a-name");
const teamBNameDisplay = document.getElementById("team-b-name");

function saveScores() {
  localStorage.setItem("teamAScore", String(teamAScore));
  localStorage.setItem("teamBScore", String(teamBScore));
}

function saveTeamNames(teamAName, teamBName) {
  localStorage.setItem("teamAName", teamAName);
  localStorage.setItem("teamBName", teamBName);
}

function loadScores() {
  const savedTeamAScore = localStorage.getItem("teamAScore");
  const savedTeamBScore = localStorage.getItem("teamBScore");
  const savedTeamAName = localStorage.getItem("teamAName");
  const savedTeamBName = localStorage.getItem("teamBName");

  if (savedTeamAScore !== null) {
    teamAScore = Number(savedTeamAScore);
  }

  if (savedTeamBScore !== null) {
    teamBScore = Number(savedTeamBScore);
  }

  teamAScoreDisplay.textContent = teamAScore;
  teamBScoreDisplay.textContent = teamBScore;

  if (savedTeamAName) {
    teamANameDisplay.textContent = savedTeamAName;
  }

  if (savedTeamBName) {
    teamBNameDisplay.textContent = savedTeamBName;
  }
}

function startEditingTeamName(teamKey) {
  const isTeamA = teamKey === "a";
  const span = isTeamA ? teamANameDisplay : teamBNameDisplay;
  const currentName = span.textContent || "";

  const newName = window.prompt("Enter new team name:", currentName);
  if (!newName) {
    return;
  }

  span.textContent = newName;

  const teamANameToSave = isTeamA ? newName : teamANameDisplay.textContent || "The Coockaboos";
  const teamBNameToSave = !isTeamA ? newName : teamBNameDisplay.textContent || "The Commanders";

  saveTeamNames(teamANameToSave, teamBNameToSave);
}

function incrementTeamA() {
  teamAScore += 1;
  teamAScoreDisplay.textContent = teamAScore;
  saveScores();
}

function decrementTeamA() {
  teamAScore -= 1;
  teamAScoreDisplay.textContent = teamAScore;
  saveScores();
}

function incrementTeamB() {
  teamBScore += 1;
  teamBScoreDisplay.textContent = teamBScore;
  saveScores();
}

function decrementTeamB() {
  teamBScore -= 1;
  teamBScoreDisplay.textContent = teamBScore;
  saveScores();
}

loadScores();
