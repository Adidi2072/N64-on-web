(() => {
  const input = document.getElementById("rom-file");
  const fileName = document.getElementById("file-name");
  const loading = document.getElementById("loading");
  const detail = document.getElementById("loading-detail");
  const empty = document.getElementById("empty");
  const game = document.getElementById("game");
  const fullscreen = document.getElementById("fullscreen");
  const reset = document.getElementById("reset");

  let currentRomUrl = null;
  let loaderScript = null;

  function setLoading(show, message) {
    loading.hidden = !show;
    if (message) detail.textContent = message;
  }

  function clearGame() {
    game.replaceChildren();
    game.style.display = "none";
    fullscreen.disabled = true;
    reset.disabled = true;
    if (currentRomUrl) URL.revokeObjectURL(currentRomUrl);
    currentRomUrl = null;
    if (loaderScript) {
      loaderScript.remove();
      loaderScript = null;
    }
  }

  input.addEventListener("change", () => {
    const file = input.files && input.files[0];
    if (!file) return;

    const extension = file.name.toLowerCase().split(".").pop();
    if (!["z64", "n64", "v64"].includes(extension)) {
      alert("Choisis une ROM Nintendo 64 au format .z64, .n64 ou .v64.");
      input.value = "";
      return;
    }

    clearGame();
    currentRomUrl = URL.createObjectURL(file);
    fileName.textContent = file.name;
    empty.hidden = true;
    setLoading(true, "Chargement du cœur Nintendo 64…");

    // EmulatorJS doit recevoir la configuration avant le chargement du loader.
    window.EJS_player = "#game";
    window.EJS_core = "mupen64plus_next";
    window.EJS_gameUrl = currentRomUrl;
    window.EJS_gameName = file.name.replace(/\.(z64|n64|v64)$/i, "");
    window.EJS_pathtodata = "https://cdn.emulatorjs.org/stable/data/";
    window.EJS_language = "fr-FR";
    window.EJS_startOnLoaded = true;
    window.EJS_color = "#62d3c7";

    window.EJS_ready = () => {
      game.style.display = "block";
      setLoading(false);
      fullscreen.disabled = false;
      reset.disabled = false;
    };

    loaderScript = document.createElement("script");
    loaderScript.src = "https://cdn.emulatorjs.org/stable/data/loader.js";
    loaderScript.async = true;
    loaderScript.onerror = () => {
      setLoading(false);
      empty.hidden = false;
      alert("L’émulateur N64 n’a pas pu être chargé. Vérifie ta connexion puis réessaie.");
    };
    document.head.appendChild(loaderScript);
  });

  fullscreen.addEventListener("click", () => {
    if (game.requestFullscreen) game.requestFullscreen();
    else if (game.webkitRequestFullscreen) game.webkitRequestFullscreen();
  });

  reset.addEventListener("click", () => {
    input.value = "";
    clearGame();
    fileName.textContent = "Aucun jeu sélectionné";
    empty.hidden = false;
    setLoading(false);
  });
})();
