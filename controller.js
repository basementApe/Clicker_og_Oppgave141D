

function editUser()
{
	regToggle = false;
	updateView();
}


function registerUser(newPage)
{
	regToggle = true;
	username = document.getElementById("idNameInput").value;
	useremail = document.getElementById("idEmailInput").value;
	registerHtml = `${username} <br> ${useremail}`;

	updateView();
}


function changeForegroundColor(newColor)
{
	document.getElementById("idHeadline").style.color = newColor;
	foregroundColor = newColor;
}


function changeBackgroundColor(newColor)
{
	document.body.style.backgroundColor = newColor;
	backgroundColor = newColor;
}


function restartGame()
{
	points = 0;
	upgrade = 1;
	timer = 500;
	updateView();
}


function addPoints()
{
	points += upgrade;
	smileyToggle = 1 - smileyToggle;
	updateView();
}


function addUpgrade()
{
	if (points < 10)
		return;
	upgrade ++;
	points -= 10;
	updateView();
}

