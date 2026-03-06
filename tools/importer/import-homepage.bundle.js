var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/hero-banner.js
  function parse(element, { document: document2 }) {
    const heading = element.querySelector("h1, h2, .h1-heading");
    const description = element.querySelector("p.subheading, p");
    const ctaLinks = Array.from(element.querySelectorAll(".button-group a.button, a.button"));
    const images = Array.from(element.querySelectorAll("img.cover-image"));
    const cells = [];
    if (images.length > 0) {
      cells.push(images);
    }
    const contentCell = [];
    if (heading) contentCell.push(heading);
    if (description) contentCell.push(description);
    contentCell.push(...ctaLinks);
    cells.push(contentCell);
    const block = WebImporter.Blocks.createBlock(document2, { name: "hero-banner", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-featured.js
  function parse2(element, { document: document2 }) {
    const gridChildren = element.querySelectorAll(":scope > div");
    const imageCol = gridChildren[0];
    const image = imageCol ? imageCol.querySelector("img.cover-image, img") : null;
    const textCol = gridChildren[1];
    const col2Content = [];
    if (textCol) {
      const breadcrumbs = textCol.querySelector(".breadcrumbs");
      if (breadcrumbs) {
        const breadcrumbLinks = Array.from(breadcrumbs.querySelectorAll("a"));
        const breadcrumbP = document2.createElement("p");
        breadcrumbLinks.forEach((link, i) => {
          if (i > 0) breadcrumbP.append(" > ");
          breadcrumbP.append(link);
        });
        col2Content.push(breadcrumbP);
      }
      const heading = textCol.querySelector("h2, .h2-heading");
      if (heading) col2Content.push(heading);
      const authorName = textCol.querySelector(".utility-text-black");
      const authorLabel = textCol.querySelector(".utility-text-secondary");
      if (authorLabel && authorName) {
        const authorP = document2.createElement("p");
        authorP.textContent = `${authorLabel.textContent} ${authorName.textContent}`;
        col2Content.push(authorP);
      }
      const dateSpans = textCol.querySelectorAll(".utility-margin-top-0-5rem .paragraph-sm");
      if (dateSpans.length > 0) {
        const dateP = document2.createElement("p");
        dateP.textContent = Array.from(dateSpans).map((s) => s.textContent).join(" ");
        col2Content.push(dateP);
      }
    }
    const cells = [];
    cells.push([image || "", col2Content.length > 0 ? col2Content : ""]);
    const block = WebImporter.Blocks.createBlock(document2, { name: "columns-featured", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-gallery.js
  function parse3(element, { document: document2 }) {
    const imageContainers = element.querySelectorAll(":scope > div");
    const cells = [];
    imageContainers.forEach((container) => {
      const img = container.querySelector("img.cover-image, img");
      if (img) {
        cells.push([img]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document2, { name: "cards-gallery", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/tabs-testimonial.js
  function parse4(element, { document: document2 }) {
    const tabPanes = Array.from(element.querySelectorAll(".tab-pane"));
    const tabButtons = Array.from(element.querySelectorAll(".tab-menu-link, button.tab-menu-link"));
    const cells = [];
    tabPanes.forEach((pane, i) => {
      let label = "";
      if (tabButtons[i]) {
        const nameEl = tabButtons[i].querySelector("strong");
        label = nameEl ? nameEl.textContent.trim() : `Tab ${i + 1}`;
      }
      const contentElements = [];
      const personImg = pane.querySelector("img.cover-image, img");
      if (personImg) contentElements.push(personImg);
      const nameStrong = pane.querySelector(".paragraph-xl strong");
      if (nameStrong) {
        const nameP = document2.createElement("p");
        const strong = document2.createElement("strong");
        strong.textContent = nameStrong.textContent.trim();
        nameP.append(strong);
        contentElements.push(nameP);
      }
      const nameContainer = pane.querySelector(".paragraph-xl.utility-margin-bottom-0");
      if (nameContainer && nameContainer.parentElement) {
        const roleDiv = nameContainer.parentElement.querySelector(":scope > div:not(.paragraph-xl)");
        if (roleDiv && roleDiv.textContent.trim()) {
          const roleP = document2.createElement("p");
          roleP.textContent = roleDiv.textContent.trim();
          contentElements.push(roleP);
        }
      }
      const quote = pane.querySelector("p.paragraph-xl");
      if (quote) contentElements.push(quote);
      cells.push([label, contentElements]);
    });
    const block = WebImporter.Blocks.createBlock(document2, { name: "tabs-testimonial", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-article.js
  function parse5(element, { document: document2 }) {
    if (!element.parentElement) {
      const block2 = WebImporter.Blocks.createBlock(document2, { name: "cards-article", cells: [] });
      element.replaceWith(block2);
      return;
    }
    const parent = element.closest(".grid-layout") || element.parentElement;
    const allCards = Array.from(parent.querySelectorAll(".article-card.card-link"));
    if (allCards.length > 0 && allCards[0] !== element) {
      const block2 = WebImporter.Blocks.createBlock(document2, { name: "cards-article", cells: [] });
      element.replaceWith(block2);
      return;
    }
    const cells = [];
    allCards.forEach((card) => {
      const image = card.querySelector(".article-card-image img, img.cover-image, img");
      const contentCell = [];
      const tag = card.querySelector(".tag");
      if (tag) contentCell.push(tag);
      const date = card.querySelector(".article-card-meta .paragraph-sm");
      if (date) contentCell.push(date);
      const heading = card.querySelector("h3, .h4-heading");
      if (heading) contentCell.push(heading);
      if (card.href) {
        const link = document2.createElement("a");
        link.href = card.href;
        link.textContent = heading ? heading.textContent : card.href;
        contentCell.push(link);
      }
      cells.push(image ? [image, contentCell] : [contentCell]);
    });
    allCards.forEach((card, i) => {
      if (i > 0) card.remove();
    });
    const block = WebImporter.Blocks.createBlock(document2, { name: "cards-article", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-faq.js
  function parse6(element, { document: document2 }) {
    const faqItems = Array.from(element.querySelectorAll("details.faq-item, .faq-item"));
    const cells = [];
    faqItems.forEach((item) => {
      const questionSpan = item.querySelector("summary span, summary .faq-question span, summary");
      const questionText = questionSpan ? questionSpan.textContent.trim() : "";
      const answerDiv = item.querySelector(".faq-answer");
      const answerContent = [];
      if (answerDiv) {
        const paragraphs = answerDiv.querySelectorAll("p");
        paragraphs.forEach((p) => answerContent.push(p));
        if (answerContent.length === 0 && answerDiv.textContent.trim()) {
          const p = document2.createElement("p");
          p.textContent = answerDiv.textContent.trim();
          answerContent.push(p);
        }
      }
      if (questionText) {
        cells.push([questionText, answerContent.length > 0 ? answerContent : ""]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document2, { name: "accordion-faq", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-cta.js
  function parse7(element, { document: document2 }) {
    const bgImage = element.querySelector("img.cover-image, img");
    const cardBody = element.querySelector(".card-body, .utility-text-on-overlay");
    const heading = cardBody ? cardBody.querySelector("h2, h1, .h1-heading") : null;
    const description = cardBody ? cardBody.querySelector("p.subheading, p") : null;
    const ctaLinks = cardBody ? Array.from(cardBody.querySelectorAll(".button-group a.button, a.button")) : [];
    const cells = [];
    if (bgImage) {
      cells.push([bgImage]);
    }
    const contentCell = [];
    if (heading) contentCell.push(heading);
    if (description) contentCell.push(description);
    contentCell.push(...ctaLinks);
    cells.push(contentCell);
    const block = WebImporter.Blocks.createBlock(document2, { name: "hero-cta", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/wknd-trendsetters-cleanup.js
  var TransformHook = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
      WebImporter.DOMUtils.remove(element, [".skip-link"]);
    }
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, [".navbar"]);
      WebImporter.DOMUtils.remove(element, ["footer.footer"]);
      WebImporter.DOMUtils.remove(element, ["noscript", "link"]);
    }
  }

  // tools/importer/transformers/wknd-trendsetters-sections.js
  var TransformHook2 = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === TransformHook2.afterTransform) {
      const sections = payload && payload.template && payload.template.sections;
      if (!sections || sections.length < 2) return;
      const main = element.querySelector("main") || element;
      const allSectionEls = [];
      const header = main.querySelector(":scope > header.section");
      if (header) allSectionEls.push(header);
      const mainSections = main.querySelectorAll(":scope > section.section");
      mainSections.forEach((s) => allSectionEls.push(s));
      const count = Math.min(sections.length, allSectionEls.length);
      for (let i = count - 1; i >= 0; i--) {
        const section = sections[i];
        const sectionEl = allSectionEls[i];
        if (!sectionEl) continue;
        if (section.style) {
          const sectionMetadata = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          sectionEl.append(sectionMetadata);
        }
        if (i > 0) {
          const hr = document.createElement("hr");
          sectionEl.before(hr);
        }
      }
    }
  }

  // tools/importer/import-homepage.js
  var PAGE_TEMPLATE = {
    name: "homepage",
    urls: [
      "https://www.wknd-trendsetters.site/"
    ],
    description: "Homepage template for WKND Trendsetters site",
    blocks: [
      {
        name: "hero-banner",
        instances: ["header.section.secondary-section"]
      },
      {
        name: "columns-featured",
        instances: [".grid-layout.tablet-1-column.grid-gap-lg"]
      },
      {
        name: "cards-gallery",
        instances: [".grid-layout.desktop-4-column.tablet-2-column-1.mobile-portrait-1-column.grid-gap-sm"]
      },
      {
        name: "tabs-testimonial",
        instances: [".tabs-wrapper"]
      },
      {
        name: "cards-article",
        instances: [".article-card.card-link"]
      },
      {
        name: "accordion-faq",
        instances: [".faq-list"]
      },
      {
        name: "hero-cta",
        instances: ["section.section.inverse-section .utility-position-relative"]
      }
    ],
    sections: [
      {
        id: "section-1",
        name: "Hero",
        selector: "header.section.secondary-section",
        style: null,
        blocks: ["hero-banner"],
        defaultContent: []
      },
      {
        id: "section-2",
        name: "Featured Story",
        selector: "main > section.section:nth-of-type(1)",
        style: null,
        blocks: ["columns-featured"],
        defaultContent: []
      },
      {
        id: "section-3",
        name: "Photo Gallery",
        selector: "main > section.section.secondary-section:nth-of-type(1)",
        style: "secondary",
        blocks: ["cards-gallery"],
        defaultContent: [".utility-text-align-center h2", ".utility-text-align-center .paragraph-lg"]
      },
      {
        id: "section-4",
        name: "Testimonials",
        selector: "main > section.section:has(.tabs-wrapper)",
        style: null,
        blocks: ["tabs-testimonial"],
        defaultContent: []
      },
      {
        id: "section-5",
        name: "Latest Articles",
        selector: "main > section.section.secondary-section:nth-of-type(2)",
        style: "secondary",
        blocks: ["cards-article"],
        defaultContent: [".utility-text-align-center h2", ".utility-text-align-center .paragraph-lg"]
      },
      {
        id: "section-6",
        name: "FAQ",
        selector: "main > section.section:has(.faq-list)",
        style: null,
        blocks: ["accordion-faq"],
        defaultContent: ["h2.h2-heading", "p.subheading"]
      },
      {
        id: "section-7",
        name: "CTA Banner",
        selector: "section.section.inverse-section",
        style: null,
        blocks: ["hero-cta"],
        defaultContent: []
      }
    ]
  };
  var parsers = {
    "hero-banner": parse,
    "columns-featured": parse2,
    "cards-gallery": parse3,
    "tabs-testimonial": parse4,
    "cards-article": parse5,
    "accordion-faq": parse6,
    "hero-cta": parse7
  };
  var transformers = [
    transform,
    ...PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [transform2] : []
  ];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document2, template) {
    const pageBlocks = [];
    template.blocks.forEach((blockDef) => {
      blockDef.instances.forEach((selector) => {
        const elements = document2.querySelectorAll(selector);
        if (elements.length === 0) {
          console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
        }
        elements.forEach((element) => {
          pageBlocks.push({
            name: blockDef.name,
            selector,
            element,
            section: blockDef.section || null
          });
        });
      });
    });
    console.log(`Found ${pageBlocks.length} block instances on page`);
    return pageBlocks;
  }
  var import_homepage_default = {
    transform: (payload) => {
      const { document: document2, url, html, params } = payload;
      const main = document2.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document2, PAGE_TEMPLATE);
      pageBlocks.forEach((block) => {
        const parser = parsers[block.name];
        if (parser) {
          try {
            parser(block.element, { document: document2, url, params });
          } catch (e) {
            console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
          }
        } else {
          console.warn(`No parser found for block: ${block.name}`);
        }
      });
      executeTransformers("afterTransform", main, payload);
      const hr = document2.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document2);
      WebImporter.rules.transformBackgroundImages(main, document2);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "")
      );
      return [{
        element: main,
        path: path || "/index",
        report: {
          title: document2.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
