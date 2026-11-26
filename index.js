let red = document.getElementById("red");
let orange = document.getElementById("orange");
let green = document.getElementById("green");

function stopbtn(){
    red.style.backgroundColor = "red";
    orange.style.backgroundColor = "grey";
    green.style.backgroundColor = "grey";
}

function waitbtn(){
    orange.style.backgroundColor = "orange";
    red.style.backgroundColor = "grey";
    green.style.backgroundColor = "grey";
}
function gobtn(){
    green.style.backgroundColor = "green";
    orange.style.backgroundColor = "grey";
    red.style.backgroundColor = "grey";
}

