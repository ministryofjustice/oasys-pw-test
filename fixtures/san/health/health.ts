import { BaseSanSection } from '../sanSection'
import { Page1 } from './page1'
import { Page2 } from './page2'
import { Page3 } from './page3'
import { PractitionerAnalysis } from '../pages'


export class Health extends BaseSanSection {

    override readonly sectionName: SanSectionTitle = 'Health and wellbeing'
    override readonly paPrefix = 'health_wellbeing'

    readonly page1 = new Page1(this.page)
    readonly page2 = new Page2(this.page)
    readonly page3 = new Page3(this.page)
    override readonly practitionerAnalysis = new PractitionerAnalysis(this.page, this.paPrefix)

    async populateMinimal(skipPa = false) {

        await this.goto()
        await this.page1.populateMinimal()
        await this.saveAndContinue()
        await this.page2.populateMinimal()
        await this.saveAndContinue()
        await this.page3.wantChanges.setValue('madeChanges')
        await this.saveAndContinue()
        if (!skipPa) {
            await this.openPractitionerAnalysis()
            await this.practitionerAnalysis.populateMinimal()
            await this.markAsComplete()
        }
    }

    async populateForLst() {

        await this.goto()
        await this.page1.physicalHealthConditions.setValue('no')
        await this.page1.mentalHealthProblems.setValue('no')
        await this.saveAndContinue()
        await this.page2.learningDifficulties.setValue('some')
    }

    async populateForOpd() {

        await this.goto()

        await this.page1.physicalHealthConditions.setValue('no')
        await this.saveAndContinue()
        await this.page2.describeMentalHealthCondition.setValue('diagnosedEvidenceOfImpact')
        await this.page2.psychTreatment.setValue('yes')
        await this.page2.learningDifficulties.setValue('some')
        await this.page2.coping.setValue('no')
        await this.page2.gambling.setValue(['no'])
        await this.page2.attitude.setValue('positive')
        await this.page2.selfHarmed.setValue('yes')
        await this.page2.selfHarmedDetails.setValue('Details')
        await this.page2.suicide.setValue('no')
        await this.saveAndContinue()
        await this.page3.wantChanges.setValue('madeChanges')
        await this.saveAndContinue()
        await this.openPractitionerAnalysis()
        await this.practitionerAnalysis.populateWithRiskOfHarm()
        await this.markAsComplete()
    }

    async populateForSara() {

        await this.goto()

        await this.page1.physicalHealthConditions.setValue('no')
        await this.saveAndContinue()
        await this.page2.describeMentalHealthCondition.setValue('diagnosedEvidenceOfImpact')
        await this.page2.psychTreatment.setValue('yes')
        await this.page2.learningDifficulties.setValue('some')
        await this.page2.coping.setValue('no')
        await this.page2.attitude.setValue('positive')
        await this.page2.selfHarmed.setValue('yes')
        await this.page2.selfHarmedDetails.setValue('Details')
        await this.page2.suicide.setValue('yes')
        await this.page2.suicideDetails.setValue('Details')
        await this.saveAndContinue()
        await this.page3.wantChanges.setValue('madeChanges')
        await this.saveAndContinue()
        await this.openPractitionerAnalysis()
        await this.practitionerAnalysis.populateMinimal()
        await this.markAsComplete()

    }
}

