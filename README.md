# Dr. D. Y. Patil ACS Junior College: website

**Live site: [dyp-acs-junior-college.netlify.app](https://dyp-acs-junior-college.netlify.app)**

A responsive, accessible website for **Dr. D. Y. Patil Arts, Commerce and Science Junior College, Akurdi, Pune**, built for **Programmers' Arena 2026** with plain HTML, CSS and JavaScript. It uses no frameworks or libraries and works offline.

> This is a student project for a college web-design competition. It is **not** the college's official website. For official information, visit [dypacsjuniorcollege.ac.in](https://www.dypacsjuniorcollege.ac.in/).

## Features

| Feature | What it does |
| --- | --- |
| Admission Assistant | A chat helper that guides students through eligibility, stream choice, documents and applying. It understands typed questions (with spelling-mistake tolerance) and answers only from the college's admission information. It has read-aloud and an auto read-aloud switch, and works offline. |
| Stream quiz | Five questions that suggest Arts, Commerce or Science. It also runs inside the assistant. |
| Subject combination builder | Pick a stream and choose subjects under the real rules (for example, Commerce "any 4"). Only valid combinations are possible. |
| Virtual campus tour | Six stops with real photos, a marker on the main gate, thumbnails, keyboard controls and an auto tour. |
| Events and gallery | Filterable event cards, a photo gallery with a full-screen viewer (keyboard and swipe), and an exhibition slideshow. |
| Enquiry form | Validates name, 10-digit mobile number and stream. It's a demo, so nothing is sent. |
| Dark mode | Follows the device setting, with a manual switch that is remembered. |

## Design and accessibility

- **Design tokens:** colours, spacing, radius and motion are CSS variables in `css/style.css`. The palette is college maroon with a teal accent, and the type is Outfit with Inter.
- **Contrast:** every text colour meets WCAG AA in light and dark mode.
- **Keyboard and screen readers:** a skip link, visible focus rings, labelled controls and live regions.
- **Reduced motion:** every animation turns off for visitors who prefer reduced motion.
- **Responsive:** works from 360px phones to large desktops, with 44px touch targets.

## Project structure

```
index.html      page structure and content
css/style.css   design tokens and all styles, in page order
js/script.js    all behaviour; content data (events, gallery, subjects, assistant answers) is kept in arrays
images/         photos used on the site
```

## Run it

Visit the live site at **https://dyp-acs-junior-college.netlify.app**, or download this repository and open `index.html` in any modern browser.

## Content and credits

- **Information:** facts, subjects, achievements and admission details are taken from the college's official website.
- **Photos:** photos belong to the college and the people pictured. They are used here only for this student project.
- **Yoga Day picture:** an original illustration made for this project.
