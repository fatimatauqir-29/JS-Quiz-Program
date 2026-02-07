function startQuiz(){
    let userName = prompt("Entre  your name");
    console.log("WELCOME"+ userName + "TO MY QUIZ");
let score = 0;

let ans1 =  prompt("Question no 1 : 144 ka square root kya hai?(12 yah 15)");
if(ans1 == "12"){
    console.log("Q1 : sahi jawab!");
    score = score + 1;
}else {
    console.log ("Q1 : Galat Jawab! (correct : 12)");
}

let ans2 =  prompt("Question no 2 : Triangle ke andar angles ka total kitna hota hai ?(120` yah 180`)");
if(ans2 == "180`"){
    console.log("Q2 : sahi jawab!");
    score = score + 1;
}else {
    console.log ("Q2 : Galat Jawab! (correct : 180`)");
}

let ans3 =  prompt("Question no 3 : Circle ke markaz se guzarnay wali line ko kya kehte hain?( Diameter yah Radius)");
if(ans3 == "Radius"){
    console.log("Q3 : sahi jawab!");
    score = score + 1;
}else {
    console.log ("Q3 : Galat Jawab! (correct : Radius)");
}

console.log("Total Score: " + score + " out of 3");

if(score == 3){
    console.log("Excellent");    
}else{
    console.log("keep it up");
}
}

startQuiz();