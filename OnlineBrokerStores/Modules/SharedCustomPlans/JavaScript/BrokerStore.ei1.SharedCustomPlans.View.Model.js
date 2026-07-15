define('BrokerStore.ei1.SharedCustomPlans.View.Model',
[
    'SCModel',
    'Utils'
],
function
(
    SCModelModule,
    Utils
) {
    'use strict';

    var SCModel = SCModelModule.SCModel;
 
    function SharedCustomPlansModel () {
        SCModel.call(this);
 
        this.urlRoot = function urlRoot () {
            return Utils.getAbsoluteUrl(
                getExtensionAssetsPath(
                    "Modules/UniqueLandingPages/SuiteScript2/BrokerStore.ei1.UniqueLandingPages.Service.ss"
                ), true
            )
        }
    }
 
    SharedCustomPlansModel.prototype = Object.create(SCModel.prototype);
    SharedCustomPlansModel.prototype.constructor = SharedCustomPlansModel;
 
    return SharedCustomPlansModel
})
