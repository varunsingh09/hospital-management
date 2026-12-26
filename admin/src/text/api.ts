/** Every text of src/api.ts. Change the words here; the names on the left stay. */
import type { Part } from './common';
export const TEXT = {
  theServerCannotBeReachedCheck: 'The server cannot be reached. Check your connection.',
  theServerIsBusyTryAgain: 'The server is busy. Try again shortly.',
  theRequestFailed: (status: Part) => `The request failed (${status})`,
  requestNumber: (value: Part) => `. Request number: ${value}`,
  theFileCouldNotBeMade: 'The file could not be made. Try again.',
};
