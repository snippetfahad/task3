/* IMAGE CAROUSEL */

let images =
[
    "https://picsum.photos/id/1015/600/300",
    "https://picsum.photos/id/1016/600/300",
    "https://picsum.photos/id/1018/600/300"
];

let index = 0;

function nextImage()
{
    index++;

    if (index >= images.length)
    {
        index = 0;
    }

    document.getElementById("carouselImage").src =
    images[index];
}

function prevImage()
{
    index--;

    if (index < 0)
    {
        index = images.length - 1;
    }

    document.getElementById("carouselImage").src =
    images[index];
}

/* FETCH API */

function getJoke()
{
    fetch("https://official-joke-api.appspot.com/random_joke")

    .then(function(response)
    {
        return response.json();
    })

    .then(function(data)
    {
        document.getElementById("jokeText").innerHTML =
        data.setup + "<br>" + data.punchline;
    })

    .catch(function(error)
    {
        document.getElementById("jokeText").innerHTML =
        "Error loading joke";
    });
}