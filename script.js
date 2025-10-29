const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progress = document.getElementById('progress');
const circle = document.querySelectorAll('.circle');
const message = document.getElementById('message');

let currentIndex = 1;


// Next Function
nextBtn.addEventListener('click', () => {

    if (currentIndex < 4) {
        currentIndex++
        message.textContent = "";
    } else {
        message.textContent = "You are already in step 4";
    }

    update();
});


//  Prev Function
prevBtn.addEventListener('click', () => {


    if (currentIndex > 1) {
        currentIndex--
        message.textContent = "";
    } else {
        message.textContent = "You are already in step 1";
    }

    update();

});

// Update Function
function update() {
    circle.forEach((circle, index) => {

        if (index < currentIndex) {
            circle.classList.add('active');
        } else {
            circle.classList.remove('active');
        }
    })

    const countActive = document.querySelectorAll('.active');

    // the number of blue (active) circles.
    const activeLength = countActive.length;
    // the total number of circles on the screen.
    const circleLength = circle.length;

    // Making the blue progress line move
    const progressWidth = ((activeLength - 1) / (circleLength - 1)) * 100;

    progress.style.width = progressWidth + "%";

    // Working on the prev button
    if (currentIndex == 1) {
        prevBtn.disabled = true;
    } else if (currentIndex == 4) {
        nextBtn.disabled = true;
    } else {
        prevBtn.disabled = false;
        nextBtn.disabled = false;
    }
}