(function () {
  'use strict';

  angular
    .module('org.kireibpm.features.admin.processes.details', [
      'ngAnimate',
      'ui.router',
      'ui.bootstrap',
      'gettext',
      'org.kireibpm.service.token',
      'angular-growl',
      'org.kireibpm.services.topurl',
      'org.kireibpm.common.directives.bonitaHref',
      'org.kireibpm.common.directives.toggleButton',
      'org.kireibpm.common.resources',
      'org.kireibpm.features.admin.processes.details.actorMapping',
      'org.kireibpm.features.admin.processes.editActorMembers',
      'org.kireibpm.services.topurl',
      'org.kireibpm.features.admin.processes.details.information',
      'org.kireibpm.features.admin.processes.details.processConnectors',
      'org.kireibpm.features.admin.processes.details.params',
      'org.kireibpm.service.process.resolution',
      'org.kireibpm.common.filters.stringTemplater',
      'org.kireibpm.features.admin.processes.details.monitoringStatus'
    ]);

})();
