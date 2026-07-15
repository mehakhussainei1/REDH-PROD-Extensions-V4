define('BrokerStore.ei1.BrokerAgents.Main.Model',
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
 
    function BrokerStoreAgentsModel () {
        SCModel.call(this);
 
        this.urlRoot = function urlRoot () {
            return Utils.getAbsoluteUrl(
                getExtensionAssetsPath(
                    "Modules/BrokerAgents/SuiteScript2/BrokerStore.ei1.BrokerAgents.Main.Service.ss"
                ), true
            )
        }
    }
 
    BrokerStoreAgentsModel.prototype = Object.create(SCModel.prototype);
    BrokerStoreAgentsModel.prototype.constructor = BrokerStoreAgentsModel;
 
    return BrokerStoreAgentsModel
});
