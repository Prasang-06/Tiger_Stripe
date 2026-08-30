import { db } from './db';
// Using built‑in crypto.randomUUID() instead of uuid package

/**
 * Simple matcher that compares a stripe hash against stored individual signatures.
 * Returns an object with the matched individual ID (or a newly created one) and confidence.
 */
export async function matchDescriptor(descriptor: Float32Array): Promise<{ tigerId: string; confidence: number; status: 'auto' | 'review' | 'new' }> {
  // Load individuals with stored descriptors
  const individuals = await db.individuals.toArray();
  let bestMatch: { id: string; similarity: number } | null = null;

  for (const ind of individuals) {
    if (!ind.descriptor) continue; // skip if no descriptor stored
    const stored = new Float32Array(JSON.parse(ind.descriptor));
    // Cosine similarity (vectors are normalized) => dot product
    let dot = 0;
    for (let i = 0; i < descriptor.length; i++) dot += descriptor[i] * stored[i];
    const similarity = dot; // 0..1
    if (!bestMatch || similarity > bestMatch.similarity) {
      bestMatch = { id: ind.id, similarity };
    }
  }

  const autoThreshold = 0.85;
  const reviewThreshold = 0.6;

  if (bestMatch && bestMatch.similarity >= autoThreshold) {
    return { tigerId: bestMatch.id, confidence: Math.round(bestMatch.similarity * 100), status: 'auto' };
  }
  if (bestMatch && bestMatch.similarity >= reviewThreshold) {
    return { tigerId: bestMatch.id, confidence: Math.round(bestMatch.similarity * 100), status: 'review' };
  }

  // No confident match – create new individual
  const newId = crypto.randomUUID();
  await db.individuals.add({
    id: newId,
    stripeSignature: '',
    descriptor: JSON.stringify(Array.from(descriptor)),
  });
  return { tigerId: newId, confidence: 0, status: 'new' };
}

