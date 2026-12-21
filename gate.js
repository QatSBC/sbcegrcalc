/* ================================================================
   SBC EGR CALC — password gate (client-side)

   >>>  SET YOUR PASSWORD HERE  <<<
   Replace CHANGE_ME below with your password, for example:
       const APP_PASSWORD = "blue-horse-42";
   Then re-upload this file to your host.

   Note: this is a simple lock for internal use. Anyone who inspects
   the page source can eventually find the password, so don't treat
   it as high-security protection.
   ================================================================ */
const APP_PASSWORD = "SBCable1";

(function () {
  const KEY = "sbcegr_authed";
  if (localStorage.getItem(KEY) === "1") return; // already unlocked on this device

  // Hide the app immediately so content doesn't flash before the gate appears
  const style = document.createElement("style");
  style.textContent = "html.egr-gated body{visibility:hidden;}";
  document.head.appendChild(style);
  document.documentElement.classList.add("egr-gated");

  document.addEventListener("DOMContentLoaded", function () {
    const gate = document.createElement("div");
    gate.id = "egr-gate";
    gate.setAttribute("style",
      "position:fixed;inset:0;z-index:2147483647;background:#00295B;" +
      "display:flex;align-items:center;justify-content:center;font-family:inherit;" +
      "visibility:visible;");
    gate.innerHTML =
      '<div style="background:#fff;border-radius:14px;padding:28px 26px;width:300px;max-width:86vw;text-align:center;box-shadow:0 8px 30px rgba(0,0,0,.35);">' +
        '<img src="apple-touch-icon.png" alt="" style="width:72px;height:72px;display:block;margin:0 auto 10px;">' +
        '<div style="font-size:17px;font-weight:700;color:#00295B;letter-spacing:.4px;">SBC EGR CALC</div>' +
        '<div style="font-size:13px;color:#555;margin:6px 0 14px;">Enter the password to open the app</div>' +
        '<form id="egr-gate-form">' +
          '<input type="password" id="egr-gate-input" autocomplete="off"' +
            ' style="width:100%;box-sizing:border-box;padding:10px 12px;font-size:16px;border:1px solid #bbb;border-radius:8px;outline:none;">' +
          '<div id="egr-gate-error" style="color:#c0392b;font-size:13px;min-height:18px;margin-top:6px;"></div>' +
          '<button type="submit" style="margin-top:4px;width:100%;padding:11px 0;font-size:16px;font-weight:600;color:#fff;background:#004292;border:none;border-radius:8px;">Unlock</button>' +
        '</form>' +
      '</div>';
    document.body.appendChild(gate);

    const input = gate.querySelector("#egr-gate-input");
    const error = gate.querySelector("#egr-gate-error");
    input.focus();
    gate.querySelector("#egr-gate-form").addEventListener("submit", function (e) {
      e.preventDefault();
      if (input.value === APP_PASSWORD) {
        localStorage.setItem(KEY, "1");
        document.documentElement.classList.remove("egr-gated");
        gate.remove();
      } else {
        input.value = "";
        error.textContent = "Incorrect password";
        input.focus();
      }
    });
  });
})();
