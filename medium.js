function sharePizza(x, y){   //x=slices of pizza  y=each person
const sharingslices = x / y;
const evenshare = sharingslices % 1 === 0;
let slices;
if (evenshare) {
    slices = sharingslices;
} else{
    slices = sharingslices.toFixed(2);
}
return `Each person gets ${slices} slices of pizza; from our ${x} slice of pizza`;

}

console.log(sharePizza(8,2));
console.log(sharePizza(8,3));
console.log(sharePizza(21,20));
console.log(sharePizza(10,3));