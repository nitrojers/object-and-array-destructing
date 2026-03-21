//NESTED ARRAY
const firstName = ["jerry", "james", "john"];
const firstVechile = ["car", "lorry", "chopper"];

const secondName = ["ola", "yemi", "son"];
const secondClass = ["class1", "class2", "class3"];

const newName = [firstName,secondName];
const newClass = [firstVechile, secondClass];

console.log(newName[1][1]);
console.log(newClass[0][1]);


// inheritance 
const bed = {
  legs: 4,
  type: function () {
    return "water bed"
  }
};

const van = Object.create(bed);
van.doors = 2;
console.log(van.doors);
console.log(van.type())
console.log(van.legs)


//destructuring AN object
// first state you object
//2// define each object 
//3// return a value
//4// console!!

const jerry = {
  days : [ "monday", "tuesday", "wednesday", "thursday", " friday", "sartuday"],
  foods : [ "rice", "beans","burger", "pizza", "pounded yam"],
  cars : [ "tesla", "toyota", "mercedes", "chevy"],
  heights : [ 8.9, 6.5, 5.10, 5.5, 5.11]
}

function sensory({days, foods, cars, heights}) {
  return ` it's ${days[0]} and i would love to eat ${foods[0]}`
}
console.log(sensory(jerry))
function sensoryTwo({days, foods, cars, heights}) {
  return ` it's ${days[1]} and i would love to eat ${foods[2]} 
  it's ${heights[1]} and i would love to eat ${cars[2]}`
}
console.log(sensoryTwo(jerry))

//nested array again
const jjjk = [ 'jjk1', 'jjk2', 'jjk3','jjk4']
const jkj = [ 'jkj1', 'jkj2', 'jkj3', 'jkj4']

const ppl = [ 'ppl1', 'ppl2', 'ppl3','ppl4']
const kkl = [ 'mmm1', 'mmm2', 'mmm3', 'mmm4']

const  hjf = [jjjk, jkj]
const kgd = [ppl,kkl]

const jjjjj = [hjf,kgd]

console.log( jjjjj [0][0][1])
console.log( jjjjj [0][0][2])
console.log( jjjjj [0][1][0])
console.log( jjjjj [1][0][1])
console.log( jjjjj [1][1][1])


//renaming objet
const jjj = {
  nameOne : "jerry",
  ageOne : 5,
}

const {nameOne, ageOne} = jjj

const {
  nameOne : nameTwo,
  ageOne : ageTwo
} = jjj
console.log(ageTwo)

// cloning an array in three ways ( ..., .slice, array.from)
const native = [ 1, 2, 3, 4]

const firstCopy = [...native]
const secondCopy = Array.from (native)
const thirdCopy = firstCopy.slice()
console.log(firstCopy)
console.log(secondCopy)
console.log(thirdCopy)
// i personally prefer the (...) because it can easily be use for array and objects

// cloning of an object 
const fc = {
  firstNa : "jeer",
  secondNa : "john"
}
const copyOne = { ...fc}
console.log(copyOne)

//merging array
const nativ = [ 1, 2, 3, 4]
const nati = [ 12, 34]
const nat = [ 123]

const firstMerge = [...nativ, ...nat, ...nati]
console.log(firstMerge)

//merging object 
const fic = {
  firstNa : "jeer",
  secondNa : "john"
}
const fir = {
  firstNa : "gear",
  secondNa : "johnson"
}
const objMerge = {...fic,...fir}
console.log(objMerge)