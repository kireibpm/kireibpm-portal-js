(function() {
  'use strict';
  /**
   * @ngdoc service
   * @name kireibpm.common.resources.Resources
   * @description
   * Define the resources accessible from the API
   */

  var API_PATH = '../API/';

  /**
   * @internal
   * Parse Content-Range header and return an object with pagination infos
   * @param  {String} strContentRange Content-Range header attribute
   * @return {Object}                 pagination object
   */
  function parseContentRange(strContentRange) {
    if (!strContentRange) {
      return {};
    }
    var arrayContentRange = strContentRange.split('/');
    var arrayIndexNumPerPage = arrayContentRange[0].split('-');
    return {
      total: parseInt(arrayContentRange[1], 10),
      index: parseInt(arrayIndexNumPerPage[0], 10),
      currentPage: parseInt(arrayIndexNumPerPage[0], 10) + 1,
      numberPerPage: parseInt(arrayIndexNumPerPage[1], 10)
    };
  }

  var resourceDecorator = [
    '$delegate',
    function($delegate) {
      return function(url, paramDefaults, actions, options) {
        actions = angular.extend({}, actions, {
          search: {
            isArray: true,
            interceptor: {
              response: function(response) {
                response.resource.pagination = parseContentRange(
                  response.headers('Content-Range')
                );
                return response;
              }
            }
          },
          update: {
            method: 'PUT'
          }
        });
        return $delegate(url, paramDefaults, actions, options);
      };
    }
  ];

  var module = angular
    .module('org.kireibpm.services.resources', ['ngResource'])
    .constant('API_PATH', API_PATH)

    .config([
      '$provide',
      '$httpProvider',
      function($provide, $httpProvider) {
        $httpProvider.interceptors.push('unauthorizedResponseHandler');
        $provide.decorator('$resource', resourceDecorator);
      }
    ])

    .factory('unauthorizedResponseHandler', [
      '$q',
      '$window',
      function($q, $window) {
        return {
          responseError: function(rejection) {
            if (rejection.status === 401 || rejection.status === 503) {
              $window.top.location.reload();
            }
            return $q.reject(rejection);
          }
        };
      }
    ]);

  (function(resources) {
    angular.forEach(resources, function(path, name) {
      module.factory(name, [
        '$resource',
        function($resource) {
          return $resource(API_PATH + path + '/:id', { id: '@id' });
        }
      ]);
    });
  })({
    actorAPI: 'bpm/actor',
    actorMemberAPI: 'bpm/actorMember',
    archivedCaseAPI: 'bpm/archivedCase',
    caseAPI: 'bpm/case',
    categoryAPI: 'bpm/category',
    customPageAPI: 'portal/page',
    flowNodeAPI: 'bpm/flowNode',
    formMappingAPI: 'form/mapping',
    groupAPI: 'identity/group',
    humanTaskAPI: 'bpm/humanTask',
    i18nAPI: 'system/i18ntranslation',
    membershipAPI: 'identity/membership',
    personalDataAPI: 'identity/personalcontactdata',
    processAPI: 'bpm/process',
    processConnectorAPI: 'bpm/processConnector',
    processResolutionProblemAPI: 'bpm/processResolutionProblem',
    processSupervisorAPI: 'bpm/processSupervisor',
    processParameterAPI: 'bpm/processParameter',
    professionalDataAPI: 'identity/professionalcontactdata',
    profileAPI: 'portal/profile',
    roleAPI: 'identity/role',
    archivedTaskAPI: 'bpm/archivedHumanTask',
    userAPI: 'identity/user'
  });
})();
