export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

export const IMAGE_EXTENSIONS = ["png", "jpg", "jpeg", "webp"];
export const ALLOWED_EXTENSIONS = [...IMAGE_EXTENSIONS, "pdf", "doc", "docx", "txt", "zip"];

// Used by the file input so the browser file picker shows only allowed files
export const ACCEPT_ATTR = ALLOWED_EXTENSIONS.map((ext) => `.${ext}`).join(",");

export function getExtension(fileName) {
  return fileName.split(".").pop().toLowerCase();
}

export function isImageName(fileName) {
  return IMAGE_EXTENSIONS.includes(getExtension(fileName));
}

export function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// Returns an error message, or null if the file is OK
export function validateFile(file) {
  if (!ALLOWED_EXTENSIONS.includes(getExtension(file.name))) {
    return "This file type is not supported. Please choose an image, PDF, DOC/DOCX, TXT or ZIP file.";
  }
  if (file.size > MAX_FILE_SIZE) {
    return `"${file.name}" is ${formatFileSize(file.size)}. The maximum allowed size is 5 MB.`;
  }
  return null;
}

// Reads the file and returns a base64 data URL string
export function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
