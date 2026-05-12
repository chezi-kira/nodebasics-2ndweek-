const events = require('events');
const logEmitter = new  events.EventEmitter ();

//listener A
logEmitter.on('save', function() {
    console.log('Saving to Database...........');
});

//Listener B
logEmitter.on('save', function() {
    console.log('Updating UI status............');
});

//one trigger fires both!
logEmitter.emit('save');