
  document.querySelector('#go').addEventListener('click', function()
   {document.querySelector('#demo').textContent='I know Javascript.';}
)  

function traillength() {

   let a= 1.2 
   let b= 0.8
   let c=2.4;
    const total = a+b+c
    return total;
}

document.querySelector('#measure').addEventListener('click', function(){
    document.querySelector('#answer').textcontent= 'The loop is' + traillength() + 'miles';
});


var phoenix=[33.4484, -112.0740];
const latitude = 33.4236
let cityname = "phoenix"

phoenix = [33.4255, -111.9400]
var phoenix = [33.4255, -111.9400 ]
function varExample() {
    if(true) {
        var phoenix = [33.4484, -112.0740];

    }
 return phoenix;   
}
console.log(varExample())

const point=[33.4484, -122.740];
point[0]= 33.4255;
point[1]= -111.9400;
console.log(point)

console.log(typeof 'phoenix');
console.log(typeof 33.4484);
console.log(typeof true);
console.log(typeof null);
console.log(typeof undefined);
console.log(typeof Symbol('id'));
console.log(typeof 9007199254740993n);
console.log(typeof [33.4484, -122.740]);


console.log(33==33.0);
const earthRadius= 6.371e6;
console.log(earthRadius);


console.log(Number.MAX_SAFE_INTEGER);
console.log(999999999999999);
console.log(9999999999999999);


const row= " 333.4484, -112.0740, Papago Cooling Center ";
const parts = row.split(",");

const lat = Number(Parts[0].trim());
const long= Number(Parts[1].trim());
const center= string(parts[3].trim);



phoenix =[33.4484, -112.0740];
function calculateDistance(lat1, lon1, lat2, lon2){
    return Math.sqrt(Math.pow(lat2-lat1, 2) + Math.pow(lon2-lon1, 2));

}

const













