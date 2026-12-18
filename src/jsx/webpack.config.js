/**
 * create script.js from jsx/script.js
 *
 * Compile automatically during development
 * > cd jsx/
 * > webpack --config webpack.config.js --mode development --watch
 */
var path = require('path');
module.exports = {
    entry: path.resolve(__dirname, 'script.js'),
    output: {
      path: path.resolve(__dirname, '../../public/js/'),
      filename: 'script.js'
    },
    resolve: {
      modules: [__dirname, "node_modules"]
    }
    // No babel-loader: the sources are plain ES6 modules
    // (no JSX, no decorators), so webpack alone can bundle them.
}
