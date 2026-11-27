/**
 * Wait X milliseconds before continue
 */
const Sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export default Sleep;
