
      // Configure NewRelic browser agent to only capture error-level logs
      (function configureNewRelicLogging() {
        if (window.NREUM && window.NREUM.init) {
          window.NREUM.init.logging = window.NREUM.init.logging || {};
          window.NREUM.init.logging.level = 'error';
        }
      })();
    