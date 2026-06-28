async function uploadResume() {

    console.log("Upload started");

    const fileInput = document.getElementById("resumeFile");
    const status = document.getElementById("status");

    const formData = new FormData();
    formData.append("file", fileInput.files[0]);

    const response = await fetch(
        BASE_URL + "/upload-resume/",
        {
            method: "POST",
            body: formData
        }
    );

    console.log(response);

    const data = await response.json();

    console.log("Backend Response:", data);

    alert(JSON.stringify(data));

    localStorage.setItem("uploadedFile", data.filename);

    alert("Saved filename = " + localStorage.getItem("uploadedFile"));

    console.log(localStorage.getItem("uploadedFile"));

    alert("Redirecting now...");

    window.location.href = "./analyze.html";
}