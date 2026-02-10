function generateName() {
    const dob = document.getElementById("dob").value;
    const gender = document.getElementById("gender").value;
    const result = document.getElementById("result");

    if (!dob || !gender) {
        result.textContent = "Please enter all details.";
        return;
    }

    const date = new Date(dob);
    const day = date.getDay();

    const maleNames = [
        "Kwasi", "Kwadwo", "Kwabena",
        "Kwaku", "Yaw", "Kofi", "Kwame"
    ];

    const femaleNames = [
        "Akosua", "Adwoa", "Abenaa",
        "Akua", "Yaa", "Afua", "Ama"
    ];

    let akanName;

    if (gender === "male") {
        akanName = maleNames[day];
    } else {
        akanName = femaleNames[day];
    }

    result.textContent = `Your Akan name is ${akanName}`;
}
