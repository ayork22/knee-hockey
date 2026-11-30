// Grafana Faro: frontend errors, Web Vitals, network timing and navigation.
// Loaded async from the CDN so a Faro or CDN outage never blocks the app.
// The collector URL is not a secret; it only accepts telemetry.
// Never send kids' names (team owner / player names) or emails to Faro.
(function () {
  var FARO = 'https://unpkg.com/@grafana/faro-web-sdk@2.15.0/dist/bundle/faro-web-sdk.iife.js';
  var TRACING = 'https://unpkg.com/@grafana/faro-web-tracing@2.15.0/dist/bundle/faro-web-tracing.iife.js';
  var prod = location.hostname === 'ayork22.github.io';

  var s = document.createElement('script');
  s.src = FARO;
  s.async = true;
  s.onload = function () {
    window.GrafanaFaroWebSdk.initializeFaro({
      url: 'https://faro-collector-prod-us-west-0.grafana.net/collect/94970310e48f587cd63cf900de968a3f',
      app: { name: 'knee-hockey', version: '1.0.0', environment: prod ? 'production' : 'development' }
    });
    var t = document.createElement('script');
    t.src = TRACING;
    t.async = true;
    t.onload = function () {
      window.GrafanaFaroWebSdk.faro.instrumentations.add(new window.GrafanaFaroWebTracing.TracingInstrumentation());
    };
    document.head.appendChild(t);
  };
  document.head.appendChild(s);
})();
