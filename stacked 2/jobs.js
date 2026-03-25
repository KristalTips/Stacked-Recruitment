fetch("jobs-data.json")
  .then((response) => response.json())
  .then((jobsData) => {
    const jobsContainer = document.getElementById("jobs-list");
    if (Array.isArray(jobsData) && jobsData.length > 0) {
      jobsContainer.innerHTML = jobsData
        .map(
          (job) => `
        <div class="card">
          <div style="display:flex;align-items:center;gap:1rem;">
            <img src="${job.organization_logo || ""}" alt="${job.organization || ""} logo" style="width:50px;height:50px;object-fit:contain;background:#fff;border-radius:8px;">
            <div>
              <h3 style="margin:0;">${job.title || "No title"}</h3>
              <p style="margin:0;">${job.organization || ""}</p>
            </div>
          </div>
          <p style="margin:0.5rem 0 0.25rem 0;">${job.locations_derived && job.locations_derived.length > 0 ? job.locations_derived[0] : "Location not specified"}</p>
          ${job.salary_raw && job.salary_raw.value ? `<p style='margin:0.25rem 0;'>Salary: ${job.salary_raw.value.minValue}${job.salary_raw.value.maxValue ? " - " + job.salary_raw.value.maxValue : ""} ${job.salary_raw.currency || ""} / ${job.salary_raw.value.unitText || ""}</p>` : ""}
          <a href="${job.url || "#"}" target="_blank" style="display:inline-block;margin-top:0.5rem;">View Job</a>
        </div>
      `,
        )
        .join("");
    } else {
      jobsContainer.innerHTML = "<p>No jobs found.</p>";
    }
  })
  .catch((err) => {
    document.getElementById("jobs-list").innerHTML =
      "<p>Error loading jobs.</p>";
    console.error(err);
  });
