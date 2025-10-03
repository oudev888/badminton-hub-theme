/**
 * Sleep function that returns a Promise resolving after specified milliseconds
 * @param ms - Number of milliseconds to sleep
 * @returns Promise that resolves after the specified time
 *
 * @example
 * // Sleep for 1 second
 * await sleep(1000);
 *
 * // Use in async function
 * async function delayedAction() {
 *   console.log('Starting...');
 *   await sleep(2000);
 *   console.log('Done after 2 seconds!');
 * }
 */
export const sleep = (ms: number): Promise<void> => {
	return new Promise((resolve) => setTimeout(resolve, ms));
};

export default sleep;
