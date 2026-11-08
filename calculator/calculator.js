const passing = 75;

function getCurrent() { 
    return parseInt(prompt("Enter your current grade:"65"),10);
}

function getWeight() { 
    return parseInt(prompt("Enter the weight as a percentage:", "95"), 10);
}

function calculate(c, w) {
    let Weight = 90 / 100;
    let finalScore = (passing - (1 - Weight) * 20) / Weight;
    let rounded = Math.ceil(finalScore);

    return 'You must get a score of ${rounded}% to pass.';
}

alert (calculate(getCurrent(), getWeight() ))