import { Page } from '@playwright/test'
import { Element } from 'classes'
import { BaseSanEditPage } from './baseSanEditPage'

export class PractitionerAnalysis extends BaseSanEditPage {


    constructor(page: Page, readonly idPrefix: string) {

        super(page)
    }

    change = new Element.Link(this.page, 'a[href*="summary#practitioner-analysis"]')

    strengths = new Element.Radiogroup<'yes' | 'no'>(this.page, `#${this.idPrefix}_practitioner_analysis_strengths_or_protective_factors`, ['yes', 'no'])
    strengthsYesDetails = new Element.Textbox(this.page, `#${this.idPrefix}_practitioner_analysis_strengths_or_protective_factors_yes_details`)
    strengthsNoDetails = new Element.Textbox(this.page, `#${this.idPrefix}_practitioner_analysis_strengths_or_protective_factors_no_details`)

    riskOfHarm = new Element.Radiogroup<'yes' | 'no'>(this.page, `#${this.idPrefix}_practitioner_analysis_risk_of_serious_harm`, ['yes', 'no'])
    riskOfHarmYesDetails = new Element.Textbox(this.page, `#${this.idPrefix}_practitioner_analysis_risk_of_serious_harm_yes_details`)
    riskOfHarmNoDetails = new Element.Textbox(this.page, `#${this.idPrefix}_practitioner_analysis_risk_of_serious_harm_no_details`)

    riskOfReoffending = new Element.Radiogroup<'yes' | 'no'>(this.page, `#${this.idPrefix}_practitioner_analysis_risk_of_reoffending`, ['yes', 'no'])
    riskOfReoffendingYesDetails = new Element.Textbox(this.page, `#${this.idPrefix}_practitioner_analysis_risk_of_reoffending_yes_details`)
    riskOfReoffendingNoDetails = new Element.Textbox(this.page, `#${this.idPrefix}_practitioner_analysis_risk_of_reoffending_no_details`)

    saveAndContinue = new Element.Button(this.page, `button[value='save']`)
    markAsComplete = new Element.Button(this.page, `button[value='YES']`)
    returnToOASys = new Element.Link(this.page, 'Return to OASys')


    async populateMinimal() {

        await this.strengths.setValue('no')
        await this.riskOfHarm.setValue('no')
        await this.riskOfReoffending.setValue('no')
    }

    async populateWithRiskOfHarm() {

        await this.strengths.setValue('no')
        await this.riskOfHarm.setValue('yes')
        await this.riskOfHarmYesDetails.setValue(`Risk details for ${this.idPrefix}`)
        await this.riskOfReoffending.setValue('no')
    }

    async populateFull() {

        await this.strengths.setValue('yes')
        await this.strengthsYesDetails.setValue(utils.oasysString(1425))
        await this.riskOfHarm.setValue('yes')
        await this.riskOfHarmYesDetails.setValue(utils.oasysString(1425))
        await this.riskOfReoffending.setValue('yes')
        await this.riskOfReoffendingYesDetails.setValue(utils.oasysString(1425))
    }
}
