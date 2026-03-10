angular.module('AndrewEhloOrg.Test')
    .factory('AndrewEhloOrg.Test.webApi', ['$resource', function ($resource) {
        return $resource('api/test');
    }]);
