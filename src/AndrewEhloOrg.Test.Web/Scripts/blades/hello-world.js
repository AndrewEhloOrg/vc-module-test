angular.module('AndrewEhloOrg.Test')
    .controller('AndrewEhloOrg.Test.helloWorldController', ['$scope', 'AndrewEhloOrg.Test.webApi', function ($scope, api) {
        var blade = $scope.blade;
        blade.title = 'Test';

        blade.refresh = function () {
            api.get(function (data) {
                blade.title = 'Test.blades.hello-world.title';
                blade.data = data.result;
                blade.isLoading = false;
            });
        };

        blade.refresh();
    }]);
