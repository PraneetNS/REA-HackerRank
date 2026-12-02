
  HR.ga4MeasurementId = "G-0QME21KCCM";
  var getUser = (function () {
    var userData;
    if (HR.userEmitter && typeof HR.userEmitter.on === 'function') {
      HR.userEmitter.on('initializeNewUser', function(user) {
        userData = user;
      });
    }
    try {
      if (typeof userData === 'undefined') {
        var initialDataElm = document.querySelector('#initialUserData');
        userData = JSON.parse(decodeURI(initialDataElm.innerHTML));
        initialDataElm.remove();
      }
    } catch (e) {
      userData = {};
      console.log('No initial User data found');
    }
    return function () {
      return userData;
    };
  })();
