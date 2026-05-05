//function4
const kitchen = function (food){
    return food;
}
//executor = callback = runlogic
function waiter (food, callback){

    console.log("roaming " + food);
    callback (food);

}

waiter("burger", kitchen);