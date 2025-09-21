const { EleventyVitePlugin } = require("@11ty/eleventy-plugin-vite");
const vitePlugin = require("@vitejs/plugin-react");

module.exports = function(eleventyConfig) {
  // Add Vite and React support
  eleventyConfig.addPlugin(EleventyVitePlugin, {
    viteOptions: {
      plugins: [vitePlugin()]
    }
  });

  // Copy static assets
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/images");

  // Watch for changes
  eleventyConfig.addWatchTarget("src/components/**/*.jsx");
  eleventyConfig.addWatchTarget("src/css/**/*.css");

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      layouts: "_includes/layouts"
    }
  };
};
