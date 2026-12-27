$(function () {
  $("#year").text(new Date().getFullYear());

  // Theme, remembered between pages
  function setTheme(dark) {
    $("body").toggleClass("dark", dark);
    $("#theme").text(dark ? "Light mode" : "Dark mode");
  }
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  setTheme(saved === "dark");
  $("#theme").on("click", function () {
    const dark = !$("body").hasClass("dark");
    setTheme(dark);
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
  });

  // Resume tabs: show one section at a time
  $(".panel").hide().first().show();
  $(".tabs button").on("click", function () {
    $(".tabs button").attr("aria-pressed", "false");
    $(this).attr("aria-pressed", "true");
    $(".panel").hide();
    $("#" + $(this).data("tab")).fadeIn(250);
  });

  $(".print").on("click", () => window.print());
});
