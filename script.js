const weightVal = document.getElementById('weightInput');
const heightVal = document.getElementById('heightInput');
const value = document.getElementById('bmiVal');
const category = document.getElementById('categ');


document.getElementById("calc-btn").addEventListener("click", () => {
    const weight = parseFloat(weightVal.value);
    const height = parseFloat(heightVal.value) / 100;
    if (weight > 0 && height > 0) {
        const result = (weight / Math.pow(height, 2)).toFixed(2);
        value.textContent = result;
        if (result <= 18.4) {
            category.textContent = 'Underweight';
            category.style.color = '#1196FD'
            value.style.color = '#1196FD'

        } else if (result >= 18.5 && result <= 24.9) {
            category.textContent = 'Normal';
            category.style.color = '#33DD0A'
            value.style.color = '#33DD0A'

        } else if (result >= 25 && result <= 29.9) {
            category.textContent = 'Overweght';
            category.style.color = '#FDB20F'
            value.style.color = '#FDB20F'

        } else if (result >= 30) {
            category.textContent = 'Obese';
            category.style.color = '#FD2B10'
            value.style.color = '#FD2B10'

        }


    } else {
        // alert("Please enter valid input !");
        const alert = document.getElementById("Alert");
        const message = document.getElementById("Message");
        message.textContent = "Please enter valid input!";
        alert.style.display = "flex";

        document.getElementById("Ok").onclick = () => {
            alert.style.display = "none";
        };
        weightVal.value = '';
        heightVal.value = '';
    }
});

document.getElementById("reset-btn").addEventListener("click", () => {
    category.textContent = 'N/A';
    category.style.color = 'black'
    value.textContent = '0';
    value.style.color = 'black';
    weightVal.value = '';
    heightVal.value = '';
});