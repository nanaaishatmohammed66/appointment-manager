function addAppointment() {
    const patient =
        document.getElementById("patientName").value;

    const date =
        document.getElementById("appointmentDate").value;

    const time =
        document.getElementById("appointmentTime").value;

    if (!patient || !date || !time) {
        alert("Please fill out all fields.");
        return;
    }

    const appointmentDiv =
        document.createElement("div");

    appointmentDiv.classList.add("appointment");

    appointmentDiv.innerHTML = `
        <strong>${patient}</strong><br>
        ${date} at ${time}
    `;

    document
        .getElementById("appointmentList")
        .appendChild(appointmentDiv);

    document.getElementById("patientName").value = "";
    document.getElementById("appointmentDate").value = "";
    document.getElementById("appointmentTime").value = "";
}