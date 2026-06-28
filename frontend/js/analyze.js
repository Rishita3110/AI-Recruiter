async function analyzeResume() {

    const filename = localStorage.getItem("uploadedFile");

    console.log("Filename =", filename);

    if (!filename) {
        alert("Please upload a resume first.");
        return;
    }

    const url = BASE_URL + "/analyze-resume/" + filename;

    console.log("Calling:", url);

    const response = await fetch(url);

    console.log("Status:", response.status);

    const data = await response.json();

    console.log(data);

    if (!data.candidate) {
        alert("Backend returned no candidate.");
        return;
    }

    const candidate = data.candidate;

    document.getElementById("name").innerHTML = candidate.name || "-";
    document.getElementById("email").innerHTML = candidate.email || "-";
    document.getElementById("phone").innerHTML = candidate.phone || "-";

    const skillsList = document.getElementById("skills");
    skillsList.innerHTML = "";

    (candidate.skills || []).forEach(skill => {
        const li = document.createElement("li");
        li.innerHTML = typeof skill === "string" ? skill : skill.name;
        skillsList.appendChild(li);
    });

    const eduList = document.getElementById("education");
    eduList.innerHTML = "";

    (candidate.education || []).forEach(edu => {
        const li = document.createElement("li");
        li.innerHTML =
            typeof edu === "string"
                ? edu
                : `${edu.degree} - ${edu.institution}`;
        eduList.appendChild(li);
    });

}