/** Every text of src/server.tsx. Change the words here; the names on the left stay. */
import type { Part } from './common.js';
export const TEXT = {
  statuscode502MessageTheHospitalServer: '{"statusCode":502,"message":"The hospital server cannot be reached. Please try again"}',
  notFound: 'Not found',
  websiteOnPort: (port: Part) => `Website on port ${port}`,
};
