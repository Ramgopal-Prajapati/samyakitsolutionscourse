/**
 * ============================================================================
 * SAMYAK IT SOLUTIONS PVT. LTD. — CENTRAL CONFIGURATION
 * ============================================================================
 * Configure your Web3Forms Access Key, social media links, and institute info.
 */

const WEB3FORMS_ACCESS_KEY = "YOUR_ACCESS_KEY";

window.SAMYAK_CONFIG = {
  web3formsAccessKey: WEB3FORMS_ACCESS_KEY,
  web3formsEndpoint: "https://api.web3forms.com/submit",

  institute: {
    name: "Samyak IT Solutions Pvt. Ltd.",
    shortName: "Samyak IT Solutions",
    tagline: "Course Discovery & Student Counselling Platform",
    phoneDisplay: "7898977494",
    phoneFormatted: "+91 78989 77494",
    phoneHref: "tel:+917898977494",
    whatsappNumber: "917898977494",
    address: "PU-4, MZ-5, Plot No. 7, Sagun Tower, Vijay Nagar, Indore, Madhya Pradesh - 452010.",
    mapEmbedUrl: "https://maps.google.com/maps?q=Sagun%20Tower%20PU-4%20Plot%207%20Vijay%20Nagar%20Indore%20452010&t=&z=16&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl: "https://www.google.com/maps/search/?api=1&query=PU-4+MZ-5+Plot+No+7+Sagun+Tower+Vijay+Nagar+Indore+452010",
    logoPath: "assets/images/logo.jpg",
    fallbackLogoPath: "assets/logos/samyak-mark.svg",
    counsellingHours: "Mon – Sat: 9:00 AM – 7:30 PM (Confirm timing on call)",
    // Replace placeholder social URLs with verified institute social handles
    socials: {
      linkedin: { url: "https://www.linkedin.com/", label: "LinkedIn (Placeholder URL)" },
      instagram: { url: "https://www.instagram.com/", label: "Instagram (Placeholder URL)" },
      facebook: { url: "https://www.facebook.com/", label: "Facebook (Placeholder URL)" },
      youtube: { url: "https://www.youtube.com/", label: "YouTube (Placeholder URL)" }
    }
  },

  getWhatsAppUrl(courseName) {
    const text = courseName
      ? `Hello Samyak IT Solutions, I want to know more about your ${courseName} course.`
      : "Hello Samyak IT Solutions, I would like career counselling and course details.";
    return `https://wa.me/${this.institute.whatsappNumber}?text=${encodeURIComponent(text)}`;
  },

  async fetchJson(path) {
    const res = await fetch(path, { cache: "no-store" });
    if (!res.ok) {
      throw new Error(`Unable to load ${path} (HTTP ${res.status})`);
    }
    return res.json();
  },

  escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
};
