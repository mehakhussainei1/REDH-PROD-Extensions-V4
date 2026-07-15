<div class="custom-agent-field-section" id="custom-agent-field-section">
    <div class="agent-field-box">
        <h3 class="agent-ques">Who was your Agent?</h3>

        {{#if showDropdown}}
        <select id="reef-agent" name="agent" class="agent-select">
            <!-- <option value="">Select an Agent</option> -->
            {{#each agents}}
            <option value="{{id}}"{{#if isSelected}}selected{{/if}}>{{name}}</option>
            {{/each}}
        </select>
        {{/if}}

        {{#if showManualInput}}
        <input type="text" id="redh-agent-manual" name="agent_manual" value="{{savedAgent}}"
            placeholder="Enter Agent Name">
        {{/if}}
    </div>
</div>