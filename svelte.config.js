import adapter from '@sveltejs/adapter-vercel';
 
export default {
  kit: {
    adapter: adapter({
      // see the 'Deployment configuration' section below
    })
  }
};

// svelte.config.js
const preprocess = require('svelte-preprocess');

module.exports = {
    preprocess: preprocess(),
    // ...other svelte options could go here
};