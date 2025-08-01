const textInput = document.getElementById("text-input")

const checkButton = document.getElementById("check-btn")

const result = document.getElementById("result")

checkButton.addEventListener("click", () => {
  const replaceLowerCaseStr = textInput.value.replace(/[^A-Za-z0-9]/g, "").toLowerCase();
  if (textInput.value === "") {
    alert("Please input a value");
    return;
  } 
  if (textInput.value.length === 1) {
    result.innerText = `${textInput.value} is a palindrome`;
  } else if (replaceLowerCaseStr === replaceLowerCaseStr.split("").reverse().join("")) {
    result.innerText = `${textInput.value} is a palindrome`;
  } else {
    result.innerText = `${textInput.value} is not a palindrome`;
  }

});