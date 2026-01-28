var map = L.map('map').setView([8.228, 124.2452], 16);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

let zones = [
    {
        name:"arayko",
        lat: 8.276505247952064,
        lon: 124.26691897472196,
        color: 'pink',
        radius: 400,
    },
    {
        name:"bukid",
        lat: 8.239199949265561,
        lon: 124.28138638202591,
        color: 'pink',
        radius: 400,
    }
]
let locations = [
    {
        name: "Dalipuga",
        lat: 8.31626,
        lon: 124.27092,
    },
    
    {
        name: "Rogongon",
        lat: 8.275905035960138,
        lon: 124.43308393239529,
    },

    {
        name: "bunawan",
        lat: 8.306210613165886,
        lon: 124.3197186318303,
    },

    {
        name: "baloi",
        lat: 8.117196391788218,
        lon: 124.21566237954393,
    },

    {
        name: "Marawi",
        lat: 8.029267953424368,
        lon: 124.29394612742051,
    }
]

locations.forEach(function(location) {
    L.marker([location.lat, location.lon]).addTo(map)
        .bindPopup(location.name)
        .openPopup();
});


zones.forEach(function(zone) {
    L.circle([zone.lat, zone.lon], {
        color: zone.color,radius: zone.radius,
        fillColor: zone.color,
        fillOpacity: 0.5,
    }).addTo(map).bindPopup(zone.name);});



var circle = L.circle([8.306210613165886, 124.3197186318303],   {
    color: 'red',
    fillColor: '#f03',
    fillOpacity: 0.5,
    radius: 500
}).addTo(map);

var circle = L.circle([8.029267953424368, 124.29394612742051],   {
    color: 'red',
    fillColor: '#f03',
    fillOpacity: 0.5,
    radius: 500
}).addTo(map);

