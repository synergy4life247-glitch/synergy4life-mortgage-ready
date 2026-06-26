const blockers = [
  'Recent late payments',
  'Open collections',
  'Charge-offs',
  'High credit card utilization',
  'Thin credit files',
  'Too few active positive tradelines',
  'Student loan reporting issues',
  'Too many recent inquiries',
  'Suppressed or frozen files',
  'Weak credit mix'
];

const reviewItems = [
  '3-bureau credit report',
  'Score differences',
  'Negative account impact',
  'Recent late payment risk',
  'Utilization and balance strategy',
  'Positive credit profile strength',
  'Credit mix',
  'Mortgage-readiness timeline'
];

function renderCards(targetId, items) {
  const target = document.getElementById(targetId);
  if (!target) return;

  target.innerHTML = items
    .map((item) => `<article class="card">${item}</article>`)
    .join('');
}

renderCards('blockers', blockers);
renderCards('review', reviewItems);
