L.marker(33.4242,-111.9281).addTo(map).bindpopup("ASU Tempe Campus").openPopup();
L.circle([33.4242, -111.9281],{radius:400, color:"#f1a340"}).addTo(map);
L.polyline([[33.42, -111.94], [33.43, -111.92]], {weight:4}).addTo(map);
L.polygon([[33.40, -111.95], [33.44, -111.90]], {fillopacity:0.2}).addTo(map);

const locateButton=document.querySelector("#locate");
locateButton.addEventListener("click", function(){
    map.locate({setView:true, maxZoom:14});
});
map.on("locationfound", function(e){
    L.circle(e.latlng, {radius:e.accuracy/2}).addTo(map);
});
map.on("locationerror", function(e){
    console.log(e.message);
});

map.on("click", e=> console.log(e.latlng.lat.toFixed(5),e.latlng.lng.toFixed(5)));
map.on("moveend", ()=>console.log("zoom", map.getZoom()));

// This will be passed again and again for cooling_centers, rail_stations and cities geojson data
const sites = L.geoJSON(null);
const cities = L.geoJSON(null, {
    style: {color: "#555", weight: 1, fillOpacity: 0.15}
});
const layer= {cities, centers: sites};
for (const box of document.querySelectorAll("[data-layer]")) {
    box.addEventListener("change", () =>{
        const layer = layers[box,dataset.layer];
        if (box.checked) layer.addEventListener(map);
        else map.removeLayer(layer);
    });
}

async function start() {
    const data =await (await fetch("data/cooling_centers.geojson")).json();
    sites.addData(data); sites.addTo(map);  
    const cityData =await (await fetch ("data/cities.geojson")).json();
    cities.addData(cityData);
}
start();

const CountControl=L.Control.extend({
    onAdd: function() {
        this.box=L.DomUntil.create("div", "count-box");
        this.box.textContent= "...";
        return this.box;
    },
    update: function (n){
        this.box.textContent= '${n} sites in view';
    }
});
const countControl=new CountControl({position:"bottomleft"}).addTo(map);

function countInview() {
    const bounds = map.getBounds();
    let n =0;
    sites.eachLayer (l => {if  (bounds.contains(l.getLatLng()))n+=1;});
    countControl.update(n);
}
map.on("moveend", countInview);

const usgs = L.titleLayer.wms(
    "https://basemap.nationalmap.gov/arcgis/service" +
    "USGSTopo/MapServer/WMSServer", {
        layers :"0",
        format :"image/png",
        attribution: "USGS The National Map"
    }
);
const basemaps= {
    "openstreetmap": osm,"USGS Topo": usgs
};
L.control.layers(basemaps, null, {position: "topleft"}).addTo(map);

const waterIcon =L.icon({
    iconUrl: "img/water.png",
    iconSize: [30,40],
    popupAnchor: [0,-36]
});
const plainStyle = {radius: 6, color: "white", weight: 1, fillColor: "#2166ac", fillOpacity: 0.9};
function siteLayer(kind) {
    return L.geoJSON(null, {
        filter: f => f.properties.type === kind,
        pointLayer: (f, latlng) => kind === "Hydration Station"
        ? L.marker(latlng, {icon: waterIcon})
        : L.circleMarker(latlng, plainStyle)
    });
}

const centers = siteLayer ("Cooling Center");
const hydration = siteLayer ("Hydration Station");
const layers = {cities, centers, hydration};

async function start() {
    const data = await(await fetch("data/cooling_centers.geojson")).json();
    centers.addData(data);
    hydration.addData(data);
    centers.addTo(map);
    const cityData = await(await fetch("data/cities.geojson")).json();
    cities.addData(cityData);
    countInView();
}