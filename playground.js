//latest version of javascript is ES6
console.log("Here it is the string")

//traditional function
function add(a,b){  //any datatype we can pass using a and b
    return a+b; 
}
console.log('add():',add(2,3))
console.log(add)//it will print the type of variable

//Arrow function(modern javascript function style)
const addArrow=(a,b)=>a+b //It is modern method to use funtion in java
console.log('addArrow():',addArrow(10,20))

//Arrow function with single argument
const greeting = name => 'Namastey '+name //=>this is use to define the definition of function
console.log(greeting('Gaurav'))

//Arrow function with multiple statements
const greet = (name) =>{
    let greeting='Welcome to playground.js'
    return greeting+name
    //always remember,use return keywoed wehn you are inside curly braces
}
console.log(greet(' Dhruv Singh❤️❤️❤️❤️'))

//Create an Arrow function to get the square of given argument 
const square = num => num*num
console.log(square(5))

//Arrow function with formatted string
const welcome = (name) => {
    let subject='modern javascript👨‍💻'
    let str=`Welcome, ${name} in playground.js to see the demonstration of ${subject}`
    return str
}
console.log(welcome("GAURAV✌️"))
console.log(welcome())//Here it will print undefined in the place of {name}
//Arrow function with array
 const numbers=[1,2,3,4,5]
 console.log(numbers)//print all the values of numbers array
 console.log(`numbers: ${numbers}`)
 console.log(`2nd index of numbers: ${numbers[2]}`)

 const doubled = numbers.map(n=>n*2)
 console.log(`doubled: ${doubled}`)
 //this concept is called "callback function in JS"
 //When you pass a function as a parameter in another function
