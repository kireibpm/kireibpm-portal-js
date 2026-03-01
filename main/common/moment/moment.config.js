(function() {

  'use strict';

  angular
      .module('org.kireibpm.common.moment')
      .run(configMomentLocale);

  function configMomentLocale(moment, locale) {
    moment.locale(locale.get());
  }

})();
