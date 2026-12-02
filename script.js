
let employees = [];

let employeeForm = document.getElementById("employeeForm");

// Form Submit Event
employeeForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let department = document.getElementById("department").value;
    let salary = document.getElementById("salary").value;

    // Validation
    if (name === "") {
        alert("Please enter employee name");
        return;
    }

    if (email === "") {
        alert("Please enter employee email");
        return;
    }

    if (department === "") {
        alert("Please select department");
        return;
    }

    if (salary === "" || Number(salary) <= 0) {
        alert("Salary must be greater than 0");
        return;
    }

    // Create Employee Object
    let employee = {
        name: name,
        email: email,
        department: department,
        salary: Number(salary)
    };

    // Store Employee
    employees.push(employee);

    // Update Website
    displayEmployees();
    updateStatistics();

    alert("Employee Registered Successfully!");

    employeeForm.reset();

});


// Display Employees
function displayEmployees() {

    let employeeList = document.getElementById("employeeList");

    employeeList.innerHTML = "";

    employees.forEach(function(employee, index) {

        employeeList.innerHTML += `
            <div class="employee-card">

                <h3>${employee.name}</h3>

                <p>Email: ${employee.email}</p>

                <p>Department: ${employee.department}</p>

                <p>Salary: ₹${employee.salary}</p>

                <button class="delete-btn" data-index="${index}">
                    Delete
                </button>

            </div>
        `;

    });

}


// Delete Employee
document.getElementById("employeeList").addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-btn")) {

        let index = Number(event.target.dataset.index);

        employees.splice(index, 1);

        displayEmployees();
        updateStatistics();

    }

});


// Employee Statistics
function updateStatistics() {

    let total = employees.length;

    let totalSalary = 0;
    let highest = 0;

    employees.forEach(function(employee) {

        totalSalary += employee.salary;

        if (employee.salary > highest) {
            highest = employee.salary;
        }

    });

    let average = total > 0 ? totalSalary / total : 0;

    document.getElementById("totalEmployees").innerText = total;

    document.getElementById("averageSalary").innerText =
        "₹" + average.toFixed(2);

    document.getElementById("highestSalary").innerText =
        "₹" + highest;

}
