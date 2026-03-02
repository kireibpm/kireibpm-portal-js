(function() {

  'use strict';

  angular.module('org.kireibpm.portal', [
    'org.kireibpm.features.user.tasks',
    'angular-growl',
    'org.kireibpm.services.topurl',
    'ui.bootstrap',
    'ngAnimate',
    'org.kireibpm.bonitable',
    'org.kireibpm.bonitable.selectable',
    'org.kireibpm.bonitable.repeatable',
    'org.kireibpm.bonitable.sortable',
    'org.kireibpm.bonitable.storable',
    'org.kireibpm.bonitable.settings',
    'org.kireibpm.templates',
    'as.sortable',
    'org.kireibpm.common.resources.store'
  ]);

  angular.module('org.bonitasoft.portal', ['org.kireibpm.portal']);

})();
