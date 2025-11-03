import config from '../config';

const API_BASE_URL = `${config.apiBaseUrl}/api`;
const CUSTOMER_STORAGE_KEY = 'profitguard_customer';

/**
 * Auth service for managing customer authentication and session
 */
const auth = {
  /**
   * Login or register a customer with company name
   * @param {string} companyName - Company name
   * @returns {Promise<Object>} Customer data
   */
  async loginOrRegister(companyName) {
    const response = await fetch(`${API_BASE_URL}/customers/login?companyName=${encodeURIComponent(companyName)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Login failed: ${response.status} - ${errorText}`);
    }

    const customer = await response.json();
    this.setCustomer(customer);
    return customer;
  },

  /**
   * Get current logged-in customer from localStorage
   * @returns {Object|null} Customer data or null
   */
  getCustomer() {
    const customerJson = localStorage.getItem(CUSTOMER_STORAGE_KEY);
    if (!customerJson) return null;

    try {
      return JSON.parse(customerJson);
    } catch (error) {
      console.error('Error parsing customer data:', error);
      this.logout();
      return null;
    }
  },

  /**
   * Get customer ID of currently logged-in customer
   * @returns {number|null} Customer ID or null
   */
  getCustomerId() {
    const customer = this.getCustomer();
    return customer ? customer.id : null;
  },

  /**
   * Get company name of currently logged-in customer
   * @returns {string|null} Company name or null
   */
  getCompanyName() {
    const customer = this.getCustomer();
    return customer ? customer.companyName : null;
  },

  /**
   * Check if user is logged in
   * @returns {boolean} True if logged in
   */
  isLoggedIn() {
    return this.getCustomer() !== null;
  },

  /**
   * Save customer data to localStorage
   * @param {Object} customer - Customer data
   */
  setCustomer(customer) {
    localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customer));
    // Dispatch custom event to notify components about login
    window.dispatchEvent(new Event('auth-change'));
  },

  /**
   * Logout current customer
   */
  logout() {
    localStorage.removeItem(CUSTOMER_STORAGE_KEY);
    // Dispatch custom event to notify components about logout
    window.dispatchEvent(new Event('auth-change'));
  },
};

export default auth;
