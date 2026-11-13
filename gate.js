// Password gate for the Linus demo site. Casual protection only: not security.
(function () {
  var HASH = '479706eebcac68e4982317ec0b5bf6205b3afdf7c754e2d0fec630cc2a948108';
  var KEY = 'linus-demo-gate';
  try { if (sessionStorage.getItem(KEY) === HASH) return; } catch (e) {}
  var style = document.createElement('style');
  style.textContent = '#linus-gate{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;background:#F2F1F3;font-family:"IBM Plex Sans",system-ui,sans-serif;color:#171820}' +
    '#linus-gate form{display:flex;flex-direction:column;gap:16px;width:min(320px,calc(100% - 32px));padding:32px;background:#FFFFFF;border:1px solid #D9D8DC;border-radius:12px;box-shadow:0 2px 10px rgba(23,24,32,.1)}' +
    '#linus-gate h1{margin:0;font-size:24px;line-height:30px;font-weight:500}#linus-gate p{margin:0;font-size:14px;line-height:17px;color:#676671}' +
    '#linus-gate input{height:48px;padding:0 16px;font:inherit;font-size:16px;border:1px solid #92919B;border-radius:6px}' +
    '#linus-gate input:focus-visible,#linus-gate button:focus-visible{outline:2px solid transparent;box-shadow:0 0 0 2px #FFFFFF,0 0 0 4px #087DAE}' +
    '#linus-gate button{height:48px;border:0;border-radius:9999px;background:#087DAE;color:#FFFFFF;font:inherit;font-size:18px;font-weight:600;cursor:pointer}' +
    '#linus-gate button:hover{background:#065E83}#linus-gate [role=alert]{color:#B82405}';
  var gate = document.createElement('div');
  gate.id = 'linus-gate';
  gate.innerHTML = '<form><h1>Linus design system demo</h1><p>Enter the password to continue.</p>' +
    '<label for="linus-gate-input" style="font-size:14px;font-weight:500">Password</label>' +
    '<input id="linus-gate-input" type="password" autocomplete="current-password" required>' +
    '<p role="alert" hidden>That password is not right.</p><button type="submit">Continue</button></form>';
  function mount() {
    document.documentElement.appendChild(style);
    document.body.appendChild(gate);
    var input = gate.querySelector('input');
    input.focus();
    gate.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      crypto.subtle.digest('SHA-256', new TextEncoder().encode(input.value)).then(function (buf) {
        var hex = Array.prototype.map.call(new Uint8Array(buf), function (b) { return b.toString(16).padStart(2, '0'); }).join('');
        if (hex === HASH) {
          try { sessionStorage.setItem(KEY, HASH); } catch (err) {}
          gate.remove();
        } else {
          gate.querySelector('[role=alert]').hidden = false;
        }
      });
    });
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
