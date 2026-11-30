
// Student Name
let studentName = "Rutik";

// Student Marks
let marks = 75;

// Student Pass or Fail
let isPass = true;

console.log(studentName);
console.log(marks);
console.log(isPass);

let students = ["Rutik", "Rahul", "Amit"];

for (let i = 0; i < students.length; i++) {
    console.log(students[i]);
}

function checkResult(marks) {
    if (marks >= 40) {
        return "PASS";
    } else {
        return "FAIL";
    }
}



function showStudent(name, marks, result) {

    let studentDiv = document.createElement("div");

    studentDiv.textContent =
        name + " - Marks: " + marks + " - Result: " + result;

    if (result === "PASS") {
        studentDiv.style.color = "green";
    } else {
        studentDiv.style.color = "red";
    }

    studentDiv.style.margin = "8px";

    document.getElementById("resultList").appendChild(studentDiv);
}


// Function call

let heading = document.querySelector("h1");

heading.innerHTML = "Welcome to Student Result Panel";

document.getElementById("addBtn").addEventListener("click", function() {

    let name = document.getElementById("studentName").value;
    let marksInput = document.getElementById("studentMarks").value;
    let marks = Number(marksInput);

    if (name.trim() === "" || marksInput === "") {
        alert("Please enter name and marks!");
        return;
    }

    if (marks < 0 || marks > 100) {
        alert("Marks must be between 0 and 100!");
        return;
    }

    let result = checkResult(marks);

    showStudent(name, marks, result);

    document.getElementById("studentName").value = "";
    document.getElementById("studentMarks").value = "";

});
