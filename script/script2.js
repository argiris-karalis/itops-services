// Αριθμός Viber (με κωδικό χώρας χωρίς +)
const VIBER_PHONE_NUMBER = "306977746618"; 

const treeData = {
  start: {
    question: "Πού χρειάζεστε τεχνική υποστήριξη;",
    options: [
      { label: "🏠 Για το Σπίτι (Home IT)", next: "home_devices" },
      { label: "💼 Για την Επιχείρηση (Business IT)", next: "biz_categories" }
    ]
  },

  // --- HOME IT: Επιλογή Συσκευής/Τομέα ---
  home_devices: {
    question: "Με τι σχετίζεται το αίτημά σας;",
    options: [
      { label: "💻 Υπολογιστής (PC / Laptop)", next: "home_pc_services" },
      { label: "📶 Δίκτυο & Wi-Fi", next: "home_network_services" },
      { label: "📺 Smart TV & Gaming Consoles", next: "home_tv_services" }
    ]
  },
  home_pc_services: {
    question: "Επιλέξτε την υπηρεσία για τον υπολογιστή σας:",
    options: [
      { label: "🔍 Τεχνικός Έλεγχος & Διάγνωση", result: "Τεχνικός Έλεγχος & Διάγνωση" },
      { label: "💾 Format H/Y", result: "Format H/Y - Backup & Εγκατάσταση" },
      { label: "🧹 Καθαρισμός & Hardware Upgrade", result: "Καθαρισμός & Hardware Upgrade" }
    ]
  },
  home_network_services: {
    question: "Επιλέξτε την υπηρεσία δικτύου:",
    options: [
      { label: "⚙️ Ρύθμιση Οικιακού Δικτύου & Wi-Fi", result: "Ρύθμιση Router & Wi-Fi" },
      { label: "🔌 Εγκατάσταση Οικιακού Δικτύου & Access Points", result: "Εγκατάσταση Δικτύου & επέκταση σήματος" }
    ]
  },
  home_tv_services: {
    question: "Επιλέξτε την υπηρεσία για TV / Consoles:",
    options: [
      { label: "📺 Ρύθμιση Smart TV & Gaming Consoles", result: "Ρύθμιση Smart TV / Consoles / Streaming Apps" }
    ]
  },

  // --- BUSINESS IT: Επιλογή Αναγκών ---
  biz_categories: {
    question: "Ποιος τομέας καλύπτει τις ανάγκες σας;",
    options: [
      { label: "📡 Δίκτυο, Cloud & Ασφάλεια Δεδομένων", next: "biz_net_sec" },
      { label: "🖥️ Εξοπλισμός & Υποστήριξη Υπολογιστών", next: "biz_hw_support" },
      { label: "🌐 Ιστοσελίδες & Digital Presence", next: "biz_web" }
    ]
  },
  biz_net_sec: {
    question: "Επιλέξτε υπηρεσία Δικτύου / Cloud / Ασφαλείας:",
    options: [
      { label: "☁️ Cloud Services & Microsoft 365 Setup", result: "Cloud Services & Microsoft 365 Setup" },
      { label: "📡 Σχεδιασμός & Υποστήριξη Εταιρικού Δικτύου", result: "Σχεδιασμός, Παραμετροποίηση & Υποστήριξη Εταιρικού Δικτύου" },
      { label: "🛡️ Business Backup & Security Solutions", result: "Business Backup & Security Solutions" }
    ]
  },
  biz_hw_support: {
    question: "Επιλέξτε υπηρεσία εξοπλισμού:",
    options: [
      { label: "🖥️ IT Consulting, Αγορά & Εγκατάσταση Εξοπλισμού", result: "IT Consulting, Αγορά & Εγκατάσταση Εξοπλισμού" },
      { label: "🔄 Μηνιαία Τεχνική Υποστήριξη (Συμβόλαιο)", result: "Μηνιαία τεχνική υποστήριξη & συντήρηση" }
    ]
  },
  biz_web: {
    question: "Επιλέξτε υπηρεσία Web:",
    options: [
      { label: "🌐 Digital Presence & Web Development", result: "Digital Presence & Web Development - Custom Ιστοσελίδα" }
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
  questionEl.innerText = "Επιπλέον λεπτομέρειες & Αποστολή";

  optionsEl.innerHTML = `
    <div class="summary-box">
      <div class="summary-item"><strong>Κατηγορία:</strong> ${answers[0] ? answers[0].answer : ''}</div>
      <div class="summary-item"><strong>Υπηρεσία:</strong> ${selectedResult}</div>
    </div>
    
    <div style="margin-bottom: 20px;">
      <label style="display:block; margin-bottom: 8px; font-weight: 600; font-size: 0.9rem;">
        Περιγράψτε μας εντελώς προαιρετικά το πρόβλημα ή αυτό που χρειάζεστε:
      </label>
      <textarea id="user-notes" rows="3" placeholder="π.χ. Ο υπολογιστής κάνει θόρυβο, ή χρειάζομαι Wi-Fi στον 2ο όροφο..."></textarea>
    </div>

    <!-- Οδηγίες για τον χρήστη -->
    <div style="background: #f8f9fa; border-left: 4px solid #7360f2; padding: 12px; border-radius: 6px; margin-bottom: 15px; font-size: 0.85rem; color: #444; line-height: 1.4;">
      <strong>📌 Οδηγίες Αποστολής:</strong>
      <ol style="margin: 5px 0 0 18px; padding: 0;">
        <li>Πατήστε <strong>«1. Αντιγραφή Πληροφοριών»</strong>.</li>
        <li>Πατήστε <strong>«2. Άνοιγμα Viber»</strong>.</li>
        <li>Κάντε <strong>Επικόλληση (Paste)</strong> στη συνομιλία και στείλτε το μήνυμα!</li>
      </ol>
    </div>

    <!-- Κουμπιά ενεργειών -->
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <button onclick="copySummaryText()" id="copy-btn" style="background:#e0e0e0; color:#333; border:none; padding:12px; border-radius:8px; font-weight:bold; cursor:pointer;">
        📋 1. Αντιγραφή Πληροφοριών
      </button>

      <button onclick="sendToViber()" class="viber-btn">
        💬 2. Άνοιγμα Viber
      </button>
    </div>

    <!-- Ενημέρωση διαθεσιμότητας -->
    <p class="availability-note" style="font-size: 0.8rem; color: #777; text-align: center; margin-top: 15px; font-style: italic;">
      ℹ️ Ο χρόνος απάντησης εξαρτάται από την τρέχουσα διαθεσιμότητα. Θα σας απαντήσω το συντομότερο δυνατό!
    </p>
  `;
}

// Σύνθεση του καθαρού κειμένου
function buildMessageText() {
  const notesEl = document.getElementById("user-notes");
  const notes = notesEl ? notesEl.value.trim() : "";

  let text = `Γεια σας! Ενδιαφέρομαι για τεχνική υποστήριξη:\n`;
  text += `• Προφίλ: ${answers[0] ? answers[0].answer : ''}\n`;
  text += `• Υπηρεσία: ${selectedResult}\n`;
  
  if (notes !== "") {
    text += `• Σχόλια/Περιγραφή: ${notes}\n`;
  }

  return text;
}

// Λειτουργία αντιγραφής στο Clipboard
function copySummaryText() {
  const rawText = buildMessageText();
  navigator.clipboard.writeText(rawText).then(() => {
    const copyBtn = document.getElementById("copy-btn");
    copyBtn.innerText = "✓ Αντιγράφηκαν! Τώρα πατήστε «2. Άνοιγμα Viber»";
    copyBtn.style.backgroundColor = "#d4edda";
    copyBtn.style.color = "#155724";
  }).catch(() => {
    alert("Αποτυχία αντιγραφής. Παρακαλώ αντιγράψτε το κείμενο χειροκίνητα.");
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
      title: "Τεχνικός Έλεγχος & Διάγνωση",
      desc: "Διάγνωση βλάβης & εκτίμηση κόστους επισκευής",
      price: "από 20€"
    },
    {
      title: "Ρύθμιση Οικιακού Δικτύου & Ασύρματου Δικτύου",
      desc: "Ρύθμιση router, αλλαγή κωδικών & επίλυση προβλημάτων σήματος",
      price: "από 30€"
    },
    {
      title: "Εγκατάσταση Οικιακού Ενσύρματου & Ασύρματου Δικτύου",
      desc: "Σύνδεση router, εγκατάσταση Access Points & επέκταση εμβέλειας",
      price: "από 50€"
    },
    {
      title: "Format Η/Υ",
      desc: "Backup / Εγκατάσταση Λειτουργικού / Επαναφορά backup",
      price: "από 50€ *"
    },
    {
      title: "Καθαρισμός & Hardware Upgrade",
      desc: "Καθαρισμός Η/Υ, αλλαγή θερμοαγώγιμης πάστας, προσθήκη SSD/RAM, αναβάθμιση hardware",
      price: "από 50€"
    },
    {
      title: "Ρύθμιση Smart TV & Gaming Consoles",
      desc: "Σύνδεση συσκευών, εγκατάσταση streaming apps (Netflix, Cosmote TV), setup λογαριασμών & βελτιστοποίηση εικόνας/ήχου",
      price: "από 40€"
    }
  ],
  corp: [
    {
      title: "Digital Presence & Web Development",
      desc: "Δημιουργία Custom Ιστοσελίδας",
      price: "Κατόπιν προσφοράς"
    },
    {
      title: "Σχεδιασμός, Παραμετροποίηση & Υποστήριξη Εταιρικού Δικτύου",
      desc: "Ρύθμιση εξοπλισμού (Routers, Switches, Access Points) & βελτιστοποίηση ασύρματου/ενσύρματου δικτύου",
      price: "Κατόπιν προσφοράς"
    },
    {
      title: "Business Backup & Security Solutions",
      desc: "Προστασία δεδομένων & Backup",
      price: "Κατόπιν προσφοράς"
    },
    {
      title: "IT Consulting, Αγορά & Εγκατάσταση Εξοπλισμού",
      desc: "Συμβουλευτική IT, προμήθεια εξοπλισμού & παραμετροποίηση νέων θέσεων εργασίας",
      price: "Κατόπιν προσφοράς"
    },
    {
      title: "Cloud Services & Microsoft 365 Setup",
      desc: "Παραμετροποίηση εταιρικών email, Microsoft 365 & διαχείριση χρηστών",
      price: "Κατόπιν προσφοράς"
    },
    {
      title: "Μηνιαία τεχνική υποστήριξη",
      desc: "Συμβόλαιο συντήρησης, προληπτικοί έλεγχοι & απομακρυσμένη/onsite υποστήριξη",
      price: "Κατόπιν προσφοράς"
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

// Αρχικοποίηση κατά τη φόρτωση της σελίδας
document.addEventListener("DOMContentLoaded", () => {
  renderBentoServices("home");
  updateBentoActionButton("home");
});

// Αρχικοποίηση κατά τη φόρτωση της σελίδας
document.addEventListener("DOMContentLoaded", () => {
  renderBentoServices("home");
});

function updateLegalDate() {
  const dateElement = document.getElementById("auto-update-date");
  if (!dateElement) return;

  const currentDate = new Date();
  
  // Παίρνουμε τον μήνα στα ελληνικά (π.χ. "Αυγούστου" -> τον κάνουμε "Αύγουστος" ή ονομαστική)
  const monthNamesGR = [
    "Ιανουάριος", "Φεβρουάριος", "Μάρτιος", "Απρίλιος", 
    "Μάιος", "Ιούνιος", "Ιούλιος", "Αύγουστος", 
    "Σεπτέμβριος", "Οκτώβριος", "Νοέμβριος", "Δεκέμβριος"
  ];

  const currentMonth = monthNamesGR[currentDate.getMonth()];
  const currentYear = currentDate.getFullYear();

  dateElement.textContent = `${currentMonth} ${currentYear}`;
}

// Εκτέλεση κατά τη φόρτωση της σελίδας
document.addEventListener("DOMContentLoaded", () => {
  updateLegalDate();
});
