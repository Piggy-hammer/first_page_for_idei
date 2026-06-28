(function () {
  var aiBtn = document.getElementById("ai-tool-btn");
  var modal = document.getElementById("ai-modal");
  var okBtn = document.getElementById("ai-modal-ok");
  var closeBtn = document.getElementById("ai-modal-close");
  var topBar = document.querySelector(".top-bar");
  var BAR_BASE_WIDTH = 960;
  var BAR_MAX_SCALE = 1.5;
  var BAR_MOBILE_BREAKPOINT = 768;

  function updateBarScale() {
    var scale = 1;
    if (window.innerWidth > BAR_MOBILE_BREAKPOINT) {
      scale = Math.min(
        BAR_MAX_SCALE,
        Math.max(1, window.innerWidth / BAR_BASE_WIDTH)
      );
    }
    document.documentElement.style.setProperty("--bar-scale", String(scale));
  }

  function updateHeaderOffset() {
    if (!topBar) {
      return;
    }
    document.documentElement.style.setProperty(
      "--header-height",
      topBar.offsetHeight + "px"
    );
  }

  function updateHeaderLayout() {
    updateBarScale();
    requestAnimationFrame(updateHeaderOffset);
  }

  updateHeaderLayout();
  window.addEventListener("resize", updateHeaderLayout);

  if (!aiBtn || !modal || !okBtn) {
    return;
  }

  function closeModal() {
    modal.classList.remove("is-open");
  }

  aiBtn.addEventListener("click", function () {
    modal.classList.add("is-open");
  });

  okBtn.addEventListener("click", function () {
    window.location.href = "https://forms.gle/t3ZNZahYRWruHvs7A";
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeModal();
    }
  });
})();
