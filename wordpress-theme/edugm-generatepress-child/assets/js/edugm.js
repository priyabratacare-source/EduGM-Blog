(function () {
  'use strict';

  document.addEventListener('click', function (event) {
    var copyButton = event.target.closest('[data-copy-url]');
    if (copyButton) {
      var url = copyButton.getAttribute('data-copy-url');
      if (navigator.clipboard && url) {
        navigator.clipboard.writeText(url).then(function () {
          var oldText = copyButton.textContent;
          copyButton.textContent = 'Copied!';
          window.setTimeout(function () { copyButton.textContent = oldText; }, 1800);
        });
      }
    }

    var shareButton = event.target.closest('[data-share-page]');
    if (shareButton) {
      if (navigator.share) {
        navigator.share({ title: document.title, url: window.location.href }).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(window.location.href).then(function () {
          shareButton.textContent = 'Link copied ✓';
        });
      }
    }
  });
}());
