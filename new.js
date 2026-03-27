function calculate() {
    // Select all mark and credit inputs
    var marks = document.querySelectorAll('.mark');
    var credits = document.querySelectorAll('.credit');
    var display = document.getElementById('display');
    var totalPoints = 0;
    var totalCredits = 0;
    for (var i = 0; i < 5; i++) {
        var m = parseFloat(marks[i].value);
        var c = parseFloat(credits[i].value);
        if (m && c) {
            // Simple logic: Marks / 10 gives the Grade Point (e.g., 80 marks = 8.0)
            var gradePoint = m / 10;
            totalPoints += gradePoint * c;
            totalCredits += c;
        }
    }
    var sgpa = totalPoints / totalCredits;
    display.innerText = "SGPA: " + sgpa.toFixed(2);
}
