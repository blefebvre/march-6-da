/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: WKND Trendsetters cleanup.
 * Removes non-authorable content from the page.
 * Selectors from captured DOM (migration-work/cleaned.html).
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Remove skip-link (accessibility link not authored)
    // Found in captured HTML: <a href="#main-content" class="skip-link">
    WebImporter.DOMUtils.remove(element, ['.skip-link']);
  }

  if (hookName === TransformHook.afterTransform) {
    // Remove non-authorable site chrome
    // Found in captured HTML: <div class="navbar">
    WebImporter.DOMUtils.remove(element, ['.navbar']);

    // Found in captured HTML: <footer class="footer inverse-footer">
    WebImporter.DOMUtils.remove(element, ['footer.footer']);

    // Remove leftover elements
    WebImporter.DOMUtils.remove(element, ['noscript', 'link']);
  }
}
