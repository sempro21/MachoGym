

document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".iscriviti-ora");

    buttons.forEach(button => {
        button.addEventListener("click", (event) => {
            const eventId = event.target.dataset.eventId;
            redirectToPersonalDataPage(eventId);
        });
    });
});

function bookEvent(eventId) {
    // Simulate booking process
    alert(`You have successfully booked for the event with ID: ${eventId}`);
}
function redirectToPersonalDataPage(eventId) {
    window.location.href = `personalData.html?eventId=${eventId}`;
}
function checkBookingStatus(eventId) {
    // Simulate checking booking status
    const isBooked = true; // Replace with actual logic to check booking status
    if (isBooked) {
        alert(`Booking for event ID: ${eventId} was successful.`);
    } else {
        alert(`Booking for event ID: ${eventId} failed. Please try again.`);
    }
}