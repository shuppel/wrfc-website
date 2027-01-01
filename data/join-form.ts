/**
 * The join form on /membership. Answers are passed to the club's existing
 * Google Form, so they land in the same spreadsheet as before.
 *
 * If someone edits the questions or options in Google Forms, update this file
 * to match: Google rejects answers it doesn't recognise. Each `entry` number is
 * the question's ID, shown by Google Forms under "Get pre-filled link".
 */
const FORM_ID = '1FAIpQLSfrwiFB_oUzIvE8UHwtv9lz9JAACoPjDpWJ2LCo4xq_P01Atg';

export const GOOGLE_FORM_URL = `https://docs.google.com/forms/d/e/${FORM_ID}/viewform`;
export const GOOGLE_FORM_SUBMIT_URL = `https://docs.google.com/forms/d/e/${FORM_ID}/formResponse`;

export const ENTRY = {
  firstName: '2125100499',
  lastName: '230426496',
  dateOfBirth: '183726675',
  email: '1515189125',
  phone: '1816063381',
  experience: '514197203',
  positions: '488872127',
  movingHelp: '1226199337',
  notes: '1719400676',
  mailingList: '1720995212',
} as const;

export const POSITIONS = [
  'Prop',
  'Hooker',
  'Second Row',
  'Flanker',
  'Eight Man',
  'Scrum Half',
  'Fly Half',
  'Center',
  'Wing',
  'Full Back',
  'No Previous Experience',
];

export const MOVING_HELP = [
  'Nothing! I am already coming to D.C.',
  'Jobs',
  'Housing',
  'Other (please fill out below)',
];
