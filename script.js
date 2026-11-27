let count = 0;

const countDisplay = document.getElementById("count");
const addButton = document.getElementById("addbtn");
const resetBtn = document.getElementById("resetbtn");

addButton.addEventListener("click", function() {
    count = count + 1;
    countDisplay.textContent = count;
});

resetBtn.addEventListener("click", function(){
    count = 0;
    countDisplay.textContent = count;
})