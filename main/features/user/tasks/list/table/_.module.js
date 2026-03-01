(function() {

  'use strict';

  angular
    .module('org.kireibpm.features.user.tasks.list.table', [
      'ui.router',
      'org.kireibpm.common.moment',
      'org.kireibpm.features.user.tasks.app.config',
      'org.kireibpm.features.user.tasks.app.pref',
      'org.kireibpm.features.user.tasks.app.store',
      'org.kireibpm.features.user.tasks.app.priorities',
      'org.kireibpm.bonitable',
      'org.kireibpm.bonitable.selectable',
      'org.kireibpm.bonitable.sortable',
      'org.kireibpm.bonitable.repeatable',
      'org.kireibpm.bonitable.settings',
      'ui.focus',
      'common.filters',
      'ui.bootstrap.pagination',
      'ui.bootstrap.dropdown',
      'keymaster',
      'ngToast',
      'gettext'
    ]);
})();
