// RUTA: karma.conf.cjs
module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine'],
    plugins: [
      require('karma-jasmine'),
      require('karma-junit-reporter'),
      require('karma-chrome-launcher')
    ],
    files: [
      // AQUÍ SE BUSCAN LOS ARCHIVOS DE PRUEBAS UNITARIAS (.spec.ts)
      'src/app/**/*.spec.ts'
    ],
    preprocessors: {},
    // AGREGAMOS 'junit' PARA QUE GENERE EL ARCHIVO XML
    reporters: ['progress', 'junit'],
    // CONFIGURACIÓN DEL REPORTE JUNIT XML
    junitReporter: {
      outputDir: 'test-results/junit', // Carpeta donde se creará el XML
      outputFile: 'junit-report.xml',  // Nombre del archivo XML de salida
      useBrowserName: false
    },
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: false,
    browsers: ['ChromeHeadless'],
    singleRun: true,
    concurrency: Infinity
  });
};