const { defineConfig } = require('vite');
const { resolve } = require('path');

module.exports = defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        cart: resolve(__dirname, "src/cart.html"),
        contact: resolve(__dirname, "src/contact.html"),
        login: resolve(__dirname, "src/login.html"),
        products: resolve(__dirname, "src/products.html"),
        about: resolve(__dirname, "src/about.html"),
        signUp: resolve(__dirname, "src/signUp.html"),
      },
    },
  },
});
