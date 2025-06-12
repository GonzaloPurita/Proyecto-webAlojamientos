// import dotenv from "dotenv"

// dotenv.config()

function findLocationByMapBox(locationInput) {
    const session_token = '[GENERATED-UUID]'
    const access_token = 'pk.eyJ1Ijoib3NvZWYiLCJhIjoiY21icGZuOTY4MDRibzJrcTQ0dzZjY2FrZyJ9.EP9fmcdY71yIew2yVbw3Jw' // ToDo: pasarlo a ENV

    const url = 'https://api.mapbox.com/search/searchbox/v1/suggest?' + 'session_token=' + session_token + '&access_token' + access_token
    


}

// https://api.mapbox.com/geocoding/v5/mapbox.places/Los%20Angeles.json?access_token=pk.eyJ1Ijoib3NvZWYiLCJhIjoiY21icGZuOTY4MDRibzJrcTQ0dzZjY2FrZyJ9.EP9fmcdY71yIew2yVbw3Jw
// https://api.mapbox.com/search/searchbox/v1/suggest?q=Michigan%20Stadium&language=en&limit=1&session_token=[GENERATED-UUID]&proximity=-83.748708,42.265837&country=US&access_token=pk.eyJ1Ijoib3NvZWYiLCJhIjoiY21icGZuOTY4MDRibzJrcTQ0dzZjY2FrZyJ9.EP9fmcdY71yIew2yVbw3Jw

/*
country = pais
place, city = ciudad,
street = calle
address = calle y altura
*/

export default findLocationByMapBox