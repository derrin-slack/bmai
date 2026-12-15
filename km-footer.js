/* Know More Academy footer: every BMAI Hub page shows that the platform is a Know More product. */
(function () {
  function add() {
    if (document.getElementById('kmfoot')) return;
    var y = new Date().getFullYear();
    var f = document.createElement('footer');
    f.id = 'kmfoot';
    f.setAttribute('role', 'contentinfo');
    f.innerHTML =
      '<style>#kmfoot{margin:40px auto 0;padding:22px 20px 30px;border-top:1px solid rgba(20,17,15,.12);display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;font-family:"Public Sans",Arial,sans-serif;color:#545455;font-size:12.5px;line-height:19px;background:transparent}' +
      '#kmfoot .kmcap{font-size:10.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#7a746b}' +
      '#kmfoot img{height:34px;width:auto;display:block}#kmfoot a{color:inherit}' +
      '@media print{#kmfoot{margin-top:16px;padding:10px 0 0}}</style>' +
      '<span class="kmcap">Built and powered by</span>' +
      '<a href="https://www.knowmoretraining.com" target="_blank" rel="noopener" aria-label="Know More Academy"><img src="/km-academy-lockup.png" alt="Know More Academy"></a>' +
      '<div>&copy; ' + y + ' Know More LLC. All rights reserved. The BMAI Hub platform and its tools are the property of Know More LLC.<br>Black Men in AI&trade; is a program of Mumineen Community Development Corporation.</div>';
    document.body.appendChild(f);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();
