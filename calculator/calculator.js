const passing = 75
function getCurrent() { }
function getWeight() { }
function getCurrent() {
    return parseInt(prompt("Enter your current grade:"));
}
function getWeight() {
    return parseInt(prompt("Enter the weight of the final exam:"));
function calculate(c, w) {
    let finalScore = ((passing-(1-(50/100))*c)/(75/100))
    let rounded = Math.round(finalScore)
    return 'You must get a score of $(rounded)% to pass.'
}
alert (calculate(getCurrent(), getWeight() ))
}