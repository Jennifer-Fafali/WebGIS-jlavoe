const westsegment = 1.2;
const canalSegment = 0.8;
const buttSegment = 2.4;
const totalMiles = westsegment + canalSegment + buttSegment;
document.getElementById("tota").textContent = 'The loop is ' + totalMiles + 'miles over three segments';
console.log('totalMiles', totalMiles);


const HEAT_THRESHOLD = 105;

document.querySelector('#go').addEventListener('click', function() {
    const site = document.querySelector('#Site').value;
    const hours = document.querySelector('#hours').value;
    const temp = document.querySelector('#temp').value;
    const hoursOnHeatDay = hours+1;
    const heat = temp>=HEAT_THRESHOLD;


    document.querySelector('#report').textContent = site + ':' + temp + '°F' +
 (heat ? ' EXTREME HEAT, open ' + hoursOnHeatDay + ' hours today.' : ' Normal hours, open ' + hours + ' hours today.');
    
}); 
