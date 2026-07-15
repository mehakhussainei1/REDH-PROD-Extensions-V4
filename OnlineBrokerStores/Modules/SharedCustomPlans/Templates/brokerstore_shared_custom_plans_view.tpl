<!-- This template renders a Brokers REDH landing page of those defined in Router Wrapper view ONLY when a validVendor
value is available from the view context. -->
<div class="home-full-with">
    <div data-cms-area="home_cms_area_2" data-cms-area-filters="path"></div>
    <div class="home-banner-custom">
        <div class="affordable-custom">
            <!-- Desktop title -->
            <h1 class="title-custom-affordable desktop-only">Affordable Healthcare For You and Your Family</h1>

            <!-- Mobile title (split into 2 lines) -->
            <div class="mobile-only">
                <h1 class="title-custom-affordable">Affordable Healthcare For You</h1>
                <h1 class="title-custom-affordable">and Your Family</h1>
            </div>

            <!-- Description: only show on desktop -->
            <div class="desktop-only">
                <p>Individuals and their families have access to simple and</p>
                <p>affordable medical plans that feature $0 for routine primary</p>
                <p>care and low out-of-pocket for hospitalization</p>
            </div>

            <div class="btn-area-custom-affordable">

                <a target="_blank"
                    href="https://enroll.redirecthealth.com/sca-dev-2024-2-0/checkout.ssp?is=login&login=T&origin=home&origin_hash=add-member#login-register"
                    class="enroll-now-custom">Enroll Now</a>

                <!-- <button class="contact-custom">Contact Us</button> -->
                <a target="_blank"
                    href="https://6922554.app.netsuite.com/core/media/media.nl?id=70279&c=6922554&h=v9m21ZwBi3YMBWzryKdbUr7YYo2ol6z67r5WOP2GqIKAQobM&_xt=.pdf">
                    <button class="benefit-summary-btn" style="margin-left: 10px;">Benefit Summary</button>
                </a>
            </div>
        </div>

        <!-- Desktop image -->
        <img class="Desktop desktop-only" src="{{getThemeAssetsPathWithDefault 'img/home-banner.jpg'}}"
            alt="Family Healthcare">

        <!-- Mobile image -->
        <img class="Mobile mobile-only" src="{{getThemeAssetsPathWithDefault 'img/home-banner-mob.png'}}"
            alt="Family Healthcare">

    </div>

    <!-- Description for Second Section -->
    <div class="home-section-custom-wrapper">
        <div class="home-section-custom">
            <h2 class="main-heading">
                Your Health, Your Way: <br>
                <span>Choose a Healthcare Plan That Fits You!</span>
            </h2>
            <p class="sub-heading">
                Discover iEverydayCARE<sup>&reg;</sup> - the healthcare plan that offers no-cost coverage for your most
                common needs giving you 24/7 access to care with less worry and more support.
            </p>

            <div class="home-custom-btn-area">
                <!-- User Age Div -->
                <div class="custom-child-1">
                    <div class="dropdown-section">
                        <h4 class="label-custom">Step 1: Select your age range:</h4>
                        <select id="ageRangeSelect" class="select-custom">
                            <option value="18-44">18 to 44</option>
                            <option value="45-59">45 to 59</option>
                            <option value="60-64">60 to 64</option>
                        </select>
                    </div>

                     <!-- Coverage Tier Div -->
                    <div class="dropdown-section">
                        <h4 class="label-custom">Step 2: Select your coverage:</h4>
                        <select id="coverageSelect" class="select-custom">
                            <option value="PM">Primary Member Only</option>
                            <option value="PS">Member + Spouse</option>
                            <option value="PC">Member + Child(ren)</option>
                            <option value="PF">Family</option>
                        </select>
                    </div>

                    <a target="_blank"
                        href="https://6922554.app.netsuite.com/core/media/media.nl?id=70279&c=6922554&h=v9m21ZwBi3YMBWzryKdbUr7YYo2ol6z67r5WOP2GqIKAQobM&_xt=.pdf">
                        <button class="benefit-summary-btn">Benefit Summary</button>
                    </a>
                </div>

                <!-- Dynamic plans container: hidden template card is cloned via JS to render all API plans -->
                {{#each matchedItems}}
                <div id="plansContainer">
                    <div class="plan-card" id="planTemplate">
                        <h2 class="plan-title">{{this.storedisplayname2}}</h2>
                        <p class="plan-description">{{this.storedetaileddescription}}</p>

                        <div class="price-wrapper">
                            <h4 class="plan-price">{{this.pricelevel5_formatted}}</h4>
                            <p class="plan-period">per month</p>
                        </div>
                        <a href="https://enroll.redirecthealth.com/sca-dev-2024-2-0/checkout.ssp?is=login&login=T&origin=home&origin_hash=add-member#login-register" class="enroll-now-custom">Enroll Now</a>
                    </div>
                </div>
            {{/each}}
            </div>
        </div>
    </div>
</div>

