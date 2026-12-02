
  
  (function() {
    if(typeof hr_metrics !== 'undefined' && hr_metrics.init ) {
        hr_metrics.init({
          product: 'hackerrankx',
          use_cookie: true,
          uid_cookie_key: 'hackerrankx_mixpanel_token',
          uid_token_cookie_key: 'metrics_user_identifier',
          session_cookie_key: 'session_id',
          metrics_endpoint:  'https://metrics.hackerrank.com/metrics' 
        });
    }
  })();
  
  (function(h) {
    window.hr_metrics = h;
    if (!h.loaded) {
      var a = ['track', 'batch_track', 'app_track', 'externalService', 'init', 'batch_track_record', 'track_dwell_time', 'set_navigation_data'];
      for (var i = 0; i < a.length; i++) {
        if (!h[a[i]]) {h[a[i]] = function() {};}
      }
    }
  })(window.hr_metrics || {});


  
  HR.hrwUserInfo = {};

  function setHrwUserInfo(user) {
    if (!(user && user.email)) return;
    HR.hrwUserInfo = {
      userId: user.userId,
      companyId: user.companyId
    }
  }

  setHrwUserInfo(getUser());
  if (!HR.isIsomorphic) {
    if (HR.userEmitter && typeof HR.userEmitter.on === 'function') {
      HR.userEmitter.on('initializeNewUser', function(user) {
        setHrwUserInfo(user);
      });
    }
  }

