(function () {
  var aiBtn = document.getElementById("ai-tool-btn");
  var modal = document.getElementById("ai-modal");
  var googleBtn = document.getElementById("ai-modal-google");
  var wjxBtn = document.getElementById("ai-modal-wjx");
  var closeBtn = document.getElementById("ai-modal-close");
  var GOOGLE_FORM_URL = "https://forms.gle/t3ZNZahYRWruHvs7A";
  var WENJUANXING_FORM_URL = "https://v.wjx.cn/vm/Q1EA0LU.aspx";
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

  if (!aiBtn || !modal) {
    return;
  }

  function closeModal() {
    modal.classList.remove("is-open");
  }

  aiBtn.addEventListener("click", function () {
    modal.classList.add("is-open");
  });

  if (googleBtn) {
    googleBtn.addEventListener("click", function () {
      window.location.href = GOOGLE_FORM_URL;
    });
  }

  if (wjxBtn) {
    wjxBtn.addEventListener("click", function () {
      if (WENJUANXING_FORM_URL) {
        window.location.href = WENJUANXING_FORM_URL;
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeModal();
    }
  });
})();
