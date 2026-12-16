const now = String(Date.now())
const htmlmin = require('html-minifier')

module.exports = function (eleventyConfig) {

  eleventyConfig.addWatchTarget('./src/styles/tailwind.config.js')
  eleventyConfig.addWatchTarget('./src/styles/tailwind.css')

  eleventyConfig.addPassthroughCopy({'src/static/meta': './',})
  eleventyConfig.addPassthroughCopy('src/static/docs')
  eleventyConfig.addPassthroughCopy('src/static/fonts')
  eleventyConfig.addPassthroughCopy('src/static/images')
  eleventyConfig.addPassthroughCopy('src/static/js')
  eleventyConfig.addPassthroughCopy('src/robots.txt')
  eleventyConfig.addPassthroughCopy('src/llms.txt')
  eleventyConfig.addPassthroughCopy('src/_headers')

  eleventyConfig.addShortcode('version', function () { return now })

  // Minify html output
  eleventyConfig.addTransform('htmlmin', function (content, outputPath) {
    if (
      process.env.ELEVENTY_PRODUCTION &&
      outputPath &&
      outputPath.endsWith('.html')
    ) {
      return htmlmin.minify(content, {
        useShortDoctype: true,
        removeComments: true,
        collapseWhitespace: true,
      })
    }
    return content
  })

  return {
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dir: {
        input: "src",
        data: "data",
        layouts: "layouts",
        includes: "includes"
    }
  };
};
