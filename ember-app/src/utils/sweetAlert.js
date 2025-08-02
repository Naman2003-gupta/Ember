import Swal from 'sweetalert2';

/**
 * Show a success alert
 * @param {string} message
 */
export const showSuccess = (message = 'Success!') => {
  Swal.fire({
    icon: 'success',
    title: 'Success',
    text: message,
    confirmButtonColor: '#0081A7',
  });
};

/**
 * Show an error alert
 * @param {string} message
 */
export const showError = (message = 'Something went wrong!') => {
  Swal.fire({
    icon: 'error',
    title: 'Error',
    text: message,
    confirmButtonColor: '#d33',
  });
};

/**
 * Show an informational alert
 * @param {string} message
 */
export const showInfo = (message = 'Here is some information') => {
  Swal.fire({
    icon: 'info',
    title: 'Info',
    text: message,
    confirmButtonColor: '#3085d6',
  });
};

/**
 * Show a warning alert
 * @param {string} message
 */
export const showWarning = (message = 'Warning!') => {
  Swal.fire({
    icon: 'warning',
    title: 'Warning',
    text: message,
    confirmButtonColor: '#f39c12',
  });
};

/**
 * Show a confirmation alert and return a promise
 * @param {string} message
 * @param {string} confirmText
 * @param {string} cancelText
 * @returns {Promise<boolean>}
 */
export const showConfirm = async (
  message = 'Are you sure?',
  confirmText = 'Yes',
  cancelText = 'Cancel'
) => {
  const result = await Swal.fire({
    title: 'Confirm',
    text: message,
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    confirmButtonColor: '#0081A7',
    cancelButtonColor: '#d33',
  });
  return result.isConfirmed;
};
