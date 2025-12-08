let url = "https://apis.scrimba.com/unsplash/photos/random?orientation=landscape&query=rivers&nature&waterfalls"


function getbackground() {
    fetch(url)
    .then(res=> res.json())
    .then(data => {
        document.getElementById("image-author").textContent = `By: ${data.user.name}`   
        document.body.style.backgroundImage = `url(${data.urls.full})`
    })
    .catch(err => {
        document.body.style.backgroundImage = `url(https://images.unsplash.com/photo-1509226704106-8a5a71ffbfa4?crop=entropy&cs=srgb&fm=jpg&ixid=M3wxNDI0NzB8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjUwMjY2NzR8&ixlib=rb-4.1.0&q=85)`
    })
   

}


getbackground()

fetch("https://api.coingecko.com/api/v3/coins/dogecoin")
.then(res=> {
    if (!res.ok) {
        throw Error ("something wrong")
    }
    return res.json()
})
.then(data => {
    document.getElementById("crypto-top").innerHTML = `<img src = ${data.image.small} id="currency-img">
                                                    <span id="currency">${data.name}</span>`
    document.getElementById("crypto").innerHTML += `<p>🎯: $${data.market_data.current_price.usd}</p>
                                                    <p>👆: $${data.market_data.high_24h.usd}</p>
                                                    <p>👇: $${data.market_data.low_24h.usd}</p>
                                                    `
})
.catch(err => console.log("something wrong error raised"))


setInterval(() => {
    const data = new Date()
    document.getElementById("time").textContent = data.toLocaleTimeString("en-us", {timeStyle: "short"})
}, 1000)


navigator.geolocation.getCurrentPosition(position => {
    fetch(`https://apis.scrimba.com/openweathermap/data/2.5/weather?lat=${position.coords.latitude}&lon=${position.coords.longitude}&units=imperial`)
    .then(res=> {
        if(!res.ok) {
            throw Error ("weather data not available")
        }
        return res.json()
    })
    .then(data =>{
        let fehraniteTemp = data.main.temp
        let celciusTemp = (fehraniteTemp-32) * 5/9
        let imgUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
        
        document.getElementById("Weather").innerHTML = `<img src="${imgUrl}" class="icon-img"/>
                                                        <p class="weather-temp">${Math.round(celciusTemp)}º</p>
                                                        <p class="weather-city">${data.name}</p>
                                                       `                                               

    })
    .catch(err => console.error(err))
}) 




