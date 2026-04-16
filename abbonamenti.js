document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".acquista-ora");

    buttons.forEach(button => {
        button.addEventListener("click", (event) => {
            const eventId = event.target.dataset.eventId;
            redirectToPersonalDataPage(eventId);
        });
    });
});