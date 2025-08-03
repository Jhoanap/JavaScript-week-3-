
function exerciseoftheday(){
    return function(exercises) {
        return `Today's exercise: ${exercises}`;
    };  
}

const exercise = exerciseoftheday();
console.log(exercise("Running"));
console.log(exercise("Swimming"));
console.log(exercise("Dancing"));
console.log(exercise("Fencing"));