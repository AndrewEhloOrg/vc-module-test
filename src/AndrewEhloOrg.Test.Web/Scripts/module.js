// Call this to register your module to main application
var moduleName = 'AndrewEhloOrg.Test';

if (AppDependencies !== undefined) {
    AppDependencies.push(moduleName);
}

angular.module(moduleName, [])
    .config(['$stateProvider',
        function ($stateProvider) {
            $stateProvider
                .state('workspace.TestState', {
                    url: '/test',
                    templateUrl: '$(Platform)/Scripts/common/templates/home.tpl.html',
                    controller: [
                        'platformWebApp.bladeNavigationService',
                        function (bladeNavigationService) {
                            var newBlade = {
                                id: 'blade1',
                                controller: 'AndrewEhloOrg.Test.helloWorldController',
                                template: 'Modules/$(AndrewEhloOrg.Test)/Scripts/blades/hello-world.html',
                                isClosingDisabled: true,
                            };
                            bladeNavigationService.showBlade(newBlade);
                        }
                    ]
                });
        }
    ])
    .run(['platformWebApp.mainMenuService', '$state',
        function (mainMenuService, $state) {
            //Register module in main menu
            var menuItem = {
                path: 'browse/test',
                icon: 'fa fa-cube',
                title: 'Test',
                priority: 100,
                action: function () { $state.go('workspace.TestState'); },
                permission: 'test:access',
            };
            mainMenuService.addMenuItem(menuItem);
        }
    ]);
