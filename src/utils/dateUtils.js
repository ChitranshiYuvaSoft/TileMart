/**
 * Common date formatting utilities
 * Use these functions throughout the application for consistent date formatting
 */

/**
 * Format date to short format: "12 Jan 2026"
 * @param {string|Date} date - Date string or Date object
 * @param {string} fallback - Fallback text if date is invalid (default: "N/A")
 * @returns {string} Formatted date string
 */
export const formatDate = (date, fallback = "N/A") => {
  if (!date) return fallback;
  try {
    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) return fallback;
    return dateObj.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch (error) {
    return fallback;
  }
};

/**
 * Format date with time: "12 Jan 2026, 10:42 AM"
 * @param {string|Date} date - Date string or Date object
 * @param {string} fallback - Fallback text if date is invalid (default: "N/A")
 * @returns {string} Formatted date and time string
 */
export const formatDateWithTime = (date, fallback = "N/A") => {
  if (!date) return fallback;
  try {
    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) return fallback;
    return dateObj.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch (error) {
    return fallback;
  }
};

/**
 * Format date with long month name: "12 January 2026"
 * @param {string|Date} date - Date string or Date object
 * @param {string} fallback - Fallback text if date is invalid (default: "N/A")
 * @returns {string} Formatted date string with long month name
 */
export const formatDateLong = (date, fallback = "N/A") => {
  if (!date) return fallback;
  try {
    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) return fallback;
    return dateObj.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch (error) {
    return fallback;
  }
};

/**
 * Format date with long month name and time: "12 January 2026, 10:42 AM"
 * @param {string|Date} date - Date string or Date object
 * @param {string} fallback - Fallback text if date is invalid (default: "N/A")
 * @returns {string} Formatted date and time string with long month name
 */
export const formatDateLongWithTime = (date, fallback = "N/A") => {
  if (!date) return fallback;
  try {
    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) return fallback;
    return dateObj.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch (error) {
    return fallback;
  }
};

/**
 * Format time only: "10:42 AM"
 * @param {string|Date} date - Date string or Date object
 * @param {string} fallback - Fallback text if date is invalid (default: "N/A")
 * @returns {string} Formatted time string
 */
export const formatTime = (date, fallback = "N/A") => {
  if (!date) return fallback;
  try {
    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) return fallback;
    return dateObj.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch (error) {
    return fallback;
  }
};
