define('BrokerStore.ei1.UniqueLandingPages.View', [
    'PageType.Base.View',
    'brokerstore_reefhealth_unique_landing_page.tpl',
    'brokerstore_indipop_unique_landing_page.tpl',
    'SC.Configuration',
    'jQuery'
], function (
    PageTypeBaseView,
    brokerstore_reefhealth_unique_landing_page_tpl,
    brokerstore_indipop_unique_landing_page_tpl,
    configuration,
    jQuery
) {
    'use strict';

    return PageTypeBaseView.PageTypeBaseView.extend({
        initialize: function (options) {
            this.options = options;
            this.brokerId = sessionStorage.getItem('broker_id');
            var brokers = configuration.get('brokersConfig.brokerList') || [];

            var broker = brokers.find(broker =>
                broker.brokerId === this.brokerId
            );
            
            if (!broker) {
                Backbone.history.navigate('page-not-found', { trigger: true });
                return;
            }

            this.currentBrokerName = broker.brokerName;
            if (!broker.brokerTemplate) {
                Backbone.history.navigate('page-not-found', { trigger: true });
                return;
            }
            this.template = broker.brokerTemplate;
        },

        beforeShowContent: function () {
            var self = this;
            var deferred = jQuery.Deferred();
            var container = self.options.container;
            var layOut = container.getComponent("Layout");
            var brokerId = self.options.routerArguments[0];  // gives 313828
            var uniqueIdentifier = self.options.routerArguments[1];

            if (brokerId == 311010 && uniqueIdentifier == 'tertiary') {
                window.location.href = '/sca-dev-2024-2-0/checkout.ssp?is=login&login=T&origin=home&origin_hash=add-member#login-register';
                deferred.resolve();
                return deferred;
            }

            var ageRange = "18-44";
            var coverage = "PM";

            fetchItemDetails()
                .then(function (itemsData) {
                    self.itemsData = itemsData;
                    self.itemsDatarender(ageRange, coverage, false, self.currentBrokerName);
                    deferred.resolve();
                })
                .catch(function (error) {
                    console.error('Error fetching item details:', error);
                    self.itemsData = { items: [] };
                    deferred.resolve();
                });
            return deferred;

            function fetchItemDetails() {
                var apiUrl = '/api/items?fieldset=details&commercecategoryname=Reef Plans';

                return fetch(apiUrl)
                    .then(function (response) {
                        if (!response.ok) {
                            throw new Error('Network response was not ok');
                        }
                        return response.json();
                    });
            }
        },

        getEvents: function () {
            return {
                'change #ageRangeSelect': 'getdetails',
                'change #coverageSelect': 'getdetails',
            };
        },

        getdetails: function () {
            var ageRange = jQuery('#ageRangeSelect').val();
            var coverage = jQuery('#coverageSelect').val();
            this.itemsDatarender(ageRange, coverage, true, this.currentBrokerName);
        },

        itemsDatarender: function (ageRange, coverage, flag, activeName) {
            if (ageRange && coverage) {

                var allItems = this.itemsData.items;
                var matchedItems = allItems.filter(function (item) {
                    var brokers = item.custitem_ei1_broker || "";
                    var brokerMatch = false;

                    if (typeof brokers === "string") {
                        var brokerArray = brokers.split(",");
                        brokerMatch = brokerArray.some(function (broker) {
                            return broker.toLowerCase().includes(activeName.toLowerCase());
                        });
                    }

                    return item.custitem_ei1_age_band === ageRange &&
                        item.custitem_ei1_fam_tier_comp_code === coverage &&
                        brokerMatch;
                });

                this.matchedItems = matchedItems;
                matchedItems.sort(function (a, b) {
                    return parseInt(a.pricelevel5) - parseInt(b.pricelevel5);
                });

                if (flag === true) {
                    for (var i = 0; i < matchedItems.length; i++) {
                        $("#itemname-" + i).html(matchedItems[i].storedisplayname2);
                        $("#price-" + i).html(matchedItems[i].pricelevel5_formatted);
                        $("#description-" + i).html(matchedItems[i].storedetaileddescription);
                    }
                }
            } else {
                console.warn('Both age range and coverage must be selected.');
            }
        },

        getContext: function () {
            return {
                matchedItems: this.matchedItems,
                brokerName: this.currentBrokerName
            };
        }
    });
});

