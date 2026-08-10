(function () {
  "use strict";

  var config = window.KIA_SITE_CONFIG || {};
  var menuButton = document.querySelector(".menu-toggle");
  var navigation = document.getElementById("primary-navigation");

  function closeMenu() {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    var label = menuButton.querySelector(".sr-only");
    if (label) label.textContent = "Öppna meny";
  }

  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      var open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      navigation.classList.toggle("is-open", !open);
      document.body.classList.toggle("menu-open", !open);
      var label = menuButton.querySelector(".sr-only");
      if (label) label.textContent = open ? "Öppna meny" : "Stäng meny";
    });

    navigation.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1120) closeMenu();
    });
  }

  function setExternalLink(id, url) {
    var link = document.getElementById(id);
    if (link && url) link.href = url;
  }

  setExternalLink("municipality-link", config.municipalityUrl);
  setExternalLink("whistleblower-link", config.whistleblowerUrl);

  var kiaLink = document.getElementById("kia-link");
  if (kiaLink && config.kiaUrl) {
    kiaLink.href = config.kiaUrl;
    kiaLink.textContent = "Öppna KIA";
    kiaLink.removeAttribute("aria-disabled");
    kiaLink.setAttribute("target", "_blank");
    kiaLink.setAttribute("rel", "noopener noreferrer");
  } else if (kiaLink) {
    kiaLink.addEventListener("click", function (event) { event.preventDefault(); });
  }

  var content = document.getElementById("decision-content");
  var actions = document.getElementById("decision-actions");
  var live = document.getElementById("decision-live");
  var progress = Array.prototype.slice.call(document.querySelectorAll(".decision-progress span"));

  var results = {
    aha: {
      type: "AHA – riskobservation",
      text: "Du har upptäckt en risk innan en oönskad händelse har inträffat. Rapportera risken i KIA så att den kan bedömas och åtgärdas.",
      className: "result-aha"
    },
    oj: {
      type: "OJ – tillbud",
      text: "En oönskad händelse har inträffat, men den ledde inte till personskada eller arbetsrelaterad ohälsa. Rapportera tillbudet i KIA.",
      className: "result-oj"
    },
    aj: {
      type: "AJ – olycksfall eller arbetsskada",
      text: "Händelsen har lett till personskada eller arbetsrelaterad ohälsa, eller så gäller det en arbetssjukdom. Informera chef och rapportera i KIA så snart som möjligt.",
      className: "result-aj"
    },
    improvement: {
      type: "Förbättringsförslag",
      text: "Du kan lämna ett konkret förbättringsförslag i KIA när förslaget kan förbättra arbetsmiljön, rutinerna eller säkerheten.",
      className: "result-aha"
    },
    other: {
      type: "Ta hjälp att bedöma",
      text: "Det går inte att avgöra händelsetypen med de här frågorna. Vid osäkerhet: rapportera händelsen och kontakta närmaste chef eller skyddsombud.",
      className: "result-whistle"
    },
    threat: {
      type: "Hot eller våld – rapportera i KIA",
      text: "Hot och våld med koppling till arbetet ska rapporteras i KIA. Utan skada hanteras händelsen normalt som tillbud. Vid fysisk eller psykisk skada eller sjukdom rapporteras den som arbetsskada. Säkra först den akuta situationen och kontakta chef.",
      className: "result-aj"
    },
    mistreatment: {
      type: "Arbetsmiljörelaterad avvikelse",
      text: "Kränkande särbehandling kan rapporteras i KIA som en arbetsmiljörelaterad avvikelse. Kontakta också närmaste chef eller skyddsombud för stöd och hantering.",
      className: "result-oj"
    },
    harassment: {
      type: "Rapportera arbetsmiljödelen i KIA",
      text: "Trakasserier och diskriminering kan rapporteras i KIA som arbetsmiljörelaterade avvikelser. Om det gäller ett misstänkt allvarligt missförhållande av allmänt intresse kan även visselblåsarfunktionen vara relevant.",
      className: "result-whistle"
    },
    illness: {
      type: "AJ – arbetssjukdom eller arbetsskada",
      text: "Ohälsa eller sjukdom som har uppstått eller förvärrats genom arbetet eller arbetsförhållandena ska rapporteras i KIA. Informera närmaste chef.",
      className: "result-aj"
    },
    commute: {
      type: "AJ – färdolycksfall",
      text: "Ett olycksfall på ordinarie väg mellan bostaden och arbetsplatsen kan vara ett färdolycksfall. Informera chef och rapportera i KIA.",
      className: "result-aj"
    },
    whistle: {
      type: "Visselblåsning kan vara rätt väg",
      text: "Om det gäller ett misstänkt allvarligt missförhållande eller en oegentlighet av allmänt intresse, läs kommunens officiella information om visselblåsarfunktionen. Arbetsmiljörisker och arbetsmiljörelaterade händelser rapporteras samtidigt i KIA när det är relevant.",
      className: "result-whistle"
    }
  };

  function updateProgress(step, complete) {
    progress.forEach(function (bar, index) {
      bar.classList.toggle("is-complete", complete || index < step - 1);
      bar.classList.toggle("is-active", !complete && index === step - 1);
    });
  }

  function button(label, handler, primary) {
    var element = document.createElement("button");
    element.type = "button";
    element.textContent = label;
    if (primary) element.className = "decision-primary";
    element.addEventListener("click", handler);
    actions.appendChild(element);
  }

  function question(step, title, description, options) {
    if (!content || !actions) return;
    updateProgress(step, false);
    content.innerHTML = "";
    actions.innerHTML = "";

    var label = document.createElement("p");
    label.className = "decision-step-label";
    label.textContent = "Fråga " + step + " av 3";
    var heading = document.createElement("h3");
    heading.textContent = title;
    content.appendChild(label);
    content.appendChild(heading);

    if (description) {
      var paragraph = document.createElement("p");
      paragraph.textContent = description;
      content.appendChild(paragraph);
    }

    options.forEach(function (option, index) {
      button(option.label, option.action, index === 0);
    });
    if (live) live.textContent = "Fråga " + step + ": " + title;
    heading.setAttribute("tabindex", "-1");
    heading.focus();
  }

  function showResult(key) {
    if (!content || !actions || !results[key]) return;
    var result = results[key];
    updateProgress(3, true);
    content.innerHTML = "";
    actions.innerHTML = "";

    var wrapper = document.createElement("div");
    wrapper.className = "decision-result " + result.className;
    wrapper.setAttribute("tabindex", "-1");
    var label = document.createElement("p");
    label.className = "decision-step-label";
    label.textContent = "Vägledning";
    var title = document.createElement("p");
    title.className = "decision-result-label";
    title.textContent = result.type;
    var text = document.createElement("p");
    text.textContent = result.text;
    var caution = document.createElement("p");
    caution.className = "decision-caution";
    caution.textContent = "Vid osäkerhet – rapportera händelsen och kontakta närmaste chef eller skyddsombud.";
    wrapper.appendChild(label);
    wrapper.appendChild(title);
    wrapper.appendChild(text);
    wrapper.appendChild(caution);
    content.appendChild(wrapper);

    button("Börja om", startDecision, false);
    if (key === "whistle" || key === "harassment") {
      button("Läs om visselblåsning", function () {
        document.getElementById("visselblasning").scrollIntoView();
      }, true);
    }
    if (live) live.textContent = result.type + ". " + result.text;
    wrapper.focus();
  }

  function questionThree() {
    question(3, "Ledde händelsen till personskada eller arbetsrelaterad ohälsa?", "Räkna även in psykisk påverkan och sjukdom som har samband med arbetet.", [
      { label: "Ja", action: function () { showResult("aj"); } },
      { label: "Nej", action: function () { showResult("oj"); } }
    ]);
  }

  function questionTwo() {
    question(2, "Har en oönskad händelse inträffat?", "Det kan vara något plötsligt, hotfullt eller riskfyllt som faktiskt har hänt.", [
      { label: "Ja", action: questionThree },
      { label: "Nej", action: function () {
        question(3, "Gäller det ett förbättringsförslag eller ett misstänkt allvarligt missförhållande?", "Välj det som bäst beskriver situationen.", [
          { label: "Förbättringsförslag", action: function () { showResult("improvement"); } },
          { label: "Allvarligt missförhållande", action: function () { showResult("whistle"); } },
          { label: "Inget av detta", action: function () { showResult("other"); } }
        ]);
      } }
    ]);
  }

  function startDecision() {
    question(1, "Har du upptäckt en risk i arbetsmiljön?", "En risk är något som skulle kunna leda till ohälsa, tillbud eller skada – även om inget ännu har hänt.", [
      { label: "Ja", action: function () { showResult("aha"); } },
      { label: "Nej", action: questionTwo }
    ]);
  }

  if (content && actions) {
    startDecision();
    document.querySelectorAll("[data-decision-shortcut]").forEach(function (shortcut) {
      shortcut.addEventListener("click", function () {
        showResult(shortcut.getAttribute("data-decision-shortcut"));
        document.querySelector(".decision-shell").scrollIntoView({ block: "center" });
      });
    });
  }

  if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./service-worker.js").catch(function () {
        /* Webbplatsen fungerar även utan offline-stöd. */
      });
    });
  }
})();
