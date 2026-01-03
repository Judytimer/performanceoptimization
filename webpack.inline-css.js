// 自定义插件：将CSS内联到HTML
class InlineCssPlugin {
  apply(compiler) {
    compiler.hooks.compilation.tap('InlineCssPlugin', (compilation) => {
      HtmlWebpackPlugin.getHooks(compilation).beforeEmit.tapAsync(
        'InlineCssPlugin',
        (data, cb) => {
          // 在生产环境将CSS内联
          if (compiler.options.mode === 'production') {
            const cssFiles = Object.keys(compilation.assets).filter(
              (file) => file.endsWith('.css')
            );
            
            let inlineCss = '';
            cssFiles.forEach((file) => {
              const asset = compilation.assets[file];
              inlineCss += asset.source();
              delete compilation.assets[file];
            });
            
            if (inlineCss) {
              data.html = data.html.replace(
                '</head>',
                `<style>${inlineCss}</style></head>`
              );
            }
          }
          cb(null, data);
        }
      );
    });
  }
}

module.exports = InlineCssPlugin;

