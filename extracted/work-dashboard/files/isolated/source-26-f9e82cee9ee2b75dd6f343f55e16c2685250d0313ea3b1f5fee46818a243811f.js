
  
  
    if (('performance' in window) && ('timing' in window.performance)) {
      window.addEventListener('load', function() {
        setTimeout(function(){
          var timing = window.performance.timing;
          var obj = {
            referring_url: window.location.pathname,
            fullLoadTime: timing.loadEventEnd - timing.navigationStart,
            // Total time from req start to load
            loadTime: timing.loadEventEnd - timing.fetchStart,
            // Time spent constructing the DOM tree
            domReadyTime: timing.domComplete - timing.domInteractive,
            // Time consumed preparing the new page
            readyStart: timing.fetchStart - timing.navigationStart,
            // Time spent during redirection
            redirectTime: timing.redirectEnd - timing.redirectStart,
            // AppCache
            appcacheTime: timing.domainLookupStart - timing.fetchStart,
            // Time spent unloading documents
            unloadEventTime: timing.unloadEventEnd - timing.unloadEventStart,
            // DNS query time
            lookupDomainTime: timing.domainLookupEnd - timing.domainLookupStart,
            // TCP connection time
            connectTime: timing.connectEnd - timing.connectStart,
            // Time spent during the request
            requestTime: timing.responseEnd - timing.requestStart,
            // Time to first byte for the request
            timeToFirstByte: timing.responseStart - timing.requestStart,
            // Request to completion of the DOM loading
            initDomTreeTime: timing.domInteractive - timing.responseEnd,
            // Load event time
            loadEventTime: timing.loadEventEnd - timing.loadEventStart,
            // Origin of the request
            react: true,
            //isIsomorphic flag
            isIsomorphic: window.HR.isIsomorphic,
            //old css loaded flag
            loadedWithOldCss: window.HR.loadedWithOldCss,
            // server timings
            serverAPITime: window.HR.serverAPITime,
            serverRenderTime: window.HR.serverRenderTime,
          }

          if (('navigation' in window.performance) && ('getEntries' in window.performance)) {
            obj.navigationType = window.performance.navigation.type;
            obj.navigationRedirectCount = window.performance.navigation.redirectCount;
            if (obj.fullLoadTime > 8000) {
              try {
                var entries = window.performance.getEntries();
                if(entries[0].toJSON){
                  obj.networkRequests = entries.map(function(e) {return e.toJSON();});
                }
              } catch (e) {
                //do nothing
              }
            }
          }
          if(hr_metrics && hr_metrics.app_track) hr_metrics.app_track('page-load-metrics', obj);
        }, 1000);
      });
    }
  

  function findCookieValue(cookieName) {
    var cookieString = document.cookie.split(';').find((a) => a.includes(cookieName)) || '';
    return cookieString !== "" ? cookieString.split('=')[1] : "";
  }

  window.addEventListener('load', function() {
    var _pathname = document.location.pathname;

    if(hr_metrics && hr_metrics.batch_track) hr_metrics.batch_track('PageLoad', _pathname + document.location.search, {
        attribute1: _pathname,
        // check if user is in dark mode or not
        attribute2: findCookieValue('user_theme'),
    });

      if (hr_metrics.track_dwell_time && hr_metrics.set_navigation_data) {
          hr_metrics.track_dwell_time(_pathname);
          hr_metrics.set_navigation_data();
      }

      window.addEventListener('beforeunload', function(){

          var _pathname = document.location.pathname;
          if (hr_metrics){
            if(hr_metrics.batch_track) hr_metrics.batch_track('PageClose', _pathname + document.location.search, {
                attribute2: _pathname
            });
            if(hr_metrics.track_dwell_time) hr_metrics.track_dwell_time(_pathname, true);
            if(hr_metrics.batch_track_record) hr_metrics.batch_track_record(true);
          }
      });

  });
  
