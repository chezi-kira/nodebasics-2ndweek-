//1. create a function expression called simpleLog
const simpleLog = function (message) {
    console.log("Great " + message);
};

//2. create a fuction expression called errorLog
const errorLog = function (message) {
    console.log("ERROR " + message + " try again.");
}; 
//3. create a higher-order function statusUpdate
function statusUpdate (message, formatFunc){
    formatFunc(message);
}

//4. call statusUpdate twice with different formats
statusUpdate ("Server started successfully!", simpleLog);
statusUpdate ("Connection Timeout", errorLog )
