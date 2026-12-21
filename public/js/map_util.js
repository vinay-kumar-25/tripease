
console.log(maptoken);
console.log(coordinates);
console.log(location,message)
    const map = new mapboxgl.Map({
        accessToken: maptoken,
        container: 'map',
        style: 'mapbox://styles/mapbox/standard', // Use the standard style for the map
        zoom: 10, // initial zoom level, 0 is the world view, higher values zoom in
        center: coordinates// center the map on this longitude and latitude
    });

    map.addControl(new mapboxgl.NavigationControl());
    map.scrollZoom.disable();

    map.on('style.load', () => {
        map.setFog({}); // Set the default atmosphere style
    });

     const el = document.createElement('div');
el.className = 'marker'; 

new mapboxgl.Marker(el)
    .setLngLat(coordinates)
    .setPopup(
        new mapboxgl.Popup({ offset: 25 })
            .setHTML(
                `<h3>${listingLocation}</h3><p>${message}</p>`
            )
    )
    .addTo(map);