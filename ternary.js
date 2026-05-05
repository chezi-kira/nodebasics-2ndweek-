//function5
const curvegrade = function (score){
    return score + 5;
}
const passFail = function(score){
    return score >= 60 ? "pass" : "fail";
};

function processStudent(score, logicfunction){
    let result = logicfunction(score);
    console.log("Processing Result: " + result);

}

processStudent(58, passFail);
processStudent(58, curvegrade);