const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progress = document.getElementById('progress');
const circle = document.querySelectorAll('.circle');

let currentIndex = 1;


// Next Function
nextBtn.addEventListener('click', () => {

    if (currentIndex < 4) {
        currentIndex++

    } else {
        console.log('You are at the last step 4');
    }

    update();
});


//  Prev Function
prevBtn.addEventListener('click', () => {


    if (currentIndex > 1) {
        currentIndex--

    } else {
        console.log('You are already in step 1');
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

    const activeLength = countActive.length;
    const circleLength = circle.length;


    const progressWidth = ((activeLength - 1) / (circleLength - 1)) * 100;

    console.log(progressWidth);
}