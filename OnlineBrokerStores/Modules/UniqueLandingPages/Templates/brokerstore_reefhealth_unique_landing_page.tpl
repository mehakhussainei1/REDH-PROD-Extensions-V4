<style>
  body {
    font-family: 'Montserrat', sans-serif;
    background-color: #f0f0f2;
    margin: 0;
    color: #333;
  }

  .header-img {
    background: url('https://images.squarespace-cdn.com/content/v1/67112f1a715dec759f7de3d9/246fc1a2-2409-4591-8b20-17cb1fc3001e/iStock-1182118569.jpg?format=1500w') center/cover no-repeat;
    border-radius: 20px;
    height: 300px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 20px;
    color: white;
    font-size: 3.8rem;
    /* font-size: 32px; */
    font-weight: 800;
    text-shadow: 1px 1px 4px rgba(0, 0, 0, 0.4);
    /* width: 85%; */
    width: 70%;
    margin: 0 auto;
    margin-top: 80px;
  }

  .plans {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
    margin-bottom: 40px;
    /* padding: 0px 100px; */
    padding: 0px 200px;
  }

  .plan {
    background-color: white;
    border-radius: 16px;
    /* padding: 24px; */
    padding: 50px 45px; 
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
     max-width: 450px; 
    width: 100%;
    box-sizing: border-box;
    margin: 0 auto;
  }

  .plan h3 {
    margin-top: 0;
    /* font-size: 20px; */
    font-size: 1.6rem;
    font-weight: 700;
    color: #ee2966;
  }

  .plan .price {
    /* font-size: 28px; */
    font-size: 2.8rem;
    /* font-weight: bold; */
    /* margin: 10px 0; */
    margin: 32px 0;
  }

  .plan ul {
    list-style: none;
    padding: 0;
    line-height: 1.6;
  }

  .plan ul li {
    font-size: 14px;
  }

  .bold {
    font-weight:700;
  }

  .faded {
    color: #c1c1c1;
  }

  .cta-button {
    background-color: #ee2966;
    color: white;
    text-align: center;
    padding: 16px 50px;
    border-radius: 8px;
    font-weight: 600;
    max-width: 300px;
    margin: 0 auto;
    text-decoration: none;
    display: block;
  }

  .cta-button:hover {
    background-color: #ed4f80;
    color: white;
  }

  @media (max-width: 960px) {
    .plans {
      padding: 0 10px !important;
      display: flex;
      flex-direction: column;
    }

    .step-form{
      gap: 20px !important;
    }
  }

  @media (max-width: 600px) {
    .plans {
      padding: 0 25px !important;
      display: flex;
      flex-direction: column;
    }

    .step-form{
      gap: 20px !important;
    }

    .header-img {
      width: 90%;
      height: 250px;
      border-radius: 20px;
      color: white;
      font-size: 47px;
      word-wrap: break-word;
      font-weight: 800;
      text-shadow: 1px 1px 4px rgba(0, 0, 0, 0.4);
      margin: 0 auto;
      margin-top: 20px;
      margin-bottom: 20px;
      text-align: center;
      line-height: 45px;
    }

    .plan h3{
      font-size: 22px;   
    }
  }

  .intro-section {
    text-align: center;
    padding: 20px 20px 20px;
    max-width: 900px;
    margin: 0 auto;
  }

  .intro-section h2 {
    font-family: "Montserrat", sans-serif;
    font-size: 26px;
    font-weight: 800;
    margin-bottom: 10px;
  }

  .intro-section .highlight {
    color: #ee2966;
  }

  .intro-section .subtext {
    color: #666;
    font-size: 14px;
    margin-bottom: 30px;
  }

  .step-form {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 50px;
  }

  .step {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .step label {
    font-size: 14px;
    margin-bottom: 5px;
    font-weight: 600;
  }

  .step select {
    /* padding: 8px 12px; */
    border: 1px solid #ccc;
    border-radius: 25px;
    font-size: 14px;
    min-width: 160px;
  }

  .summary-btn {
    padding: 10px 22px;
    border: 2px solid #ee2966;
    background-color: white;
    color: #ee2966;
    border-radius: 25px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease-in-out;
  }

  .summary-btn:hover {
    background-color: #ee2966;
    color: white;
  }

  .summary-btn:focus {
    background-color: #ee2966;
    color: white;
  }

  .plan-desc-list{
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 20px;
  }
</style>

<!-- This template renders a custom reefHealth landing page ONLY when a vendor id 313828(reefHealth) is available  from the view context. -->
<div class="header header-img">Reef Benefit Plans</div>

<div class="intro-section">
  <h2 class="highlight">Your Health, Your Way:<br><span class="highlight">Choose a Healthcare Plan That Fits You!</span></h2>
  <p class="subtext">Discover iEverydayCARE® – the healthcare plan that offers no-cost coverage for your most common
    needs, giving you 24/7 access to care with less worry and more support.</p>

  <!-- User Age Div -->
  <div class="step-form">
    <div class="step">
      <label>Step 1: Select your age range:</label>
      <select id="ageRangeSelect">
        <option value="18-44">18 to 44</option>
        <option value="45-59">45 to 59</option>
        <option value="60-64">60 to 64</option>
      </select>
    </div>

    <!-- Coverage Tier Div -->
    <div class="step">
      <label>Step 2: Select your coverage:</label>
      <select id="coverageSelect">
        <option value="PM">Primary Member Only</option>
        <option value="PS">Primary Member + Spouse</option>
        <option value="PC">Primary Member + Child(ren)</option>
        <option value="PF">Primary Member + Family</option>
      </select>
    </div>

    <div class="step">
      <a target="_blank"
        href="{{matchedItems.1.custitem_ei1_pdf_url}}"
        class="summary-btn" id="getSummary">Benefit Summary</a>
    </div>
  </div>
</div>

<!-- Iterates over matchedItems and dynamically renders a plan card for each item with name, price, description, and enroll link -->
<div class="plans">
  {{#each matchedItems}}
  <div class="plan">
    <h3 id="itemname-{{@index}}">{{this.storedisplayname2}}</h3>
    <div class="price" id="price-{{@index}}">{{this.pricelevel5_formatted}}</div>
    <div class="plan-desc-list" id="description-{{@index}}">{{{this.storedetaileddescription}}}</div>
    <a class="cta-button" style="text-decoration: none; color: white"
      href="https://enroll.redirecthealth.com/sca-dev-2024-2-0/checkout.ssp?is=login&login=T&origin=home&origin_hash=add-member#login-register">Enroll
      Now</a>
  </div>
  {{/each}}
</div>