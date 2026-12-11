// Markup in the original that can never be seen: hidden by CSS at every breakpoint and not
// revealed by any interaction. It is not part of the page's content, so the rebuild omits it
// and the content test strips it from the baseline. Every entry needs a reason.
export const DEAD_CONTENT = {
  '/werken-bij': [
    // Finsweet slider shell + CMS feed; the section is display:none at all widths and the
    // Finsweet script that would fill it is never loaded
    'section.slider-section',
    // "Over ons" video pop-up: has a close interaction but nothing on this page opens it
    'body > .pop-up',
  ],
  '/over-ons': [
    // a second copy of the main nav inside the page tag, fixed at exactly the same position
    '.page-tag .navbar_wrapper',
    // empty three-column CMS blocks and a video teaser, all .hide at every width
    '.flexbox-content_parent.hide',
    '.video-cta.hide',
    // video pop-up: its only trigger is the hidden .video-cta above
    'body > .pop-up',
  ],
  '/netwerk': [
    // Finsweet cmsload injects page 2's "Previous" link with display:none
    '.w-pagination-previous',
  ],
};
