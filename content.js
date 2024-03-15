(function() {
    // Step 1: Create the countdown container
    let countdownContainer = document.createElement('div');
    countdownContainer.id = 'countdown';
    countdownContainer.style.position = 'fixed';
    countdownContainer.style.top = '10px';
    countdownContainer.style.right = '10px';
    countdownContainer.style.padding = '10px';
    countdownContainer.style.backgroundColor = '#000';
    countdownContainer.style.color = '#fff';
    countdownContainer.style.fontSize = '18px';
    countdownContainer.style.borderRadius = '8px';
    document.body.appendChild(countdownContainer);

    // Step 2: Set the contest end time (replace with the correct time)
    const contestEndTime = new Date("Sep 20, 2024 23:59:59").getTime();

    // Step 3: Update the countdown every second
    const countdownTimer = setInterval(function() {

        // Get the current time
        const now = new Date().getTime();

        // Calculate the time left
        const timeLeft = contestEndTime - now;

        // Calculate days, hours, minutes, and seconds
        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

        // Display the countdown
        countdownContainer.innerHTML = "Contest ends in " + days + "d " + hours + "h "
        + minutes + "m " + seconds + "s ";

        // If the contest is over
        if (timeLeft < 0) {
            clearInterval(countdownTimer);
            countdownContainer.innerHTML = "Contest Ended";
        }
    }, 1000);
})();
