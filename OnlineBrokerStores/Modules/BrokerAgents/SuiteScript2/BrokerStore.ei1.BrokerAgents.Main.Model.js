/**
 * @NApiVersion 2.x
 * @NModuleScope Public
 */
define(['N/search', 'N/log'], function (search, log) {
    'use strict';

    return {
        get: function (request) {
            try {
                var vendorId = request.parameters.brokerid;

                if (!vendorId) {
                    return { success: false, agents: [], message: 'Vendor ID missing' };
                }

                var agents = [];

                var contactSearchObj = search.create({
                    type: "contact",
                    filters:
                        [
                        ["company.internalid", "anyof", vendorId],
                        "AND",
                        ["role", "anyof", "1"]
                    ],
                    columns:
                        [
                            search.createColumn({ name: "internalid", label: "Internal ID" }),
                            search.createColumn({ name: "entityid", label: "Name" })
                        ]
                });
                var searchResultCount = contactSearchObj.runPaged().count;
                log.debug("contactSearchObj result count", searchResultCount);
                contactSearchObj.run().each(function (result) {
                    var contactId = result.getValue({ name: 'internalid'});
                    var contactName = result.getValue({ name: 'entityid'});

                    if (contactId) {
                        agents.push({
                            id: contactId,
                            name: contactName
                        });
                    }
                    return true;
                });

                return {
                    success: true,
                    count: agents.length,
                    agents: agents
                };

            } catch (e) {
                log.error('Error in Broker Model', e.message);
                return { success: false, message: e.message };
            }
        }
    };
});
