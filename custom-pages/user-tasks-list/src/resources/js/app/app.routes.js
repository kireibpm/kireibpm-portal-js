(function() {

  'use strict';

  angular
    .module('org.kireibpm.portal')
    .config(routes);

  function routes($urlRouterProvider) {
    // redirect to bonita.userTasks when context is /
    $urlRouterProvider.when('', function($state) {
      $state.go('bonita.userTasks')
    })
  }

})();
