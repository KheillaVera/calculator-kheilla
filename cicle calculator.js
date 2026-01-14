function calculateArea() {
            let r = parseFloat(document.getElementById("radius").value);
            if (r > 0) {
                let area = Math.PI * r * r;
                document.getElementById("result").innerHTML = "Area: " + area.toFixed(1);
            } else {
                document.getElementById("result").innerHTML = "enter the radius";
            }
        }

        function calculateCircumference() {
            let r = parseFloat(document.getElementById("radius").value);
            if (r > 0) {
                let circumference = 2 * Math.PI * r;
                document.getElementById("result").innerHTML = "Circumference: " + circumference.toFixed(1);
            } else {
                document.getElementById("result").innerHTML = "enter the radius ";
            }
        }