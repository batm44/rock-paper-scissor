const $playerScore = document.querySelector('#score1');
const $playerHand = document.querySelector('#player-hand');
const $playerChoice = document.querySelector('#player-choice');
const $playerNick = document.querySelector('.player .nick');

const $robotScore = document.querySelector('#score2');
const $robotHand = document.querySelector('#robot-hand');
const $robotChoice = document.querySelector('#robot-choice');
const $robotNick = document.querySelectorAll('.player .nick')[1];

const $team1Select = document.querySelector('#team1-select');
const $team2Select = document.querySelector('#team2-select');

const $statusText = document.querySelector('#message');
const $messageEmoji = document.querySelector('#message-emoji');
const $football = document.querySelector('#football');
const $startButton = document.querySelector('#start-button');
const $gameContainer = document.querySelector('.game-container');

const $registerList = document.querySelector('#register-list');
const $clearRegisterBtn = document.querySelector('#clear-register');

let matchHistory = JSON.parse(localStorage.getItem('rpsMatchHistory')) || [];


export const UI = {

    init: function() {
        // preload some images
        (new Image()).src = "assets/rock.png";
        (new Image()).src = "assets/paper.png";
        (new Image()).src = "assets/scissors.png";
        
        // Set up clear history button
        $clearRegisterBtn.addEventListener('click', () => this.clearMatchHistory());
        
        // Render initial history
        this.renderMatchHistory();
    },

    setStatusMessage: function(message) {
        $statusText.textContent = message;
    },
    
    setMessageEmoji: function(emoji) {
        $messageEmoji.textContent = emoji;
    },

    setFootballPosition: function(percent) {
        $football.style.left = `${percent}%`;
        $football.style.transform = 'translate(-50%, -50%)';
    },

    celebrateGoal: function() {
        const container = document.getElementById('balloons-container');
        container.innerHTML = '';
        
        for (let i = 0; i < 6; i++) {
            const balloon = document.createElement('div');
            balloon.className = 'balloon';
            balloon.textContent = '🎈';
            container.appendChild(balloon);
        }

        setTimeout(() => {
            container.innerHTML = '';
        }, 3000);
    },

    addMatchRecord: function(team1, team2, winner) {
        const record = {
            team1,
            team2,
            winner,
            timestamp: new Date().toLocaleTimeString()
        };
        matchHistory.unshift(record);
        localStorage.setItem('rpsMatchHistory', JSON.stringify(matchHistory));
        this.renderMatchHistory();
    },

    renderMatchHistory: function() {
        if (matchHistory.length === 0) {
            $registerList.innerHTML = '<p class="no-matches">No matches yet</p>';
            return;
        }

        $registerList.innerHTML = matchHistory.map((match, idx) => {
            const isHomeWin = match.winner === match.team1;
            const winnerEmoji = match.winner === match.team1 ? '✅' : '⚽';
            return `
                <div class="match-record ${isHomeWin ? 'home-win' : 'away-win'}">
                    <div class="match-teams">${match.team1} vs ${match.team2}</div>
                    <div class="match-result">🏆 Winner: ${match.winner} ${winnerEmoji}</div>
                    <div class="match-result">⏰ ${match.timestamp}</div>
                </div>
            `;
        }).join('');
    },

    clearMatchHistory: function() {
        matchHistory = [];
        localStorage.removeItem('rpsMatchHistory');
        this.renderMatchHistory();
    },

    showStartButton: function(show) {
        $startButton.style.display = show ? 'inline-block' : 'none';
    },

    setStartButtonText: function(text) {
        $startButton.textContent = text;
    },

    setStartButtonEnabled: function(enable) {
        $startButton.disabled = !enable;
    },

    setTeamNames: function(team1, team2) {
        $playerNick.textContent = team1;
        $robotNick.textContent = team2;
    },

    populateTeams: function(teams) {
        $team1Select.innerHTML = '';
        $team2Select.innerHTML = '';
        teams.forEach(team => {
            const option1 = document.createElement('option');
            option1.value = team;
            option1.textContent = team;
            $team1Select.appendChild(option1);

            const option2 = document.createElement('option');
            option2.value = team;
            option2.textContent = team;
            $team2Select.appendChild(option2);
        });
        $team2Select.value = teams[1] || teams[0];
    },

    getSelectedTeams: function() {
        return {
            player: $team1Select.value,
            computer: $team2Select.value
        };
    },

    showGameContainer: function(show) {
        $gameContainer.style.display = show ? 'flex' : 'none';
    },
    
    startAnimateMessage: function() {
        $statusText.classList.add("fade-in-out");
    },
    
    stopAnimateMessage: function() {
        $statusText.classList.remove("fade-in-out");
    },

    setPlayerHand: function(gesture) {
        switch(gesture) {
            case 'rock': 
                $playerHand.textContent = "✊"; 
                $playerChoice.textContent = "Rock";
                break;
            case 'paper': 
                $playerHand.textContent = "🤚"; 
                $playerChoice.textContent = "Paper";
                break;
            case 'scissors': 
                $playerHand.textContent = "✌"; 
                $playerChoice.textContent = "Scissors";
                break;
            default: 
                $playerHand.textContent = "❓";
                $playerChoice.textContent = "Press R, P, or S";
                break;
        }
    },

    setRobotHand: function(gesture) {
        switch(gesture) {
            case 'rock': 
                $robotHand.textContent = "✊"; 
                $robotChoice.textContent = "Rock";
                break;
            case 'paper': 
                $robotHand.textContent = "🤚"; 
                $robotChoice.textContent = "Paper";
                break;
            case 'scissors': 
                $robotHand.textContent = "✌"; 
                $robotChoice.textContent = "Scissors";
                break;
            default: 
                $robotHand.textContent = "❓";
                $robotChoice.textContent = "Waiting...";
                break;
        }
    },

    setPlayerScore: function(score) {
        $playerScore.textContent = score;
    },
    
    setRobotScore: function(score) {
        $robotScore.textContent = score;
    },

    resetRound: function() {
        this.setPlayerHand('');
        this.setRobotHand('');
    },

    isMobile: function() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    },
}
