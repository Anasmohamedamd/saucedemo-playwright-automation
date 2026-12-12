export const ERRORS = {
  invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
  usernameRequired: 'Epic sadface: Username is required',
  passwordRequired: 'Epic sadface: Password is required',
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
};

export const CHECKOUT_ERRORS = {
  firstNameRequired: 'Error: First Name is required',
  lastNameRequired: 'Error: Last Name is required',
  postalCodeRequired: 'Error: Postal Code is required',
};

export const OVERVIEW = {
  heading: 'Checkout: Overview',
  payment: 'SauceCard #31337',
  shipping: 'Free Pony Express Delivery!',
  taxRate: 0.08,
};

export const notLoggedInError = (path: string) =>
  `Epic sadface: You can only access '${path}' when you are logged in.`;

export const ORDER_CONFIRMATION = {
  heading: 'Checkout: Complete!',
  message: 'Thank you for your order!',
};