const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const { buildBabelLoader } = require('./babel/buildBabelLoader');

module.exports = function buildLoaders({ mode }) {
  const isDev = mode === 'development';

  const cssLoaderWithModules = {
    loader: 'css-loader',
    options: {
      modules: {
        localIdentName: isDev ? '[path][local]' : '[hash:base64:8]',
      },
    },
  };

  const scssLoader = {
    test: /\.s[ac]ss$/i,
    use: [MiniCssExtractPlugin.loader, cssLoaderWithModules, 'sass-loader'],
  };

  const assetLoader = {
    test: /\.(png|svg|jpg|jpeg|gif|webp)$/i,
    type: 'asset/resource',
    generator: { filename: 'assets/images/[name].[hash:8].[ext]' },
  };

  const soundLoader = {
  test: /\.(mp3|wav)$/i,
  type: 'asset/resource',
  generator: {
    filename: 'assets/sounds/[name].[hash:8].[ext]',
  },
};

  const babelLoader = buildBabelLoader();
  const loaders = [scssLoader, assetLoader, soundLoader];
  !isDev && loaders.push(babelLoader);

  return loaders;
};
