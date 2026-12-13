document.addEventListener("DOMContentLoaded", function() {

    let form = document.getElementById("studentForm");

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        let username = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let department = document.getElementById("department").value;

        if (username.trim() === "" || email.trim() === "") {

            alert("Please fill all fields!");

        } else {

            alert("Registration successful! Welcome " + username);

            console.log("Username: " + username);
            console.log("Email: " + email);
            console.log("Department: " + department);

        }

    });

});