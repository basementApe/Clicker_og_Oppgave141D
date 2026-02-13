updateView();

function updateView() {
	// html display elementer
	document.getElementById('app').innerHTML = displayState();
}

function viewGameButtons() {
	return `
		<button onclick="addPoints()">Add points</button>
		<button onclick="addUpgrade()">Upgrade!</button>
	`;
}

function viewLists() {
	return /*HTML*/ `
		<select id="idForegroundColor">
			<option onclick="changeForegroundColor('orange')">Orange</option>
			<option onclick="changeForegroundColor('white')">White</option>
			<option onclick="changeForegroundColor('purple')">Purple</option>
<!--			<option onclick="this.style.color = 'orange'">Orange</option>
			<option onclick="this.style.color = 'white'">White</option>
			<option onclick="this.style.color = 'purple'">Purple</option> -->
		</select>
		<select id="idBackgroundColor">
			<option onclick="changeBackgroundColor('dodgerblue')">Blue</option>
			<option onclick="changeBackgroundColor('red')">Red</option>
			<option onclick="changeBackgroundColor('green')">Green</option>
		</select>
	`;
}


function viewRegistration() {
	if (regToggle)
		return `${registerHtml} <button onclick="editUser()">Rediger</button>`;
	return /*HTML*/ `
		<div style="font-size: 24px;">Name: <input id="idNameInput" type="text"></div>
		<div style="font-size: 24px;">E-mail: <input id="idEmailInput" type="text"></div>
		<button onclick="registerUser()">Register</button>
	`;
}


function displayState() {
	let smiley = smileyToggle == 0 ? '😀' : '😁';
	if (points < 500) {
		return /*HTML*/`
			<div id="idHeadline" class="headline">Clicker Game</div>
			<br>
			<br>
			<!-- Reach 500 points before the timer runs out to win the game!<br><br> -->
			<p>
				Reach 500 points to win the game!
				<br>
				Spend 10 points to upgrade your click-power!
				<br>
				<br>

				Points: ${points}<br>
				Upgrades: ${upgrade - 1}<br>
			</p>
			<div style="font-size: 64px;">${smiley}</div>
			<br>

			<div style="font-size: 48px;">

			${viewGameButtons()}
			<br>
			${viewLists()}
			<br>
			${viewRegistration()}
		`;
	}

	return /*HTML*/` <div style="font-size: 64; color: orange;">Congrats! You won the game!</div> `
}

