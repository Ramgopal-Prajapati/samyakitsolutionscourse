# Samyak IT Solutions Pvt. Ltd. — Course Discovery & Student Counselling Platform

A modern, responsive static EdTech website built with **HTML5, CSS3, Vanilla JavaScript (ES6+), JSON data files, and Web3Forms** for **Samyak IT Solutions Pvt. Ltd., Vijay Nagar, Indore**.

## Institute Details
- **Name:** Samyak IT Solutions Pvt. Ltd.
- **Address:** PU-4, MZ-5, Plot No. 7, Sagun Tower, Vijay Nagar, Indore, Madhya Pradesh - 452010
- **Phone / WhatsApp:** `+91 78989 77494` (`7898977494`)

## Key Features
- **30 JSON-Driven Courses:** 20 Technical courses + 10 Non-Technical courses stored in `data/courses.json`.
- **Dynamic Course Detail Page (`course.html?course=<slug>`):** Renders hero, about section, visual learning roadmap, tech stack, practical projects, career roles, indicative salary insights (with disclaimer), example hiring companies (with non-affiliation notice), trainers, editable course info, FAQ accordion, related courses, and a prefilled Web3Forms enquiry form.
- **Course Explorer:** Department tabs, dynamic category pills, live keyword search, and **Recently Viewed** courses via `localStorage`.
- **Course Comparison Tool:** Compare up to 3 courses side by side in a modal table.
- **Course Recommendation Quiz:** Transparent, rule-based matching across qualification, interest, skill level, and career goal.
- **Call & Contextual WhatsApp Integration:** Floating and course-specific WhatsApp links auto-generate course-aware messages.
- **Downloadable PDF Brochures:** Department and complete guide PDFs in `assets/brochures/`.

## Project Structure
```text
samyak-website/
├── index.html
├── course.html
├── about.html
├── trainers.html
├── contact.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   ├── course.css
│   └── animations.css
├── js/
│   ├── config.js
│   ├── script.js
│   ├── courses.js
│   ├── course.js
│   ├── forms.js
│   ├── quiz.js
│   └── comparison.js
├── data/
│   ├── courses.json
│   ├── trainers.json
│   └── testimonials.json
├── assets/
│   ├── images/
│   ├── logos/
│   └── brochures/
├── sitemap.xml
├── robots.txt
└── README.md
```

## Setup & Configuration Before Publishing
1. **Configure Web3Forms Access Key (Required for Form Emails):**
   - Create an access key at [https://web3forms.com/](https://web3forms.com/) linked to your institute email.
   - Open `js/config.js` and replace `const WEB3FORMS_ACCESS_KEY = "YOUR_ACCESS_KEY";` with your actual key.
   - Submit a test enquiry on your live/local HTTP server and verify delivery in your inbox.
2. **Replace Placeholder Institute Content:**
   - **`data/trainers.json`:** Replace `[Placeholder]` trainer names, experience text, photos (`assets/images/`), and LinkedIn URLs with verified faculty profiles.
   - **`data/testimonials.json`:** Add authentic, student-approved testimonials to the `testimonials` array.
   - **`js/config.js`:** Replace placeholder social media URLs (`linkedin`, `instagram`, `facebook`, `youtube`).
   - **`data/courses.json`:** Adjust editable durations, learning modes, and syllabus stages if needed.
3. **Update Canonical Domain & SEO Files:**
   - Replace `https://example.com` in `sitemap.xml`, `robots.txt`, and `<link rel="canonical">` tags with your actual domain.

## Running Locally
Because browsers restrict `fetch("data/courses.json")` on the `file://` protocol, run a local static HTTP server:

```bash
cd samyak-website
python -m http.server 8080
```
Then open `http://localhost:8080/index.html`.

## GitHub Pages Deployment Instructions
1. Push the contents of `samyak-website/` to a GitHub repository (e.g., `samyak-website`).
2. Go to **Repository Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` (or `master`) and `/ (root)`.
4. Save and wait ~1–2 minutes for GitHub Pages to publish your live URL.

## Netlify Deployment Instructions
- Drag and drop the `samyak-website/` folder into Netlify Drop, or connect the GitHub repository with no build command and publish directory `.`.

## Testing Checklist
- [ ] All header, dropdown, mobile drawer, and footer links navigate cleanly.
- [ ] All 30 courses open `course.html?course=<slug>` with full dynamic data.
- [ ] Missing/invalid `?course=unknown` shows a graceful fallback view.
- [ ] Search bar, department tabs, and category filters update results accurately.
- [ ] Course comparison allows selecting 2–3 courses and renders the side-by-side table.
- [ ] Course recommendation quiz returns top 3 matched courses.
- [ ] Phone links dial `tel:+917898977494` and WhatsApp buttons prefill course context.
- [ ] Enquiry forms validate required fields, 10-digit Indian mobile numbers, and emails.
- [ ] Real Web3Forms submission tested after setting `WEB3FORMS_ACCESS_KEY`.
- [ ] Zero console errors and zero horizontal overflow on desktop & mobile viewports.
