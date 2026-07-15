define('BrokerStore.ei1.SharedCustomPlans.View', [
    'PageType.Base.View',
    'brokerstore_shared_custom_plans_view.tpl',
    'BrokerStore.ei1.UniqueLandingPages.Model',
    'SC.Configuration',
    'jQuery',
    'Backbone'
], function (
    PageTypeBaseView,
    brokerstore_shared_custom_plans_view_tpl,
    BrokerValidationModel,
    configuration,
    jQuery,
    Backbone
) {
    'use strict';

    return PageTypeBaseView.PageTypeBaseView.extend({

        template: brokerstore_shared_custom_plans_view_tpl,

        initialize: function (options) {
            this.options = options;
            this.brokerId = sessionStorage.getItem('broker_id');
            this.uniqueIdentifier = sessionStorage.getItem('unique_identifier');
            this.model = new BrokerValidationModel();
              this.model.fetch({ data: { internalid: this.brokerId } })
                .then(function (response) {
                    if (!response.success || !response.hasBrokerStore) {
                        Backbone.history.navigate('page-not-found', { trigger: true });
                        deferred.reject();
                        return;
                    }
                });

            // Default values
            this.selectedAge = "18-44";
            this.selectedCoverage = "PM";

            var secondaryBrokers = configuration.get('brokersConfig.secondaryBrokerList', []);

            // Broker mappping
            if (this.uniqueIdentifier === "secondary") {
                var self = this;
                // Check in configuration that broker id exist
                var matchedBroker = secondaryBrokers.filter(function (broker) {
                    return broker.brokerId === self.brokerId;
                })[0]; // pick the first match

                // if match set the name
                this.currentBrokerName = matchedBroker ? matchedBroker.brokerName : "";

                if (!this.currentBrokerName) {
                    Backbone.history.navigate('page-not-found', { trigger: true });
                    return;
                }
            } else if (this.uniqueIdentifier === "primary") {
                if (this.brokerId == 311010) {
                    window.location.href = '/sca-dev-2024-2-0/checkout.ssp?is=login&login=T&origin=home&origin_hash=add-member#login-register';
                }
                this.currentBrokerName = "";
            } else {
                Backbone.history.navigate('page-not-found', { trigger: true });
                return;
            }
        },

        beforeShowContent: function () {
            var self = this;
            var deferred = jQuery.Deferred();
            sessionStorage.setItem('broker_id', this.brokerId);
           
            // Dynamic Category based on page type
            var category = (this.uniqueIdentifier === "secondary") ? "High IMR Plans" : "Standard Plans";

            this.fetchItemDetails(category)
                .then(function (itemsData) {
                    self.itemsData = itemsData;
                    self.itemsDatarender(self.selectedAge, self.selectedCoverage);
                    deferred.resolve();
                })
                .catch(function (error) {
                    console.error('Error fetching items:', error);
                    self.itemsData = { items: [] };
                    deferred.resolve();
                });

            return deferred;
        },

        fetchItemDetails: function (category) {
            var apiUrl = '/api/items?fieldset=details&commercecategoryname=' + encodeURIComponent(category);
            return jQuery.get(apiUrl);
        },

        getEvents: function () {
            return {
                'change #ageRangeSelect': 'getdetails',
                'change #coverageSelect': 'getdetails',
            };
        },

        getdetails: function () {
            // Fetch value from dropdown
            this.selectedAge = jQuery('#ageRangeSelect').val();
            this.selectedCoverage = jQuery('#coverageSelect').val();

            // Filtering
            this.itemsDatarender(this.selectedAge, this.selectedCoverage);
            this.render();

            // values reset after rendering
            jQuery('#ageRangeSelect').val(this.selectedAge);
            jQuery('#coverageSelect').val(this.selectedCoverage);
        },

        itemsDatarender: function (ageRange, coverage) {
            var self = this;
            if (this.itemsData && this.itemsData.items) {

                this.matchedItems = this.itemsData.items.filter(function (item) {
                    var isBasicMatch = item.custitem_ei1_age_band === ageRange &&
                        item.custitem_ei1_fam_tier_comp_code === coverage;

                    // If secondary then check broker name
                    if (self.uniqueIdentifier === 'secondary') {
                        var brokers = item.custitem_ei1_broker || "";
                        var isBrokerMatch = brokers.toLowerCase().indexOf(self.currentBrokerName.toLowerCase()) !== -1;
                        return isBasicMatch && isBrokerMatch;
                    }

                    return isBasicMatch;
                });

                this.matchedItems.sort(function (a, b) {
                    return parseFloat(a.pricelevel5) - parseFloat(b.pricelevel5);
                });
            }
        },

        getContext: function () {
            return {
                matchedItems: this.matchedItems,
                selectedAge: this.selectedAge,
                selectedCoverage: this.selectedCoverage
            };
        }
    });
});
