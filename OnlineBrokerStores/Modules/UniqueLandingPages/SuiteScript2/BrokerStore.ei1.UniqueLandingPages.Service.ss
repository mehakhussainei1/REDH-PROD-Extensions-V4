/**
* @NApiVersion 2.x
* @NModuleScope Public
*/
define([
    './BrokerStore.ei1.UniqueLandingPages.Model'
], function (
    BrokerStoreei1ReefHealthModel
) {
    'use strict';

    function service (context) {
        var response = {};

        switch (context.request.method) {
            case 'GET':
                response =  BrokerStoreei1ReefHealthModel.get(context.request)
                break;
        }

        context.response.write(JSON.stringify(response));
    }

    return {
        service: service
    }
})