/**
 * Header photos from Unsplash (free to use under the Unsplash License).
 * They load straight from images.unsplash.com; change an id here to swap a photo.
 */
const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2400&q=75`;

export const photos = {
  home: u("photo-1623479322729-28b25c16b011"), // developer at a dark desk with code on screen
  radio: u("photo-1478737270239-2f02b77fc618"), // studio microphone
  live: u("photo-1594394489098-74ac04c0fc2e"), // camera filming in a studio
  desk: u("photo-1505209487757-5114235191e5"), // bright desk with monitor and laptop
  code: u("photo-1521185496955-15097b20c5fe"), // laptop with code on a wooden desk
  datacenter: u("photo-1584169417032-d34e8d805e8b"), // data centre aisle
};
