/**
* @NApiVersion 2.x
* @NModuleScope Public
*/
define([
    './BrokerStore.ei1.BrokerAgents.Main.Model'
], function (
    BrokerStoreAgentsModel
) {
    'use strict';

    function service (context) {
        var response = {};

        switch (context.request.method) {
            case 'GET':
                response = BrokerStoreAgentsModel.get(context.request);
                break;
        }

        context.response.write(JSON.stringify(response));
    }

    return {
        service: service
    };
});