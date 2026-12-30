/**
 * Exécute une promesse avec un délai maximal (timeout) pour garantir
 * que l'API ou le rendu ne bloque jamais si le réseau est lent.
 */
export async function withTimeout<T>(
  promise: PromiseLike<T>,
  timeoutMs = 2500
): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error(`Timeout after ${timeoutMs}ms`));
    }, timeoutMs);
  });

  try {
    return await Promise.race([Promise.resolve(promise), timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}
