/**
 * ============================================================================
 * SAMYAK IT SOLUTIONS — INTERACTIVE SKILL PRACTICE QUIZ ENGINE
 * ============================================================================
 */
(function () {
  const cfg = window.SAMYAK_CONFIG;
  const esc = cfg.escapeHtml;

  const QUIZ_TOPICS = [
    {
      id: "data-science",
      title: "Data Science & AI",
      icon: "fa-solid fa-brain",
      courseSlug: "data-science",
      questions: [
        { q: "Which Python library is primarily used for DataFrame manipulation and data cleaning?", opts: ["Matplotlib", "Pandas", "Requests", "Tkinter"], ans: 1, exp: "Pandas provides DataFrame and Series structures tailored for tabular data cleaning and analysis." },
        { q: "What does supervised machine learning require during training?", opts: ["Unlabelled raw text only", "Input features paired with known target labels", "Only SQL tables", "A GPU cluster"], ans: 1, exp: "Supervised learning learns a mapping from input features (X) to labelled target outputs (y)." },
        { q: "Which metric is commonly used to evaluate classification models when false negatives are costly?", opts: ["R-squared", "Recall", "Mean Squared Error", "Silhouette Score"], ans: 1, exp: "Recall measures how many actual positive cases the classifier successfully detected." },
        { q: "What is the purpose of splitting data into training and test sets?", opts: ["To double dataset size", "To evaluate generalization on unseen data", "To remove missing values", "To speed up Excel exports"], ans: 1, exp: "A holdout test split checks whether the model generalizes rather than memorizing training rows." },
        { q: "In Generative AI, what does RAG stand for?", opts: ["Random Array Generation", "Retrieval-Augmented Generation", "Relational Analytics Graph", "Recursive Agent Grid"], ans: 1, exp: "RAG retrieves relevant verified passages first and passes them to the LLM to ground responses." },
        { q: "Which Python library specializes in high-speed multi-dimensional numerical arrays?", opts: ["NumPy", "Seaborn", "Flask", "BeautifulSoup"], ans: 0, exp: "NumPy provides vectorized ndarray operations that power most Python scientific libraries." },
        { q: "Which problem type predicts a continuous numeric value like house price?", opts: ["Clustering", "Regression", "Classification", "Association"], ans: 1, exp: "Regression predicts continuous numeric quantities, whereas classification predicts discrete categories." },
        { q: "Why is feature scaling important for algorithms like k-NN and SVM?", opts: ["It converts JSON to SQL", "Distance calculations are sensitive to differing feature scales", "It deletes duplicate rows", "It replaces missing columns"], ans: 1, exp: "Distance-based models get dominated by larger-magnitude features unless features are scaled." }
      ]
    },
    {
      id: "python",
      title: "Python Programming",
      icon: "fa-brands fa-python",
      courseSlug: "python-programming",
      questions: [
        { q: "Which data structure in Python stores key-value pairs?", opts: ["list", "tuple", "dict", "set"], ans: 2, exp: "A Python dict maps unique hashable keys to values with fast average-case O(1) lookup." },
        { q: "Which Python collection is immutable after creation?", opts: ["list", "dict", "tuple", "set"], ans: 2, exp: "Tuples cannot be modified in place once created, unlike lists, sets, or dicts." },
        { q: "What keyword defines a function in Python?", opts: ["function", "def", "func", "fn"], ans: 1, exp: "Python uses the 'def' keyword followed by the function name and parameter list." },
        { q: "What does `len([10, 20, 30])` return?", opts: ["2", "3", "30", "10"], ans: 1, exp: "len() returns the total number of items in the sequence, which is 3." },
        { q: "Which block handles runtime exceptions safely in Python?", opts: ["if / else", "try / except", "for / while", "switch / case"], ans: 1, exp: "try / except catches and handles exceptions without crashing the script." },
        { q: "What is the purpose of `__init__` inside a Python class?", opts: ["Deletes an object", "Initializes object attributes when instantiated", "Imports external modules", "Sorts a list"], ans: 1, exp: "__init__ acts as the initializer method invoked automatically when a new instance is created." },
        { q: "What does `with open('data.txt', 'r') as f:` ensure?", opts: ["File stays locked forever", "File is automatically closed after the block", "File is converted to PDF", "File is deleted"], ans: 1, exp: "Context managers ('with') guarantee proper file closure even if an error occurs." },
        { q: "Which built-in module parses and serializes JSON strings in Python?", opts: ["math", "json", "random", "os"], ans: 1, exp: "The standard library 'json' module provides loads(), dumps(), load(), and dump()." }
      ]
    },
    {
      id: "web-dev",
      title: "Full Stack & Web Dev",
      icon: "fa-solid fa-code",
      courseSlug: "full-stack-web-development",
      questions: [
        { q: "Which HTML5 tag represents the primary navigation links of a page?", opts: ["<section>", "<nav>", "<aside>", "<footer>"], ans: 1, exp: "Semantic <nav> identifies major navigation blocks for browsers and screen readers." },
        { q: "Which CSS layout module excels at two-dimensional rows AND columns?", opts: ["CSS Grid", "float", "inline-block", "z-index"], ans: 0, exp: "CSS Grid handles 2D row-and-column layouts natively, complementing 1D Flexbox." },
        { q: "In JavaScript, which method converts a JSON string into an object?", opts: ["JSON.stringify()", "JSON.parse()", "Object.toJSON()", "fetch.json()"], ans: 1, exp: "JSON.parse() parses a valid JSON string into JavaScript values." },
        { q: "Which HTTP method is typically used to create a new resource in a REST API?", opts: ["GET", "POST", "HEAD", "OPTIONS"], ans: 1, exp: "POST submits new data to create a resource on the server." },
        { q: "In React, which hook manages local component state?", opts: ["useEffect", "useState", "useRef", "useMemo"], ans: 1, exp: "useState returns the current state value and a setter function to trigger re-renders." },
        { q: "Why should passwords never be stored in plain text in a database?", opts: ["Slows down CSS", "Hashing (e.g. bcrypt) protects credentials if data leaks", "SQL rejects strings", "Browsers block passwords"], ans: 1, exp: "Salted one-way password hashing prevents attackers from reading user passwords after a breach." },
        { q: "What does `localStorage.setItem('key', 'val')` do?", opts: ["Sends data to server", "Persists key-value string data in the browser across reloads", "Clears cookies", "Reloads the DOM"], ans: 1, exp: "localStorage stores small string data locally in the browser across page sessions." },
        { q: "Which status code indicates a resource was not found on the server?", opts: ["200", "201", "404", "500"], ans: 2, exp: "HTTP 404 Not Found means the server could not locate the requested resource." }
      ]
    },
    {
      id: "java-dsa",
      title: "Java & DSA",
      icon: "fa-brands fa-java",
      courseSlug: "dsa-problem-solving",
      questions: [
        { q: "What is the time complexity of Binary Search on a sorted array of size n?", opts: ["O(n)", "O(log n)", "O(n^2)", "O(1)"], ans: 1, exp: "Binary search halves the search space each step, yielding O(log n) time." },
        { q: "Which data structure follows Last-In, First-Out (LIFO) order?", opts: ["Queue", "Stack", "HashMap", "Binary Tree"], ans: 1, exp: "A Stack pushes and pops elements from the top in LIFO order." },
        { q: "In Java, which interface stores unique elements with no duplicates?", opts: ["List", "Set", "Queue", "Vector"], ans: 1, exp: "Java's Set implementations (HashSet, TreeSet) disallow duplicate elements." },
        { q: "What is the average-case lookup complexity of a HashMap?", opts: ["O(1)", "O(n)", "O(n log n)", "O(log n)"], ans: 0, exp: "Hashing maps keys directly to buckets for O(1) expected lookup." },
        { q: "Which traversal visits Left -> Root -> Right in a Binary Search Tree in sorted order?", opts: ["Preorder", "Inorder", "Postorder", "Level-order"], ans: 1, exp: "Inorder traversal of a valid BST yields node keys in non-decreasing sorted order." },
        { q: "Which OOP principle allows a subclass to provide its own implementation of a parent method?", opts: ["Encapsulation", "Method Overriding (Polymorphism)", "Abstraction", "Serialization"], ans: 1, exp: "Runtime polymorphism via method overriding lets subclasses specialize inherited behavior." },
        { q: "Which algorithm finds shortest paths in an unweighted graph?", opts: ["DFS", "BFS", "Bubble Sort", "Kadane's Algorithm"], ans: 1, exp: "Breadth-First Search explores vertices layer by layer, guaranteeing shortest hop counts." },
        { q: "What characterizes Dynamic Programming problems?", opts: ["Random guessing", "Overlapping subproblems & optimal substructure", "Only linked lists", "No base cases"], ans: 1, exp: "DP caches solutions to overlapping subproblems via memoization or tabulation." }
      ]
    },
    {
      id: "sql-bi",
      title: "SQL & Power BI",
      icon: "fa-solid fa-database",
      courseSlug: "sql-database-management",
      questions: [
        { q: "Which SQL clause filters grouped aggregate results?", opts: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"], ans: 1, exp: "WHERE filters individual rows before grouping; HAVING filters groups after GROUP BY." },
        { q: "Which JOIN returns all rows from the left table and matching rows from the right table?", opts: ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "SELF JOIN"], ans: 1, exp: "LEFT JOIN keeps every left-table record even when no match exists on the right." },
        { q: "In Power BI, what language is used to write calculated measures like YoY growth?", opts: ["CSS", "DAX", "HTML", "Bash"], ans: 1, exp: "Data Analysis Expressions (DAX) powers dynamic measures and time intelligence in Power BI." },
        { q: "Why is a Star Schema preferred in BI data modelling?", opts: ["Slower visuals", "Clean fact-dimension relationships and fast aggregation", "Removes all keys", "Avoids Excel imports"], ans: 1, exp: "Star schemas separate numeric fact tables from lookup dimension tables cleanly." },
        { q: "Which SQL window function assigns consecutive ranks without gaps for ties?", opts: ["ROW_NUMBER()", "DENSE_RANK()", "SUM()", "COUNT()"], ans: 1, exp: "DENSE_RANK() gives equal rows the same rank without skipping subsequent rank numbers." },
        { q: "What does Power Query in Excel and Power BI primarily handle?", opts: ["Web hosting", "ETL data cleaning and transformation", "Email sending", "3D rendering"], ans: 1, exp: "Power Query automates repeatable Extract-Transform-Load steps before loading data into models." },
        { q: "What does a Primary Key enforce in a relational table?", opts: ["Allows NULLs freely", "Uniquely identifies each row with non-NULL values", "Sorts alphabetically", "Deletes foreign keys"], ans: 1, exp: "A Primary Key uniquely identifies every record and cannot be NULL." },
        { q: "Which SQL keyword removes duplicate values from a SELECT result?", opts: ["UNIQUE", "DISTINCT", "GROUP", "LIMIT"], ans: 1, exp: "SELECT DISTINCT returns only unique combinations of the selected columns." }
      ]
    },
    {
      id: "cloud-security",
      title: "Cloud & Cyber Security",
      icon: "fa-solid fa-shield-halved",
      courseSlug: "cloud-computing",
      questions: [
        { q: "What does IaaS stand for in Cloud Computing?", opts: ["Internet as a Service", "Infrastructure as a Service", "Integration as a System", "Identity as a Standard"], ans: 1, exp: "IaaS provides virtualized compute, networking, and storage infrastructure on demand." },
        { q: "What is the Principle of Least Privilege in IAM?", opts: ["Grant admin rights to everyone", "Give users/services only the minimum permissions needed", "Disable all passwords", "Open all ports"], ans: 1, exp: "Least privilege limits blast radius by granting only required actions and resources." },
        { q: "Which protocol secures HTTP traffic with encryption?", opts: ["FTP", "HTTPS (TLS)", "Telnet", "ICMP"], ans: 1, exp: "HTTPS wraps HTTP in TLS encryption to protect data in transit." },
        { q: "In OWASP Top 10, what does XSS stand for?", opts: ["Cross-Site Scripting", "XML Server Sync", "Extended System Security", "Extra Socket Layer"], ans: 0, exp: "XSS occurs when untrusted input executes malicious scripts inside a user's browser." },
        { q: "Which Linux command displays your current working directory?", opts: ["ls", "pwd", "chmod", "grep"], ans: 1, exp: "pwd stands for 'print working directory'." },
        { q: "How do parameterized SQL queries prevent SQL Injection?", opts: ["By hiding errors", "By separating SQL code from user-supplied data values", "By disabling indexes", "By encrypting CSS"], ans: 1, exp: "Prepared statements treat user parameters strictly as literal data, never executable SQL." },
        { q: "What does a Virtual Private Cloud (VPC) provide?", opts: ["A desktop wallpaper", "An isolated virtual network inside a public cloud", "Free domain registration", "A browser extension"], ans: 1, exp: "A VPC lets you define subnets, route tables, and security controls in an isolated network." },
        { q: "What is a Docker container?", opts: ["A physical rack server", "A lightweight, portable package containing app code and dependencies", "A database index", "An antivirus scanner"], ans: 1, exp: "Containers package an application with its runtime dependencies so it runs consistently." }
      ]
    },
    {
      id: "tally-finance",
      title: "Tally, GST & Finance",
      icon: "fa-solid fa-calculator",
      courseSlug: "tally-prime",
      questions: [
        { q: "In Tally Prime, which voucher records cash or bank transfers between your own accounts?", opts: ["Sales", "Contra", "Journal", "Receipt"], ans: 1, exp: "Contra vouchers handle cash deposits, cash withdrawals, and bank-to-bank self transfers." },
        { q: "Which GST components apply to an intrastate supply (within the same state)?", opts: ["IGST only", "CGST + SGST", "Customs Duty", "TDS only"], ans: 1, exp: "Intrastate supplies split tax equally between Central GST (CGST) and State GST (SGST)." },
        { q: "What is the purpose of Bank Reconciliation (BRS)?", opts: ["Print invoices", "Match company bank ledger against the actual bank statement", "Calculate depreciation", "File HR payroll"], ans: 1, exp: "BRS identifies timing differences such as unpresented cheques or bank charges." },
        { q: "Which Excel formula looks up a value cleanly in modern spreadsheets without column-index fragility?", opts: ["SUM()", "XLOOKUP()", "CONCAT()", "LEN()"], ans: 1, exp: "XLOOKUP searches a lookup array and returns from a separate return array safely." },
        { q: "Which three statements connect dynamically in a 3-Statement Financial Model?", opts: ["Resume, Invoice, Ledger", "Income Statement, Balance Sheet, Cash Flow Statement", "GSTR-1, 2B, 3B", "Day Book, Stock, Payroll"], ans: 1, exp: "An integrated financial model links P&L, Balance Sheet, and Cash Flow Statement." },
        { q: "What does ITC stand for under GST?", opts: ["Income Tax Credit", "Input Tax Credit", "Internal Transfer Charge", "Invoice Total Count"], ans: 1, exp: "Input Tax Credit allows businesses to offset GST paid on eligible purchases against output tax." },
        { q: "In Tally Prime, which statement summarizes assets, liabilities, and capital on a specific date?", opts: ["Day Book", "Balance Sheet", "Stock Summary", "Ratio Analysis"], ans: 1, exp: "The Balance Sheet reflects financial position (assets = liabilities + equity) at a point in time." },
        { q: "What does DCF stand for in corporate valuation?", opts: ["Daily Cash Flow", "Discounted Cash Flow", "Direct Cost Factor", "Debt Coverage Formula"], ans: 1, exp: "DCF values a business by discounting projected future free cash flows to present value." }
      ]
    },
    {
      id: "marketing-comm",
      title: "Digital Marketing & Soft Skills",
      icon: "fa-solid fa-bullhorn",
      courseSlug: "digital-marketing",
      questions: [
        { q: "What does SEO stand for in Digital Marketing?", opts: ["Social Engagement Output", "Search Engine Optimization", "Sales Funnel Order", "Secure Email Outreach"], ans: 1, exp: "SEO improves a website's organic visibility on search engines like Google." },
        { q: "Which metric measures the percentage of ad viewers who clicked an ad?", opts: ["ROAS", "CTR (Click-Through Rate)", "CPC", "Bounce Rate"], ans: 1, exp: "CTR = (Clicks / Impressions) x 100." },
        { q: "What does STAR stand for in behavioral interviews?", opts: ["Start, Test, Act, Repeat", "Situation, Task, Action, Result", "Skill, Training, Attitude, Role", "Search, Target, Analyze, Report"], ans: 1, exp: "The STAR method structures clear, evidence-based interview answers." },
        { q: "Which metric compares revenue generated against advertising spend?", opts: ["CPM", "ROAS (Return on Ad Spend)", "Impressions", "Open Rate"], ans: 1, exp: "ROAS = Ad Revenue / Ad Cost, measuring paid campaign efficiency." },
        { q: "What is On-Page SEO primarily concerned with?", opts: ["Server power cables", "Titles, headings, content relevance, and internal links", "Offline flyers", "Office attendance"], ans: 1, exp: "On-Page SEO optimizes visible content and HTML metadata so search engines understand page intent." },
        { q: "Why is active listening critical in client and HR meetings?", opts: ["To interrupt faster", "To accurately understand requirements before responding", "To avoid taking notes", "To speak louder"], ans: 1, exp: "Active listening reduces misunderstandings and builds trust with clients and teammates." },
        { q: "Which funnel stage focuses on converting interested prospects into leads or buyers?", opts: ["Awareness (TOFU)", "Bottom of Funnel (BOFU)", "Offline Print", "Logo Design"], ans: 1, exp: "BOFU targets high-intent prospects ready to enquire, book a demo, or purchase." },
        { q: "In MS Word, which feature generates personalized letters or certificates from an Excel list?", opts: ["Track Changes", "Mail Merge", "Watermark", "SmartArt"], ans: 1, exp: "Mail Merge pulls recipient fields from Excel into a reusable Word template." }
      ]
    }
  ];

  let selectedTopic = QUIZ_TOPICS[0];
  let currentIdx = 0;
  let userAnswers = [];

  const startView = document.getElementById("sqStartView");
  const activeView = document.getElementById("sqActiveView");
  const resultView = document.getElementById("sqResultView");
  const topicGrid = document.getElementById("sqTopicGrid");

  function renderTopics() {
    if (!topicGrid) return;
    topicGrid.innerHTML = QUIZ_TOPICS.map(
      (t) => `
        <button type="button" class="sq-topic-btn ${t.id === selectedTopic.id ? "selected" : ""}" data-topic-id="${esc(t.id)}">
          <i class="${esc(t.icon)}"></i>
          <span>${esc(t.title)}</span>
        </button>
      `
    ).join("");
  }

  function renderQuestion() {
    const qObj = selectedTopic.questions[currentIdx];
    const total = selectedTopic.questions.length;
    document.getElementById("sqTopicBadge").innerHTML = `<i class="${esc(selectedTopic.icon)}"></i> ${esc(selectedTopic.title)}`;
    document.getElementById("sqProgressText").textContent = `Question ${currentIdx + 1} of ${total}`;
    document.getElementById("sqProgressFill").style.width = `${((currentIdx + 1) / total) * 100}%`;
    document.getElementById("sqQuestionText").textContent = qObj.q;

    const letters = ["A", "B", "C", "D"];
    const optsWrap = document.getElementById("sqOptionsList");
    optsWrap.innerHTML = qObj.opts
      .map((opt, idx) => {
        const picked = userAnswers[currentIdx] === idx;
        return `
          <button type="button" class="sq-option-btn ${picked ? "selected" : ""}" data-opt-idx="${idx}">
            <span class="sq-letter">${letters[idx]}</span>
            <span>${esc(opt)}</span>
          </button>
        `;
      })
      .join("");

    document.getElementById("sqPrevBtn").disabled = currentIdx === 0;
    const isLast = currentIdx === total - 1;
    document.getElementById("sqNextBtn").style.display = isLast ? "none" : "inline-flex";
    document.getElementById("sqFinishBtn").style.display = isLast ? "inline-flex" : "none";
  }

  function drawSummaryCard(studentName, score, total) {
    const canvas = document.getElementById("sqCertCanvas");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");

    const grad = ctx.createLinearGradient(0, 0, 900, 500);
    grad.addColorStop(0, "#060709");
    grad.addColorStop(0.55, "#111318");
    grad.addColorStop(1, "#14532d");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 500);

    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, 852, 452);

    ctx.fillStyle = "#facc15";
    ctx.font = "bold 16px Inter, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("SAMYAK IT SOLUTIONS PVT. LTD. • VIJAY NAGAR, INDORE", 450, 82);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 34px Plus Jakarta Sans, Arial, sans-serif";
    ctx.fillText("PRACTICE SKILL QUIZ SUMMARY", 450, 140);

    ctx.fillStyle = "#d4d4d8";
    ctx.font = "18px Inter, Arial, sans-serif";
    ctx.fillText("Completed by", 450, 200);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 32px Plus Jakarta Sans, Arial, sans-serif";
    ctx.fillText(studentName || "Learner", 450, 248);

    ctx.fillStyle = "#facc15";
    ctx.font = "bold 22px Inter, Arial, sans-serif";
    ctx.fillText(`Topic: ${selectedTopic.title}`, 450, 305);

    ctx.fillStyle = "#4ade80";
    ctx.font = "bold 28px Plus Jakarta Sans, Arial, sans-serif";
    ctx.fillText(`Score: ${score} / ${total} (${Math.round((score / total) * 100)}%)`, 450, 360);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "14px Inter, Arial, sans-serif";
    ctx.fillText(`Self-Practice Assessment • ${new Date().toLocaleDateString()} • Helpline: +91 78989 77494`, 450, 435);
  }

  function showResults() {
    const total = selectedTopic.questions.length;
    let score = 0;
    selectedTopic.questions.forEach((q, idx) => {
      if (userAnswers[idx] === q.ans) score++;
    });
    const pct = Math.round((score / total) * 100);
    const studentName = (document.getElementById("sqStudentName")?.value || "").trim() || "Learner";

    document.getElementById("sqScoreHeading").textContent = `${score} / ${total} Correct (${pct}%)`;
    document.getElementById("sqScoreFeedback").textContent =
      pct >= 75
        ? `Great foundation in ${selectedTopic.title}! Explore the full stage-by-stage roadmap and practical projects to reach job-ready proficiency.`
        : `Good starting attempt in ${selectedTopic.title}! Review the explanations below and explore our guided learning roadmap to build mastery from the ground up.`;

    const exploreBtn = document.getElementById("sqExploreCourseBtn");
    if (exploreBtn) {
      exploreBtn.href = `course.html?course=${encodeURIComponent(selectedTopic.courseSlug)}`;
    }

    drawSummaryCard(studentName, score, total);

    const reviewWrap = document.getElementById("sqReviewList");
    reviewWrap.innerHTML = selectedTopic.questions
      .map((q, idx) => {
        const picked = userAnswers[idx];
        const correct = picked === q.ans;
        return `
          <article class="feature-card" style="padding:1.15rem 1.3rem;border-left:5px solid ${correct ? "#10b981" : "#e11d48"};">
            <strong style="display:block;margin-bottom:0.35rem;">Q${idx + 1}. ${esc(q.q)}</strong>
            <p style="font-size:0.88rem;margin-bottom:0.25rem;">
              <strong>Your answer:</strong> ${picked !== undefined ? esc(q.opts[picked]) : "Not answered"}
              ${correct ? ` <span style="color:#059669;font-weight:700;">(Correct)</span>` : ` <span style="color:#e11d48;font-weight:700;">(Correct: ${esc(q.opts[q.ans])})</span>`}
            </p>
            <p style="font-size:0.86rem;margin:0;color:var(--text-secondary);"><i class="fa-solid fa-lightbulb" style="color:var(--amber-500);"></i> ${esc(q.exp)}</p>
          </article>
        `;
      })
      .join("");

    activeView.style.display = "none";
    resultView.style.display = "block";
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!topicGrid) return;
    renderTopics();

    topicGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-topic-id]");
      if (!btn) return;
      const found = QUIZ_TOPICS.find((t) => t.id === btn.dataset.topicId);
      if (found) {
        selectedTopic = found;
        renderTopics();
      }
    });

    document.getElementById("sqStartBtn").addEventListener("click", () => {
      currentIdx = 0;
      userAnswers = [];
      startView.style.display = "none";
      resultView.style.display = "none";
      activeView.style.display = "block";
      renderQuestion();
    });

    document.getElementById("sqOptionsList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-opt-idx]");
      if (!btn) return;
      userAnswers[currentIdx] = Number(btn.dataset.optIdx);
      renderQuestion();
    });

    document.getElementById("sqPrevBtn").addEventListener("click", () => {
      if (currentIdx > 0) {
        currentIdx--;
        renderQuestion();
      }
    });

    document.getElementById("sqNextBtn").addEventListener("click", () => {
      if (currentIdx < selectedTopic.questions.length - 1) {
        currentIdx++;
        renderQuestion();
      }
    });

    document.getElementById("sqFinishBtn").addEventListener("click", showResults);

    document.getElementById("sqRetryBtn").addEventListener("click", () => {
      resultView.style.display = "none";
      startView.style.display = "block";
    });

    document.getElementById("sqDownloadCardBtn").addEventListener("click", () => {
      const canvas = document.getElementById("sqCertCanvas");
      if (!canvas) return;
      const link = document.createElement("a");
      link.download = `samyak-${selectedTopic.id}-quiz-summary.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    });
  });
})();
