
const events = [
    "All Night Prayer – First Saturday of Every Month 8:00 PM",
    "Community Outreach – Sunday 5:00 PM At Minandhal Village",
    "Marriage Seminar – March 15"
];

const eventList = document.getElementById("eventList");

events.forEach(e => {
    const div = document.createElement("div");
    div.className = "event";
    div.textContent = e;
    eventList.appendChild(div);
});

function submitPrayer(e) {
    e.preventDefault();
    document.getElementById("message").innerText =
        "Thank you. Your prayer request has been received.";
    e.target.reset();
}
function registrationSubmit(e) {
    e.preventDefault();
    document.getElementById("membershipmessage").innerText ="Thanks for Registering your Details";
    e.target.reset();
}


















