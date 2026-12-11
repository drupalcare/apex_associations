/**
 * @file
 * APEX Associations: closes the header Directory the way people expect.
 *
 * The Directory is a native details element, so it opens and closes without
 * this file. This adds three things the browser does not do: Escape closes it
 * and puts focus back on the "Directory" button, a click outside closes it,
 * and moving keyboard focus out of it closes it.
 *
 * @param {object} Drupal
 *   The Drupal global.
 * @param {Function} once
 *   Core's once() helper.
 */

((Drupal, once) => {
  /**
   * Closes one open Directory.
   *
   * @param {HTMLDetailsElement} directory
   *   The Directory's details element.
   * @param {boolean} returnFocus
   *   Whether to move focus back to its button.
   */
  const close = (directory, returnFocus) => {
    if (!directory.open) {
      return;
    }
    directory.open = false;
    if (returnFocus) {
      const toggle = directory.querySelector('summary');
      if (toggle) {
        toggle.focus();
      }
    }
  };

  /**
   * Adds Escape, outside-click and focus-out closing to the header Directory.
   */
  Drupal.behaviors.apexAssociationsDirectory = {
    attach(context) {
      once(
        'apex-associations-directory',
        '[data-apex-associations-directory]',
        context,
      ).forEach((directory) => {
        directory.addEventListener('keydown', (event) => {
          if (event.key === 'Escape' && directory.open) {
            event.preventDefault();
            close(directory, true);
          }
        });

        directory.addEventListener('focusout', (event) => {
          if (event.relatedTarget && !directory.contains(event.relatedTarget)) {
            close(directory, false);
          }
        });

        document.addEventListener('click', (event) => {
          if (!directory.contains(event.target)) {
            close(directory, false);
          }
        });
      });
    },
  };
})(Drupal, once);
