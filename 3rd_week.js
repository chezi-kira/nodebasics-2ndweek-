const events = require('events'); //core value

//1st class and objects emitter
const employeeEmitter = new events.EventEmitter(); 

//2nd listener
employeeEmitter.on('time-in', function(user){
    console.log(`Node Events: ${user} has just logged into the server`);
});

//trigger manualy emitting

employeeEmitter.emit('time-in', 'employee_01');