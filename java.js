function goToThird() {
    window.location.href = "third.html";
}

function calculate() {
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    let n3 = Number(document.getElementById("n3").value);
    let n4 = Number(document.getElementById("n4").value);

    let total = n1 + n2 + n3 + n4;

    let percentage = (total / 80) * 100;

    document.getElementById("result").innerText =
        "المجموع: " + total + " من 80\n" +
        "النسبة المئوية: " + percentage.toFixed(2) + "%";
}
