function addAppointment() {

    const patient = document.getElementById("patientName").value;
    const date = document.getElementById("appointmentDate").value;
    const time = document.getElementById("appointmentTime").value;

    if (!patient || !date || !time) {
        alert("Please fill out all fields.");
        return;
    }

    const appointmentDiv = document.createElement("div");

    appointmentDiv.classList.add("appointment");

    appointmentDiv.innerHTML = `
        <strong>${patient}</strong><br>
        ${date} at ${time}
        <br><br>

        <button onclick="cancelAppointment(this)">
            Cancel Appointment
        </button>
    `;

    document
        .getElementById("appointmentList")
        .appendChild(appointmentDiv);

    document.getElementById("patientName").value = "";
    document.getElementById("appointmentDate").value = "";
    document.getElementById("appointmentTime").value = "";
}

function cancelAppointment(button) {

    const appointment = button.parentElement;

    const openSlot = document.createElement("div");

    openSlot.classList.add("appointment");

    openSlot.innerHTML = `
        <strong>Open Slot Available</strong><br>
        Appointment cancelled and available for rebooking.
    `;

    document
        .getElementById("openSlotList")
        .appendChild(openSlot);

    appointment.remove();
}