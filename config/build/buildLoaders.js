const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = function buildLoaders(options) {
  const isDev = options.mode === 'development';

  const scssLoader = {
    test: /\.s[ac]ss$/i,
    use: [
      isDev ? 'style-loader' : MiniCssExtractPlugin.loader,
      'css-loader',
      'sass-loader',
    ],
  };

  return [scssLoader];
};
