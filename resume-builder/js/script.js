
// DOM elements
const menuBtn = document.querySelector('.menu-btn');
const navMenu = document.querySelector('.nav-menu');

// Toggle mobile menu
if (menuBtn && navMenu) {
  menuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuBtn.classList.toggle('active');
  });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Template slider functionality
const slider = document.querySelector('.templates-slider');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

if (slider && prevBtn && nextBtn) {
  const scrollAmount = 320; // Width of a template card + gap

  nextBtn.addEventListener('click', () => {
    slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });

  prevBtn.addEventListener('click', () => {
    slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });
  }

// Active navigation link indicator
const currentPagePath = window.location.pathname;
const navLinks = document.querySelectorAll('.nav-menu .nav-link');

navLinks.forEach(link => {
  if (link.getAttribute('href') === currentPagePath) {
    link.classList.add('active');
  }
});

// Editor page functionality
document.addEventListener('DOMContentLoaded', () => {

  // --- Editor Page Logic ---
  const resumeForm = document.getElementById('resume-form');
  if (resumeForm) {
    const editorHeading = document.getElementById('editor-heading');
    const downloadPdfBtn = document.getElementById('download-pdf-btn');

    const updatePreview = () => {
      // Summary
      document.getElementById("preview-summary").textContent = document.getElementById("summary").value;

      // Personal Details
      const firstname = document.getElementById('firstname').value;
      const lastname = document.getElementById('lastname').value;
      const jobtitle = document.getElementById('jobtitle').value;
      const email = document.getElementById('email').value;
      const phone = document.getElementById('phone').value;
      const address = [document.getElementById('address').value, document.getElementById('city').value, document.getElementById('country').value].filter(Boolean).join(', ');

      document.getElementById("preview-name").textContent = `${firstname} ${lastname}`.trim() || "Your Name";
      document.getElementById("preview-jobtitle").textContent = jobtitle || "Your Job Title";
      document.getElementById("preview-contact").textContent = [address, phone, email].filter(Boolean).join(' | ');

      // Experience
      const previewExperience = document.getElementById("preview-experience");
      previewExperience.innerHTML = "";
      document.querySelectorAll("#experience-list div").forEach(div => {
        const job = div.querySelector(".exp-job").value;
        const company = div.querySelector(".exp-company").value;
        const duration = div.querySelector(".exp-duration").value;
        const desc = div.querySelector(".exp-desc").value;
        if (job || company || duration || desc) {
          const li = document.createElement("li");
          li.innerHTML = `<strong>${job}</strong> at ${company} (${duration})<br>${desc}`;
          previewExperience.appendChild(li);
        }
      });

      // Education
      const previewEducation = document.getElementById("preview-education");
      previewEducation.innerHTML = "";
      document.querySelectorAll("#education-list div").forEach(div => {
        const degree = div.querySelector(".edu-degree").value;
        const inst = div.querySelector(".edu-inst").value;
        const years = div.querySelector(".edu-years").value;
        if (degree || inst || years) {
          const li = document.createElement("li");
          li.innerHTML = `<strong>${degree}</strong> - ${inst} (${years})`;
          previewEducation.appendChild(li);
        }
      });

      // Projects
      const previewProjects = document.getElementById("preview-projects");
      previewProjects.innerHTML = "";
      document.querySelectorAll("#project-list div").forEach(div => {
        const title = div.querySelector(".proj-title").value;
        const desc = div.querySelector(".proj-desc").value;
        if (title || desc) {
          const li = document.createElement("li");
          li.innerHTML = `<strong>${title}</strong>: ${desc}`;
          previewProjects.appendChild(li);
        }
      });

      // Certifications
      const previewCerts = document.getElementById("preview-certs");
      previewCerts.innerHTML = "";
      document.querySelectorAll("#cert-list div").forEach(div => {
        const name = div.querySelector(".cert-name").value;
        const issuer = div.querySelector(".cert-issuer").value;
        if (name || issuer) {
          const li = document.createElement("li");
          li.innerHTML = `<strong>${name}</strong> (${issuer})`;
          previewCerts.appendChild(li);
        }
      });

      // Skills
      document.getElementById('preview-skills').textContent = document.getElementById('skills').value;
    };

    const addEntry = (type) => {
      const containerId = `${type}-list`;
      const container = document.getElementById(containerId);
      if (!container) return;

      const item = document.createElement("div");
      item.className = 'dynamic-entry'; // Added for styling and removal

      let innerHTML = '';
      if (type === 'experience') {
        innerHTML = `
          <input type="text" placeholder="Job Title" class="exp-job">
          <input type="text" placeholder="Company" class="exp-company">
          <input type="text" placeholder="Duration (e.g. 2020-2023)" class="exp-duration">
          <textarea placeholder="Responsibilities" class="exp-desc"></textarea>
        `;
      } else if (type === 'education') {
        innerHTML = `
          <input type="text" placeholder="Degree" class="edu-degree">
          <input type="text" placeholder="Institution" class="edu-inst">
          <input type="text" placeholder="Years (e.g. 2016-2020)" class="edu-years">
        `;
      } else if (type === 'project') {
        innerHTML = `
          <input type="text" placeholder="Project Title" class="proj-title">
          <textarea placeholder="Description" class="proj-desc"></textarea>
        `;
      } else if (type === 'certification') {
        innerHTML = `
          <input type="text" placeholder="Certification Name" class="cert-name">
          <input type="text" placeholder="Issuer" class="cert-issuer">
        `;
      }
      
      item.innerHTML = innerHTML + '<button type="button" class="remove-btn">Remove</button>';
      container.appendChild(item);
    }

    // Event delegation for adding and removing entries
    resumeForm.addEventListener('click', (e) => {
      if (e.target.matches('[data-add]')) {
        const type = e.target.dataset.add;
        addEntry(type);
      }
      if (e.target.classList.contains('remove-btn')) {
        e.target.parentElement.remove();
        updatePreview();
      }
    });

    // PDF Download Logic
    if (downloadPdfBtn) {
      downloadPdfBtn.addEventListener('click', () => {
        const previewContent = document.getElementById('preview-content');
        if (!previewContent) {
          alert('Error: Preview content not found.');
          return;
        }
        const firstname = document.getElementById('firstname').value || 'John';
        const lastname = document.getElementById('lastname').value || 'Doe';
        const filename = `Resume - ${firstname} ${lastname}.pdf`.trim();

        const opt = {
          margin: [0.5, 0.2, 0.5, 0.2], // [top, left, bottom, right] in inches
          filename: filename,
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true },
          jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        html2pdf().from(previewContent).set(opt).save();
      });
    }

    // Set heading from URL param
    if (editorHeading) {
      const urlParams = new URLSearchParams(window.location.search);
      const template = urlParams.get('template');
      if (template) {
        const capitalizedTemplate = template.charAt(0).toUpperCase() + template.slice(1);
        editorHeading.textContent = `Editing: ${capitalizedTemplate} Template`;
      }
    }

    // Initial call and event listener
    updatePreview();
    resumeForm.addEventListener('input', updatePreview);
  }

  // --- Sign In Form Logic ---
  const signInForm = document.getElementById('signInForm');
  if (signInForm) {
    signInForm.addEventListener('submit', (e) => {
      e.preventDefault(); // Prevent default form submission

      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;

      const users = JSON.parse(localStorage.getItem('users')) || [];
      // WARNING: Comparing plain passwords directly is highly insecure!
      const user = users.find(u => u.email === email && u.password === password);

      if (user) {
        alert(`Welcome back, ${user.fullname}!`);
        // In a real application, a session token would be set here.
        window.location.href = '/editor.html'; // Redirect to editor page
      } else {
        alert('Invalid email or password.');
      }
    });
  }

  // --- Sign Up Form Logic ---
  const signUpForm = document.getElementById('signUpForm');
  if (signUpForm) {
    signUpForm.addEventListener('submit', (e) => {
      e.preventDefault(); // Prevent default form submission

      const fullname = document.getElementById('fullname').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      const confirmPassword = document.getElementById('confirm-password').value;

      if (!fullname || !email || !password || !confirmPassword) {
        alert('Please fill in all fields.');
        return;
      }

      if (password !== confirmPassword) {
        alert('Passwords do not match.');
        return;
      }

      let users = JSON.parse(localStorage.getItem('users')) || [];
      if (users.some(user => user.email === email)) {
        alert('An account with this email already exists. Please sign in.');
        return;
      }

      users.push({ fullname, email, password });
      localStorage.setItem('users', JSON.stringify(users));

      alert('Account created successfully! You can now sign in.');
      window.location.href = '/sign.html';
    });
  }

  // --- Article Page Logic ---
  const articleContentArea = document.getElementById('article-content-area');
  if (articleContentArea) {
    const articles = {
      'resume-guide': {
        title: 'The Ultimate Guide to Writing a Resume',
        category: 'Resume Writing',
        image: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        content: `
          <p>Writing a resume can be a daunting task, but it's a crucial step in your job search. A well-crafted resume is your ticket to getting an interview. This guide will walk you through everything you need to know to create a resume that stands out.</p>
          <h3>1. Choose the Right Format</h3>
          <p>There are three main resume formats: chronological, functional, and combination. The chronological format is the most common and is ideal for candidates with a strong, consistent work history. A functional resume focuses on your skills and abilities, which can be useful if you're changing careers or have gaps in your employment. The combination format blends the best of both.</p>
          <h3>2. Include Essential Sections</h3>
          <ul>
            <li><strong>Contact Information:</strong> Name, phone number, email, and a link to your LinkedIn profile.</li>
            <li><strong>Professional Summary or Objective:</strong> A brief 2-3 sentence overview of your career goals and qualifications.</li>
            <li><strong>Work Experience:</strong> List your jobs in reverse chronological order. For each role, include your title, the company, location, and dates of employment. Use bullet points to describe your accomplishments.</li>
            <li><strong>Education:</strong> Your degree, university, and graduation date.</li>
            <li><strong>Skills:</strong> A list of relevant hard and soft skills.</li>
          </ul>
          <h3>3. Tailor It to the Job</h3>
          <p>Don't send the same generic resume to every employer. Customize it for each application by highlighting the skills and experiences that are most relevant to the job description. Use keywords from the job posting to get past Applicant Tracking Systems (ATS).</p>
        `
      },
      'interview-questions': {
        title: '10 Common Interview Questions and How to Answer Them',
        category: 'Interview Tips',
        image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        content: `
          <p>A job interview is your chance to make a great impression. Being prepared for common questions can boost your confidence and help you shine. Here are 10 common questions and tips on how to answer them.</p>
          <h3>1. "Tell me about yourself."</h3>
          <p>This is your elevator pitch. Keep it concise and professional. Focus on your key experiences and skills and how they relate to the role you're applying for. Don't just recite your resume.</p>
          <h3>2. "What are your strengths?"</h3>
          <p>Choose strengths that are relevant to the job. Back them up with specific examples. For instance, instead of just saying you're a "good communicator," describe a situation where your communication skills led to a positive outcome.</p>
          <h3>3. "What are your weaknesses?"</h3>
          <p>Be honest but strategic. Choose a real weakness you've been working to improve. Frame it positively by explaining the steps you're taking to overcome it. Avoid clichés like "I'm a perfectionist."</p>
        `
      },
      'salary-negotiation': {
        title: 'How to Negotiate Your Salary Like a Pro',
        category: 'Career Development',
        image: 'https://images.unsplash.com/photo-1554224155-1696413565d3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        content: `
          <p>Salary negotiation can be intimidating, but it's a critical skill for advancing your career and ensuring you're compensated fairly. With the right preparation, you can navigate the conversation with confidence.</p>
          <h3>1. Do Your Research</h3>
          <p>Before you even get to the negotiation stage, research the typical salary range for your role, industry, and location. Use sites like Glassdoor, PayScale, and LinkedIn Salary to gather data. This will give you a realistic and justifiable number to work with.</p>
          <h3>2. Know Your Worth</h3>
          <p>Consider your skills, experience, and accomplishments. Quantify your achievements whenever possible. Did you increase sales by a certain percentage? Did you save the company money? These metrics are powerful negotiation tools.</p>
          <h3>3. Wait for the Right Moment</h3>
          <p>Don't bring up salary too early in the interview process. The best time to negotiate is after you've received a formal job offer. At this point, you know they want you, which gives you more leverage.</p>
        `
      }
    };

    const urlParams = new URLSearchParams(window.location.search);
    const articleSlug = urlParams.get('slug');
    const article = articles[articleSlug];

    const titleEl = document.getElementById('article-title');
    const categoryEl = document.getElementById('article-category');
    const imageEl = document.getElementById('article-image');
    const bodyEl = document.getElementById('article-body');

    if (article) {
      document.title = `${article.title} - VTS Resume Builder`;
      titleEl.textContent = article.title;
      categoryEl.textContent = article.category;
      imageEl.src = article.image;
      imageEl.alt = article.title;
      bodyEl.innerHTML = article.content;
    } else {
      titleEl.textContent = 'Article Not Found';
      bodyEl.innerHTML = '<p>Sorry, the article you are looking for does not exist. Please check the URL or go back to the <a href="/resources.html">resources page</a>.</p>';
    }
  }
});
// --- Cover Letter Page Logic ---
document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector('.template-grid') && window.location.pathname.includes('coverletter.html')) {
    const templates = {
      classic: `
        <h2>Classic Cover Letter</h2>
        <p>Dear Hiring Manager,</p>
        <p>I am writing to express my interest in the [Job Title] position at [Company]. With my background in [Field] and skills in [Key Skills], I am confident in my ability to contribute effectively to your team.</p>
        <p>My previous experience at [Previous Company] allowed me to develop [Achievement/Skill]. I am eager to bring this expertise to your organization.</p>
        <p>Thank you for considering my application. I look forward to the opportunity to discuss how I can add value to [Company].</p>
        <p>Sincerely,<br>[Your Name]</p>
      `,
      modern: `
        <h2>Modern Cover Letter</h2>
        <p>Hello [Hiring Manager's Name],</p>
        <p>I am excited to apply for the [Job Title] role at [Company]. My expertise in [Skills] and proven success in [Achievement] make me a strong candidate for this position.</p>
        <p>At [Previous Company], I [Describe Key Achievement]. I believe these experiences have equipped me with the skills to excel in this role.</p>
        <p>I would welcome the opportunity to discuss how my background aligns with your needs.</p>
        <p>Best regards,<br>[Your Name]</p>
      `,
      creative: `
        <h2>Creative Cover Letter</h2>
        <p>Hi [Hiring Manager's Name],</p>
        <p>As a passionate [Profession], I am excited about the chance to bring my creativity and expertise to [Company]. The [Job Title] role caught my eye because it perfectly aligns with my experience in [Relevant Field].</p>
        <p>In my past role at [Previous Company], I led [Creative Project] which achieved [Result]. I thrive in innovative environments and look forward to contributing new ideas.</p>
        <p>Thank you for considering my application. I would love to discuss how I can bring value to your team.</p>
        <p>Cheers,<br>[Your Name]</p>
      `
    };

    window.openTemplate = function(type) {
      document.getElementById("template-preview").innerHTML = templates[type];
      document.getElementById("template-modal").style.display = "flex";
    }
    window.closeModal = function() {
      document.getElementById("template-modal").style.display = "none";
    }
    window.useTemplate = function() {
      alert("This template has been selected! You can now edit it in the editor.");
      closeModal();
    }
  }
});

// --- Templates Page Logic ---
document.addEventListener("DOMContentLoaded", () => {
  const categoriesContainer = document.getElementById("categories-container");
  if (categoriesContainer) {
    const templatesData = {
      modern: [
        { name: "Modern 1", file: "pdf/modern1.pdf", thumb: "https://images.unsplash.com/photo-1542435503-956c469947f6?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" },
      ],
      professional: [
        { name: "Professional 1", file: "pdf/professional1.pdf", thumb: "https://images.unsplash.com/photo-1586281380117-5a60ae2050cc?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" },
      ],
      creative: [
        { name: "Creative 1", file: "pdf/creative1.pdf", thumb: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" },
      ],
      executive: [
        { name: "Executive 1", file: "pdf/executive1.pdf", thumb: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" }
      ],
      minimalist: [
        { name: "Minimalist 1", file: "pdf/minimalist1.pdf", thumb: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" }
      ],
      academic: [
        { name: "Academic 1", file: "pdf/academic1.pdf", thumb: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" }
      ],
      technical: [
        { name: "Technical 1", file: "pdf/technical1.pdf", thumb: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" }
      ],
      simple: [
        { name: "Simple 1", file: "pdf/simple1.pdf", thumb: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" }
      ]
    };

    const categoryTitles = {
      modern: "Modern Resumes",
      professional: "Professional Resumes",
      creative: "Creative Resumes",
      executive: "Executive Resumes",
      minimalist: "Minimalist Resumes",
      academic: "Academic Resumes",
      technical: "Technical Resumes",
      simple: "Simple Resumes"
    };

    for (const category in templatesData) {
      const block = document.createElement("div");
      block.classList.add("category-block");

      block.innerHTML = `
        <h2>${categoryTitles[category]}</h2>
        <div class="template-grid">
          ${templatesData[category].map(t => `
            <div class="template-card">
              <img src="${t.thumb}" alt="${t.name}" class="template-img">
              <div class="template-info">
                <h4 class="template-name">${t.name}</h4>
                <a href="/editor.html?template=${category}" class="btn btn-outline">Use Template</a>
              </div>
            </div>
          `).join("")}
        </div>
      `;
      categoriesContainer.appendChild(block);
    }

    window.openTemplate = function(file) {
      const modal = document.getElementById("template-modal");
      const preview = document.getElementById("template-preview");
      const downloadLink = document.getElementById("download-link");
      const urlParams = new URLSearchParams(window.location.search);
      const template = urlParams.get('template');

      preview.innerHTML = `<embed src="${file}" type="application/pdf" width="100%" height="500px">`;
      downloadLink.href = file;

      modal.style.display = "flex";
    }

    window.closeModal = function() {
      document.getElementById("template-modal").style.display = "none";
    }
  }
});
