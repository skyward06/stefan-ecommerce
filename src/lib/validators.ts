import escape from "validator/es/lib/escape";
import isSlug from "validator/es/lib/isSlug";
import isMongoId from "validator/es/lib/isMongoId";
import unescape from "validator/es/lib/unescape";

export function sanitizeInput(input: string) {
  if (!input) return input;
  return escape(input);
}

export function sanitizeOutput(input: string) {
  if (!input) return input;
  return unescape(input);
}

export function isObjectId(id: string) {
  return isMongoId(id);
}

export function isValidSlug(slug: string) {
  return isSlug(slug);
}

export function isAllValidObjectId(ids: string[]) {
  return ids.every((id) => isObjectId(id));
}

export function validateFileExtension(val: string) {
  if (!val) return true;
  const validExtensions = [".png", ".jpg", ".jpeg", ".svg"];
  return validExtensions.some((ext) => val.toLowerCase().endsWith(ext));
}

// export function isValidCountryCode(code: string) {

//   return
// }
