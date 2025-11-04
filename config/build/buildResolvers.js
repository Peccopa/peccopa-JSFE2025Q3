module.exports = function buildResolvers(options) {
  return {
    extensions: ['.js', '.scss', '.css'],
    alias: {
      '@': options.paths.src,
      // '@@': options.paths.sections,
    },
  };
};
