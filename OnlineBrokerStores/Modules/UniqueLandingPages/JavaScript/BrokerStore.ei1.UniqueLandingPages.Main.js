define('BrokerStore.ei1.UniqueLandingPages.Main', [
    'BrokerStore.ei1.UniqueLandingPages.RouterWrapper.View',
    'BrokerStore.ei1.BrokerAgents.Main.View',
    'SC.Configuration'
], function (
    UniqueLandingPagesRouterWrapperView,
    BrokerAgentsView,
    configuration

) {
    'use strict';
    var brokers = configuration.get('brokersConfig.brokerList') || [];
    var BROKER_CONFIG = {};

    brokers.forEach(function (broker) {
        BROKER_CONFIG[broker.brokerId] = {
            name: broker.brokerName,
            header: broker.header,
            footer: broker.footer,
            contact: broker.contact,
            color: broker.color,
            headerlogo: broker.headerLogo
        };
    });

    return {
        mountToApp: function (container) {

            var layout = container.getComponent('Layout');
            var cart = container.getComponent('Cart');
            var environment = container.getComponent('Environment');
            var baseUrl = environment.getSiteSetting().touchpoints.home;
            var checkout = container.getComponent('Checkout');

            // Inject broker agent view into checkout and store selected/manual agent value in sessionStorage
            if (checkout) {
                checkout.addChildView(
                    'BrokerStore.ei1.BrokerAgents.Main.View', function () {
                        return new BrokerAgentsView();
                    });
            }

            // On continue button click, send stored agent, broker, and source URL data from sessionStorage to NetSuite cart fields
            jQuery(document).on('click', '#order-wizard-step-button-continue', function () {

                // ALWAYS re-read latest DOM value
                var selectedId = jQuery('#reef-agent').val();
                var selectedName = jQuery('#reef-agent option:selected').text();

                var manualValue = jQuery('#redh-agent-manual').val();

                // DROPDOWN CASE
                if (selectedId && selectedId !== "") {

                    sessionStorage.setItem(
                        'selected_agent_dropdown',
                        selectedId
                    );
                    sessionStorage.setItem(
                        'selected_agent_name',
                        selectedName
                    );

                }
                // MANUAL INPUT CASE
                else if (manualValue) {

                    sessionStorage.setItem(
                        'selected_agent_manual',
                        manualValue
                    );
                }

                // COMMON VALUE FOR SAME FIELD
                var AgentValue =
                    sessionStorage.getItem('selected_agent_manual') ||
                    sessionStorage.getItem('selected_agent_name');

                var cartFields = [
                    {
                        value: AgentValue,
                        fieldId: 'custbody_ei1_reef_agent'
                    },
                    {
                        sessionKey: 'selected_agent_dropdown',
                        fieldId: 'custbody_ei1_agent_id'
                    },
                    {
                        sessionKey: 'sourceUrl',
                        fieldId: 'custbody_ei1_source_url'
                    },
                    {
                        sessionKey: 'broker_id',
                        fieldId: 'custbody_ei1_broker'
                    }
                ];

                cartFields.forEach(function (field) {
                    var value = field.value || sessionStorage.getItem(field.sessionKey);

                    if (value) {
                        cart.setTransactionBodyField({
                            fieldId: field.fieldId,
                            type: 'string',
                            value: value
                        });
                    }
                });
            });

            // Hide all custom elements in netsuite config table
            brokers.forEach(function (broker) {
                if (broker.header) {
                    $(broker.header).hide();
                }
                if (broker.footer) {
                    $(broker.footer).hide();
                }
            });

            Backbone.history.on('route', function () {

                layout.on('afterShowContent', function () {

                    var currentTouchpoint = environment.getConfig('currentTouchpoint');
                    // Constructing Url to send to netsuite
                    var brokerId = getBrokerId() || sessionStorage.getItem('broker_id');
                    if (brokerId) {
                        sessionStorage.setItem('broker_id', brokerId);
                    }
                    var fragment = Backbone.history.fragment;
                    var uniqueIdentifier = getUniqueIdentifier(); // implement or get from session/data

                    if (brokerId && uniqueIdentifier) {
                        // Construct the URL ourselves
                        var sourceUrl = baseUrl + '/broker/' + brokerId + '/' + uniqueIdentifier;

                        // Save in sessionStorage
                        sessionStorage.setItem('sourceUrl', sourceUrl);
                    }

                    applyBrokerTheme(brokerId);

                    if (brokerId) {
                        $('.login-register-cancel-anchor')
                            .attr('href', '/broker/' + brokerId);
                    }

                    if (sessionStorage.getItem('broker_id')) {
                        var config = BROKER_CONFIG[brokerId];
                        var finalColor = (config && config.color) ? config.color.toLowerCase().trim() : "blue";
                        getHeaderTabDetail(currentTouchpoint, fragment, finalColor);
                    } else {
                        $('html').removeAttr('data-theme');
                        getHeaderTabDetail(currentTouchpoint, fragment, "blue");
                    }

                    if (sessionStorage.getItem('broker_id')) {
                        $('#reef-agent-field').show();
                    } else {
                        $('#reef-agent-field').hide();
                    }

                });

            });

            var PageType = container.getComponent('PageType');

            PageType.registerPageType({
                name: 'Broker Store Standard Page',
                routes: ['broker/:id/:uniqueidentifier'],
                view: UniqueLandingPagesRouterWrapperView,
                options: { layout: layout },
                defaultTemplate: {
                    name: 'brokerstore_standard_plans_page_view.tpl',
                    displayName: 'broker store'
                }
            });

        }
    };
    // Fetch uniqueidentifier from View 
    function getUniqueIdentifier() {
        // Try to get it from sessionStorage
        var uniqueId = sessionStorage.getItem('unique_identifier');
        // If not set yet, default to 'primary'
        if (!uniqueId || uniqueId === 'undefined' || uniqueId === 'null') {
            uniqueId = '';
            sessionStorage.setItem('unique_identifier', uniqueId);
        }

        return uniqueId;
    }
    function getBrokerId() {
        var fragment = Backbone.history.fragment || '';
        var match = fragment.match(/broker\/(\d+)/);
        return match ? match[1] : null;
    }

   

    function applyBrokerTheme(brokerId) {
        var fragment = Backbone.history.fragment || '';
        var config = BROKER_CONFIG[brokerId];

        brokers.forEach(function (broker) {
            if (broker.header) {
                $(broker.header).hide();
            }
            if (broker.footer) {
                $(broker.footer).hide();
            }
        });


        if (!fragment.includes('tertiary')) {
            
            $('#native-header').show();
            $('#individual-member-footer').show();

            if (config) {
                $('html').attr('data-theme', config.name || 'default');

                if (config.headerlogo) {
                    $('#native-header #redh-logo').hide();
                    $(config.headerlogo).show();
                }

                if (config.contact) {
                    $('#individual-member-footer #redh-contact').hide();
                    $(config.contact).css("display", "inline-block");
                }
            } else {
                $('html').removeAttr('data-theme');
            }
            return;
        }

        if (config) {
            $('html').attr('data-theme', config.name || 'default');
            $('#native-header').hide();
            $('#individual-member-footer').hide();
            $(config.header).show();
            $(config.footer).show();
        } else {
            $('#native-header').show();
            $('#individual-member-footer').show();
        }
    }

    function headerStyling(number, type, color) {
        $('#' + number + '-custom').addClass(color + '-circle-fill');
        $("#" + type + "-custom").addClass(color + '-bottom-border');
        $('#' + type + '-text-custom').addClass(color + '-color');
    }

    function getHeaderTabDetail(currentTouchpoint, currentFragment, color) {
        $('.pink-circle-fill, .blue-circle-fill').removeClass('pink-circle-fill blue-circle-fill');
        if (currentTouchpoint == 'home' || currentTouchpoint == 'login') {
            headerStyling("one", "member", color)
        } else if (currentTouchpoint == 'checkout' && currentFragment == 'review') {
            headerStyling('three', 'review', color)

            //Reverse the changes of payment page
            $('#two-custom').removeClass(color + '-circle-fill');
            $("#payment-custom").removeClass(color + '-bottom-border')
            $('#payment-text-custom').removeClass(color + '-color');
        } else if (currentTouchpoint == 'checkout' && currentFragment.includes('opc')) {

            headerStyling('two', 'payment', color)

            //Reverse the changes of review if coming back to payment from review
            $('#two-custom').removeClass('no-circle-fill');
            $("#payment-custom").removeClass('no-bottom-border')
            $('#payment-text-custom').removeClass('no-color');

            $('#three-custom').removeClass(color + '-circle-fill');
            $('#review-custom').removeClass(color + '-bottom-border');
            $('#review-text-custom').removeClass(color + '-color')

        }
    }
});
