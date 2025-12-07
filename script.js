let url = "https://apis.scrimba.com/unsplash/photos/random?orientation=landscape&query=sea"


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


fetch("https://timeapi.io/api/time/current/zone?timeZone=Asia%2FKolkata")
.then(res => res.json())
.then(data =>{
    let amPm 
    if (data.hour >= 12) {
        amPm = "PM"
    }
    else {
        amPm = "AM"
    }

    console.log(`${data.hour > 12? data.hour - 12 : data.hour}:${data.minute} ${amPm}`)
})
.catch (err => console.log(err))