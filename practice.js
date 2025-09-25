
function createcars (color , brand){
    return{
        color : color,
        brand : brand,
        start:function(){
            console.log("Started")

        } 
    };
}

let car1 = createcars("red", "audi");
let car2 = createcars("green", "BMW")
let car3 = createcars("black", "ferrari")

console.log(car1);
console.log(car2);
console.log(car3);

