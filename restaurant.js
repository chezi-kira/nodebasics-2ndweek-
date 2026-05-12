const party = require('events');

const orderSystem = new party.EventEmitter();

orderSystem.on(`serving`, function(orderNumber){
    console.log (`Order #[${orderNumber}] is ready! Please come to the counter`);

});

orderSystem.emit('serving',311);
orderSystem.emit('serving',322);
orderSystem.emit('serving',333);