let allJobs = [];
let isSearching = false;  // flag to track search state

// fetch jobs from Flask API
fetch("/jobs")   // use relative path, not hardcoded 127.0.0.1
  .then(response => response.json())
  .then(data => {
    console.log("Jobs from CSV:", data);
    allJobs = data;   // store jobs
    renderJobs(allJobs);  // initial render
  })
  .catch(error => console.log("Error:", error));

// function to display jobs
function renderJobs(jobs){
  const jobList = document.getElementById("jobList");
  jobList.innerHTML = "";

  if(jobs.length === 0){
    jobList.innerHTML = "<p>No jobs found</p>";
    return;
  }

  // limit jobs shown if not searching
  let jobsToShow = jobs;
  if(!isSearching){
    jobsToShow = jobs.slice(0, 8);  // show only first 8
  }

  jobsToShow.forEach(job => {
    const card = document.createElement("div");
    card.className = "job-card";

    // Generate initials from company name
    const initials = job.company
      ? job.company.split(" ").map(word => word[0]).join("").toUpperCase()
      : "?";

    card.innerHTML = `
      <div class="job-header">
        <div class="company-logo">${initials}</div>
        <div>
          <h3 class="job-company">${job.company}</h3>
          <p class="job-role">${job.role}</p>
        </div>
      </div>
      <p><b>Location:</b> ${job.location}</p>
      <p><b>Type:</b> ${job.type}</p>
      <p><b>Salary:</b> ${job.salary_raw}</p>
      <p><b>Skills:</b> ${job.skills || "Not specified"}</p>
      <button class="apply-btn">Apply Now</button>
    `;

    jobList.appendChild(card);
  });
}

// search function
document.getElementById("searchInput").addEventListener("input", function(){
  const searchText = this.value.toLowerCase();

  if(searchText.trim() === ""){
    // no search → reset flag and show limited jobs
    isSearching = false;
    renderJobs(allJobs);
  } else {
    // searching → show all matches
    isSearching = true;
    const filtered = allJobs.filter(job =>
      (job.role && job.role.toLowerCase().includes(searchText)) ||
      (job.company && job.company.toLowerCase().includes(searchText)) ||
      (job.location && job.location.toLowerCase().includes(searchText)) ||
      (job.skills && job.skills.toLowerCase().includes(searchText))
    );
    renderJobs(filtered);
  }
});