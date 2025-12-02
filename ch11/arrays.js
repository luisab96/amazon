//11o. Create an array of strings, loop over the array, and check if the string 'search'is inside the array. If it is, console.log() the index of 'search'in the array. if not, console.log(-1)

/*
const array = ['montana', 'search', 'hanna', 'jolly', 'noe', 'montserrat', 'elizabeth'];
// const array = ['montse', 'johana', 'victor', 'luz'];
let found = 0;
for (let i = 0; i < array.length; i++){
    // console.log(array[i]);
    if(array[i] === 'search'){
        found = i;
        break;
    } 
}

if(found === 0){
    console.log(-1);
} else {
    console.log(found);
}*/

//11v We'll do the famous FizzBuzz problem. Create a loop that displays 1 to 20 in the console. If the number is divisible by 3, display 'Fizz' instead of the number. If it's divisible by 5, display 'Buzz'instead. If it's divisible by 3 and 5, display 'FizzBuzz'

for (let i = 1; i < 21; i++){
    if (i % 3 === 0 && i % 5 === 0){
        console.log('FizzBuzz');
    } else if (i % 3 === 0 ){
        console.log('Fizz');
    } else if (i % 5 === 0){
        console.log('Buzz');
    } else {
        console.log(i);
    }
}