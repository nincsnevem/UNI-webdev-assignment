const button = document.querySelector("button");

const random = function(min,max){
    return Math.floor(Math.random() * (max-min) + min);
};



button.addEventListener("click", () => {
    // the API has 826 characters; random() excludes max, so 827 gives ids 1-826
    window.location.href = `./characterInfo.html?id=${random(1,827)}`;
});