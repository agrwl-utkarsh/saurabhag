/**
 * Central clinic configuration & placeholders.
 * Update these values before deploying to production.
 */

// 1. Web3Forms Access Key (https://web3forms.com/)
// Replace with your real Web3Forms access key to receive appointment emails.
export const WEB3FORMS_ACCESS_KEY = 'YOUR_ACCESS_KEY_HERE';

// 2. Clinic Contact Details
// Replace with your real clinic phone number, WhatsApp number (with country code, no '+'), and email.
export const CLINIC_PHONE_DISPLAY = '+91 XXXXX XXXXX';
export const CLINIC_PHONE_TEL = '+91XXXXXXXXXX';
export const CLINIC_WHATSAPP_NUMBER = '91XXXXXXXXXX'; // Used in https://wa.me/91XXXXXXXXXX
export const CLINIC_EMAIL = 'appointments@aasthabonejoint.com';

// 3. Working Hours (Placeholder - update with exact OPD timings)
export const CLINIC_HOURS = [
  { label: 'Mon – Sat (Morning)', time: '10:00 AM – 2:00 PM' },
  { label: 'Mon – Sat (Evening)', time: '5:00 PM – 8:00 PM' },
  { label: 'Sunday', time: 'Emergency / By Prior Appointment' },
];

// 4. Doctor Photo
// Drop Dr. Saurabh Agarwal's real photo in /public/ and update the path below.
export const DOCTOR_PHOTO_SRC = '/dr-saurabh-agarwal-placeholder.jpg';
export const DOCTOR_PHOTO_ALT = 'Dr. Saurabh Agarwal Orthopedic Surgeon Moradabad';

// 5. Google Maps
export const GOOGLE_MAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=Aastha+Bone+and+Joint+Clinic+Moradabad';

// Replace with an exact Google Maps Embed API URL or place embed URL if desired.
export const GOOGLE_MAPS_EMBED_SRC =
  'https://maps.google.com/maps?q=Aastha%20Bone%20and%20Joint%20Clinic%20Moradabad&t=&z=15&ie=UTF8&iwloc=&output=embed';
