/**
 * SHAKED ALON ACCESSIBILITY WIDGET
 * Version: 1.0.0
 * Date: 2026-03-15
 * Author: SHAKED ALON DESIGN
 * Purpose: Complete accessibility solution for shakedalon.com
 *
 * Architecture:
 * - Single IIFE injecting all DOM, CSS, and JS
 * - All widget DOM lives in #sa11y-widget-root
 * - Site effects applied only through <style> elements (no inline styles)
 * - Each feature has its own <style id="sa11y-fx-{name}">
 * - Reset clears all style elements, restoring 100% original state
 * - Selector :not(#sa11y-widget-root):not(#sa11y-widget-root *) excludes widget from effects
 */

(function() {
  'use strict';

  // ============================================================================
  // CONSTANTS
  // ============================================================================

  const WIDGET_ROOT_ID = 'sa11y-widget-root';
  const PANEL_ID = 'sa11y-panel';
  const TRIGGER_ID = 'sa11y-trigger';
  const STATE_KEY = 'sa11y-state';
  const SELECTORS = {
    exclude: ':not(#sa11y-widget-root):not(#sa11y-widget-root *)'
  };

  const COLORS = {
    primary: '#1565c0',
    white: '#fff',
    dark: '#222',
    lightGray: '#999',
    mediumGray: '#555'
  };

  const BREAKPOINT_MOBILE = 600;

  // ============================================================================
  // STATE MANAGEMENT
  // ============================================================================

  const state = {
    panelOpen: false,
    animationsStopped: false,
    keyboardNavigation: false,
    ttsActive: false,
    ttsLang: 'he',
    monochromeEnabled: false,
    highContrastEnabled: false,
    blackYellowEnabled: false,
    sepiaEnabled: false,
    invertEnabled: false,
    hideImagesEnabled: false,
    highlightLinksEnabled: false,
    highlightHeadingsEnabled: false,
    readableFontEnabled: false,
    readingGuideEnabled: false,
    altTextEnabled: false,
    fontSizePercent: 100,
    lineHeightPercent: 100,
    letterSpacingPx: 0,
    wordSpacingPx: 0,
    cursorType: null, // 'large-black' or 'large-white'
    statementOpen: false,
    statementLang: 'he'
  };

  // ============================================================================
  // UTILITY FUNCTIONS
  // ============================================================================

  function saveState() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Could not save accessibility state:', e);
    }
  }

  function loadState() {
    try {
      const stored = localStorage.getItem(STATE_KEY);
      if (stored) {
        Object.assign(state, JSON.parse(stored));
      }
    } catch (e) {
      console.warn('Could not load accessibility state:', e);
    }
  }

  function getStyleElement(name) {
    return document.getElementById(`sa11y-fx-${name}`);
  }

  function createOrUpdateStyle(name, css) {
    let style = getStyleElement(name);
    if (!style) {
      style = document.createElement('style');
      style.id = `sa11y-fx-${name}`;
      document.head.appendChild(style);
    }
    style.textContent = css;
    return style;
  }

  function clearStyle(name) {
    const style = getStyleElement(name);
    if (style) {
      style.textContent = '';
    }
  }

  function isMobile() {
    return window.innerWidth <= BREAKPOINT_MOBILE;
  }

  function isTouch() {
    return window.matchMedia('(hover: none)').matches;
  }

  // ============================================================================
  // ACCESSIBILITY STATEMENT DATA
  // ============================================================================

  const statements = {
    he: {
      title: 'הצהרת נגישות',
      lastUpdate: 'עדכון אחרון: מרץ 2026',
      commitment: {
        title: 'המחויבות שלנו',
        text: 'SHAKED ALON DESIGN מחויבת להבטחת נגישות דיגיטלית למשתמשים עם מוגבלויות שונות. אנו עובדים בהתאם לתקן ת"י 5568 וחוק שוויון זכויות לאנשים עם מוגבלות, התשנ"ח-1998 (תיקון מס\' 18).'
      },
      accessibility: {
        title: 'רמת ההנגשה שלנו',
        text: 'אתר זה עומד בדרישות WCAG 2.0 ברמה AA, וכן בתקן הישראלי 5568 להנגשה דיגיטלית.'
      },
      features: {
        title: 'התאמות זמינות',
        intro: 'הווידג\'ט שלנו מספק את התאמות הבאות:',
        widget: [
          'עצירת אנימציות ווידאו',
          'הדגשת מסגרות ממוקדות לניווט מקלדת',
          'קריאה בקול באופן ממוצא (Hebrew/English)',
          'מסנני תצוגה: שחור-לבן, ניגודיות גבוהה, שחור-צהוב, סיפיה, הפוך צבעים',
          'הסתרת תמונות',
          'הדגשת קישורים',
          'הדגשת כותרות',
          'משפחת גופנים קרילה',
          'מדריך קריאה (סרגל אופקי)',
          'תצוגת טקסט חלופי (alt text)',
          'בקרת גודל גופנים (80%-200%)'
        ],
        site: [
          'עיצוב דספונסיבי',
          'טקסט בקונטרסט גבוה',
          'ניווט בעזרת מקלדת',
          'תיאור alt לתמונות',
          'כותרות מובנות (Headings)',
          'רשימות מובנות',
          'טופס עם תיוג ברור'
        ]
      },
      limitations: {
        title: 'מגבלות ידועות',
        text: 'אנו מודעים לקיומן של המגבלות הבאות: תמונות מסוימות ללא תיאור חלופי מפורש, תוכן משלישי עשוי שלא להיות נגיש במלואו, קבצי PDF מסוימים עשויים שלא להיות מוגנים דיגיטלית.
          אנחנו מחויבים להפוך את אתרינו לנגיש לכלל האנשים, בעלי יכולות ובעלי מוגבלויות. באתר זה תוכלו למצוא את הטכנולוגיה המתאימה לצרכים שלכם. אתר זה הינו אתר שמיש לכלל האוכלוסייה ברובו ובהשתדלות מקסימאלית. ייתכן ותמצאו אלמנטים שאינם מונגשים כי טרם הונגשו או שלא נמצאה טכנולוגיה מתאימה ולצד זה אנו מבטיחים כי מתבצעים מרב המאמצים לשפר ולהנגיש ברמה הגבוהה ביותר ובלי פשרות. במידה ונתקלתם בקושי בגלישה באתר וצפייה בתוכנו אנו מתנצלים ונשמח מאוד כי תפנו את תשומת ליבנו לכך . '
      },
      contact: {
        title: 'אתר רכז/ת הנגישות שלנו',
        text: 'לשאלות או הצעות בנוגע לנגישות:',
        name: 'שקד אלון',
        email: 'shaked.alon@gmail.com',
        phone: '050-3480865',
        website: 'www.shakedalon.com'
      },
      legal: {
        title: 'מסגרת משפטית',
        items: [
          'חוק שוויון זכויות לאנשים עם מוגבלות, התשנ"ח-1998',
          'תיקון מס\' 18 לחוק שוויון זכויות לאנשים עם מוגבלות',
          'תקנות נגישות מידע דיגיטלי, התש"עג-2013',
          'תקן ישראלי 5568 - דרישות נגישות לתוכן ווב',
          'Web Content Accessibility Guidelines (WCAG) 2.0 - Level AA'
        ]
      }
    },
    en: {
      title: 'Accessibility Statement',
      lastUpdate: 'Last Updated: March 2026',
      commitment: {
        title: 'Our Commitment',
        text: 'SHAKED ALON DESIGN is committed to ensuring digital accessibility for users with disabilities. We comply with Standard IS 5568 and the Equality Rights Law for Persons with Disabilities, 1998 (Amendment No. 18).'
      },
      accessibility: {
        title: 'Our Accessibility Level',
        text: 'This website meets WCAG 2.0 Level AA standards and Israeli Standard 5568 for digital accessibility.'
      },
      features: {
        title: 'Available Accommodations',
        intro: 'Our widget provides the following adjustments:',
        widget: [
          'Stop animations and videos',
          'Highlight focus outlines for keyboard navigation',
          'Text-to-speech (Hebrew/English auto-detection)',
          'Display filters: grayscale, high contrast, black-yellow, sepia, invert colors',
          'Hide images',
          'Highlight links',
          'Highlight headings',
          'Readable font (Arial)',
          'Reading guide (horizontal bar)',
          'Display alt text',
          'Font size control (80%-200%)'
        ],
        site: [
          'Responsive design',
          'High contrast text',
          'Keyboard navigation',
          'Alt text for images',
          'Structured headings',
          'Structured lists',
          'Properly labeled forms'
        ]
      },
      limitations: {
        title: 'Known Limitations',
        text: 'We are aware of the following limitations: some images may lack explicit alt text, third-party content may not be fully accessible, some PDF files may not be digitally protected.'
      },
      contact: {
        title: 'Contact Our Accessibility Coordinator',
        text: 'For questions or suggestions regarding accessibility:',
        name: 'Shaked Alon',
        email: 'shaked.alon@gmail.com',
        phone: '050-3480865',
        website: 'www.shakedalon.com'
      },
      legal: {
        title: 'Legal Framework',
        items: [
          'Equality Rights Law for Persons with Disabilities, 1998',
          'Amendment No. 18 to the Equality Rights Law for Persons with Disabilities',
          'Regulations on Digital Information Accessibility, 2013',
          'Israeli Standard 5568 - Web Content Accessibility Requirements',
          'Web Content Accessibility Guidelines (WCAG) 2.0 - Level AA'
        ]
      }
    }
  };

  // ============================================================================
  // FEATURE FUNCTIONS
  // ============================================================================

  function toggleAnimationStop(enabled) {
    state.animationsStopped = enabled;
    if (enabled) {
      const css = `
        ${SELECTORS.exclude} {
          animation: none !important;
          animation-play-state: paused !important;
        }
        ${SELECTORS.exclude} video {
          animation: none !important;
          animation-play-state: paused !important;
        }
      `;
      createOrUpdateStyle('animations', css);
    } else {
      clearStyle('animations');
    }
    saveState();
  }

  function toggleKeyboardNavigation(enabled) {
    state.keyboardNavigation = enabled;
    if (enabled) {
      const css = `
        ${SELECTORS.exclude}:focus {
          outline: 3px solid ${COLORS.primary} !important;
          outline-offset: 2px !important;
        }
        ${SELECTORS.exclude}:focus-visible {
          outline: 3px solid ${COLORS.primary} !important;
          outline-offset: 2px !important;
        }
      `;
      createOrUpdateStyle('keyboard', css);
    } else {
      clearStyle('keyboard');
    }
    saveState();
  }

  function toggleTTS(enabled) {
    state.ttsActive = enabled;
    if (enabled) {
      enableTextSelection();
    } else {
      disableTextSelection();
    }
    updateTTSButton();
    saveState();
  }

  function enableTextSelection() {
    const css = `
      ${SELECTORS.exclude} {
        user-select: text !important;
        -webkit-user-select: text !important;
        -moz-user-select: text !important;
      }
    `;
    createOrUpdateStyle('text-selection', css);
  }

  function disableTextSelection() {
    clearStyle('text-selection');
  }

  function toggleFilter(filterName, enabled, newState) {
    clearStyle('monochrome');
    clearStyle('highcontrast');
    clearStyle('blackyellow');
    clearStyle('sepia');
    clearStyle('invert');

    state.monochromeEnabled = newState.monochrome || false;
    state.highContrastEnabled = newState.highcontrast || false;
    state.blackYellowEnabled = newState.blackyellow || false;
    state.sepiaEnabled = newState.sepia || false;
    state.invertEnabled = newState.invert || false;

    if (enabled) {
      let css;
      switch (filterName) {
        case 'monochrome':
          css = `
            html body {
              filter: grayscale(100%) !important;
            }
            #sa11y-widget-root, #sa11y-widget-root * {
              filter: none !important;
            }
          `;
          break;
        case 'highcontrast':
          css = `
            html body {
              filter: contrast(1.2) !important;
            }
            #sa11y-widget-root, #sa11y-widget-root * {
              filter: none !important;
            }
          `;
          break;
        case 'blackyellow':
          css = `
            html body {
              background: #000 !important;
              color: #ff0 !important;
            }
            body *:not(#sa11y-widget-root):not(#sa11y-widget-root *) {
              background: #000 !important;
              color: #ff0 !important;
              border-color: #ff0 !important;
            }
          `;
          break;
        case 'sepia':
          css = `
            html body {
              filter: sepia(100%) !important;
            }
            #sa11y-widget-root, #sa11y-widget-root * {
              filter: none !important;
            }
          `;
          break;
        case 'invert':
          css = `
            html body {
              filter: invert(1) !important;
            }
            #sa11y-widget-root, #sa11y-widget-root * {
              filter: none !important;
            }
          `;
          break;
      }
      if (css) {
        createOrUpdateStyle(filterName, css);
      }
    }
    saveState();
    updateFilterButtons();
  }

  function toggleHideImages(enabled) {
    state.hideImagesEnabled = enabled;
    if (enabled) {
      const css = `
        ${SELECTORS.exclude}:is(img, picture, [role="img"]) {
          display: none !important;
        }
      `;
      createOrUpdateStyle('hide-images', css);
    } else {
      clearStyle('hide-images');
    }
    saveState();
  }

  function toggleHighlightLinks(enabled) {
    state.highlightLinksEnabled = enabled;
    if (enabled) {
      const css = `
        ${SELECTORS.exclude}a {
          outline: 2px solid ${COLORS.primary} !important;
          outline-offset: 1px !important;
          background-color: rgba(21, 101, 192, 0.1) !important;
        }
      `;
      createOrUpdateStyle('highlight-links', css);
    } else {
      clearStyle('highlight-links');
    }
    saveState();
  }

  function toggleHighlightHeadings(enabled) {
    state.highlightHeadingsEnabled = enabled;
    if (enabled) {
      const css = `
        ${SELECTORS.exclude}:is(h1, h2, h3, h4, h5, h6) {
          outline: 2px solid ${COLORS.primary} !important;
          outline-offset: 2px !important;
          background-color: rgba(21, 101, 192, 0.1) !important;
        }
      `;
      createOrUpdateStyle('highlight-headings', css);
    } else {
      clearStyle('highlight-headings');
    }
    saveState();
  }

  function toggleReadableFont(enabled) {
    state.readableFontEnabled = enabled;
    if (enabled) {
      const css = `
        ${SELECTORS.exclude} {
          font-family: Arial, sans-serif !important;
        }
      `;
      createOrUpdateStyle('readable-font', css);
    } else {
      clearStyle('readable-font');
    }
    saveState();
  }

  function toggleReadingGuide(enabled) {
    state.readingGuideEnabled = enabled;
    if (enabled && !isTouch()) {
      const css = `
        #sa11y-reading-guide {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background-color: ${COLORS.primary};
          pointer-events: none;
          z-index: 999999;
          display: block;
        }
      `;
      createOrUpdateStyle('reading-guide', css);
      if (!document.getElementById('sa11y-reading-guide')) {
        const guide = document.createElement('div');
        guide.id = 'sa11y-reading-guide';
        const root = document.getElementById(WIDGET_ROOT_ID);
        if (root) root.appendChild(guide);
      }
      window.addEventListener('mousemove', updateReadingGuide);
    } else {
      clearStyle('reading-guide');
      const guide = document.getElementById('sa11y-reading-guide');
      if (guide) guide.remove();
      window.removeEventListener('mousemove', updateReadingGuide);
    }
    saveState();
  }

  function updateReadingGuide(e) {
    const guide = document.getElementById('sa11y-reading-guide');
    if (guide) {
      guide.style.top = e.clientY + 'px';
    }
  }

  function toggleAltText(enabled) {
    state.altTextEnabled = enabled;
    if (enabled) {
      displayAltTexts();
    } else {
      clearAltTexts();
    }
    saveState();
  }

  function displayAltTexts() {
    clearAltTexts();
    const images = document.querySelectorAll('img[alt], img[title]');
    images.forEach((img) => {
      const altText = img.getAttribute('alt') || img.getAttribute('title') || '';
      if (altText) {
        const badge = document.createElement('div');
        badge.className = 'sa11y-alt-badge';
        badge.textContent = 'ALT: ' + altText;
        const root = document.getElementById(WIDGET_ROOT_ID);
        if (root) root.appendChild(badge);

        const updatePosition = () => {
          const rect = img.getBoundingClientRect();
          badge.style.position = 'fixed';
          badge.style.top = rect.top + 'px';
          badge.style.left = rect.left + 'px';
          badge.style.maxWidth = rect.width + 'px';
        };

        updatePosition();
        window.addEventListener('scroll', updatePosition);
        window.addEventListener('resize', updatePosition);
      }
    });
  }

  function clearAltTexts() {
    const badges = document.querySelectorAll('.sa11y-alt-badge');
    badges.forEach(badge => badge.remove());
  }

  function setFontSize(percent) {
    state.fontSizePercent = percent;
    if (percent !== 100) {
      const scale = percent / 100;
      const css = `
        body :not(#sa11y-widget-root):not(#sa11y-widget-root *) {
          font-size: calc(1em * ${scale}) !important;
        }
      `;
      createOrUpdateStyle('fontsize', css);
    } else {
      clearStyle('fontsize');
    }
    saveState();
  }

  function setLineHeight(percent) {
    state.lineHeightPercent = percent;
    if (percent !== 100) {
      const lineHeightValue = (percent / 100).toFixed(2);
      const css = `
        ${SELECTORS.exclude} {
          line-height: ${lineHeightValue} !important;
        }
      `;
      createOrUpdateStyle('lineheight', css);
    } else {
      clearStyle('lineheight');
    }
    saveState();
  }

  function setLetterSpacing(px) {
    state.letterSpacingPx = px;
    if (px !== 0) {
      const css = `
        ${SELECTORS.exclude} {
          letter-spacing: ${px}px !important;
        }
      `;
      createOrUpdateStyle('letterspacing', css);
    } else {
      clearStyle('letterspacing');
    }
    saveState();
  }

  function setWordSpacing(px) {
    state.wordSpacingPx = px;
    if (px !== 0) {
      const css = `
        ${SELECTORS.exclude} {
          word-spacing: ${px}px !important;
        }
      `;
      createOrUpdateStyle('wordspacing', css);
    } else {
      clearStyle('wordspacing');
    }
    saveState();
  }

  function setCursorType(type) {
    state.cursorType = type;
    clearStyle('cursor-large-black');
    clearStyle('cursor-large-white');

    if (type === 'large-black') {
      const css = `
        ${SELECTORS.exclude} {
          cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="none" stroke="black" stroke-width="2"/><circle cx="16" cy="16" r="2" fill="black"/></svg>') 16 16, auto !important;
        }
      `;
      createOrUpdateStyle('cursor-large-black', css);
    } else if (type === 'large-white') {
      const css = `
        ${SELECTORS.exclude} {
          cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="none" stroke="white" stroke-width="2"/><circle cx="16" cy="16" r="2" fill="white"/></svg>') 16 16, auto !important;
        }
      `;
      createOrUpdateStyle('cursor-large-white', css);
    }
    saveState();
  }

  function resetAll() {
    clearStyle('animations');
    clearStyle('keyboard');
    clearStyle('text-selection');
    clearStyle('monochrome');
    clearStyle('highcontrast');
    clearStyle('blackyellow');
    clearStyle('sepia');
    clearStyle('invert');
    clearStyle('hide-images');
    clearStyle('highlight-links');
    clearStyle('highlight-headings');
    clearStyle('readable-font');
    clearStyle('reading-guide');
    clearStyle('fontsize');
    clearStyle('lineheight');
    clearStyle('letterspacing');
    clearStyle('wordspacing');
    clearStyle('cursor-large-black');
    clearStyle('cursor-large-white');

    const guide = document.getElementById('sa11y-reading-guide');
    if (guide) guide.remove();
    clearAltTexts();

    state.animationsStopped = false;
    state.keyboardNavigation = false;
    state.ttsActive = false;
    state.monochromeEnabled = false;
    state.highContrastEnabled = false;
    state.blackYellowEnabled = false;
    state.sepiaEnabled = false;
    state.invertEnabled = false;
    state.hideImagesEnabled = false;
    state.highlightLinksEnabled = false;
    state.highlightHeadingsEnabled = false;
    state.readableFontEnabled = false;
    state.readingGuideEnabled = false;
    state.altTextEnabled = false;
    state.fontSizePercent = 100;
    state.lineHeightPercent = 100;
    state.letterSpacingPx = 0;
    state.wordSpacingPx = 0;
    state.cursorType = null;

    window.removeEventListener('mousemove', updateReadingGuide);
    disableTextSelection();

    updateAllControls();
    saveState();
  }

  // ============================================================================
  // UI UPDATES
  // ============================================================================

  function updateTTSButton() {
    const btn = document.getElementById('sa11y-tts-btn');
    if (btn) {
      if (state.ttsActive) {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      }
    }
  }

  function updateFilterButtons() {
    const filters = ['monochrome', 'highcontrast', 'blackyellow', 'sepia', 'invert'];
    filters.forEach(f => {
      const btn = document.getElementById(`sa11y-filter-${f}-btn`);
      if (btn) {
        const isActive = state[f + 'Enabled'];
        if (isActive) {
          btn.classList.add('active');
          btn.setAttribute('aria-pressed', 'true');
        } else {
          btn.classList.remove('active');
          btn.setAttribute('aria-pressed', 'false');
        }
      }
    });

    const hideImgBtn = document.getElementById('sa11y-hide-images-btn');
    if (hideImgBtn) {
      if (state.hideImagesEnabled) {
        hideImgBtn.classList.add('active');
        hideImgBtn.setAttribute('aria-pressed', 'true');
      } else {
        hideImgBtn.classList.remove('active');
        hideImgBtn.setAttribute('aria-pressed', 'false');
      }
    }
  }

  function updateAllControls() {
    updateTTSButton();
    updateFilterButtons();

    const animBtn = document.getElementById('sa11y-anim-btn');
    if (animBtn) {
      if (state.animationsStopped) {
        animBtn.classList.add('active');
        animBtn.setAttribute('aria-pressed', 'true');
      } else {
        animBtn.classList.remove('active');
        animBtn.setAttribute('aria-pressed', 'false');
      }
    }

    const keyBtn = document.getElementById('sa11y-key-btn');
    if (keyBtn) {
      if (state.keyboardNavigation) {
        keyBtn.classList.add('active');
        keyBtn.setAttribute('aria-pressed', 'true');
      } else {
        keyBtn.classList.remove('active');
        keyBtn.setAttribute('aria-pressed', 'false');
      }
    }

    const linkBtn = document.getElementById('sa11y-highlight-links-btn');
    if (linkBtn) {
      if (state.highlightLinksEnabled) {
        linkBtn.classList.add('active');
        linkBtn.setAttribute('aria-pressed', 'true');
      } else {
        linkBtn.classList.remove('active');
        linkBtn.setAttribute('aria-pressed', 'false');
      }
    }

    const headingBtn = document.getElementById('sa11y-highlight-headings-btn');
    if (headingBtn) {
      if (state.highlightHeadingsEnabled) {
        headingBtn.classList.add('active');
        headingBtn.setAttribute('aria-pressed', 'true');
      } else {
        headingBtn.classList.remove('active');
        headingBtn.setAttribute('aria-pressed', 'false');
      }
    }

    const fontBtn = document.getElementById('sa11y-readable-font-btn');
    if (fontBtn) {
      if (state.readableFontEnabled) {
        fontBtn.classList.add('active');
        fontBtn.setAttribute('aria-pressed', 'true');
      } else {
        fontBtn.classList.remove('active');
        fontBtn.setAttribute('aria-pressed', 'false');
      }
    }

    const guideBtn = document.getElementById('sa11y-reading-guide-btn');
    if (guideBtn) {
      if (state.readingGuideEnabled) {
        guideBtn.classList.add('active');
        guideBtn.setAttribute('aria-pressed', 'true');
      } else {
        guideBtn.classList.remove('active');
        guideBtn.setAttribute('aria-pressed', 'false');
      }
    }

    const altBtn = document.getElementById('sa11y-alt-text-btn');
    if (altBtn) {
      if (state.altTextEnabled) {
        altBtn.classList.add('active');
        altBtn.setAttribute('aria-pressed', 'true');
      } else {
        altBtn.classList.remove('active');
        altBtn.setAttribute('aria-pressed', 'false');
      }
    }

    const fontSlider = document.getElementById('sa11y-fontsize-slider');
    if (fontSlider) fontSlider.value = state.fontSizePercent;

    const lineSlider = document.getElementById('sa11y-lineheight-slider');
    if (lineSlider) lineSlider.value = state.lineHeightPercent;

    const letterSlider = document.getElementById('sa11y-letterspacing-slider');
    if (letterSlider) letterSlider.value = state.letterSpacingPx;

    const wordSlider = document.getElementById('sa11y-wordspacing-slider');
    if (wordSlider) wordSlider.value = state.wordSpacingPx;

    const cursorBlackBtn = document.getElementById('sa11y-cursor-black-btn');
    const cursorWhiteBtn = document.getElementById('sa11y-cursor-white-btn');
    if (cursorBlackBtn) {
      if (state.cursorType === 'large-black') {
        cursorBlackBtn.classList.add('active');
        cursorBlackBtn.setAttribute('aria-pressed', 'true');
      } else {
        cursorBlackBtn.classList.remove('active');
        cursorBlackBtn.setAttribute('aria-pressed', 'false');
      }
    }
    if (cursorWhiteBtn) {
      if (state.cursorType === 'large-white') {
        cursorWhiteBtn.classList.add('active');
        cursorWhiteBtn.setAttribute('aria-pressed', 'true');
      } else {
        cursorWhiteBtn.classList.remove('active');
        cursorWhiteBtn.setAttribute('aria-pressed', 'false');
      }
    }

    const fontValue = document.getElementById('sa11y-fontsize-value');
    if (fontValue) fontValue.textContent = state.fontSizePercent + '%';

    const lineValue = document.getElementById('sa11y-lineheight-value');
    if (lineValue) lineValue.textContent = state.lineHeightPercent + '%';

    const letterValue = document.getElementById('sa11y-letterspacing-value');
    if (letterValue) letterValue.textContent = state.letterSpacingPx + 'px';

    const wordValue = document.getElementById('sa11y-wordspacing-value');
    if (wordValue) wordValue.textContent = state.wordSpacingPx + 'px';
  }

  function speakText(text, lang) {
    if (!window.speechSynthesis) {
      alert('Text-to-speech not supported in this browser.');
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'he' ? 'he-IL' : 'en-US';
    utterance.rate = 1;
    utterance.pitch = 1;

    try {
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('Could not speak text:', e);
    }
  }

  function getSelectedText() {
    return window.getSelection().toString();
  }

  // ============================================================================
  // STATEMENT RENDERING
  // ============================================================================

  function renderStatement(lang) {
    state.statementLang = lang;
    const stmt = statements[lang];
    const isRTL = lang === 'he';

    let html = `
      <div class="sa11y-statement-header">
        <button id="sa11y-close-statement" class="sa11y-close-btn" aria-label="${lang === 'he' ? 'סגור' : 'Close'}">×</button>
        <div class="sa11y-statement-lang-toggle">
          <button class="sa11y-lang-btn ${lang === 'he' ? 'active' : ''}" data-lang="he">עברית</button>
          <button class="sa11y-lang-btn ${lang === 'en' ? 'active' : ''}" data-lang="en">English</button>
        </div>
      </div>
      <div class="sa11y-statement-content">
        <h1>${stmt.title}</h1>
        <p class="sa11y-date">${stmt.lastUpdate}</p>

        <section>
          <h2>${stmt.commitment.title}</h2>
          <p>${stmt.commitment.text}</p>
        </section>

        <section>
          <h2>${stmt.accessibility.title}</h2>
          <p>${stmt.accessibility.text}</p>
        </section>

        <section>
          <h2>${stmt.features.title}</h2>
          <p>${stmt.features.intro}</p>
          <div class="sa11y-feature-columns">
            <div>
              <h3>${lang === 'he' ? 'תכונות הווידג׳ט' : 'Widget Features'}</h3>
              <ul>
    `;

    stmt.features.widget.forEach(f => {
      html += `<li>${f}</li>`;
    });

    html += `
              </ul>
            </div>
            <div>
              <h3>${lang === 'he' ? 'תכונות האתר' : 'Site Features'}</h3>
              <ul>
    `;

    stmt.features.site.forEach(f => {
      html += `<li>${f}</li>`;
    });

    html += `
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2>${stmt.limitations.title}</h2>
          <p>${stmt.limitations.text}</p>
        </section>

        <section>
          <h2>${stmt.contact.title}</h2>
          <p>${stmt.contact.text}</p>
          <p>
            <strong>${stmt.contact.name}</strong><br>
            ${lang === 'he' ? 'דוא"ל' : 'Email'}: <a href="mailto:${stmt.contact.email}">${stmt.contact.email}</a><br>
            ${lang === 'he' ? 'טלפון' : 'Phone'}: <a href="tel:${stmt.contact.phone.replace(/-/g, '')}">${stmt.contact.phone}</a><br>
            ${lang === 'he' ? 'אתר' : 'Website'}: <a href="https://${stmt.contact.website.replace(/^https?:\/\//, '')}" target="_blank">${stmt.contact.website}</a>
          </p>
        </section>

        <section>
          <h2>${stmt.legal.title}</h2>
          <ul>
    `;

    stmt.legal.items.forEach(item => {
      html += `<li>${item}</li>`;
    });

    html += `
              </ul>
            </section>
          </div>
        `;

    return {
      html: html,
      isRTL: isRTL
    };
  }

  // ============================================================================
  // DOM CREATION
  // ============================================================================

  function createWidget() {
    if (document.getElementById(WIDGET_ROOT_ID)) {
      return;
    }

    const root = document.createElement('div');
    root.id = WIDGET_ROOT_ID;
    document.body.appendChild(root);

    const widgetStyles = document.createElement('style');
    widgetStyles.id = 'sa11y-widget-styles';
    widgetStyles.textContent = `
      #${WIDGET_ROOT_ID} {
        position: fixed;
        inset: 0;
        z-index: 999999;
        font-family: Arial, sans-serif;
        direction: rtl;
        pointer-events: none;
      }

      #${TRIGGER_ID},
      #${PANEL_ID},
      #sa11y-statement-overlay,
      #sa11y-statement-modal,
      #${TRIGGER_ID} *,
      #${PANEL_ID} *,
      #sa11y-statement-overlay *,
      #sa11y-statement-modal * {
        pointer-events: auto;
      }

      #${TRIGGER_ID} {
        position: fixed;
        bottom: 20px;
        left: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background-color: ${COLORS.primary};
        color: ${COLORS.white};
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24px;
        z-index: 999998;
        box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        transition: all 0.3s ease;
      }

      #${TRIGGER_ID}:hover {
        background-color: #0d47a1;
        transform: scale(1.1);
      }

      #${TRIGGER_ID}:focus {
        outline: 2px solid ${COLORS.primary};
        outline-offset: 2px;
      }

      #${PANEL_ID} {
        position: fixed;
        bottom: 80px;
        left: 20px;
        width: 210px;
        max-height: calc(100vh - 100px);
        background-color: ${COLORS.white};
        border-radius: 8px;
        box-shadow: 0 4px 16px rgba(0,0,0,0.15);
        display: flex;
        flex-direction: column;
        z-index: 999998;
        border: 1px solid #e0e0e0;
        transform: translateY(20px);
        opacity: 0;
        pointer-events: none;
        transition: all 0.3s ease;
        direction: rtl;
        text-align: right;
      }

      #${PANEL_ID}.open {
        transform: translateY(0);
        opacity: 1;
        pointer-events: auto;
      }

      .sa11y-header {
        padding: 12px;
        border-bottom: 1px solid #e0e0e0;
        font-weight: bold;
        color: ${COLORS.primary};
        flex-shrink: 0;
        direction: rtl;
        text-align: right;
      }

      .sa11y-panel-scroll {
        flex: 1;
        overflow-y: auto;
        padding: 12px;
      }

      .sa11y-section {
        margin-bottom: 16px;
      }

      .sa11y-section-title {
        font-weight: bold;
        color: ${COLORS.primary};
        margin-bottom: 8px;
        font-size: 12px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        direction: rtl;
        text-align: right;
      }

      .sa11y-button-group {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .sa11y-button-row {
        display: flex;
        gap: 6px;
      }

      .sa11y-button-row .sa11y-btn {
        flex: 1;
      }

      .sa11y-btn {
        background-color: #f5f5f5;
        color: ${COLORS.dark};
        border: 1px solid #ddd;
        padding: 8px 12px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 12px;
        transition: all 0.2s ease;
        text-align: center;
        font-weight: 500;
        min-height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .sa11y-btn:hover {
        background-color: #efefef;
        border-color: #bbb;
      }

      .sa11y-btn:focus {
        outline: 2px solid ${COLORS.primary};
        outline-offset: -2px;
      }

      .sa11y-btn.active {
        background-color: ${COLORS.primary};
        color: ${COLORS.white};
        border-color: ${COLORS.primary};
      }

      .sa11y-slider-group {
        margin-bottom: 12px;
      }

      .sa11y-slider-label {
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        color: ${COLORS.lightGray};
        margin-bottom: 4px;
        direction: rtl;
        text-align: right;
      }

      .sa11y-slider {
        width: 100%;
        height: 6px;
        border-radius: 3px;
        background: #ddd;
        outline: none;
        -webkit-appearance: none;
        appearance: none;
      }

      .sa11y-slider::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: ${COLORS.primary};
        cursor: pointer;
      }

      .sa11y-slider::-moz-range-thumb {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: ${COLORS.primary};
        cursor: pointer;
        border: none;
      }

      .sa11y-footer {
        padding: 12px;
        border-top: 1px solid #e0e0e0;
        display: flex;
        gap: 6px;
        flex-shrink: 0;
      }

      .sa11y-footer .sa11y-btn {
        flex: 1;
      }

      #sa11y-statement-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0,0,0,0.5);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 1000000;
      }

      #sa11y-statement-overlay.open {
        display: flex;
      }

      #sa11y-statement-modal {
        background-color: ${COLORS.white};
        color: ${COLORS.dark};
        width: 90%;
        max-width: 700px;
        max-height: 85vh;
        overflow-y: auto;
        border-radius: 8px;
        box-shadow: 0 8px 32px rgba(0,0,0,0.2);
      }

      .sa11y-statement-header {
        padding: 20px;
        border-bottom: 1px solid #e0e0e0;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .sa11y-statement-lang-toggle {
        display: flex;
        gap: 8px;
      }

      .sa11y-lang-btn {
        background-color: #f5f5f5;
        color: ${COLORS.dark};
        border: 1px solid #ddd;
        padding: 6px 12px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 12px;
        font-weight: 500;
      }

      .sa11y-lang-btn.active {
        background-color: ${COLORS.primary};
        color: ${COLORS.white};
        border-color: ${COLORS.primary};
      }

      .sa11y-close-btn {
        background: none;
        border: none;
        font-size: 28px;
        cursor: pointer;
        color: ${COLORS.dark};
        width: 36px;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .sa11y-statement-content {
        padding: 20px;
        direction: rtl;
        text-align: right;
      }

      .sa11y-statement-content h1 {
        color: ${COLORS.primary};
        margin-bottom: 8px;
      }

      .sa11y-statement-content h2 {
        color: ${COLORS.primary};
        margin-top: 20px;
        margin-bottom: 12px;
        font-size: 16px;
      }

      .sa11y-statement-content h3 {
        color: ${COLORS.primary};
        margin-top: 12px;
        margin-bottom: 8px;
        font-size: 14px;
      }

      .sa11y-statement-content p {
        line-height: 1.6;
        margin-bottom: 12px;
        color: ${COLORS.dark};
      }

      .sa11y-date {
        color: ${COLORS.mediumGray};
        font-size: 12px;
        margin-bottom: 20px;
      }

      .sa11y-statement-content ul {
        margin-left: 20px;
        margin-bottom: 12px;
      }

      .sa11y-statement-content li {
        margin-bottom: 6px;
        color: ${COLORS.dark};
        line-height: 1.5;
      }

      .sa11y-statement-content a {
        color: ${COLORS.primary};
        text-decoration: none;
      }

      .sa11y-statement-content a:hover {
        text-decoration: underline;
      }

      .sa11y-feature-columns {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
        margin-top: 12px;
      }

      .sa11y-alt-badge {
        background-color: ${COLORS.primary};
        color: ${COLORS.white};
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 11px;
        font-weight: bold;
        z-index: 999997;
        max-width: 150px;
        word-wrap: break-word;
        pointer-events: none;
      }

      @media (max-width: 600px) {
        #${TRIGGER_ID} {
          width: 44px;
          height: 44px;
          bottom: 16px;
          left: 16px;
        }

        #${PANEL_ID} {
          bottom: 0;
          left: 0;
          right: 0;
          width: 100%;
          max-height: 80vh;
          border-radius: 12px 12px 0 0;
          transform: translateY(100%);
        }

        #${PANEL_ID}.open {
          transform: translateY(0);
        }

        .sa11y-feature-columns {
          grid-template-columns: 1fr;
        }

        #sa11y-statement-modal {
          width: 95%;
          max-height: 90vh;
        }
      }
    `;
    document.head.appendChild(widgetStyles);

    const trigger = document.createElement('button');
    trigger.id = TRIGGER_ID;
    trigger.innerHTML = '♿';
    trigger.setAttribute('aria-label', 'פתח תפריט נגישות');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('title', 'תפריט נגישות');
    root.appendChild(trigger);

    const panel = document.createElement('div');
    panel.id = PANEL_ID;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', 'אפשרויות נגישות');
    panel.innerHTML = `
      <div class="sa11y-header">נגישות</div>
      <div class="sa11y-panel-scroll" dir="rtl">
        <div class="sa11y-section">
          <div class="sa11y-section-title">ניווט</div>
          <div class="sa11y-button-group">
            <button id="sa11y-anim-btn" class="sa11y-btn" title="עצירת אנימציות">עצירת אנימציות</button>
            <button id="sa11y-key-btn" class="sa11y-btn" title="הדגשת פוקוס">הדגשת פוקוס</button>
            <button id="sa11y-tts-btn" class="sa11y-btn" title="הקראת טקסט">הקראת טקסט</button>
          </div>
        </div>

        <div class="sa11y-section">
          <div class="sa11y-section-title">מסנני תצוגה</div>
          <div class="sa11y-button-group">
            <div class="sa11y-button-row">
              <button id="sa11y-filter-monochrome-btn" class="sa11y-btn" title="שחור לבן">שחור לבן</button>
              <button id="sa11y-filter-highcontrast-btn" class="sa11y-btn" title="ניגודיות גבוהה">ניגודיות</button>
            </div>
            <div class="sa11y-button-row">
              <button id="sa11y-filter-blackyellow-btn" class="sa11y-btn" title="שחור צהוב">שחור-צהוב</button>
              <button id="sa11y-filter-sepia-btn" class="sa11y-btn" title="ספיה">ספיה</button>
            </div>
            <div class="sa11y-button-row">
              <button id="sa11y-filter-invert-btn" class="sa11y-btn" title="היפוך צבעים">היפוך</button>
              <button id="sa11y-hide-images-btn" class="sa11y-btn" title="הסתרת תמונות">הסתר תמונות</button>
            </div>
          </div>
        </div>

        <div class="sa11y-section">
          <div class="sa11y-section-title">תוכן</div>
          <div class="sa11y-button-group">
            <button id="sa11y-highlight-links-btn" class="sa11y-btn" title="הדגשת קישורים">הדגש קישורים</button>
            <button id="sa11y-highlight-headings-btn" class="sa11y-btn" title="הדגשת כותרות">הדגש כותרות</button>
            <button id="sa11y-readable-font-btn" class="sa11y-btn" title="גופן קריא">גופן קריא</button>
            <button id="sa11y-reading-guide-btn" class="sa11y-btn" title="מדריך קריאה">מדריך קריאה</button>
            <button id="sa11y-alt-text-btn" class="sa11y-btn" title="הצגת טקסט חלופי">הצג ALT</button>
          </div>
        </div>

        <div class="sa11y-section">
          <div class="sa11y-slider-group">
            <div class="sa11y-slider-label">
              <span>גודל טקסט</span>
              <span id="sa11y-fontsize-value">100%</span>
            </div>
            <input type="range" id="sa11y-fontsize-slider" class="sa11y-slider" min="80" max="200" value="100" step="10">
          </div>
        </div>

        <div class="sa11y-section">
          <div class="sa11y-slider-group">
            <div class="sa11y-slider-label">
              <span>גובה שורה</span>
              <span id="sa11y-lineheight-value">100%</span>
            </div>
            <input type="range" id="sa11y-lineheight-slider" class="sa11y-slider" min="100" max="300" value="100" step="25">
          </div>
        </div>

        <div class="sa11y-section">
          <div class="sa11y-slider-group">
            <div class="sa11y-slider-label">
              <span>ריווח אותיות</span>
              <span id="sa11y-letterspacing-value">0px</span>
            </div>
            <input type="range" id="sa11y-letterspacing-slider" class="sa11y-slider" min="0" max="10" value="0" step="1">
          </div>
        </div>

        <div class="sa11y-section">
          <div class="sa11y-slider-group">
            <div class="sa11y-slider-label">
              <span>ריווח מילים</span>
              <span id="sa11y-wordspacing-value">0px</span>
            </div>
            <input type="range" id="sa11y-wordspacing-slider" class="sa11y-slider" min="0" max="10" value="0" step="1">
          </div>
        </div>

        <div class="sa11y-section">
          <div class="sa11y-section-title">סמן</div>
          <div class="sa11y-button-group">
            <div class="sa11y-button-row">
              <button id="sa11y-cursor-black-btn" class="sa11y-btn" title="סמן גדול שחור">סמן שחור</button>
              <button id="sa11y-cursor-white-btn" class="sa11y-btn" title="סמן גדול לבן">סמן לבן</button>
            </div>
          </div>
        </div>
      </div>

      <div class="sa11y-footer">
        <button id="sa11y-reset-btn" class="sa11y-btn" title="איפוס כל ההגדרות">איפוס</button>
        <button id="sa11y-statement-btn" class="sa11y-btn" title="הצהרת נגישות">הצהרה</button>
      </div>
    `;
    root.appendChild(panel);

    const overlay = document.createElement('div');
    overlay.id = 'sa11y-statement-overlay';
    overlay.innerHTML = '<div id="sa11y-statement-modal"></div>';
    root.appendChild(overlay);

    attachEventListeners();

    loadState();
    updateAllControls();
  }

  function attachEventListeners() {
    const trigger = document.getElementById(TRIGGER_ID);
    const panel = document.getElementById(PANEL_ID);
    const resetBtn = document.getElementById('sa11y-reset-btn');
    const statementBtn = document.getElementById('sa11y-statement-btn');
    const overlay = document.getElementById('sa11y-statement-overlay');

    if (trigger) {
      trigger.addEventListener('click', () => {
        state.panelOpen = !state.panelOpen;
        if (state.panelOpen) {
          panel.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
        } else {
          panel.classList.remove('open');
          trigger.setAttribute('aria-expanded', 'false');
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', resetAll);
    }

    if (statementBtn) {
      statementBtn.addEventListener('click', () => {
        const lang = state.statementLang || 'he';
        const stmt = renderStatement(lang);
        const modal = document.getElementById('sa11y-statement-modal');
        modal.innerHTML = stmt.html;
        overlay.classList.add('open');
        modal.setAttribute('dir', stmt.isRTL ? 'rtl' : 'ltr');

        const langBtns = modal.querySelectorAll('.sa11y-lang-btn');
        langBtns.forEach(btn => {
          btn.addEventListener('click', () => {
            const newLang = btn.getAttribute('data-lang');
            const newStmt = renderStatement(newLang);
            modal.innerHTML = newStmt.html;
            modal.setAttribute('dir', newStmt.isRTL ? 'rtl' : 'ltr');
            attachStatementListeners();
          });
        });

        const closeBtn = modal.querySelector('#sa11y-close-statement');
        if (closeBtn) {
          closeBtn.addEventListener('click', () => {
            overlay.classList.remove('open');
          });
        }
      });
    }

    function attachStatementListeners() {
      const langBtns = document.querySelectorAll('.sa11y-lang-btn');
      langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const newLang = btn.getAttribute('data-lang');
          const newStmt = renderStatement(newLang);
          const modal = document.getElementById('sa11y-statement-modal');
          modal.innerHTML = newStmt.html;
          modal.setAttribute('dir', newStmt.isRTL ? 'rtl' : 'ltr');
          attachStatementListeners();
        });
      });

      const closeBtn = document.getElementById('sa11y-close-statement');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          overlay.classList.remove('open');
        });
      }
    }

    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          overlay.classList.remove('open');
        }
      });
    }

    const animBtn = document.getElementById('sa11y-anim-btn');
    if (animBtn) {
      animBtn.addEventListener('click', () => {
        toggleAnimationStop(!state.animationsStopped);
        updateAllControls();
      });
    }

    const keyBtn = document.getElementById('sa11y-key-btn');
    if (keyBtn) {
      keyBtn.addEventListener('click', () => {
        toggleKeyboardNavigation(!state.keyboardNavigation);
        updateAllControls();
      });
    }

    const ttsBtn = document.getElementById('sa11y-tts-btn');
    if (ttsBtn) {
      ttsBtn.addEventListener('click', () => {
        if (!state.ttsActive) {
          const selected = getSelectedText();
          if (selected) {
            const lang = /[\u0590-\u05FF]/.test(selected) ? 'he' : 'en';
            state.ttsLang = lang;
            speakText(selected, lang);
            toggleTTS(true);
          } else {
            alert('אנא סמן טקסט להקראה');
            return;
          }
        } else {
          window.speechSynthesis.cancel();
          toggleTTS(false);
        }
        updateAllControls();
      });
    }

    const filterButtons = [
      { id: 'sa11y-filter-monochrome-btn', name: 'monochrome' },
      { id: 'sa11y-filter-highcontrast-btn', name: 'highcontrast' },
      { id: 'sa11y-filter-blackyellow-btn', name: 'blackyellow' },
      { id: 'sa11y-filter-sepia-btn', name: 'sepia' },
      { id: 'sa11y-filter-invert-btn', name: 'invert' }
    ];

    filterButtons.forEach(filter => {
      const btn = document.getElementById(filter.id);
      if (btn) {
        btn.addEventListener('click', () => {
          const newState = {
            monochrome: false,
            highcontrast: false,
            blackyellow: false,
            sepia: false,
            invert: false
          };
          newState[filter.name] = !state[filter.name + 'Enabled'];
          toggleFilter(filter.name, newState[filter.name], newState);
        });
      }
    });

    const hideImgBtn = document.getElementById('sa11y-hide-images-btn');
    if (hideImgBtn) {
      hideImgBtn.addEventListener('click', () => {
        toggleHideImages(!state.hideImagesEnabled);
        updateAllControls();
      });
    }

    const linkBtn = document.getElementById('sa11y-highlight-links-btn');
    if (linkBtn) {
      linkBtn.addEventListener('click', () => {
        toggleHighlightLinks(!state.highlightLinksEnabled);
        updateAllControls();
      });
    }

    const headingBtn = document.getElementById('sa11y-highlight-headings-btn');
    if (headingBtn) {
      headingBtn.addEventListener('click', () => {
        toggleHighlightHeadings(!state.highlightHeadingsEnabled);
        updateAllControls();
      });
    }

    const fontBtn = document.getElementById('sa11y-readable-font-btn');
    if (fontBtn) {
      fontBtn.addEventListener('click', () => {
        toggleReadableFont(!state.readableFontEnabled);
        updateAllControls();
      });
    }

    const guideBtn = document.getElementById('sa11y-reading-guide-btn');
    if (guideBtn) {
      guideBtn.addEventListener('click', () => {
        toggleReadingGuide(!state.readingGuideEnabled);
        updateAllControls();
      });
    }

    const altBtn = document.getElementById('sa11y-alt-text-btn');
    if (altBtn) {
      altBtn.addEventListener('click', () => {
        toggleAltText(!state.altTextEnabled);
        updateAllControls();
      });
    }

    const fontSlider = document.getElementById('sa11y-fontsize-slider');
    if (fontSlider) {
      fontSlider.addEventListener('input', (e) => {
        const value = parseInt(e.target.value);
        setFontSize(value);
        document.getElementById('sa11y-fontsize-value').textContent = value + '%';
      });
    }

    const lineSlider = document.getElementById('sa11y-lineheight-slider');
    if (lineSlider) {
      lineSlider.addEventListener('input', (e) => {
        const value = parseInt(e.target.value);
        setLineHeight(value);
        document.getElementById('sa11y-lineheight-value').textContent = value + '%';
      });
    }

    const letterSlider = document.getElementById('sa11y-letterspacing-slider');
    if (letterSlider) {
      letterSlider.addEventListener('input', (e) => {
        const value = parseInt(e.target.value);
        setLetterSpacing(value);
        document.getElementById('sa11y-letterspacing-value').textContent = value + 'px';
      });
    }

    const wordSlider = document.getElementById('sa11y-wordspacing-slider');
    if (wordSlider) {
      wordSlider.addEventListener('input', (e) => {
        const value = parseInt(e.target.value);
        setWordSpacing(value);
        document.getElementById('sa11y-wordspacing-value').textContent = value + 'px';
      });
    }

    const cursorBlackBtn = document.getElementById('sa11y-cursor-black-btn');
    if (cursorBlackBtn) {
      cursorBlackBtn.addEventListener('click', () => {
        const newType = state.cursorType === 'large-black' ? null : 'large-black';
        setCursorType(newType);
        updateAllControls();
      });
    }

    const cursorWhiteBtn = document.getElementById('sa11y-cursor-white-btn');
    if (cursorWhiteBtn) {
      cursorWhiteBtn.addEventListener('click', () => {
        const newType = state.cursorType === 'large-white' ? null : 'large-white';
        setCursorType(newType);
        updateAllControls();
      });
    }
  }

  // ============================================================================
  // INITIALIZATION
  // ============================================================================

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createWidget);
  } else {
    createWidget();
  }

})();
