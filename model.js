
// À compléter avec une IA générative, selon les étapes du sujet.
// v = [niveau normalisé, fréquence dominante normalisée, 8 fractions d'énergie].

function distance(a, b) {
  // Vérification des dimensions.
  if (!Array.isArray(a) || !Array.isArray(b) ||
      a.length !== 10 || b.length !== 10) {
    throw new Error('Chaque vecteur doit contenir 10 nombres.');
  }

  // Calcul de la distance euclidienne.
  let somme = 0;

  for (let i = 0; i < 10; i++) {
    const difference = a[i] - b[i];
    somme += difference * difference;
  }

  return Math.sqrt(somme);
}

function classify(samples, v, k, maxDistance) {
  // Vérification du nombre de voisins.
  if (samples.length < k) {
    throw new Error('Le nombre d’exemples est inférieur à k.');
  }

  if (!Number.isInteger(k) || k <= 0) {
    throw new Error('k doit être un entier strictement positif.');
  }

  // Calcul des distances sans modifier samples.
  const voisins = samples.map(sample => ({
    label: sample.label,
    d: distance(sample.v, v)
  }));

  // Tri des exemples par distance croissante.
  voisins.sort((a, b) => a.d - b.d);

  // Conservation des k voisins les plus proches.
  const proches = voisins.slice(0, k);

  // Comptage des votes pour les classes 0, 1 et 2.
  const votes = [0, 0, 0];

  for (const voisin of proches) {
    if (![0, 1, 2].includes(voisin.label)) {
      throw new Error('Label invalide : seules les classes 0, 1 et 2 sont autorisées.');
    }

    votes[voisin.label]++;
  }

  // Distance du voisin le plus proche.
  const d = proches[0].d;

  // Recherche d'une majorité strictement supérieure à 50 %.
  const majorite = votes.findIndex(vote => vote > k / 2);

  // Rejet si distance excessive ou absence de majorité.
  const label = (d > maxDistance || majorite === -1)
    ? -1
    : majorite;

  return {
    label: label,
    votes: votes,
    d: d
  };
}

module.exports = { distance, classify };
