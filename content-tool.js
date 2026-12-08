document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('margin-calculator');
  if (!form) return;
  const result = document.getElementById('margin-result');
  const percent = document.getElementById('margin-percent');
  const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
  const update = () => {
    const values = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, Math.max(0, Number(value) || 0)]));
    const contribution = values.price - values.cost - values.fee - values.shipping - values.packaging - values.ads - values.returns;
    result.textContent = rupees.format(contribution);
    result.dataset.negative = String(contribution < 0);
    percent.textContent = values.price ? `${((contribution / values.price) * 100).toFixed(1)}% of selling price` : 'Enter a selling price above zero';
  };
  form.addEventListener('input', update);
  update();
});
