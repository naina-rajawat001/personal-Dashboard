let url = "https://apis.scrimba.com/unsplash/photos/random?orientation=landscape&query=night"


function getbackground() {
    fetch(url)
    .then(res=> res.json())
    .then(data => {
        console.log(data.urls.full)
        document.getElementById("image-author").textContent = `By: ${data.user.name}`   
        document.body.style.backgroundImage = `url(${data.urls.full})`
    })
    .catch(err => {
        document.body.style.backgroundImage = `url(https://images.unsplash.com/photo-1509226704106-8a5a71ffbfa4?crop=entropy&cs=srgb&fm=jpg&ixid=M3wxNDI0NzB8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NjUwMjY2NzR8&ixlib=rb-4.1.0&q=85)`
    })
   

}


getbackground()

fetch("https://www.coingecko.com/api/documentations/v3#/bitcoin")
.then(res=> res.json())
.then(data => console.log(data))