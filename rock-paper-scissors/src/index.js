// import styles
import '@/styles/index.scss';

import { UI } from '@/js/UI';

// keep track of scores
var playerScore = 0, computerScore = 0;
var gameActive = false;

const GOAL_THRESHOLD = 3; // first to reach +3/-3 net advantage scores goal
var ballPosition = 0; // 0=center, + towards computer goal, - towards player goal

const eplTeams = [
    'Manchester City',
    'Arsenal',
    'Liverpool',
    'Chelsea',
    'Manchester United',
    'Tottenham Hotspur',
    'Newcastle United',
    'Brighton & Hove Albion',
    'Aston Villa',
    'West Ham United'
];

var playerTeam = 'Manchester City';
var computerTeam = 'Arsenal';

// Hilarious pop culture commentary
const playerWinComments = [
    "⚽ Goal! The field is yours and the crowd goes wild!",
    "🎯 You pulled off a perfect counterattack, it’s like a one-two pass!",
    "🔥 That was a blistering strike — the goalkeeper had no chance!",
    "🏎️ Butterfly sprint down the wing, and you open the game!",
    "🧱 Solid defensive block + lightning pivot = winning combo!",
    "🕹️ Skill move! Football genius with a textbook finish!",
    "🥅 From kickoff to goal in two touches, absolute dominance!",
    "⛳ Chip shot, curve, and goal — referee, please check VAR!",
    "🏆 You’re playing like the captain in the final minutes!",
    "🏟️ Fan chants start: 'MVP!' because you just owned the pitch!",
    "💨 Fast break, clean decision; you're writing football poetry!",
    "🦶 Nutmeg into victory — this is highlight reel material!",
    "⚔️ Attack, counter, score — pure parrying like a chessmaster!",
    "🥇 Playmaker mode engaged; you're winning and taking it to them!",
    "🎇 Magnificent touch! The ball is literally drawn toward goal."
];

const computerWinComments = [
    "� The computer defense just turned into a brick wall, no break-ins!",
    "🎯 Counterattack bite! The ball is at your net before you know it!",
    "😈 Nutmeg and finish — the bot plays like a striker from the future!",
    "🌪️ Cyclone run from midfield, your team got swept off the park!",
    "🔁 That was a textbook slide tackle, the referee had no choice.",
    "⏰ Late winner mentality — your goal is now under serious pressure!",
    "🏹 Free kick precision, that curve was unstoppable!",
    "💨 The robot plays like VAR-approved; no mercy on your goal line.",
    "🧊 Cold-blooded finish into the corner, keeper frozen.",
    "🚀 Rocket shot from outside the box — this one’s in the highlight reel!",
    "🏟️ The crowd chants 'AI! AI!' after this unstoppable run.",
    "🪖 Tactical formation change mid-game and you didn’t see it coming.",
    "🌩️ Lightning power, thunderous shot that rattled the bar!",
    "⚖️ It's a tactical masterclass—your net is too open.",
    "🥶 Ice-cold penalty into the bar, no chance to react."
];

const drawComments = [
    "🤝 Close match! It's like 1-1 at half-time, still game on!",
    "🟢 Both teams defending like champions, no breakthrough yet.",
    "⚖️ Play is steady in midfield—neither side wants to overcommit.",
    "🏟️ This is whistle-worthy drama: football is all about momentum.",
    "💨 Fast-paced draw, the ball is bouncing between both penalty areas.",
    "🍿 Keep your popcorn ready! A draw that feels like extra time.",
    "🥅 Both goalkeepers are unplayable today.",
    "⏱️ Stalemate but tension builds, next point could decide the whole match.",
    "🎯 It’s a duel of wits; your next throw is open play.",
    "🛡️ You two are playing a tactical chess match, only with a football.",
    "🎽 Neutral zone locked: eyes on the next breakaway.",
    "🌧️ Rain or shine, the score stays tight, but the field is hot.",
    "🔥 Head to head on the pitch, and both teams show heart.",
    "🚧 Hard-fought midfield battle—this feels like Champions League intensity.",
    "🏹 Both players are lining the shot, and neither is giving up."
];



// initialization
// -----------------------------------------------------------------------------
async function onInit() {

    UI.init();
    UI.populateTeams(eplTeams);
    UI.setTeamNames(playerTeam, computerTeam);
    UI.showGameContainer(false);
    UI.showStartButton(true);
    resetFootball();
    UI.setStatusMessage("Select teams and click Start Game");

    const startButton = document.querySelector('#start-button');
    startButton.addEventListener('click', startGame);
}

function startGame() {
    playerScore = 0;
    computerScore = 0;
    ballPosition = 0;

    const selected = UI.getSelectedTeams();
    playerTeam = selected.player;
    computerTeam = selected.computer;
    if (playerTeam === computerTeam) {
        const alt = eplTeams.find(t => t !== playerTeam) || playerTeam;
        computerTeam = alt;
        UI.setStatusMessage(`Same teams picked, computer switched to ${computerTeam}`);
    }

    UI.setTeamNames(playerTeam, computerTeam);
    UI.setPlayerScore(playerScore);
    UI.setRobotScore(computerScore);
    resetFootball();

    gameActive = true;
    UI.showStartButton(false);
    UI.showGameContainer(true);
    UI.setStatusMessage(`Kickoff: ${playerTeam} vs ${computerTeam}! Press R/P/S`);
    UI.setMessageEmoji('⚽');
    UI.resetRound();

    // Listen for keyboard input
    document.addEventListener('keydown', handleKeyPress);
}

function handleKeyPress(event) {
    if (!gameActive) return;

    const key = event.key.toUpperCase();
    let playerChoice = '';

    if (key === 'R') playerChoice = 'rock';
    else if (key === 'P') playerChoice = 'paper';
    else if (key === 'S') playerChoice = 'scissors';
    else return;

    event.preventDefault();
    playRound(playerChoice);
}

function playRound(playerChoice) {
    gameActive = false;

    // Show player choice
    UI.setPlayerHand(playerChoice);
    
    // Computer makes random choice
    const computerChoice = getRandomGesture();
    UI.setRobotHand(computerChoice);

    // Determine winner
    const result = checkWinner(playerChoice, computerChoice);
    
    let resultMessage = "";
    let resultEmoji = "";
    let commentary = "";
    
    if (result === 'win') {
        playerScore++;
        resultMessage = `${playerTeam} wins this round!\n${playerChoice} beats ${computerChoice}!\n\n💬 ` + getRandomCommentary('win');
        resultEmoji = "🎉";
    } else if (result === 'lose') {
        computerScore++;
        resultMessage = `${computerTeam} wins this round!\n${computerChoice} beats ${playerChoice}!\n\n💬 ` + getRandomCommentary('lose');
        resultEmoji = "🤖";
    } else {
        resultMessage = `It's a draw!\nBoth chose ${playerChoice}!\n\n💬 ` + getRandomCommentary('draw');
        resultEmoji = "🤝";
    }
    
    UI.setMessageEmoji(resultEmoji);
    UI.setStatusMessage(resultMessage);

    UI.setPlayerScore(playerScore);
    UI.setRobotScore(computerScore);

    // Move ball on the field
    if (result === 'win') ballPosition += 1;
    if (result === 'lose') ballPosition -= 1;
    updateFootballPosition();

    // Check if someone scores a goal
    if (checkGoalStatus()) return;

    // Reset after 2 seconds
    setTimeout(() => {
        UI.resetRound();
        gameActive = true;
        UI.setStatusMessage("Press R (Rock), P (Paper), or S (Scissors)");
    }, 2000);
}

function checkWinner(player, computer) {
    if (player === computer) return 'draw';
    
    if (player === 'rock' && computer === 'scissors') return 'win';
    if (player === 'paper' && computer === 'rock') return 'win';
    if (player === 'scissors' && computer === 'paper') return 'win';
    
    return 'lose';
}

function updateFootballPosition() {
    // position in % from left: center 50, + towards right is computer goal
    const percent = 50 + (ballPosition / GOAL_THRESHOLD) * 40;
    UI.setFootballPosition(Math.max(5, Math.min(95, percent)));
}

function resetFootball() {
    ballPosition = 0;
    updateFootballPosition();
}

function checkGoalStatus() {
    if (ballPosition >= GOAL_THRESHOLD) {
        gameActive = false;
        UI.celebrateGoal();
        UI.addMatchRecord(playerTeam, computerTeam, playerTeam);
        UI.setStatusMessage(`⚽ GOAL! ${playerTeam} scores the winning goal!`);
        UI.setMessageEmoji('🏆');
        UI.setStartButtonText('Play Again');
        UI.showStartButton(true);
        return true;
    }

    if (ballPosition <= -GOAL_THRESHOLD) {
        gameActive = false;
        UI.celebrateGoal();
        UI.addMatchRecord(playerTeam, computerTeam, computerTeam);
        UI.setStatusMessage(`⚽ GOAL! ${computerTeam} scores and wins the match!`);
        UI.setMessageEmoji('💻');
        UI.setStartButtonText('Try Again');
        UI.showStartButton(true);
        return true;
    }

    return false;
}

function getRandomGesture() {
    const gestures = ["rock", "paper", "scissors"];
    const randomNum = Math.floor(Math.random() * gestures.length);
    return gestures[randomNum];
}

function getRandomCommentary(outcome) {
    let commentaryArray;
    
    if (outcome === 'win') {
        commentaryArray = playerWinComments;
    } else if (outcome === 'lose') {
        commentaryArray = computerWinComments;
    } else {
        commentaryArray = drawComments;
    }
    
    const randomIndex = Math.floor(Math.random() * commentaryArray.length);
    return commentaryArray[randomIndex];
}

//-----


onInit();
