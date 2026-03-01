(function() {

  'use strict';

  angular.module('org.kireibpm.portal', [
    'ngCookies',
    'gettext',
    'ui.router',
    'angular-growl',
    'org.kireibpm.service.features',
    'org.kireibpm.common.i18n',
    'org.kireibpm.common.resources',
    'org.kireibpm.common.table.resizable',
    'org.kireibpm.common.filters.stringTemplater',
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
    'org.kireibpm.common.filters.date.parser',
    'org.kireibpm.common.resources.store',
    'org.kireibpm.common.directives.bonitaHref',
    'org.kireibpm.features.admin',
    'org.kireibpm.features.user'
  ]);

})();
