/**
 * @file
 * APEX Associations: a "Find a page" field at the top of the header Directory.
 *
 * Typing narrows the Directory to the pages whose name matches, ignoring case
 * and accents. A section with no matching page is hidden. One polite live line
 * says how many pages match. Hidden items use the hidden attribute, so they
 * also leave the tab order. Without this script there is no field and the full
 * Directory shows, as before.
 *
 * Escape: js/directory.js closes the Directory on an Escape keydown that
 * reaches the details element. When the field holds text, this file's own
 * keydown listener on the field clears it and stops the event there, so the
 * first Escape clears and the next one (field empty) closes, as before.
 *
 * No match: when the page carries the site search form (form[role="search"]
 * with a search field and a submit button; APEX's header search block), a
 * "Search the whole site for ..." button appears under the live line. It puts
 * the term into that form's own field and submits that form, so the results
 * page and the query name stay owned by the form: it posts to "/" and
 * redirects to the results view with the term (apex_search
 * ApexSearchBlockForm::submitForm()). A plain link cannot be built from the
 * markup, because the results path is not in it. Without that form, only
 * "No pages match." shows.
 *
 * @param {object} Drupal
 *   The Drupal global.
 * @param {Function} once
 *   Core's once() helper.
 */

((Drupal, once) => {
  /**
   * How long typing must pause before the live line is updated, in ms.
   *
   * @type {number}
   */
  const ANNOUNCE_DELAY = 400;

  /**
   * Lower-cases a string and strips its accents, for matching.
   *
   * @param {string} text
   *   The text to fold.
   *
   * @return {string}
   *   The folded text.
   */
  const fold = (text) =>
    text
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();

  /**
   * Adds the "Find a page" field to the header Directory.
   */
  Drupal.behaviors.apexAssociationsDirectoryFind = {
    attach(context) {
      once(
        'apex-dir-find',
        '[data-apex-associations-directory]',
        context,
      ).forEach((directory, index) => {
        const panel = directory.querySelector(
          '.apex-associations-directory__panel',
        );
        const boxes = panel
          ? Array.from(
              panel.querySelectorAll('.apex-associations-directory__box'),
            )
          : [];
        if (!boxes.length) {
          return;
        }

        // Each box with its pages and each page's folded name, read once.
        const sections = boxes.map((box) => ({
          box,
          pages: Array.from(
            box.querySelectorAll('.apex-associations-directory__page'),
          ).map((page) => ({ page, name: fold(page.textContent) })),
        }));

        const fieldId = `apex-associations-directory-find-${index}`;

        const wrapper = document.createElement('div');
        wrapper.className = 'apex-associations-directory__find';

        const label = document.createElement('label');
        label.className = 'apex-associations-directory__find-label';
        label.htmlFor = fieldId;
        label.textContent = Drupal.t('Find a page');

        const field = document.createElement('input');
        field.type = 'search';
        field.id = fieldId;
        field.className = 'apex-associations-directory__find-field';
        field.autocomplete = 'off';
        field.spellcheck = false;

        const status = document.createElement('p');
        status.className = 'apex-associations-directory__find-status';
        status.setAttribute('aria-live', 'polite');

        wrapper.append(label, field, status);

        // The site search form, if the page has one: its search field and
        // submit button are what the no-match button uses.
        const siteForm = document.querySelector('form[role="search"]');
        const siteField = siteForm
          ? siteForm.querySelector('input[type="search"]')
          : null;
        const siteSubmit = siteForm
          ? siteForm.querySelector('[type="submit"]')
          : null;
        let siteButton = null;
        if (siteField && siteSubmit) {
          siteButton = document.createElement('button');
          siteButton.type = 'button';
          siteButton.className =
            'button apex-button apex-associations-directory__find-site';
          siteButton.hidden = true;
          siteButton.addEventListener('click', () => {
            let term = field.value.replace(/\s+/g, ' ').trim();
            if (siteField.maxLength > 0) {
              term = term.slice(0, siteField.maxLength);
            }
            if (term === '') {
              return;
            }
            siteField.value = term;
            if (typeof siteForm.requestSubmit === 'function') {
              siteForm.requestSubmit(siteSubmit);
            } else {
              siteSubmit.click();
            }
          });
          wrapper.append(siteButton);
        }

        panel.prepend(wrapper);

        let timer = 0;

        /**
         * Shows the matching pages and returns how many are shown.
         *
         * @param {string} query
         *   The folded query; empty shows everything.
         *
         * @return {number}
         *   The number of pages shown.
         */
        const filter = (query) => {
          let shown = 0;
          sections.forEach(({ box, pages }) => {
            let shownHere = 0;
            pages.forEach(({ page, name }) => {
              const match = query === '' || name.includes(query);
              page.hidden = !match;
              if (match) {
                shownHere += 1;
              }
            });
            // A box with no pages at all stays as it is; it only holds its
            // title link and is not part of the page count.
            box.hidden = query !== '' && pages.length > 0 && shownHere === 0;
            shown += shownHere;
          });
          return shown;
        };

        /**
         * Writes the live line for the current query.
         *
         * @param {string} query
         *   The folded query.
         * @param {number} shown
         *   The number of pages shown.
         */
        const announce = (query, shown) => {
          if (query === '') {
            status.textContent = '';
          } else if (shown === 0) {
            status.textContent = Drupal.t('No pages match.');
          } else {
            status.textContent = Drupal.formatPlural(
              shown,
              '1 page matches.',
              '@count pages match.',
            );
          }
        };

        /**
         * Shows the site-search button only when nothing matches.
         *
         * @param {string} query
         *   The folded query.
         * @param {number} shown
         *   The number of pages shown.
         */
        const offerSiteSearch = (query, shown) => {
          if (!siteButton) {
            return;
          }
          const term = field.value.replace(/\s+/g, ' ').trim();
          const offer = query !== '' && shown === 0 && term !== '';
          // The button is filled with textContent, so the raw "!" placeholder
          // is safe here; "@" would show escaped entities as text.
          siteButton.textContent = offer
            ? Drupal.t('Search the whole site for “!term”', { '!term': term })
            : '';
          siteButton.hidden = !offer;
        };

        const update = () => {
          const query = fold(field.value);
          const shown = filter(query);
          offerSiteSearch(query, shown);
          window.clearTimeout(timer);
          timer = window.setTimeout(
            () => announce(query, shown),
            ANNOUNCE_DELAY,
          );
        };

        field.addEventListener('input', update);

        field.addEventListener('keydown', (event) => {
          if (event.key === 'Escape' && field.value !== '') {
            // Clear first; keep the Directory open (see the file comment).
            event.preventDefault();
            event.stopPropagation();
            field.value = '';
            update();
          }
        });
      });
    },
  };
})(Drupal, once);
