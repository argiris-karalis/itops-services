// Αριθμός Viber (με κωδικό χώρας χωρίς +)
const VIBER_PHONE_NUMBER = "306977746618"; 

const treeData = {
  start: {
    question: "Where do you need technical support?",
    options: [
      { label: "🏠 IT For Home", next: "home_devices" },
      { label: "💼 IT For Business", next: "biz_categories" }
    ]
  },

  // --- HOME IT: Επιλογή Συσκευής/Τομέα ---
  home_devices: {
    question: "What is your request about?",
    options: [
      { label: "💻 Computer (PC / Laptop)", next: "home_pc_services" },
      { label: "📶 Local Network & Wi-Fi", next: "home_network_services" },
      { label: "📺 Smart TV & Gaming Consoles", next: "home_tv_services" }
    ]
  },
  home_pc_services: {
    question: "Select the service for your computer:",
    options: [
      { label: "🔍 Technical Inspection & Diagnosis", result: "Technical Inspection & Diagnosis" },
      { label: "💾 Format Computer", result: "Format Computer - Backup & OS Install" },
      { label: "🧹 Computer Cleaning & Hardware Upgrade", result: "Computer Cleaning & Hardware Upgrade" }
    ]
  },
  home_network_services: {
    question: "Select the network service:",
    options: [
      { label: "⚙️ Home Network & Wi-Fi Setup", result: "Home Network & Wi-Fi Setup" },
      { label: "🔌 Home Network & Access Point Installation", result: "Home Network & Access Point Installation" }
    ]
  },
  home_tv_services: {
    question: "Select the service for TV / Consoles:",
    options: [
      { label: "📺 Smart TV & Gaming Console Setup", result: "Smart TV & Gaming Console Setup" }
    ]
  },

  // --- BUSINESS IT: Επιλογή Αναγκών ---
  biz_categories: {
    question: "Which sector meets your needs?",
    options: [
      { label: "📡 Network & Data Security", next: "biz_net_sec" },
      { label: "🖥️ Computer Equipment & Support", next: "biz_hw_support" },
      { label: "🌐 Websites & Digital Presence", next: "biz_web" }
    ]
  },
  biz_net_sec: {
    question: "Select a network/security service:",
    options: [
      { label: "☁️ Cloud Services & Microsoft 365 Setup", result: "Cloud Services & Microsoft 365 Setup" },
      { label: "📡 Corporate Network Design & Support", result: "Corporate Network Design, Configuration, and Support" },
      { label: "🛡️ Business Backup & Security Solutions", result: "Business Backup & Security Solutions" }
    ]
  },
  biz_hw_support: {
    question: "Select an equipment service:",
    options: [
      { label: "🖥️ IT Consulting, Equipment Purchase & Installation", result: "IT Consulting, Equipment Purchase & Installation" },
      { label: "🔄 Monthly Technical Support", result: "Monthly Technical Support" }
    ]
  },
  biz_web: {
    question: "Select a web service:",
    options: [
      { label: "🌐 Digital Presence & Web Development", result: "Digital Presence & Web Development - Custom Webpage" }
    ]
  }
};

let history = ["start"];
let answers = [];
let selectedResult = "";

function renderStep() {
  const currentStepKey = history[history.length - 1];
  const stepData = treeData[currentStepKey];
  
  const questionEl = document.getElementById("question-text");
  const optionsEl = document.getElementById("options-container");
  const backBtn = document.getElementById("back-btn");
  const progressBar = document.getElementById("progress");

  const progressPercent = (history.length / 4) * 100;
  progressBar.style.width = `${Math.min(progressPercent, 100)}%`;

  if (history.length > 1) {
    backBtn.classList.remove("hidden");
  } else {
    backBtn.classList.add("hidden");
  }

  optionsEl.innerHTML = "";

  if (stepData) {
    questionEl.innerText = stepData.question;
    stepData.options.forEach(opt => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.innerHTML = `<span>${opt.label}</span> <span>→</span>`;
      btn.onclick = () => handleSelect(opt, stepData.question);
      optionsEl.appendChild(btn);
    });
  }
}

function handleSelect(option, currentQuestion) {
  answers.push({ question: currentQuestion, answer: option.label });

  if (option.next) {
    history.push(option.next);
    renderStep();
  } else if (option.result) {
    selectedResult = option.result;
    showCommentsStep();
  }
}

function prevStep() {
  if (history.length > 1) {
    history.pop();
    answers.pop();
    renderStep();
  }
}

// Βήμα εισαγωγής σχολίων & τελικών οδηγιών
function showCommentsStep() {
  const questionEl = document.getElementById("question-text");
  const optionsEl = document.getElementById("options-container");
  const progressBar = document.getElementById("progress");

  progressBar.style.width = "100%";
  questionEl.innerText = "Additional Details & Messaging";

  optionsEl.innerHTML = `
    <div class="summary-box">
      <div class="summary-item"><strong>Category:</strong> ${answers[0] ? answers[0].answer : ''}</div>
      <div class="summary-item"><strong>Service:</strong> ${selectedResult}</div>
    </div>
    
    <div style="margin-bottom: 20px;">
      <label style="display:block; margin-bottom: 8px; font-weight: 600; font-size: 0.9rem;">
        Please describe the problem or what you need—this is entirely optional:
      </label>
      <textarea id="user-notes" rows="3" placeholder="π.χ. The computer is making noise, or I need Wi-Fi on the second floor..."></textarea>
    </div>

    <!-- Οδηγίες για τον χρήστη -->
    <div style="background: #f8f9fa; border-left: 4px solid #7360f2; padding: 12px; border-radius: 6px; margin-bottom: 15px; font-size: 0.85rem; color: #444; line-height: 1.4;">
      <strong>📌 Messaging Instructions:</strong>
      <ol style="margin: 5px 0 0 18px; padding: 0;">
        <li>Πατήστε <strong>«1. Copying Information»</strong>.</li>
        <li>Πατήστε <strong>«2. Open Viber»</strong>.</li>
        <li>Κάντε <strong>Paste (Paste)</strong> in the chat and send the message!</li>
      </ol>
    </div>

    <!-- Κουμπιά ενεργειών -->
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <button onclick="copySummaryText()" id="copy-btn" style="background:#e0e0e0; color:#333; border:none; padding:12px; border-radius:8px; font-weight:bold; cursor:pointer;">
        📋 1. Copy Information
      </button>

      <button onclick="sendToViber()" class="viber-btn">
        💬 2. Open Viber
      </button>
    </div>

    <!-- Ενημέρωση διαθεσιμότητας -->
    <p class="availability-note" style="font-size: 0.8rem; color: #777; text-align: center; margin-top: 15px; font-style: italic;">
      ℹ️ The response time depends on my current availability. I'll get back to you as soon as possible!
    </p>
  `;
}

// Σύνθεση του καθαρού κειμένου
function buildMessageText() {
  const notesEl = document.getElementById("user-notes");
  const notes = notesEl ? notesEl.value.trim() : "";

  let text = `Hello! I'm interested in technical support.:\n`;
  text += `• Profile: ${answers[0] ? answers[0].answer : ''}\n`;
  text += `• Serivce: ${selectedResult}\n`;
  
  if (notes !== "") {
    text += `• Comments/Description: ${notes}\n`;
  }

  return text;
}

// Λειτουργία αντιγραφής στο Clipboard
function copySummaryText() {
  const rawText = buildMessageText();
  navigator.clipboard.writeText(rawText).then(() => {
    const copyBtn = document.getElementById("copy-btn");
    copyBtn.innerText = "✓ They've been copied! Now tap «2. Open Viber»";
    copyBtn.style.backgroundColor = "#d4edda";
    copyBtn.style.color = "#155724";
  }).catch(() => {
    alert("Copy failed. Please copy the text manually.");
  });
}

// Άνοιγμα Viber
function sendToViber() {
  const viberUrl = `viber://chat?number=${VIBER_PHONE_NUMBER}`;
  window.location.href = viberUrl;
}

document.addEventListener("DOMContentLoaded", () => {
  renderStep();
});


// ==========================================
// BENTO GRID PRICING TOGGLE & RENDER
// ==========================================

const bentoServicesData = {
  home: [
    {
      title: "Technical Inspection & Diagnosis",
      desc: "Fault diagnosis & repair cost estimate",
      price: "Starting at 20€"
    },
    {
      title: "Home Network & Wi-Fi Setup",
      desc: "Router setup, password changes, and signal troubleshooting",
      price: "Starting at 30€"
    },
    {
      title: "Home Network & Wi-Fi Installation",
      desc: "Router setup, access point installation, and range extension",
      price: "Starting at 50€"
    },
    {
      title: "Computer Format",
      desc: "Backup / Operating System Installation / Backup Restore",
      price: "Starting at 50€ *"
    },
    {
      title: "Computer Cleaning & Hardware Upgrade",
      desc: "Computer cleaning, thermal paste replacement, SSD/RAM installation, hardware upgrade",
      price: "Starting at 50€"
    },
    {
      title: "Smart TV & Gaming Console Setup",
      desc: "Device connection, streaming app installation (Netflix, Cosmote TV), account setup & picture/sound optimization",
      price: "Starting at 40€"
    }
  ],
  corp: [
    {
      title: "Digital Presence & Web Development",
      desc: "Custom Website Development",
      price: "Upon request"
    },
    {
      title: "Corporate Network Design, Configuration & Support",
      desc: "Equipment configuration (routers, switches, access points) & wireless/wired network optimization",
      price: "Upon request"
    },
    {
      title: "Business Backup & Security Solutions",
      desc: "Data Protection & Backup",
      price: "Upon request"
    },
    {
      title: "IT Consulting, Equipment Purchase & Installation",
      desc: "IT consulting, equipment procurement, and configuration of new workstations",
      price: "Upon request"
    },
    {
      title: "Cloud Services & Microsoft 365 Setup",
      desc: "Corporate email configuration, Microsoft 365, and user management",
      price: "Upon request"
    },    
    {
      title: "Monthly Technical Support",
      desc: "Maintenance contract, preventive checks & remote/onsite support",
      price: "Upon request"
    }
  ]
};

function renderBentoServices(type) {
  const gridContainer = document.getElementById("bento-services-grid");
  if (!gridContainer) return;

  gridContainer.innerHTML = "";

  bentoServicesData[type].forEach(item => {
    const card = document.createElement("div");
    card.className = "bento-card";
    
    const isCustom = item.price.includes("Κατόπιν");
    const priceClass = isCustom ? "bento-card-price custom-price" : "bento-card-price";
    
    card.innerHTML = `
      <div>
        <div class="bento-card-title">${item.title}</div>
        <div class="bento-card-desc">${item.desc}</div>
      </div>
      <div class="bento-card-footer">
        <span class="${priceClass}">${item.price}</span>
        
      </div>
    `;
    gridContainer.appendChild(card);
  });
}

let currentBentoType = 'home';

function switchBentoCategory(type) {
  currentBentoType = type;
  const gridContainer = document.getElementById("bento-services-grid");
  const btnHome = document.getElementById("btn-bento-home");
  const btnCorp = document.getElementById("btn-bento-corp");
  const actionBtn = document.getElementById("bento-action-btn");

  if (!gridContainer || !btnHome || !btnCorp) return;

  gridContainer.classList.add("bento-fade-out");

  setTimeout(() => {
    if (type === 'home') {
      btnHome.classList.add("active");
      btnCorp.classList.remove("active");
    } else {
      btnCorp.classList.add("active");
      btnHome.classList.remove("active");
    }

    renderBentoServices(type);
    updateBentoActionButton(type);
    
    gridContainer.classList.remove("bento-fade-out");
  }, 200);
}

function updateBentoActionButton(type) {
  const actionBtn = document.getElementById("bento-action-btn");
  if (!actionBtn) return;

  // Έλεγχος γλώσσας από το html tag (el ή en)
  const isEnglish = document.documentElement.lang === 'en';

  if (isEnglish) {
    actionBtn.textContent = type === 'home' ? 'Request Support' : 'Request Offer';
  } else {
    actionBtn.textContent = type === 'home' ? 'Ζητήστε υποστήριξη' : 'Ζητήστε προσφορά';
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderStep();
  renderBentoServices("home");
  updateBentoActionButton("home");
});

function updateLegalDate() {
  const dateElement = document.getElementById("auto-update-date");
  if (!dateElement) return;

  const currentDate = new Date();
  
  const monthNamesEN = [
    "January", "February", "March", "April", 
    "May", "June", "July", "August", 
    "September", "October", "November", "December"
  ];

  const currentMonth = monthNamesEN[currentDate.getMonth()];
  const currentYear = currentDate.getFullYear();

  dateElement.textContent = `${currentMonth} ${currentYear}`;
}

// Εκτέλεση κατά τη φόρτωση
document.addEventListener("DOMContentLoaded", () => {
  updateLegalDate();
});
