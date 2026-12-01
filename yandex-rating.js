(function () {
  "use strict";

  function showRating() {
    document.querySelectorAll("#reviews a[data-yandex-rating]").forEach(function (link) {
      // Bitrix sanitizes iframe tags in stored block HTML.
      var badge = document.createElement("iframe");
      badge.src = link.dataset.yandexRating;
      badge.title = "Рейтинг «Юпитер Авто» на Яндекс Картах";
      badge.width = "150";
      badge.height = "50";
      badge.style.border = "0";
      badge.style.borderRadius = "5px";
      badge.loading = "lazy";
      link.replaceWith(badge);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showRating, { once: true });
  } else {
    showRating();
  }
})();
