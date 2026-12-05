/**
 * ROZGAR JAWAN (روزگار جوان) - Jobs Data & Rendering Engine
 * 
 * NOTE FOR OWNER:
 * Filhal jobs array bilkul khali (blank) rakhi gayi hai jaisa aap ne kaha.
 * Jab bhi Pakistan main koi nayi job aye, aap bas is file main jobsData ke andar
 * nayi job ka object add kar sakte hain (sample neeche diya gaya hai).
 */

// ==========================================
// 1. JOBS DATABASE (FILHAL BLANK HAI)
// ==========================================
const jobsData = [
  {
    "title": "Assistant Director (Investigation) (BPS-17)",
    "department": "Federal Investigation Agency (FIA) / FPSC",
    "category": "govt",
    "type": "Government",
    "city": "Islamabad",
    "scale": "BPS-17",
    "deadline": "22 Dec 2026",
    "education": "Master's Degree (16 Years) or equivalent in Law, Business, Public Admin, or IT",
    "experience": "Fresh graduates eligible / 0-1 Year preferred",
    "isUrgent": true,
    "applyUrl": "https://www.fpsc.gov.pk",
    "description": "FPSC General Recruitment for Assistant Director Investigation in FIA. Merit and Provincial quotas apply across Punjab, Sindh, KP, Balochistan, Ex-FATA, and AJK. Age limit 22-28 years + 5 years general relaxation.",
    "id": 1796470620476
  },
  {
    "title": "Inspector Inland Revenue (BPS-16)",
    "department": "Federal Board of Revenue (FBR) / FPSC",
    "category": "govt",
    "type": "Government",
    "city": "Islamabad",
    "scale": "BPS-16",
    "deadline": "28 Dec 2026",
    "education": "Bachelor's / Master's (14 to 16 years) in Commerce, Economics, Statistics, Law, or Business Admin",
    "experience": "Fresh graduates welcome",
    "isUrgent": false,
    "applyUrl": "https://www.fpsc.gov.pk",
    "description": "Recruitment for Inland Revenue Officers in FBR field formations across Pakistan. Written screening test conducted by FPSC covering English, General Knowledge, and Tax Laws fundamentals.",
    "id": 1796470620477
  },
  {
    "title": "Sub-Inspector (BPS-14) - Regular",
    "department": "Punjab Public Service Commission (PPSC) / Punjab Police",
    "category": "govt",
    "type": "Government",
    "city": "Lahore",
    "scale": "BPS-14",
    "deadline": "18 Dec 2026",
    "education": "Graduation (14 Years minimum) from an HEC recognized institution",
    "experience": "Fresh (Physical fitness and standard height/chest measurements required)",
    "isUrgent": true,
    "applyUrl": "https://ppsc.gop.pk",
    "description": "District-wise Sub-Inspector openings across Punjab regions. Physical standards: Height 5'7\" for male, 5'2\" for female, with specified visual acuity requirements. Computer literate and general aptitude test.",
    "id": 1796470620478
  },
  {
    "title": "State Bank Officers Training Scheme (SBOTS) - Batch",
    "department": "State Bank of Pakistan (SBP)",
    "category": "banking",
    "type": "Semi-Government",
    "city": "Karachi",
    "scale": "OG-2",
    "deadline": "15 Jan 2027",
    "education": "Master's, 4-year Bachelor's degree (16 years) with min 60% marks or 2.5/4.0 CGPA",
    "experience": "Fresh / Under 26 years of age (age relaxation for minorities/FATA/Northern areas)",
    "isUrgent": false,
    "applyUrl": "https://www.sbp.org.pk",
    "description": "SBP invites applications for premier career induction as Assistant Director (OG-2). Rigorous residential training program at National Institute of Banking & Finance (NIBAF) followed by permanent deployment in Central Banking.",
    "id": 1796470620479
  },
  {
    "title": "Junior Engineer / SDO (Electrical/Civil) (BPS-17)",
    "department": "Water and Power Development Authority (WAPDA)",
    "category": "govt",
    "type": "Semi-Government",
    "city": "Lahore",
    "scale": "BPS-17",
    "deadline": "30 Dec 2026",
    "education": "B.E. / B.Sc. in Electrical, Electronics, or Civil Engineering with valid PEC registration",
    "experience": "Fresh graduates eligible",
    "isUrgent": true,
    "applyUrl": "https://www.wapda.gov.pk",
    "description": "WAPDA Hydroelectric projects recruitment for field sites (Tarbela, Mangla, Dasu, Diamer Bhasha). Testing via certified testing agencies with regional quota distributions for provincial candidates.",
    "id": 1796470620480
  },
  {
    "title": "Associate Software Engineer",
    "department": "Systems Limited",
    "category": "tech",
    "type": "Private",
    "city": "Lahore",
    "scale": "Grade-1 / Entry Level",
    "deadline": "31 Dec 2026",
    "education": "BS / MS in Computer Science, Software Engineering, or related computing field",
    "experience": "Fresh / 0-1 Year (Proficiency in OOP, Data Structures, Java, .NET, or React)",
    "isUrgent": false,
    "applyUrl": "https://www.systemsltd.com/careers",
    "description": "Pakistan's premier global technology company hiring top computing talent. Opportunity includes fast-track enterprise project exposure, mentoring, competitive package, medical, and providential benefits.",
    "id": 1796470620481
  }
];

// ==========================================
// 2. DOM ELEMENTS
// ==========================================
const jobsContainer = document.getElementById('jobs-container');
const jobCountBadge = document.getElementById('job-count-badge');
const searchForm = document.getElementById('jobs-search-form');
const searchInput = document.getElementById('search-input');
const citySelect = document.getElementById('city-select');
const categorySelect = document.getElementById('category-select');
const tabButtons = document.querySelectorAll('.tab-btn');
const quickTags = document.querySelectorAll('.tag-pill');

// Filter State
let currentFilter = {
  keyword: '',
  city: 'all',
  category: 'all',
  tab: 'all'
};

// ==========================================
// 3. RENDER JOBS OR FRIENDLY EMPTY STATE
// ==========================================
function renderJobs() {
  if (!jobsContainer) return;

  // Filter jobs according to active criteria
  const filteredJobs = jobsData.filter(job => {
    // Keyword match
    const matchesKeyword = !currentFilter.keyword || 
      job.title.toLowerCase().includes(currentFilter.keyword.toLowerCase()) ||
      job.department.toLowerCase().includes(currentFilter.keyword.toLowerCase()) ||
      job.city.toLowerCase().includes(currentFilter.keyword.toLowerCase());

    // City match
    const matchesCity = currentFilter.city === 'all' || 
      job.city.toLowerCase() === currentFilter.city.toLowerCase() ||
      job.city.toLowerCase() === 'all pakistan';

    // Category match
    const matchesCategory = currentFilter.category === 'all' || 
      job.category.toLowerCase() === currentFilter.category.toLowerCase();

    // Tab match
    const matchesTab = currentFilter.tab === 'all' || 
      job.type.toLowerCase().includes(currentFilter.tab.toLowerCase()) ||
      job.category.toLowerCase().includes(currentFilter.tab.toLowerCase());

    return matchesKeyword && matchesCity && matchesCategory && matchesTab;
  });

  // Update jobs count badge
  if (jobCountBadge) {
    jobCountBadge.textContent = `${filteredJobs.length} Jobs Available`;
  }

  // --- CASE A: EMPTY STATE (Jab koi job na ho) ---
  if (filteredJobs.length === 0) {
    const isFiltered = currentFilter.keyword || currentFilter.city !== 'all' || currentFilter.category !== 'all' || currentFilter.tab !== 'all';

    jobsContainer.innerHTML = `
      <div class="empty-state-box">
        <div class="empty-icon-wrap">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
          </svg>
        </div>
        
        <h3 class="empty-title">
          ${isFiltered ? 'Koi Mutabiqat Nahi Mili' : 'Filhal Koi Nayi Job Listed Nahi Hai'}
        </h3>
        
        <p class="empty-urdu-text">
          ${isFiltered ? 'آپ کی تلاش کے مطابق اس وقت کوئی جاب موجود نہیں ہے۔' : 'جلد ہی پاکستان بھر کی تصدیق شدہ سرکاری و پرائیویٹ نوکریاں یہاں شائع کی جائیں گی۔'}
        </p>

        <p class="empty-desc">
          ${isFiltered 
            ? 'Barah-e-karam search filters ko reset karein ya doosra shehar aur category select karein.' 
            : 'Hamari team rozana Daily Jang, Dawn, Nawaiwaqt, FPSC, PPSC, NTS aur company portals se authentic jobs verify karke yahan publish karti hai.'
          }
        </p>

        <div class="empty-actions">
          ${isFiltered ? `
            <button class="btn btn-outline btn-sm" onclick="resetFilters()">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
                <path d="M3 3v5h5"></path>
              </svg>
              Filter Reset Karein
            </button>
          ` : `
            <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
              </svg>
              WhatsApp Job Alerts Join Karein
            </a>
            <button class="btn btn-outline" onclick="openPublishGuideModal()">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              Nayi Job Kaise Publish Karein?
            </button>
          `}
        </div>

        <div class="empty-features-list">
          <div class="empty-feature-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            <div class="empty-feature-text">
              <strong>100% Verified Ads</strong>
              <span>Sarkari akhbarat se tasdeeq shuda</span>
            </div>
          </div>

          <div class="empty-feature-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <div class="empty-feature-text">
              <strong>Baqayedgi Se Update</strong>
              <span>Nayi jobs foran website pe add hon gi</span>
            </div>
          </div>

          <div class="empty-feature-item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
            <div class="empty-feature-text">
              <strong>Free Alerts</strong>
              <span>Koi fees ya charges nahi</span>
            </div>
          </div>
        </div>
      </div>
    `;
    return;
  }

  // --- CASE B: JOBS LIST RENDERER (Jab jobs add hon gi) ---
  jobsContainer.innerHTML = `
    <div class="jobs-grid">
      ${filteredJobs.map(job => createJobCardHTML(job)).join('')}
    </div>
  `;
}

// Generate HTML for each job card
function createJobCardHTML(job) {
  const isGovt = job.type.toLowerCase() === 'government' || job.category.toLowerCase() === 'govt';
  const badgeClass = isGovt ? 'badge-govt' : 'badge-private';
  const initial = job.department ? job.department.charAt(0).toUpperCase() : 'J';

  return `
    <article class="job-card ${job.isUrgent ? 'featured' : ''}" data-id="${job.id}">
      <div class="job-main-info">
        <div class="job-org-logo">
          ${initial}
        </div>
        <div class="job-details-col">
          <div class="job-badge-row">
            <span class="badge ${badgeClass}">${job.type}</span>
            ${job.scale ? `<span class="badge badge-private">${job.scale}</span>` : ''}
            ${job.isUrgent ? `<span class="badge badge-urgent">Urgent Deadline</span>` : ''}
          </div>
          <h3 class="job-title">${escapeHTML(job.title)}</h3>
          <p class="job-organization">${escapeHTML(job.department)}</p>
          <div class="job-meta-row">
            <div class="job-meta-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>${escapeHTML(job.city)}</span>
            </div>
            ${job.education ? `
              <div class="job-meta-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                </svg>
                <span>${escapeHTML(job.education)}</span>
              </div>
            ` : ''}
            <div class="job-meta-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span>Aakhri Tareekh: <strong>${escapeHTML(job.deadline)}</strong></span>
            </div>
          </div>
        </div>
      </div>
      <div class="job-action-col">
        <button class="btn btn-outline btn-sm" onclick="viewJobDetails(${job.id})">Details</button>
        <a href="${job.applyUrl || '#'}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Apply Now</a>
      </div>
    </article>
  `;
}

// Utility: Escape HTML to avoid injection
function escapeHTML(str) {
  if (!str) return '';
  return str.replace(/[&<>'"]/g, tag => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[tag] || tag));
}

// ==========================================
// 4. EVENT LISTENERS & FILTER LOGIC
// ==========================================
if (searchForm) {
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (searchInput) currentFilter.keyword = searchInput.value.trim();
    if (citySelect) currentFilter.city = citySelect.value;
    if (categorySelect) currentFilter.category = categorySelect.value;
    renderJobs();
  });
}

if (citySelect) {
  citySelect.addEventListener('change', () => {
    currentFilter.city = citySelect.value;
    renderJobs();
  });
}

if (categorySelect) {
  categorySelect.addEventListener('change', () => {
    currentFilter.category = categorySelect.value;
    renderJobs();
  });
}

// Tab navigation (All, Government, Private, Remote, Internship)
tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    tabButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter.tab = btn.dataset.tab || 'all';
    renderJobs();
  });
});

// Quick Tags
quickTags.forEach(tag => {
  tag.addEventListener('click', (e) => {
    e.preventDefault();
    quickTags.forEach(t => t.classList.remove('active'));
    tag.classList.add('active');
    const filterType = tag.dataset.filterType;
    const filterVal = tag.dataset.filterVal;
    
    if (filterType === 'category') {
      currentFilter.category = filterVal;
      if (categorySelect) categorySelect.value = filterVal;
    } else if (filterType === 'city') {
      currentFilter.city = filterVal;
      if (citySelect) citySelect.value = filterVal;
    }
    renderJobs();
  });
});

// Reset all search filters
function resetFilters() {
  currentFilter = { keyword: '', city: 'all', category: 'all', tab: 'all' };
  if (searchInput) searchInput.value = '';
  if (citySelect) citySelect.value = 'all';
  if (categorySelect) categorySelect.value = 'all';
  tabButtons.forEach(b => b.classList.toggle('active', b.dataset.tab === 'all'));
  quickTags.forEach(t => t.classList.remove('active'));
  renderJobs();
}

// View Job Details Modal
function viewJobDetails(jobId) {
  const job = jobsData.find(j => j.id === jobId);
  if (!job) return;

  const modalOverlay = document.getElementById('job-detail-modal');
  const modalContent = document.getElementById('job-detail-content');
  
  if (modalOverlay && modalContent) {
    modalContent.innerHTML = `
      <div style="margin-bottom: 1.25rem;">
        <span class="badge ${job.type === 'Government' ? 'badge-govt' : 'badge-private'}">${job.type}</span>
        <h2 style="font-size: 1.35rem; font-weight: 800; margin-top: 0.5rem; color: #0F172A;">${escapeHTML(job.title)}</h2>
        <p style="color: #059669; font-weight: 600;">${escapeHTML(job.department)}</p>
      </div>

      <div style="background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 1rem; margin-bottom: 1.25rem; font-size: 0.9rem;">
        <p><strong>Shehar / Location:</strong> ${escapeHTML(job.city)}</p>
        <p><strong>Scale / Package:</strong> ${escapeHTML(job.scale || 'N/A')}</p>
        <p><strong>Taleem / Education:</strong> ${escapeHTML(job.education || 'N/A')}</p>
        <p><strong>Tajurba / Experience:</strong> ${escapeHTML(job.experience || 'Fresh / Any')}</p>
        <p><strong>Aakhri Tareekh:</strong> <span style="color: #DC2626; font-weight: 700;">${escapeHTML(job.deadline)}</span></p>
      </div>

      <div style="margin-bottom: 1.5rem;">
        <h4 style="font-weight: 700; margin-bottom: 0.5rem;">Tafseelat (Job Description):</h4>
        <p style="color: #475569; font-size: 0.95rem; line-height: 1.6;">${escapeHTML(job.description || 'Details jald share ki jayengi.')}</p>
      </div>

      <div style="display: flex; gap: 0.75rem; justify-content: flex-end;">
        <button class="btn btn-outline" onclick="closeJobModal()">Band Karein</button>
        <a href="${job.applyUrl || '#'}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Official Apply Link</a>
      </div>
    `;
    modalOverlay.classList.add('active');
  }
}

function closeJobModal() {
  const modalOverlay = document.getElementById('job-detail-modal');
  if (modalOverlay) modalOverlay.classList.remove('active');
}

// Initial render on page load - executes immediately or on DOMContentLoaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderJobs);
} else {
  renderJobs();
}
