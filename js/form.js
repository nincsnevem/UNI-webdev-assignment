const form = document.querySelector(".form");
const email = document.querySelector("#email");
const rating = document.querySelector("#rating");
const season = document.querySelector("#season");
const episode = document.querySelector("#episode");
const checkbox = document.querySelector("#checkbox");
const comment = document.querySelector("#comment");
const rangeText = document.querySelector("span.range-text");
const feedback = document.querySelector(".feedback")

const setFeedbackText = function(text){
    feedback.textContent = text;
};

const send = async function(data){
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        });
        if(!response.ok){
            throw new Error(`HTTP response status: ${response.status}`)

        }
        const newResponse = await response.json();
        setFeedbackText(`Response saved!, your id:${newResponse.id}`)
        form.reset();
        rangeText.textContent = rating.value;
        }
        catch (error){
            setFeedbackText("Your response wasn't sent, try again later!");
            console.error(error);
        }
}

rating.addEventListener("input", (event) => {
    rangeText.textContent = event.target.value;
})

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = {
    season: season.value,
    episode: episode.value,
    email: email.value,
    rating: rating.value,
    record: checkbox.checked,
    comment: comment.value,
  };
  setFeedbackText("Sending...");
  send(formData);
})