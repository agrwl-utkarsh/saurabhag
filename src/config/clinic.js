/**
 * Central clinic configuration & placeholders.
 * Update these values before deploying to production.
 */

// 1. Web3Forms Access Key (https://web3forms.com/)
// Replace with your real Web3Forms access key to receive appointment emails.
export const WEB3FORMS_ACCESS_KEY = 'e2a439fb-69e1-4231-b527-5fdf10952cef';

// 2. Clinic Contact Details
export const CLINIC_PHONE_DISPLAY = '+91 98103 85996';
export const CLINIC_PHONE_TEL = '+919810385996';
export const CLINIC_WHATSAPP_NUMBER = '919810385996'; // Used in https://wa.me/919810385996
export const CLINIC_EMAIL = 'saurabh.24090@gmail.com';

// 3. Working Hours
export const CLINIC_HOURS = [
  { label: 'Monday – Saturday', time: '6:00 PM – 9:00 PM' },
  { label: 'Sunday', time: '12:00 PM – 2:00 PM' },
];

// 4. Google Maps
export const GOOGLE_MAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=Aastha+Bone+and+Joint+Clinic+Moradabad';

// Replace with an exact Google Maps Embed API URL or place embed URL if desired.
export const GOOGLE_MAPS_EMBED_SRC =
  'https://maps.google.com/maps?q=Aastha%20Bone%20and%20Joint%20Clinic%20Moradabad&t=&z=15&ie=UTF8&iwloc=&output=embed';
