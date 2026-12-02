
    if (window.HR && window.HR.pendoAPIKey && getUser().company_id) {
    (function(apiKey){
        (function(p,e,n,d,o){var v,w,x,y,z;o=p[d]=p[d]||{};o._q=[];
        v=['initialize','identify','updateOptions','pageLoad'];for(w=0,x=v.length;w<x;++w)(function(m){
            o[m]=o[m]||function(){o._q[m===v[0]?'unshift':'push']([m].concat([].slice.call(arguments,0)));};})(v[w]);
            y=e.createElement(n);y.async=!0;y.src='https://content.pendo.hackerrank.com/agent/static/'+apiKey+'/pendo.js';
            z=e.getElementsByTagName(n)[0];z.parentNode.insertBefore(y,z);})(window,document,'script','pendo');
    })(window.HR.pendoAPIKey);

        var pendoTracking = function(user){
          
            var skadoosh = typeof Cookies !== 'undefined' && !!Cookies.get('admin_su');
            // in your authentication promise handler or callback
            pendo.initialize({
                visitor: {
                  id: skadoosh ? user.ga_skadoosh_user_id : user.id,  // Required if user is logged in
                  email: user.email,
                  plan: user.company.stripe_plan,
                  skadoosh: skadoosh,
                  internal_account: !!user.company.internal_account,
                  role: user.role,
                  type: user.type,
                  company_owner: user.company_owner,
                  company_admin: user.company_admin
                },
                account: {
                  id: user.company_id, // Highly recommended
                  plan: user.company.stripe_plan
                },
                events: {
                  ready: function () {
                  pendo.addBodyMutationListener();
                },
              }
            });

        pendo.addAltText = function(btnElement) {
        try {
          if (!btnElement || !btnElement.id) {
            return;
          }
          var badgeId = btnElement.id;
          var guideId = badgeId.includes('_pendo-badge_') ? badgeId.split('_pendo-badge_')[1] : "";
          if (pendo.dom("#"+badgeId+ " img")[0]) {
            var guide = pendo.guides.filter(function(elem) {
              return elem.id==guideId;
            })[0];
            var guideName = '';
            if (guide) {
              guideName = guide.name;
            }
            if (guideName.includes("#[")) {
              var guideNameAltText = guideName.substring(guideName.indexOf("#[")+2, guideName.indexOf("]"));
            }

            if(guideName == "Resource Center") {
              pendo.dom("#"+badgeId+ " input")[0].setAttribute('alt', "Resource Center");
            } else if (guideNameAltText) {
              pendo.dom("#"+badgeId+ " img")[0].setAttribute('alt', guideNameAltText);
            } else {
              pendo.dom("#"+badgeId+ " img")[0].setAttribute('alt', "Help badge");
            }
          }
        } catch (e) {
          console.error(e);
        }
      }

        pendo.addBodyMutationListener = function() {
        var target = document.querySelector('body');
        try {
          var observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
              if (mutation.addedNodes.length) {
                if (mutation.addedNodes[0].className.includes("_pendo-badge")) {
                    Array.prototype.slice.call(mutation.addedNodes[0].children).forEach(function(child) {
                      if(child.className.includes("_pendo-image")) {
                        var badgeList = mutation.addedNodes;
                        badgeList.forEach(function(btnElement) {
                          pendo.addAltText(btnElement);
                        });
                      }
                    });
                }
              }
            })
          })
          var config = {
            attributeFilter: ['data-layout'],
            attributes: true,
            childList: true,
            characterData: true,
            subtree: false
          };
          observer.observe(target, config);
        } catch (e) {
          console.error(e);
        }
      }

      
    }
    var __currentUser = getUser();
    var enablePendo = true;
    var __currentUserCompany = __currentUser && __currentUser.company;

    if(__currentUserCompany){
      var isFreemiumUnpaidUser = __currentUserCompany.freemium_interviews_plan && !__currentUserCompany.paid;
      var isPaid = typeof __currentUserCompany.paid === 'boolean';
      /** Do not show for freemium unpaid user**/
      enablePendo = !isFreemiumUnpaidUser && isPaid;
    }

    if (enablePendo) {
      /** Do not initialise pendo for "unpaid" users **/
      pendoTracking(__currentUser);
    }
  }
