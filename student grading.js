  function checkGrade() {
            let marks = parseFloat(document.getElementById("marks").value);
            let result = document.getElementById("result");

            if (isNaN(marks) || marks < 0 || marks > 100) {
                result.innerHTML = "Please enter a valid mark between 0 and 100!";
                return;
            }

            if (marks >= 80) {
                result.innerHTML = "Grade: A - Excellent!";
            } else if (marks >= 70) {
                result.innerHTML = "Grade: B - Good!";
            } else if (marks >= 60) {
                result.innerHTML = "Grade: C  - Fair";
            } else if (marks >= 50) {
                result.innerHTML = "Grade: D - Pass";
            } else {
                result.innerHTML = "Grade: F - Fail";
            }
        }