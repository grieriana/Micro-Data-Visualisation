let myMap;
let canvas;
let camden;

const mappa = new Mappa('Leaflet');

const options = {
  lat: 51.54,
  lng: -0.14,
  zoom: 14,
  style: "https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png"
};


// ROUTE 1 – Regent's Canal
let journey1 = [
  [51.55035, -0.16475],
  [51.55296, -0.1679],
  [51.55362, -0.16716],
  [51.55382, -0.16615],
  [51.5541, -0.1657],
  [51.55663, -0.16622],
  [51.55822, -0.16644],
  [51.55943, -0.16629],
  [51.55875, -0.16417],
  [51.55753, -0.16442],
  [51.55526, -0.16589]
];

// ROUTE 2 – Camden High St

let journey2 = [
  [51.53995, -0.1426],  // Mornington Crescent
  [51.5415, -0.1429],
  [51.5432, -0.1433],
  [51.5450, -0.1438],
  [51.5466, -0.1443],   // Camden Town station area
  [51.5482, -0.1448],
  [51.5497, -0.1453],
  [51.5511, -0.1460],
  [51.5522, -0.1471]    // Camden Lock / Market
];


// ROUTE 3 – Chalk Farm / Roundhouse

let journey3 = [
  [51.5439, -0.1513],   // Chalk Farm Station
  [51.5448, -0.1518],
  [51.5457, -0.1524],
  [51.5465, -0.1530],   // Roundhouse area
  [51.5476, -0.1537],
  [51.5488, -0.1545],
  [51.5496, -0.1553],
  [51.5505, -0.1560],
  [51.5513, -0.1568]
];


// BIRD DATA (3 AREAS)

let birds1 = [
{lat:51.55035, lng:-0.16475, count:5},
{lat:51.55362, lng:-0.16716, count:2},
{lat:51.55663, lng:-0.16622, count:2},
{lat:51.55822, lng:-0.16644, count:6},
{lat:51.55943, lng:-0.16629, count:2}
];

let birds2 = [
{lat:51.5415, lng:-0.1429, count:4},
{lat:51.5432, lng:-0.1433, count:6},
{lat:51.5466, lng:-0.1443, count:3},
{lat:51.5482, lng:-0.1448, count:5},
{lat:51.5511, lng:-0.1460, count:2}
];

let birds3 = [
{lat:51.5439, lng:-0.1513, count:3},
{lat:51.5457, lng:-0.1524, count:6},
{lat:51.5465, lng:-0.1530, count:4},
{lat:51.5488, lng:-0.1545, count:2},
{lat:51.5505, lng:-0.1560, count:5}
];

async function setup(){

  canvas = createCanvas(windowWidth, windowHeight);

  camden = await loadTable('/assets/camdenlights.csv', ',', 'header');

  myMap = mappa.tileMap(options);
  myMap.overlay(canvas);

  myMap.onChange(drawMap);
}

function draw(){}

function drawMap(){

  clear();

 
  // draw function CSV light points
  
  noStroke();

  for (let i = 0; i < camden.getRowCount(); i++) {

    const latitude = Number(camden.getString(i, 'Latitude'));
    const longitude = Number(camden.getString(i, 'Longitude'));
    const lightType = camden.getString(i,'Lamp Type');

    const pos = myMap.latLngToPixel(latitude, longitude);

    if (lightType === "Generic LED Lighting") {
      fill(0, 200, 255);  
    }else if(lightType === "High Pressure Sodium"){
      fill(245, 209, 66);  
    }else if(lightType === "Cosmopolis"){
      fill(212, 104, 242);   
    } else if(lightType === "High Pressure Mercury"){
      fill(180, 240, 206);
    }

    ellipse(pos.x, pos.y, 5, 5);
  }

  //draw function 3 journey routes
  
  stroke(255,77,77);
  strokeWeight(3);
  noFill();

  function drawRoute(route){
    beginShape();
    for (let i = 0; i < route.length; i++) {
      let pos = myMap.latLngToPixel(route[i][0], route[i][1]);
      vertex(pos.x, pos.y);
    }
    endShape();
  }

  drawRoute(journey1);
  drawRoute(journey2);
  drawRoute(journey3);

  
  //draw function birds (green dots)
  
  function drawBirds(birdArray){
    fill(57,255,20);
    noStroke();

    for (let i = 0; i < birdArray.length; i++) {

      let pos = myMap.latLngToPixel(birdArray[i].lat, birdArray[i].lng);

      for (let b = 0; b < birdArray[i].count; b++) {

        let offsetX = random(-12,12);
        let offsetY = random(-12,12);

        ellipse(pos.x + offsetX, pos.y + offsetY, 6, 6);
      }
    }
  }

  drawBirds(birds1);
  drawBirds(birds2);
  drawBirds(birds3);
}
 