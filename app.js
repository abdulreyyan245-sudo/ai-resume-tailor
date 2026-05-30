// AI Resume Tailor - app.js

const API_URL = "https://api.anthropic.com/v1/messages";

function showLoading(text = "AI is working...") {
  document.getElementById("loadingOverlay").style.display = "flex";
  document.getElementById("loadingText").textContent = text;
}

function hideLoading() {
  document.getElementById("loadingOverlay").style.display = "none";
}

function switchTab(tab) {
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  document.querySelectorAll(".tab-content").forEach(t => t.classList.remove("active"));
  document.getElementById("tab-" + tab).classList.add("active");
  event.target.classList.add("active");
}

async function callAI(systemPrompt, userPrompt) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt }]
    })
  });
  if (!response.ok) throw new Error(`API error: ${response.status}`);
  const data = await response.json();
  return data.content[0].text;
}

async function tailorResume() {
  const jobDesc = document.getElementById("jobDesc").value.trim();
  const resumeText = document.getElementById("resumeText").value.trim();

  if (!jobDesc || !resumeText) {
    alert("Please fill in both the Job Description and your Resume.");
    return;
  }

  showLoading("AI is tailoring your resume...");

  try {
    // Tailor Resume
    const tailoredResume = await callAI(
      `You are an expert resume writer and career coach. Tailor resumes to perfectly match job descriptions. 
       Highlight relevant skills, reorder experience to match requirements, and use keywords from the job description.
       Return only the tailored resume text, well-formatted and professional.`,
      `Job Description:\n${jobDesc}\n\nOriginal Resume:\n${resumeText}\n\nPlease tailor this resume to match the job description. Keep it ATS-friendly, use relevant keywords, and highlight matching experience.`
    );

    // Generate Tips
    const tips = await callAI(
      `You are a career coach. Analyze resumes against job descriptions and provide 5-7 specific, actionable improvement tips.
       Each tip should be on a new line starting with a dash (-).`,
      `Job Description:\n${jobDesc}\n\nResume:\n${resumeText}\n\nGive me 5-7 specific tips to improve this resume for this job.`
    );

    // Display resume
    const resumeOut = document.getElementById("resumeOutput");
    resumeOut.innerHTML = "";
    resumeOut.style.whiteSpace = "pre-wrap";
    resumeOut.textContent = tailoredResume;
    document.getElementById("resumeActions").style.display = "flex";

    // Display tips
    const tipsOut = document.getElementById("tipsOutput");
    tipsOut.innerHTML = "";
    const lines = tips.split("\n").filter(l => l.trim());
    lines.forEach(line => {
      const item = document.createElement("div");
      item.className = "tip-item";
      item.textContent = line.replace(/^[-•*]\s*/, "");
      tipsOut.appendChild(item);
    });

    hideLoading();

    // Switch to resume tab
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(t => t.classList.remove("active"));
    document.getElementById("tab-resume").classList.add("active");
    document.querySelectorAll(".tab")[0].classList.add("active");

  } catch (err) {
    hideLoading();
    alert("Error: " + err.message + "\n\nMake sure the API proxy is configured correctly.");
    console.error(err);
  }
}

async function generateCoverLetter() {
  const jobDesc = document.getElementById("jobDesc").value.trim();
  const resumeText = document.getElementById("resumeText").value.trim();
  const name = document.getElementById("applicantName").value.trim();
  const company = document.getElementById("companyName").value.trim();
  const position = document.getElementById("positionName").value.trim();

  if (!jobDesc || !resumeText) {
    alert("Please fill in the Job Description and Resume in the main form first.");
    return;
  }

  showLoading("Writing your cover letter...");

  try {
    const coverLetter = await callAI(
      `You are an expert cover letter writer. Create compelling, personalized cover letters that get interviews.
       Write in a professional yet engaging tone. Keep it to 3-4 paragraphs. 
       Return only the cover letter text, ready to send.`,
      `Write a cover letter for:
Name: ${name || "the applicant"}
Company: ${company || "the company"}
Position: ${position || "the role"}

Job Description:
${jobDesc}

Resume/Background:
${resumeText}

Create a compelling, personalized cover letter that highlights the most relevant experience and shows genuine interest.`
    );

    const coverOut = document.getElementById("coverOutput");
    coverOut.innerHTML = "";
    coverOut.style.whiteSpace = "pre-wrap";
    coverOut.textContent = coverLetter;
    document.getElementById("coverActions").style.display = "flex";
    hideLoading();
  } catch (err) {
    hideLoading();
    alert("Error: " + err.message);
    console.error(err);
  }
}

function copyOutput(id) {
  const text = document.getElementById(id).textContent;
  navigator.clipboard.writeText(text).then(() => {
    const btn = event.target;
    btn.textContent = "✓ Copied!";
    setTimeout(() => btn.textContent = "📋 Copy", 2000);
  });
}

function downloadOutput(id, filename) {
  const text = document.getElementById(id).textContent;
  const blob = new Blob([text], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
}
