(function () {

  'use strict';

  angular.module('org.kireibpm.features.user.tasks.list', [
    'org.kireibpm.features.user.tasks.app',
    'org.kireibpm.features.user.tasks.filters',
    'org.kireibpm.features.user.tasks.list.table',
    'org.kireibpm.features.user.tasks.details',
    'org.kireibpm.features.user.tasks.app.config',
    'org.kireibpm.features.user.tasks.list.comments',
    'org.kireibpm.features.user.tasks.app.store',
    'org.kireibpm.templates',
    'org.kireibpm.portalTemplates',
    'ui.bootstrap.tpls',
    'as.sortable'
  ]);

})();
