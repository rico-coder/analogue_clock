/*
 * Author: Rico Krenn
 * Created on: Mon Nov 17 2025 3:10:36 PM
 * File: analogClock.js
 * Workspace: analogue_clock
 */

// Defining variables
const hourHand = document.querySelector(".hour-hand");
const minHand = document.querySelector(".min-hand");
const secondHand = document.querySelector(".second-hand");

function setClock() {
    // Get current time
    const now = new Date();
    // Extract hours, minutes and seconds
    let hour = now.getHours();
    let min = now.getMinutes();
    let sec = now.getSeconds();

    // Calculate angles for hands
    const anglesHour = (hour * 30) + (min * 30 / 60);
    const anglesMin = (min * 6) + (sec * 6 / 60);
    const anglesSec = sec * 6;

    // Apply angles for hands
    hourHand.style.transform = `rotate(${anglesHour}deg)`;
    minHand.style.transform = `rotate(${anglesMin}deg)`;
    secondHand.style.transform = `rotate(${anglesSec}deg)`;
}

// Execute function
setClock();
// Reload every second
setInterval(setClock, 1000);