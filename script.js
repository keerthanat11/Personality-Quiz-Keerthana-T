var beachScore =0;
var mountainScore =0;
var questionCount = 0;

var result = document.getElementById("result");

var q1a1 = document.getElementById("q1a1");
var q1a2 = document.getElementById("q1a2");

var q2a1 = document.getElementById("q2a1");
var q2a2 = document.getElementById("q2a2");

var q3a1 = document.getElementById("q3a1");
var q3a2 = document.getElementById("q3a2");

var restart = document.getElementById("restart");

q1a1.addEventListener("click", beach);
q1a2.addEventListener("click", mountain);

q2a1.addEventListener("click", beach);
q2a2.addEventListener("click", mountain);

q3a1.addEventListener("click", beach);
q3a2.addEventListener("click", mountain);

restart.addEventListener("click", restartQuiz)

function beach(){
  beachScore += 1;
  questionCount += 1;
  console.log("questionCount = " + questionCount + " beachScore = " + beachScore);

  if (questionCount == 3){
    console.log("The quiz is done!");

  UpdateResult();
    
  }

}

function mountain(){
  mountainScore += 1;
  questionCount += 1;
  console.log("questionCount = " + questionCount + " mountainScore = " + mountainScore);

  if (questionCount == 3){
    console.log("The quiz is done!")
  }
  UpdateResult();
  
}
function UpdateResult(){
  if(beachScore >= 2){
    result.innerHTML = "You are a  beach person!";
    console.log("You are a beach person!");
  }
  else if(mountainScore >= 2){
    result.innerHTML = "You are a mountain person!";
    console.log("You are a mountain person!");
  }
}

function restartQuiz(){
  questionCount = 0;
  beachScore = 0;
  mountainScore = 0;
  result.innerHTML = "Your result is...";
}
