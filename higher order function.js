//higher order function 
function multiplegreet(func, n) { //high order function
    for (let i = 1; i <= n; i++) {
        func();
    }
}
let greet3 = function() {
    console.log("hello");
}
multiplegreet(function() { console.log("namaste") }, 40);




//higher order function  
// that return the value of odd and evennumber 

function oddandevenfactory(request) {
    if (request == "odd") {
        let odd = function(n) {
            console.log(!(n % 2 == 0));
        }
        return odd;
    } else if (request == "even") {
        let even = function(n) {
            console.log(n % 2 == 0);
        }
    } else {
        console.log("wrong request");
    }
}
let request = "even";
console.log(oddandevenfactory("even"));