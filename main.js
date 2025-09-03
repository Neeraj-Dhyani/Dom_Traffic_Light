
let currentLight = 0;

function changeLight() {
    let redLight = document.getElementById("red");
    let yellowLight = document.getElementById("yellow");
    let greenLight = document.getElementById("green");
  
    switch (currentLight) {
      case 0:
        redLight.style.backgroundColor = "red";
        yellowLight.style.backgroundColor = "gray";
        greenLight.style.backgroundColor = "gray";
        currentLight = 1;
        break;
      case 1:
        redLight.style.backgroundColor = "gray";
        yellowLight.style.backgroundColor = "gray";
        greenLight.style.backgroundColor = "green";
        currentLight = 2;
        break;
      case 2:
        redLight.style.backgroundColor = "gray";
        yellowLight.style.backgroundColor = "yellow";
        greenLight.style.backgroundColor = "gray";
        currentLight = 0;
        break;
    }
  }
  
  setInterval(changeLight, 5000);
