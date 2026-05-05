//function 1
//normal function statements
function sayhi () {
    console.log('hi');
}
sayhi();
//function expression

function callFunction(fun) {

    fun();
}

var sayBye = function() {
    console.log('bye');
  
}
callFunction(sayBye);