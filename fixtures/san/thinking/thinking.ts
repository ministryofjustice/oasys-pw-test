import { BaseSanSection } from '../sanSection'
import { Page1 } from './page1'
import { Page2 } from './page2'
import { Page3 } from './page3'
import { Page4 } from './page4'
import { PractitionerAnalysis } from '../pages'


export class Thinking extends BaseSanSection {

    override readonly sectionName: SanSectionTitle = 'Thinking, behaviours and attitudes'
    override readonly paPrefix = 'thinking_behaviours_attitudes'

    readonly page1 = new Page1(this.page)
    readonly page2 = new Page2(this.page)
    readonly page3 = new Page3(this.page)
    readonly page4 = new Page4(this.page)
    override readonly practitionerAnalysis = new PractitionerAnalysis(this.page, this.paPrefix)

    async populateMinimal(params?: SanPopulationParams, skipPa = false) {

        await this.goto()
        await this.page1.populateMinimal()
        await this.saveAndContinue()
        await this.page2.wantChanges.setValue('madeChanges')
        await this.saveAndContinue()
        if (params?.o1_30Yes) {
            await this.saveAndContinue()
            await this.page4.populateMinimal()
        } else {
            await this.page3.populateMinimal()
        }
        await this.saveAndContinue()
        if (!skipPa) {
            await this.openPractitionerAnalysis()
            await this.practitionerAnalysis.populateMinimal()
            await this.markAsComplete()
        }
    }

    async populateForLst(params: SanPopulationParams) {

        await this.goto()
        await this.page1.awareConsequences.setValue('yes')
        await this.page1.stableBehaviour.setValue('sometimes')
        await this.page1.activitiesLinkedOffending.setValue('no')
        await this.page1.influenced.setValue('yes')
        await this.page1.ableSolveProblems.setValue('yes')
        await this.page1.understandOthers.setValue('no')
        await this.page1.manipulativeBehaviour.setValue('some')
        await this.page1.manageTemper.setValue('no')
        await this.page1.violence.setValue('sometimes')
        await this.page1.impulse.setValue('sometimes')
        await this.page1.hostileOrientation.setValue('no')
        await this.page1.acceptSupervision.setValue('no')
        await this.page1.supportCriminalBehaviour.setValue('no')
        await this.saveAndContinue()
        await this.page2.wantChanges.setValue('madeChanges')
        await this.saveAndContinue()
        if (!params?.o1_30Yes) {
            await this.page3.riskOfSexualHarm.setValue('yes')
        }
        await this.saveAndContinue()
        await this.page4.sexualPreoccupation.setValue('unknown')
        await this.page4.sexualInterests.setValue('no')
        await this.page4.emotionalIntimacy.setValue('sometimes')
    }

    async populateForOpd() {

        await this.goto()

        await this.page1.awareConsequences.setValue('yes')
        await this.page1.stableBehaviour.setValue('yes')
        await this.page1.activitiesLinkedOffending.setValue('no')
        await this.page1.influenced.setValue('yes')
        await this.page1.ableSolveProblems.setValue('yes')
        await this.page1.understandOthers.setValue('no')
        await this.page1.manipulativeBehaviour.setValue('some')
        await this.page1.manageTemper.setValue('no')
        await this.page1.violence.setValue('no')
        await this.page1.impulse.setValue('no')
        await this.page1.hostileOrientation.setValue('no')
        await this.page1.acceptSupervision.setValue('no')
        await this.page1.supportCriminalBehaviour.setValue('no')
        await this.saveAndContinue()
        await this.page2.wantChanges.setValue('madeChanges')
        await this.saveAndContinue()
        await this.page3.riskOfSexualHarm.setValue('no')
        await this.saveAndContinue()
        await this.openPractitionerAnalysis()
        await this.practitionerAnalysis.populateWithRiskOfHarm()
        await this.markAsComplete()
    }

    async populateForSara(params?: SanPopulationParams) {

        await this.goto()

        await this.page1.awareConsequences.setValue('yes')
        await this.page1.stableBehaviour.setValue('yes')
        await this.page1.activitiesLinkedOffending.setValue('no')
        await this.page1.influenced.setValue('yes')
        await this.page1.ableSolveProblems.setValue('yes')
        await this.page1.understandOthers.setValue('no')
        await this.page1.manipulativeBehaviour.setValue('some')
        await this.page1.manageTemper.setValue('no')
        await this.page1.violence.setValue('yes')
        await this.page1.impulse.setValue('sometimes')
        await this.page1.hostileOrientation.setValue('yes')
        await this.page1.acceptSupervision.setValue('no')
        await this.page1.supportCriminalBehaviour.setValue('yes')
        await this.saveAndContinue()
        await this.page2.wantChanges.setValue('madeChanges')
        await this.saveAndContinue()
        if (!params?.o1_30Yes) {
            await this.page3.riskOfSexualHarm.setValue('yes')
        }
        await this.saveAndContinue()
        await this.page4.emotionalIntimacy.setValue('yes')
        await this.page4.sexualPreoccupation.setValue('yes')
        await this.page4.sexualInterests.setValue('yes')
        await this.saveAndContinue()
        await this.openPractitionerAnalysis()
        await this.practitionerAnalysis.populateMinimal()
        await this.markAsComplete()
    }

    async populateForMaturityFlag() {

        await this.goto()
        await this.page1.awareConsequences.setValue('no')
        await this.page1.stableBehaviour.setValue('sometimes')
        await this.page1.activitiesLinkedOffending.setValue('no')
        await this.page1.influenced.setValue('sometimes')
        await this.page1.ableSolveProblems.setValue('some')
        await this.page1.understandOthers.setValue('no')
        await this.page1.manipulativeBehaviour.setValue('some')
        await this.page1.manageTemper.setValue('sometimes')
        await this.page1.violence.setValue('yes')
        await this.page1.impulse.setValue('yes')
        await this.page1.hostileOrientation.setValue('yes')
        await this.page1.acceptSupervision.setValue('no')
        await this.page1.supportCriminalBehaviour.setValue('yes')
        await this.saveAndContinue()
        await this.page2.wantChanges.setValue('madeChanges')
        await this.saveAndContinue()
        await this.page3.riskOfSexualHarm.setValue('no')
        await this.saveAndContinue()
        await this.openPractitionerAnalysis()
        await this.practitionerAnalysis.populateMinimal()
        await this.markAsComplete()
    }

}