/*
2. JavaScript Functionality:
Display Question:
○ Use an array of question objects, each containing: 
A question string, An array of four answer choices, The index of the correct answer.
● Handle Answer Selection:
○ Add click event listeners to the answer buttons.
○ When a button is clicked, check if the selected answer is correct and
update the feedback element accordingly.
○ Disable all answer buttons after a selection to prevent further clicks.
● Next Question:
○ Attach an event listener to the "Next Question" button.
○ When clicked, load the next question and re-enable the answer
buttons.
*/

//creating an array of question objects
const questionArray = [
{
question: "what is a DOM?",
choices:["Data Object Model","Document Object Model", "Drive Object Model","Divide Object Method"],
correctIndex : 1
},
{
question: "Javascript adds ____ to a web pages",
choices: ["Usability","Structure", "Style","Interactivity"],
correctIndex : 3
}
];

//caching the DOM elements

const questionEl = document.getElementById("question");
const answerButtons = document.querySelectorAll(".answerBtn");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");

//Assigning the current index to 0 to access the first element from the array
let currentQuestionIndex = 0;

//calling the displayQuestion function to dynamically autopopulate the question from the array
//displayQuestion();

//defining the displayQuestion function
function  displayQuestion(){
  //accessing the first element from the array and assigning it to the variable currentQuestion
const currentQuestion= questionArray[currentQuestionIndex];
//changing the contents of the html element 
questionEl.textContent=currentQuestion.question;
//erases anhy previous feedback message if available and sets it to empty
feedbackEl.textContent="";
//runs through each button in the answerButtons and runs the code for each button 
//button parameters represents the current button we are working with
// index represents the position number(0,1,2,3) 
answerButtons.forEach((button,index) => {
  //takes the answer choice from questions and puts in on the button's text
  //matches button 0 with choice 0 ...button 3 with choice 3
  button.textContent=currentQuestion.choices[index];
  //Re-enables the button once again if it was clicked previously
  button.disabled = false
});
};

//Handling answer selection

answerButtons.forEach((button,index) => {
    button.addEventListener("click", () =>{
      //accessing the correctIndex from questionArray and storing in the variable
      const correctIndex = questionArray[currentQuestionIndex].correctIndex;
      //If the selected answer index's matches with index specified in our questionArray
      if(index === correctIndex){
        feedbackEl.textContent="correct!!!!!";
      }else{
        feedbackEl.textContent="Wrong Answer!!!!!!";
        }
      //Disable all buttons after selection
      answerButtons.forEach(btn=>btn.disabled = true);
    });
});

//Event listner added to Next Question button when clicked it runs the code

nextBtn.addEventListener("click", () => {
  //currentQuestionIndex is incremented by 1 
  currentQuestionIndex++;
 //if it is less the length of the array displayQuestion function runs again 
  if(currentQuestionIndex < questionArray.length){
    displayQuestion();
  }else{
    // If the condition does not meet , the contents are assigned to "Quiz complete"
    questionEl.textContent = "Quiz completed";
    //Feedback element is reset to empty
    feedbackEl.textcontent = "";

// answerButtons and nextBtn are looped through and all styles are set to none
    answerButtons.forEach(btn => btn.style.display = "none");
    nextBtn.style.display="none";
  }
});
//calling the function to load the first question
displayQuestion();



