// ───── Formatage temps réel des champs carte ─────

// Numéro de carte : "1234 5678 9012 3456"
document.querySelectorAll('input[name="cardnumber"]').forEach(inp => {
  inp.addEventListener('input', e => {
    let v = e.target.value.replace(/\D/g, '').substring(0, 16);
    e.target.value = v.replace(/(.{4})/g, '$1 ').trim();
  });
});

// Date d'expiration : "MM/AA"
document.querySelectorAll('input[name="expiration"]').forEach(inp => {
  inp.addEventListener('input', e => {
    let v = e.target.value.replace(/\D/g, '').substring(0, 4);
    if (v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2);
    e.target.value = v;
  });
});

// CVC : chiffres uniquement
document.querySelectorAll('input[name="cvc"]').forEach(inp => {
  inp.addEventListener('input', e => {
    e.target.value = e.target.value.replace(/\D/g, '').substring(0, 4);
  });
});

// ───── Mémorisation checkbox pour l'étape 3 ─────
const form = document.getElementById('paymentForm');
if (form) {
  form.addEventListener('submit', () => {
    const cb = document.getElementById('cancelSub');
    sessionStorage.setItem('cancelSub', cb.checked ? 'true' : 'false');
  });
}
