function calculateResult() {
    let name = document.getElementById("name").value;
    let m1 = parseInt(document.getElementById("m1").value);
    let m2 = parseInt(document.getElementById("m2").value);
    let m3 = parseInt(document.getElementById("m3").value);

    if (!name || isNaN(m1) || isNaN(m2) || isNaN(m3)) {
        alert("Please enter all details correctly");
        return;
    }

    let total = m1 + m2 + m3;
    let average = total / 3;
    let grade = "";

    if (average >= 90) {
        grade = "A";
    } else if (average >= 80) {
        grade = "B";
    } else if (average >= 70) {
        grade = "C";
    } else if (average >= 60) {
        grade = "D";
    } else {
        grade = "F";
    }

    document.getElementById("total").innerText =
        "Total Marks: " + total;

    document.getElementById("average").innerText =
        "Average Marks: " + average.toFixed(2);

    document.getElementById("grade").innerText =
        "Grade: " + grade;
}
