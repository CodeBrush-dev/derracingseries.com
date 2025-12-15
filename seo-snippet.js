// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.derracingseries.com",
    googleSiteVerification: "3xY0xsphmor5dOatVNgzx6XDhZ4QkjtoYdtQqoqehrc"
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.derracingseries.com/","title_tag":"Thunder Valley Bristol Dragway Racing | DER Racing Series","meta_description":"Official DER Racing Series at Thunder Valley — Bristol Dragway events, schedule, photos, points, purse info and race contact information for upcoming bracket racing."},{"page_url":"https://www.derracingseries.com/schedule","title_tag":"Drag Racing Schedule & Test and Tune | DER Racing Series","meta_description":"Find DER Racing Series drag racing schedule, Test and Tune Fridays and weekend bracket racing events at Bristol Dragway. See race contact information and weekend hours."},{"page_url":"https://www.derracingseries.com/purse","title_tag":"Racing Purse & Payouts | DER Racing Series","meta_description":"Guaranteed DER Racing Series purse details and payouts by class for Bristol Dragway events. Learn prize amounts for Super Pro, Sportsman, and division winners."},{"page_url":"https://www.derracingseries.com/derpoints","title_tag":"Racing Points System & Standings | DER Racing Series","meta_description":"Track DER Championship points, standings, and racing points system for each class. See how points are awarded across Bristol Dragway Thunder Valley events."},{"page_url":"https://www.derracingseries.com/news","title_tag":"News & Drag Racing Schedule Updates | DER Racing Series","meta_description":"Latest DER Racing Series news, schedule updates and announcements for Thunder Valley at Bristol Dragway. Stay informed on events, Test and Tune and bracket racing."},{"page_url":"https://www.derracingseries.com/photos","title_tag":"Racing Photos Gallery | DER Racing Series","meta_description":"Explore the DER Racing Series photos gallery from Bristol Dragway events. Browse action shots of bracket racing, winners, and Thunder Valley highlights."},{"page_url":"https://www.derracingseries.com/contactus","title_tag":"Race Contact Information | DER Racing Series","meta_description":"Contact DER Racing Series — phone, email, and mailing address for Bristol Dragway Thunder Valley events. Get race contact information and sponsorship details."},{"page_url":"https://www.derracingseries.com/weekendschedule","title_tag":"Test and Tune & Weekend Schedule | DER Racing Series","meta_description":"Weekend schedule: gates, time trials, Test and Tune Fridays, bracket racing Saturdays & Sundays at Bristol Dragway. Admission, hours, and race contact information."},{"page_url":"https://www.derracingseries.com/parkingmap","title_tag":"Reserve Parking Map & Info | DER Racing Series","meta_description":"Reserve parking spots for DER Racing Series events at Bristol Dragway. Pit side and spectator options with hookups—contact for reservations and race contact information."}],"keywords":["DER Racing Series","Bristol Dragway Racing","Drag Racing Schedule","Racing Purse","Test and Tune","Bracket Racing Events","Racing Points System","Racing Photos Gallery","Thunder Valley","Race Contact Information"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "SportsOrganization",
  "name": "DER Racing Series",
  "url": "https://www.derracingseries.com/",
  "description": "DER Weekends consist of Test/Tune on Fridays and Bracket Racing on Saturday and Sunday.",
  "logo": "https://static.wixstatic.com/media/ef607a_a005ed74680a4f738e3404c9cdd48ef7%7Emv2.jpg/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/ef607a_a005ed74680a4f738e3404c9cdd48ef7%7Emv2.jpg",
  "image": "https://static.wixstatic.com/media/ef607a_b16979dc09b347ab9dcade2073cd2053%7Emv2.jpg/v1/fit/w_2500,h_1330,al_c/ef607a_b16979dc09b347ab9dcade2073cd2053%7Emv2.jpg",
  "address": {
    "@type": "PostalAddress",
    "postOfficeBoxNumber": "PO Box 773",
    "addressLocality": "Bluff City",
    "addressRegion": "TN",
    "postalCode": "37618",
    "addressCountry": "US"
  },
  "telephone": "+1-423-963-0869",
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+1-423-963-0869",
      "contactType": "customer service",
      "email": "red@derracingseries.com"
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
