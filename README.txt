===============================================================================
EGYPTORA – Explore the Eternal Civilization
Academic Multimedia Mini Project Documentation
===============================================================================

Student Name : [YOUR FULL NAME HERE]
Student ID   : [YOUR STUDENT ID HERE]
Project Name : EGYPTORA – Explore the Eternal Civilization
Course       : Multimedia Systems / Web Design & Image Editing Mini Project

-------------------------------------------------------------------------------
1. PROJECT DESCRIPTION
-------------------------------------------------------------------------------
EGYPTORA is a museum-grade digital exhibition showcasing the monuments,
chronological dynasties, sacred architecture, pharaonic treasures, and
photographic enhancement studies of Ancient Egypt. Designed around a luxury
museum palette (Deep Pharaoh Black #171713, Ancient Gold #C6A15B, Royal Gold
#D8B56D, Sandstone Beige #E8D8BD, Warm Ivory #F7F3EA, Desert Brown #72543A,
Dark Surface #202019, and Muted Text #A9A18F), the project demonstrates modern
responsive web design and non-destructive image restoration.

-------------------------------------------------------------------------------
2. TECHNOLOGIES USED
-------------------------------------------------------------------------------
- HTML5 (Semantic markup: header, nav, main, section, article, figure, footer, form)
- CSS3 (External stylesheet, CSS Custom Properties, Flexbox, Media Queries, RTL support)
- TypeScript & React (Interactive bilingual EN/AR SPA powering the live exhibition)
- Standalone HTML5 Multi-Page Templates (pages/about.html, archaeological-sites.html, contact.html)
- ImageMagick CLI (Programmatic pre-visualization of the 5 edited plates in images/edited/)
- Adobe Photoshop CC (Manual workflow documented in photoshop/MANUAL_PSD_GUIDE.txt)

-------------------------------------------------------------------------------
3. HTML5 CONCEPTS DEMONSTRATED
-------------------------------------------------------------------------------
- Semantic structure (<header>, <nav>, <main>, <section>, <article>, <aside>,
  <figure>, <figcaption>, <footer>, <form>)
- Accessible landmarks, ARIA roles (tablist, tabpanel, dialog), and keyboard support
- Unordered lists (<ul>, <li>) for navigation, timelines, and footer links
- Responsive <img> elements with descriptive alt text and fallback handling
- Client-side validated contact form (required fields, email validation, status notice)

-------------------------------------------------------------------------------
4. CSS3 & FLEXBOX TECHNIQUES USED
-------------------------------------------------------------------------------
- CSS Variables (:root) for consistent color, typography, and spacing tokens
- CSS Flexbox for navigation bar, hero alignment, editorial splits, 10-site card
  grid, chronological timeline rail, architecture cards, gallery grid, Before/After
  comparisons, contact layout, and footer columns
- Reusable button (.btn, .btn-gold, .btn-outline-gold) and card systems
- Hover transitions (transform & opacity) with prefers-reduced-motion support
- Responsive breakpoints (1100px, 960px, 820px, 680px) preventing overflow

-------------------------------------------------------------------------------
5. PHOTOSHOP TECHNIQUES & HONEST DELIVERABLE STATUS
-------------------------------------------------------------------------------
Completed in this workspace:
- Five original archaeological images preserved in images/original/
- Five processed edited images saved in images/edited/ demonstrating:
  1) Brightness, Contrast & Unsharp Mask Sharpening (Great Pyramids)
  2) Levels Color Correction & Lighting Enhancement (Karnak Temple)
  3) Architectural Cropping & Composition Enhancement (Abu Simbel)
  4) Subject Isolation & Background Suppression (Royal Pharaoh Statue)
  5) Twilight Color Grading & Contrast Depth (Luxor Temple)
- Interactive Before & After Split Slider + Side-by-Side Comparison Section

Requires manual execution in Adobe Photoshop desktop software:
- Exporting layered .psd source files: photoshop/image1.psd through image5.psd
  (See photoshop/MANUAL_PSD_GUIDE.txt for exact layer-by-layer instructions.)

-------------------------------------------------------------------------------
6. PROJECT FOLDER STRUCTURE
-------------------------------------------------------------------------------
EGYPTORA/
├── index.html                        (Main Vite exhibition entry)
├── metadata.json                     (Application metadata)
├── README.txt                        (Project documentation & student details)
├── css/
│   └── style.css                     (External CSS entry)
├── pages/
│   ├── about.html                    (Standalone semantic About page)
│   ├── archaeological-sites.html     (Standalone semantic Sites page)
│   └── contact.html                  (Standalone semantic Contact page)
├── images/
│   ├── original/                     (5 original unedited photographs)
│   └── edited/                       (5 processed edited photographs)
├── photoshop/
│   └── MANUAL_PSD_GUIDE.txt          (Instructions to create image1.psd–image5.psd)
└── src/
    ├── App.tsx                       (Main application layout & EN/AR state)
    ├── data/
    │   ├── egyptoraData.ts           (Verified English historical & visual dataset)
    │   └── egyptoraDataAr.ts         (Arabic localization dataset & UI dictionary)
    ├── styles/egyptora.css           (Pure CSS3, Flexbox & RTL design system)
    ├── components/                   (Modular exhibition sections)
    └── assets/images/                (Bundled exhibition & comparison imagery)
