// =====================================
// CHECK ADMIN LOGIN
// =====================================

if (sessionStorage.getItem("adminLoggedIn") !== "true") {

    window.location.href = "admin-login.html";

}

// =====================================
// LOAD ADMISSIONS
// =====================================

let allApplications = [];
function animateCounter(id, target){

    let current = 0;

    const element = document.getElementById(id);

    const increment = Math.max(1, Math.ceil(target / 40));

    const timer = setInterval(() => {

        current += increment;

        if(current >= target){

            current = target;

            clearInterval(timer);

        }

        element.textContent = current;

    },20);

}
function showToast(message, icon="✅"){

const toast=document.getElementById("toast");

document.getElementById("toastMessage").textContent=message;

document.getElementById("toastIcon").textContent=icon;

toast.classList.add("show");

setTimeout(()=>{

toast.classList.remove("show");

},3000);

}
function renderTable(applications) {

    const table = document.getElementById("admissionTable");

    table.innerHTML = "";
    const loading = document.getElementById("loadingRow");

if (loading) {

    loading.remove();

}

    animateCounter("totalApplications", applications.length);
    // Dashboard Statistics

const newCount = applications.filter(a => a.status === "New").length;

const contactedCount = applications.filter(a => a.status === "Contacted").length;

const admittedCount = applications.filter(a => a.status === "Admitted").length;

const rejectedCount = applications.filter(a => a.status === "Rejected").length;

animateCounter("newApplications", newCount);

animateCounter("contactedApplications", contactedCount);

animateCounter("admittedApplications", admittedCount);

animateCounter("rejectedApplications", rejectedCount);

    applications.forEach(function(student){

        table.innerHTML += `
            <tr>
                <td>${student.applicationId}</td>
                <td>${student.full_name}</td>
                <td>${student.mobile}</td>
                <td>${student.course}</td>
                <td>
    <span class="status-badge ${student.status.toLowerCase().replace(/\s+/g,'-')}">
        ${student.status}
    </span>
</td>
                <td>

    <button class="viewBtn"
    onclick="viewApplicant(${applications.indexOf(student)})">
    👁 View
</button>

<button class="deleteBtn"
    onclick="deleteApplicant('${student.applicationId}')">
    🗑 Delete
</button> 

</td>
            </tr>
        `;

    });

}
const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbylB7uAo5G2AcyJX2EduhOPGO92GQKBV-DgP9Z2Rjrlgkp5Rw_9W4C0Ng8gui_y6Tcx/exec";

fetch(WEB_APP_URL)
    .then(response => response.json())
    .then(data => {

    allApplications = data;

    renderTable(allApplications);

    loadCharts(allApplications);

})
    .catch(error => {

        console.error("Error:", error);

    });
    // =====================================
// =====================================
// LIVE SEARCH
// =====================================

document.getElementById("searchInput").addEventListener("input", function () {

    const keyword = this.value.toLowerCase();

    const filtered = allApplications.filter(function (student) {

        return (
            String(student.applicationId || "").toLowerCase().includes(keyword) ||
            String(student.full_name || "").toLowerCase().includes(keyword) ||
            String(student.mobile || "").toLowerCase().includes(keyword)
        );

    });

    renderTable(filtered);
loadCharts(filtered);   

});
// =====================================
// VIEW APPLICANT
// =====================================

function viewApplicant(index) {
    console.log("View clicked", index);

    const student = allApplications[index];

    document.getElementById("popupBody").innerHTML = `

        <strong>Application ID</strong>
        <div>${student.applicationId}</div>

        <strong>Full Name</strong>
        <div>${student.full_name}</div>

        <strong>Mobile</strong>
        <div>${student.mobile}</div>

        <strong>Email</strong>
        <div>${student.email}</div>

        <strong>City</strong>
        <div>${student.city}</div>

        <strong>Course</strong>
        <div>${student.course}</div>

        <strong>Batch</strong>
        <div>${student.batch}</div>

        <strong>Message</strong>
        <div>${student.message}</div>

        <strong>Status</strong>

<div>

    <select id="statusSelect">

        <option ${student.status=="New"?"selected":""}>New</option>

        <option ${student.status=="Contacted"?"selected":""}>Contacted</option>

        <option ${student.status=="Interview Scheduled"?"selected":""}>Interview Scheduled</option>

        <option ${student.status=="Admitted"?"selected":""}>Admitted</option>

        <option ${student.status=="Rejected"?"selected":""}>Rejected</option>

    </select>

    <br><br>

    <button onclick="saveStatus('${student.applicationId}')">

        Save Status

    </button>

</div>

    `;

    document.getElementById("viewPopup").style.display = "flex";

}

// Close popup
document.getElementById("closePopup").addEventListener("click", function () {

    document.getElementById("viewPopup").style.display = "none";

});

window.addEventListener("click", function (e) {

    if (e.target.id === "viewPopup") {

        document.getElementById("viewPopup").style.display = "none";

    }

});
// =====================================
// SAVE STATUS
// =====================================

function saveStatus(applicationId) {

    const status = document.getElementById("statusSelect").value;

    fetch(WEB_APP_URL, {

        method: "POST",

        body: JSON.stringify({

            action: "updateStatus",

            applicationId: applicationId,

            status: status

        })

    })

    .then(response => response.json())

    .then(result => {

        if (result.result === "success") {

           showToast("Status Updated Successfully","✅");

        } else {

           showToast("Status Update Failed","❌");

        }

    })

    .catch(error => {

        console.error(error);

       showToast("Something went wrong","❌");

    });

}
// =====================================
// DELETE APPLICANT
// =====================================

function deleteApplicant(applicationId) {
    console.log("Delete clicked", applicationId);

    if (!confirm("Are you sure you want to delete this applicant?")) {

        return;

    }

    fetch(WEB_APP_URL, {

        method: "POST",

        body: JSON.stringify({

            action: "deleteApplicant",

            applicationId: applicationId

        })

    })

    .then(response => response.json())

    .then(result => {

        if (result.result === "success") {

            showToast("Applicant Deleted Successfully","🗑️");
            allApplications = allApplications.filter(
    app => app.applicationId !== applicationId
);

renderTable(allApplications);
loadCharts(allApplications);

        } else {

            showToast("Delete Failed","❌");

        }

    })

    .catch(error => {

        console.error(error);

        showToast("Something went wrong","❌");

    });

}
// =====================================
// EXPORT CSV
// =====================================

document.getElementById("exportBtn").addEventListener("click", function () {

    let csv = [];

    csv.push([
        "Application ID",
        "Date",
        "Full Name",
        "Mobile",
        "Email",
        "City",
        "Course",
        "Batch",
        "Message",
        "Status"
    ].join(","));

    allApplications.forEach(function(student){

        csv.push([

            student.applicationId,
            student.date,
            student.full_name,
            student.mobile,
            student.email,
            student.city,
            student.course,
            student.batch,
            student.message,
            student.status

        ].map(value => `"${String(value ?? "").replace(/"/g, '""')}"`).join(","));

    });

    const blob = new Blob([csv.join("\n")], {

        type: "text/csv;charset=utf-8;"

    });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "Admissions.csv";

    document.body.appendChild(link);

    link.click();
    showToast("CSV Exported Successfully","📄");

    document.body.removeChild(link);

});
// =====================================
// TODAY'S DATE
// =====================================

const today = new Date();

const todayDate = document.getElementById("todayDate");

if (todayDate) {

    todayDate.textContent = today.toLocaleDateString("en-IN", {

        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"

    });

}
// =====================================
// ANALYTICS CHARTS
// =====================================

function loadCharts(applications) {

    // Destroy old charts if they exist
    if (window.statusChartObj) window.statusChartObj.destroy();
    if (window.courseChartObj) window.courseChartObj.destroy();

    // ==========================
    // STATUS COUNT
    // ==========================

    const statusCounts = {
        New: 0,
        Contacted: 0,
        "Interview Scheduled": 0,
        Admitted: 0,
        Rejected: 0
    };

    applications.forEach(function(app){

        if(statusCounts.hasOwnProperty(app.status)){
            statusCounts[app.status]++;
        }

    });

    // ==========================
    // COURSE COUNT
    // ==========================

    const courseCounts = {};

    applications.forEach(function(app){

        const course = app.course || "Unknown";

        courseCounts[course] = (courseCounts[course] || 0) + 1;

    });

    // ==========================
    // BAR CHART
    // ==========================

    const statusCtx = document
        .getElementById("statusChart")
        .getContext("2d");

    window.statusChartObj = new Chart(statusCtx, {

        type: "bar",

        data: {

            labels: Object.keys(statusCounts),

            datasets: [{

    label: "Admissions",

    data: Object.values(statusCounts),

    backgroundColor: [
        "#d4af37",
        "#28a745",
        "#007bff",
        "#6f42c1",
        "#dc3545"
    ],

    borderRadius: 8

}]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false

        }

    });

    // ==========================
    // PIE CHART
    // ==========================

    const courseCtx = document
        .getElementById("courseChart")
        .getContext("2d");

    window.courseChartObj = new Chart(courseCtx, {

        type: "pie",

        data: {

            labels: Object.keys(courseCounts),

            datasets: [{

    data: Object.values(courseCounts),

    backgroundColor: [
        "#d4af37",
        "#28a745",
        "#007bff",
        "#dc3545",
        "#6f42c1",
        "#fd7e14",
        "#20c997",
        "#6610f2"
    ],

    borderWidth: 2,

    borderColor: "#1b1b1b"

}]
        },

        options: {

            responsive: true,

            maintainAspectRatio: false

        }

    });

}
// =====================================
// REAL TIME AUTO REFRESH
// =====================================

function checkForNewAdmissions(){

    fetch(WEB_APP_URL)

    .then(response => response.json())

    .then(data => {

        if(data.length !== allApplications.length){

            allApplications = data;

            renderTable(allApplications);

            loadCharts(allApplications);

            showToast("New Admission Received","🆕");

        }

    })

    .catch(error=>console.error(error));

}

setInterval(checkForNewAdmissions,15000);
// =====================================
// AUTO LOGOUT
// =====================================

let logoutTimer;

function resetLogoutTimer(){

    clearTimeout(logoutTimer);

    logoutTimer = setTimeout(() => {

        alert("Session Expired. Please login again.");

        sessionStorage.removeItem("adminLoggedIn");

        window.location.href = "admin-login.html";

    }, 15 * 60 * 1000);

}

document.addEventListener("mousemove", resetLogoutTimer);
document.addEventListener("keydown", resetLogoutTimer);
document.addEventListener("click", resetLogoutTimer);

resetLogoutTimer();
// =====================================
// BASIC DEVTOOLS PROTECTION
// =====================================

document.addEventListener("contextmenu", e => e.preventDefault());

document.addEventListener("keydown", function(e){

    if(
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "i") ||
        (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "j") ||
        (e.ctrlKey && e.key.toLowerCase() === "u")
    ){
        e.preventDefault();
    }

});