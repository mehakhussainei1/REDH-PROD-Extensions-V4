define('BrokerStore.ei1.BrokerAgents.Main.View', [
    'Backbone',
    'BrokerStore.ei1.BrokerAgents.Main.Model',
    'brokerstore_brokeragents.tpl'
], function (Backbone, BrokerAgentsMainModel, brokerstore_brokeragents_tpl) {
    'use strict';

    return Backbone.View.extend({
        template: brokerstore_brokeragents_tpl,

        initialize: function (options) {
            var self = this;
            var brokerId = sessionStorage.getItem('broker_id');
            this.model = new BrokerAgentsMainModel();

            this.model.on('sync', function () {
                self.render();
            });

            if (brokerId) {
                this.model.fetch({
                    data: { brokerid: brokerId }
                });

            }
        },

        getContext: function () {

            var agents = this.model.get('agents') || [];
            agents.sort(function (a, b) {
                if (a.name && a.name.toLowerCase() === "i don't know") return -1;
                if (b.name && b.name.toLowerCase() === "i don't know") return 1;
                return 0;
            });
            var savedName = sessionStorage.getItem('selected_reef_agent') || '';
            if (agents.length > 0 && savedName) {
                _.each(agents, function (agent) {

                    if (agent.name === savedName) {
                        agent.isSelected = true;
                    }
                });
            }
            return {
                showDropdown: agents.length > 0,
                showManualInput: agents.length === 0,
                agents: agents,
                savedAgent: savedName
            };
        }
    });
});
