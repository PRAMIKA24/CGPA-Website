function calculate(): void {
    // Select all mark and credit inputs
    const marks = document.querySelectorAll('.mark') as NodeListOf<HTMLInputElement>;
    const credits = document.querySelectorAll('.credit') as NodeListOf<HTMLInputElement>;
    const display = document.getElementById('display') as HTMLElement;

    let totalPoints = 0;
    let totalCredits = 0;

    for (let i = 0; i < 5; i++) {
        let m = parseFloat(marks[i].value);
        let c = parseFloat(credits[i].value);

        if (m && c) {
            // Simple logic: Marks / 10 gives the Grade Point (e.g., 80 marks = 8.0)
            let gradePoint = m / 10; 
            totalPoints += gradePoint * c;
            totalCredits += c;
        }
    }

    let sgpa = totalPoints / totalCredits;
    display.innerText = "SGPA: " + sgpa.toFixed(2);
}
