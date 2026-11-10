const librayLoop = {
    name: "Library Loop",
   miles: 1.4,
   shadepct: 62,
   description: "Tempe Public Library to the Escalante Center"
};
console.table(librayLoop);

const routes =[
    librayLoop,
    {name: "Apache Line", miles:1.1, shadepct: 38, description: "Apache Blvd stops to Clark Park" },
    {name: "Mill Avenue", miles: 0.9, shadepct: 71, description: "Mill Avenue awnings from Third Street to the Tempe Center." },
    {name: "McClintock Crossing", miles: 1.6, shadepct: 29, description: "McClintock Drive to the Escalante Center." },
    {name: "Rio Salado Path", miles: 2.1, shadepct: 48, description: "Rio Salado Parkway to the Marketplace station." }

];

console.log(routes.length);
console.log(routes[0].name);
console.log(routes[4].name);

for (const route of routes) {
    console.log(route.name);
};

console.table(routes);

function routeCard(route, mode) {
    const article =document.createElement("article");
    article.className = "card";

    const h3 = document.createElement("h3");
    h3.textContent =route.name;

    const facts = document.createElement("p");
    facts.className = "facts";
    facts.textContent = route.miles + " miles, " + route.shadepct + "% shaded" + " (" + shadeRating(route.shadepct) + ")";

    const desc = document.createElement("p");
    desc.textContent = route.description;

    const time =document.createElement("p");
    time.className = "time"
    const label = mode.charAt(0).toUpperCase() + mode.slice(1);
    time.textContent = label + ": " + minutesFor(route.miles, speedFor(mode)) + " min";


    article.append(h3, facts, desc, time);
    return article;
}

function drawRoutes(mode) {
    const holder =document.querySelector(".routes");
    holder.textContent = "";
    for (const route of routes) {
        holder.append(routeCard(route, mode));
    }
}

drawRoutes("walk");

function minutesFor(miles, mph) {
    return Math.round(miles/mph * 60);
}

function speedFor(mode) {
    switch (mode) {
        case "walk": return 3;
        case "bike": return 10;
        case "drive": return 25;
        default: return 3;
    }
}

for (const btn of document.querySelectorAll("[data-mode]") ) {
    btn.addEventListener("click", function() {
        drawRoutes(btn.dataset.mode);
    });
}

function shadeRating(pct) {
    if (pct>= 60){
        return "Good shade";
    } else if (pct >= 40) {
        return "Patchy shade";
    } else {
         return "Little shade";
    }
}

