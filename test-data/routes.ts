export const ROUTES = {
  login: '/',
  products: '/inventory.html',
  cart: '/cart.html',
  checkoutStepOne: '/checkout-step-one.html',
  checkoutStepTwo: '/checkout-step-two.html',
  checkoutComplete: '/checkout-complete.html',
  productDetails: (id: number) => `/inventory-item.html?id=${id}`,
};