(function() {
  'use strict';

  angular
    .module('org.kireibpm.features.user.tasks.details')
    .controller('TaskDetailsPopupCtrl', TaskDetailsPopupCtrl);

  function TaskDetailsPopupCtrl($modalInstance, taskListStore, updateCount) {

    this.currentTask = taskListStore.currentTask;
    this.updateCount = updateCount;

    this.cancel = function() {
      $modalInstance.dismiss('abort');
    };
  }

})();
