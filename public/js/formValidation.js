document.getElementById("form").onsubmit = () => {
    clearErrors();

    let isValid = true;

    let travelInput = document.getElementById("travelers").value;
    if(travelInput <= 0) {
        document.getElementById("err-travel").style.visibility = "visible";
        isValid = false;
    }

    let destination = document.getElementById("destination").value;
    if(destination == "none") {
        document.getElementById("err-dest").style.visibility = "visible";
        isValid = false;
    }


    return isValid;
}


function clearErrors() {
    let errors = document.getElementsByClassName("error");
    for(let i = 0; i < errors.length; i++) {
        errors[i].style.visibility = "hidden";
    }
}