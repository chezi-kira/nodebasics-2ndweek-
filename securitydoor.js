const events = require('events');
const doorEmitter = new events.EventEmitter();

//the listener
doorEmitter.on('access', function(data) {
    console.log('[' + data.time + ']: Access granted to user: ' + data.name);
})

var counter = 0;
var totalEntries = 0;

const securityTimer = setInterval(function() {
    var human = '';

    if (counter ==0) {
        human = 'Faye';
        counter = 1;
    } else if (counter == 1) {
        human = 'Diosa';
        counter = 2;
    } else if (counter == 2) {
        human = 'princess';
        counter = 3;    
    } else {
        human = 'Rhea';
        counter = 0;
    }
    doorEmitter.emit('access', {
        name: human,
        time: '10:45 AM'
    });

    totalEntries++;
    if (totalEntries >= 70) {
        console.log('System reached maximum logs. Stopping monitor....');
        clearInterval(securityTimer);
    }
}, 3000);    