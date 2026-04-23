
const n= [1,2,3,4]
const square = n.map((num)=>num*2)
console.log(square)

const m= [1,2,3,4]
const checkfil= m.filter((num)=> num%2 === 0)
console.log(checkfil)


const o = [1,2,3,4,5,6]
const res =o.reduce((acc,sum)=> acc+sum,0)
console.log(res)

const x =[1,2,3]
x.forEach((num)=> console.log(num*2))

const find1= o.find((num)=>num>2)
console.log(find1)

const hasneg= o.some((num)=>num<0)
console.log(hasneg)


function add(x) {
    return x + 2;
}
function mul(x) {
    return x * 3;
}

function compose(f, g) {
    return function(x) {
        return f(g(x));
  };
}
var result = compose(add, mul)(4);
console.log(result);

function memoize(func){
    const cache = {}
    
    return function(args){
        if(cache[args]){
           console.log('cached') 
           return cache[args]
        }
        
        else {
           var res = func(args)
           cache[args]= res
           return res
        }
    }
}

function calculate(val){
    console.log('computing ....')
    return val*2
}

let calc=memoize(calculate)
console.log(calc(5))
console.log(calc(5))

function greet(name,callback){
    console.log('hello miss' + ' '+name)
    callback()
}
function goodbye(){
    console.log('bye')
}

greet('Aditi',goodbye)
function createTimer(){
    for(let i=1;i<=4;i++){
        setTimeout(function (){
          console.log(`Timer ${i}`)  
        },i*1000)
    }
}
createTimer()
function func1(){
    console.log('hello miss')
}
function func2(action){
    action()
    action()
}
func2(func1)
const Counter = (function (){
  let count =0
  return {
     increment : function (){
        count++ 
        console.log(count)
     },
     reset : function (){
         count =0
         console.log('counter reset')
     }
  }
  
})()


Counter.increment()
Counter.increment()
Counter.reset()