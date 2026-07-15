/**
 * @NApiVersion 2.x
 * @NModuleScope TargetAccount
 */
define(['N/search'], function (search) {
    'use strict';

    var BrokerStoreei1Model = {
        get: function (request) {
            try {
                var internalId = request.parameters.internalid;

                if (!internalId) {
                    return {
                        success: false,
                        message: 'Missing vendor internalid parameter'
                    };
                }

                // Lookup vendor
                var vendorLookup = search.lookupFields({
                    type: 'vendor',
                    id: internalId,
                    columns: ['entityid', 'custentity_has_broker']
                });

                // Vendor not found
                if (!vendorLookup || !vendorLookup.entityid) {
                    return {
                        success: false,
                        message: 'Vendor not found'
                    };
                }
                var isVendor = true;

                // Checking hasbroker
                var hasBrokerStore = vendorLookup.custentity_has_broker === true ||
                    vendorLookup.custentity_has_broker === 'T';

                if (!hasBrokerStore) {
                    return {
                        success: false,
                        vendorinternalid: internalId,
                        isVendor: true,
                        hasBrokerStore: false,
                        message: 'This broker has no store'
                    };
                }
                // Only return if checked
                return {
                    success: true,
                    internalid: internalId,
                    vendorname: vendorLookup.entityid,
                    isVendor: isVendor,
                    hasBrokerStore: hasBrokerStore
                };

            } catch (e) {
                log.error('Error in BrokerStoreei1Model.get', e);
                return {
                    success: false,
                    message: e.message
                };
            }
        }
    };

    return BrokerStoreei1Model;
});
