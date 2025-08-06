console.log(document);
var cPoint = document.querySelector('.cPoint');
var pPoint = document.querySelector('.pPoint');
var cChoice= document.querySelector('.cChoice');
var pChoice = document.querySelector('.pChoice');
var result = document.querySelector('.result');
var computerChoice;
var player=0;
var computer=0;
function play (playerChoice){
	//alert(playerChoice);
	pChoice.innerText="Player choice :"+playerChoice;
	// computer : 0,1,2 --
	var random =Math.floor(Math.random()*3);
	console.log(random);
	if(random==0){
		cChoice.innerText="Computer choice : rock";
		computerChoice="rock";
		
	}else if(random==1){
		cChoice.innerText="Computer choice : paper";
		computerChoice="paper";

	}else if(random==2){
		cChoice.innerText="Computer choice : scissors";
		computerChoice="scissors";
	}
	//
	if(
		(playerChoice=="rock" && computerChoice=="scissors")
		||(playerChoice=="paper" && computerChoice=="rock")
		||(playerChoice=="scissors" && computerChoice=="paper")
	){
		result.innerText="Winner:Player";
		player++;
		pPoint.innerText="Player point:"+player
	}else if(playerChoice==computerChoice){
	result.innerText="Winner:Tie";
}else{
	result.innerText="Winner:Computer";
	computer++;
	cPoint.innerText="Computer point:"+computer
}
}
	
	
	
	
