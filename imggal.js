const track = document.getElementById('image-track');

window.onmousedown = e => {
    track.dataset.mouseDownAt = e.clientX;
};

window.onmouseup = () => {
    track.dataset.mouseDownAt = '0';
    track.dataset.prevPercentage = track.dataset.percentage;

};

window.onmousemove = e => {

    if (track.dataset.mouseDownAt === '0') return;
    const mouseDelta = parseFloat(track.dataset.mouseDownAt) - e.clientX, maxDelta = window.innerWidth / 2;

    const percentage = (mouseDelta / maxDelta) * -100;

    const nextPercentage = parseFloat(track.dataset.prevPercentage) + percentage;
    const clampedPercentage = Math.max(Math.min(nextPercentage, 0), -100);
    track.dataset.percentage = clampedPercentage;

    track.dataset.percentage = clampedPercentage;
    track.animate({

        transform: `translate(${clampedPercentage}%, -50%)`
    }, {
        duration: 1200,
        fill: 'forwards'
    });
    for (const image of track.getElementsByClassName('i')) {
        image.animate({

            objectPosition: `${100 + clampedPercentage}% 50%`
        }, {
            duration: 1200,
            fill: 'forwards'
        }); 
    }

};
