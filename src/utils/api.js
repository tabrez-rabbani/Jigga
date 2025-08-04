// Base API URL - Updated to point to Next.js backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

/**
 * Send a contact form submission
 * @param {Object} formData - The contact form data
 * @returns {Promise} - Response from the API
 */
export const submitContactForm = async (formData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });
    
    return await response.json();
  } catch (error) {
    console.error('Error submitting contact form:', error);
    throw new Error('Failed to submit contact form');
  }
};

/**
 * Send a callback request
 * @param {Object} formData - The callback request data
 * @returns {Promise} - Response from the API
 */
export const submitCallbackRequest = async (formData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/callback`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });
    
    return await response.json();
  } catch (error) {
    console.error('Error submitting callback request:', error);
    throw new Error('Failed to submit callback request');
  }
};

/**
 * Submit a franchise application
 * @param {Object} formData - The franchise application data
 * @returns {Promise} - Response from the API
 */
export const submitFranchiseApplication = async (formData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/franchise`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });
    
    return await response.json();
  } catch (error) {
    console.error('Error submitting franchise application:', error);
    throw new Error('Failed to submit franchise application');
  }
};