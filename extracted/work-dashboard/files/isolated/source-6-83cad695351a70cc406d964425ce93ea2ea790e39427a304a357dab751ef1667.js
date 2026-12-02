
var gtmTracking = function (user){
  if (window.dataLayer) {
    
      var skadoosh = typeof Cookies !== 'undefined' && !!Cookies.get('admin_su');
      window.dataLayer.push({
        'event': 'identify',
        'gaUserId': skadoosh ? user.ga_skadoosh_user_id : user.ga_user_id,
        'companyId': user.company_id,
        'userId': user.id,
        'freeTrialSegment': user.free_trial_segment,
        'stripePlan': user.stripe_plan,
        'companyOwner': user.company_owner,
        'userRole': user.role,
        'skadoosh': skadoosh,
        'internalAccount': !!(user.company && user.company.internal_account),
        'createdAtUnix': user.created_at_unix,
        'rawEmail': user.email,
      });
    

      
    }
}
gtmTracking(getUser());
if (HR.userEmitter && typeof HR.userEmitter.on === 'function') {
  HR.userEmitter.on('initializeNewUser', function(user) {
    gtmTracking(user);
  });
}

