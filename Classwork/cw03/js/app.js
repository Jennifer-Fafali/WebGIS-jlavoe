const segment1 = 0.4;
const Segment2 = 0.3;
const segment3 = 0.5;
const totalMiles = segment1 + Segment2 + segment3;
document.querySelector('#total').textContent = 'The trail is ' + totalMiles + ' miles long';
console.log('totalMiles:', totalMiles);

// setting a threshold for extreme heat
const HEAT_THRESHOLD = 100;

document.querySelector('#go').addEventListener('click', function() {
    const site = document.querySelector('#Site').value;
    const hours =Number(document.querySelector('#hours').value);
    const temp = Number(document.querySelector('#temp').value);
    const hoursOnHeatDay = hours+1;
    const heat = temp>=HEAT_THRESHOLD;


    document.querySelector('#report').textContent = site + ':' + temp + '°F' +
 (heat ? ' EXTREME HEAT, open ' + hoursOnHeatDay + ' hours today.' : 
    ' Normal hours, open ' + hours + ' hours today.');
    
}); 


