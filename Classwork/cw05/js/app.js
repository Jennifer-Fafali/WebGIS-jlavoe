const map = L.map("map").setView([33.4484, -112.0740], 11);
const osm = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom : 19,
    attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);


L.marker([33.4242,-111.9281]).addTo(map).bindPopup("ASU Tempe Campus").openPopup();
L.circle([33.4242, -111.9281], {radius:400, color:"#f1a340"}).addTo(map);
L.polyline([[33.42, -111.94], [33.43, -111.92]], {weight:4}).addTo(map);
L.polygon([[33.40, -111.95], [33.40, -111.90], [33.44, -111.90]], {fillOpacity:0.2}).addTo(map);

const locateButton=document.querySelector("#locate");
locateButton.addEventListener("click", function() {
    map.locate({ setView:true, maxZoom:14});
});
map.on("locationfound", function(e){
    L.circle(e.latlng, {radius:e.accuracy/2}).addTo(map);
});
map.on("locationerror", function(e){
    console.log(e.message);
});

map.on("click", e=> console.log(e.latlng.lat.toFixed(5),e.latlng.lng.toFixed(5)));
map.on("moveend", ()=>console.log("zoom", map.getZoom()));



/*This will be passed again and again for cooling_centers, rail_stations and cities geojson data */

const cities = L.geoJSON(null, {
    style: cityStyle,
    onEachFeature:(f, layer)=> 
        layer.bindPopup(`${f.properties.name}: ${f.properties.pop_2020 ?? "Population not reported"}`)   

});
const stops = L.geoJSON(null, {
    pointToLayer: (f, latlng) => {
        return L.circleMarker(latlng, {radius: 6, color: "white", weight: 1, fillColor: "#f02f2f", fillOpacity: 0.9});
    },
       onEachFeature: (f, layer) => {
    const p = f.properties;

    layer.bindPopup(
        `${p.name}<br>` +
        `City: ${p.city}<br>` +
        `Service: ${p.service}`
    );
    layer.on("click", e => {
    document.querySelector("#selected").textContent =
        `${f.properties.name} (${f.properties.service}, ${f.properties.city})`;

    L.DomEvent.stopPropagation(e);
    });
}
});

const centers = siteLayer ("Cooling Center");
const hydration = siteLayer ("Hydration Station");
const layers = {cities, centers, hydration, stops};
const clustered = L.markerClusterGroup();
layers.hydration = clustered;

for (const box of document.querySelectorAll("[data-layer]")) {
    box.addEventListener("change", () =>{
        const layer = layers[box.dataset.layer];
        if (box.checked) layer.addTo(map);
        else {map.removeLayer(layer);};
        countInview();
    });
}

    


async function start() {
    const data =await (await fetch("Data/cooling_centers.geojson")).json();
    centers.addData(data);
    hydration.addData(data);
    clustered.addLayer(hydration);
    centers.addTo(map);
    const cityData =await (await fetch ("Data/cities.geojson")).json();
    cities.addData(cityData);
    const stopData =await (await fetch ("Data/rail_stations.geojson")).json();
    stops.addData(stopData);
    countInview();
}
start();





const CountControl=L.Control.extend({
    onAdd: function() {
        this.box=L.DomUtil.create("div", "count-box");
        this.box.textContent= "...";
        return this.box;
    },
    update: function (n) {
        this.box.textContent= `${n} sites in view`;
    }
});
const countControl=new CountControl({position:"bottomleft"}).addTo(map);

function countInview() {
    const bounds = map.getBounds();
    let n =0;
    if (map.hasLayer(centers)) {
        centers.eachLayer (l => {if  (bounds.contains(l.getLatLng())) {n+=1;}});
    }

   if (map.hasLayer(clustered)) {
        hydration.eachLayer (l => {if  (bounds.contains(l.getLatLng())) {n+=1;}});
    } 
    countControl.update(n);
}
map.on("moveend", countInview);

const usgs = L.tileLayer.wms(
    "https://basemap.nationalmap.gov/arcgis/services/" +
    "USGSTopo/MapServer/WMSServer", {
        layers :"0",
        format :"image/png",
        attribution: "USGS The National Map"
    }
);
const basemaps= {
    "OpenStreetMap": osm,"USGS Topo": usgs
};
L.control.layers(basemaps, null, {position: "topleft"}).addTo(map);


const waterIcon =L.icon({
    iconUrl: "img/water.png",
    iconSize: [30,40],
    iconAnchor: [15, 40],
    popupAnchor: [0,-36]
});
const plainStyle = {radius: 6, color: "white", weight: 1, fillColor: "#6207f5dc", fillOpacity: 0.9};

function siteLayer(kind) {
    return L.geoJSON(null, {
        filter: f => f.properties.kind === kind,
        pointToLayer: (f, latlng) => kind === "Hydration Station"
        ? L.marker(latlng, {icon: waterIcon})
        : L.circleMarker(latlng, plainStyle),
        onEachFeature:(f, layer)=> {
            const p =f.properties;
            layer.bindPopup( `${p.name} <br> ${p.city} <br> `+
                `Wheelchair: ${ p.wheelchair ?? "Not reported"}`);
            layer.on("click", e => {
                if (current) highlight(current, false);
                current = layer; highlight(layer, true);
                document.querySelector("#selected").textContent = 
                `${p.name} (${p.kind}, ${p.city})`;
                L.DomEvent.stopPropagation(e);
            });
             
        }
    });
}



const selectedStyle = {radius: 9,  color: "#8C1D40", weight: 3,
    fillColor: "#FFC627", fillOpacity: 1};
const waterIconBig = L.icon({ iconUrl: "img/water.png", iconSize: [42,56],
                              iconAnchor: [21, 56], popupAnchor: [0, -50]
});

let current = null;
function highlight(layer, on) {
    if (layer.setStyle) layer.setStyle(on ? selectedStyle : plainStyle);
    else layer.setIcon(on? waterIconBig : waterIcon);
}

map.on("click", () => {
    if (current) highlight(current, false);
    current = null;
    document.querySelector("#selected").textContent = "Click a site.";
});

function getColor(pop) {
    if (pop==null) return "#cccccc";
    if (pop > 500000) return "#b30000";
    if (pop > 100000) return "#fc8d59";
    if (pop > 50000) return "#fdcc8a";
    return "#fef0d9";
    
} 

function cityStyle(f) {
    return {fillColor: getColor(f.properties.pop_2020), color: "#555", weight: 1, fillOpacity: 0.6};
}



const Legend =L.Control.extend({
    onAdd: function () {
        const div =L.DomUtil.create("div", "legend");
        div.innerHTML =
        '<i style= "background: #b30000"></i> over 500,000<br>' +
        '<i style= "background: #fc8d59"></i> 100,000 to 500,000<br>' +
        '<i style= "background: #fdcc8a"></i> 50,000 to 100,000<br>' +
        '<i style= "background: #fef0d9"></i> under 50,000<br>' +
        '<i style= "background: #cccccc"></i> no data';
        return div;
    }
});   

new Legend({position: "bottomright"}).addTo(map); 


   








 




  




 







