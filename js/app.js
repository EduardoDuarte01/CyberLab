const passwordInput = document.getElementById("passwordInput");

const analyzeButton = document.getElementById("analyzeButton");

const passwordResult = document.getElementById("passwordResult");

analyzeButton.addEventListener("click", function() {

    const password = passwordInput.value;
    const length = password.length;
    
    let score = 0;

    if (length >= 8) {

        score++;

        console.log("Senha adequada");
    } else {
        console.log("Senha muito curta");
    }

      console.log(score);
    

});