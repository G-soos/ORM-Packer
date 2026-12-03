// © 2025-2026 Gsoos. All rights reserved. See LICENSE.
// Self-promo settings. Edit only this file to change the offer (also possible from GitHub's web editor).
//
//   sale.percent : discount shown on the banner and in the footer line (0 = no sale)
//   sale.until   : when the sale ends, with time zone offset. After that moment the
//                  discount disappears automatically and the normal ad stays.
//                  Format: 'YYYY-MM-DDTHH:MM:SS-03:00'  (-03:00 = Chile summer time)
//   xmas.until   : Christmas hat on the banner until this moment (remove the line = no hat)
//
// Example for a new sale: sale: { percent: 25, until: '2027-01-15T23:59:00-03:00' }
window.PROMO = {
    url: 'https://superhivemarket.com/products/quick-image-vectorizer-pro',
    name: 'Quick Image Vectorizer Pro for Blender',
    sale: { percent: 50, until: '2026-12-31T23:59:00-03:00' },
    xmas: { until: '2026-12-26T00:00:00-03:00' }
};
