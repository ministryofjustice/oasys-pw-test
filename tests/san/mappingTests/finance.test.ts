import { test, Assessment, San } from 'fixtures'
import { getMappingTestOffender } from './mappingTestOffender'
import { paTest } from './practitionerAnalysis'

type TestCase = { ref: number, incomeSource: IncomeSource[], overReliant: SanYesNoUnknown, anyIssues: SanYesNo, howGoodManaging: SanGoodToBad }

// test.describe.configure({ retries: 1 })

for (const mode of ['community']) {//, 'custody']) {
    test(`Mapping test V2 ${mode}: finance`, async ({ oasys, user, offender, assessment, san }) => {

        sanMode = mode as SanMode
        const mappingTestOffender = await getMappingTestOffender()

        // Delete previous assessments so no data gets cloned
        await user.admin.login(sanMode == 'community' ? providers.prob.san : providers.pris.san)
        await offender.searchAndSelectByPnc(mappingTestOffender.pnc)
        await assessment.deleteAll(mappingTestOffender.surname, mappingTestOffender.forename1)
        await user.logout()

        // Create a new SAN assessment
        if (sanMode == 'community') {
            await user.prob.probSanUnappr.login()
        } else {
            await user.pris.prisSanPom.login()
        }
        await offender.searchAndSelectByPnc(mappingTestOffender.pnc)
        let assessmentPk: number
        if (sanMode == 'community') {
            assessmentPk = await assessment.createProb({ purposeOfAssessment: 'Start of Community Order', assessmentLayer: 'Full (Layer 3)' })
        } else {
            assessmentPk = await assessment.createPris({ purposeOfAssessment: 'Start custody', assessmentLayer: 'Full (Layer 3)' })
        }

        let failed = 0

        const testCases: TestCase[] = [
            { ref: 1, incomeSource: null, overReliant: null, anyIssues: null, howGoodManaging: null },
            { ref: 2, incomeSource: ['offending'], overReliant: null, anyIssues: 'yes', howGoodManaging: 'good' },
            { ref: 3, incomeSource: ['offending'], overReliant: null, anyIssues: 'yes', howGoodManaging: 'fairlyGood' },
            { ref: 4, incomeSource: ['carersAllowance', 'offending'], overReliant: null, anyIssues: 'yes', howGoodManaging: 'fairlyBad' },
            { ref: 5, incomeSource: ['disabilityBenefits', 'offending'], overReliant: null, anyIssues: 'yes', howGoodManaging: 'bad' },
            { ref: 6, incomeSource: ['employment', 'offending'], overReliant: null, anyIssues: 'yes', howGoodManaging: 'good' },
            { ref: 7, incomeSource: ['family', 'offending'], overReliant: 'yes', anyIssues: 'yes', howGoodManaging: 'fairlyGood' },
            { ref: 8, incomeSource: ['pension', 'offending'], overReliant: null, anyIssues: 'yes', howGoodManaging: 'fairlyBad' },
            { ref: 9, incomeSource: ['studentLoan', 'offending'], overReliant: null, anyIssues: 'yes', howGoodManaging: 'bad' },
            { ref: 10, incomeSource: ['undeclared', 'offending'], overReliant: null, anyIssues: 'yes', howGoodManaging: 'good' },
            { ref: 11, incomeSource: ['workBenefits', 'offending'], overReliant: null, anyIssues: 'yes', howGoodManaging: 'fairlyGood' },
            { ref: 12, incomeSource: ['other', 'offending'], overReliant: null, anyIssues: 'yes', howGoodManaging: 'fairlyBad' },
            { ref: 13, incomeSource: ['pension'], overReliant: null, anyIssues: 'yes', howGoodManaging: 'bad' },
            { ref: 14, incomeSource: ['noMoney'], overReliant: null, anyIssues: 'no', howGoodManaging: null },
            { ref: 15, incomeSource: ['family', 'offending'], overReliant: 'no', anyIssues: 'no', howGoodManaging: null },
            { ref: 16, incomeSource: ['unknown'], overReliant: null, anyIssues: 'no', howGoodManaging: null },
            { ref: 17, incomeSource: ['family', 'offending'], overReliant: 'unknown', anyIssues: 'no', howGoodManaging: null },
            { ref: 18, incomeSource: ['family', 'pension', 'studentLoan'], overReliant: 'yes', anyIssues: 'no', howGoodManaging: null },
            { ref: 19, incomeSource: ['family', 'pension', 'studentLoan', 'offending'], overReliant: 'no', anyIssues: 'no', howGoodManaging: null },
        ]


        for (const test of testCases) {
            // Get to the right starting screen
            await san.gotoSan('finance', true)
            await san.finance.backToStart()
            // Set values on SAN, return to OASys and check the results
            await scenario(test, san)
            await san.returnToOASys()
            await oasys.clickButton('Previous', true)
            await oasys.clickButton('Next', true)

            log(JSON.stringify(test))
            const scenarioFailed = await checkAnswers(assessmentPk, test, assessment)
            if (scenarioFailed) {
                failed++
            }
            console.log(`Ref ${test.ref} ${scenarioFailed ? 'FAILED' : 'Passed'}`)

        }

        expect(failed).toBe(0)

        // Complete everything needed for PA
        await san.gotoSan('finance', true)
        await san.finance.backToStart()
        await san.finance.page1.incomeSource.setValue(['carersAllowance'])
        await san.finance.saveAndContinue()
        if (sanMode == 'custody') {
            await san.finance.page3.incomeSourceInCustody.setValue(['employment'])
        }
        await san.finance.page3.anyIssues.setValue('yes')
        await san.finance.saveAndContinue()
        await san.finance.page4.howGoodManaging.setValue('good')
        await san.finance.page4.debt.setValue(['no'])
        await san.finance.saveAndContinue()
        await san.finance.page6.wantChanges.setValue('madeChanges')
        await san.finance.saveAndContinue()

        await san.returnToOASys()

        await paTest(assessmentPk, san.finance, oasys, assessment, san)
        await user.logout()
    })
}


async function scenario(test: TestCase, san: San) {

    await san.finance.page1.incomeSource.setValue(test.incomeSource)
    await san.finance.saveAndContinue()
    if (test.incomeSource?.includes('family')) {
        await san.finance.page2.overReliant.setValue(test.overReliant)
        await san.finance.saveAndContinue()
    }
    if (test.anyIssues) {
        await san.finance.page3.anyIssues.setValue(test.anyIssues)
        await san.finance.saveAndContinue()

        if (test.howGoodManaging) {
            await san.finance.page4.howGoodManaging.setValue(test.howGoodManaging)
            await san.finance.saveAndContinue()
        }
    }
}

async function checkAnswers(assessmentPk: number, test: TestCase, assessment: Assessment): Promise<boolean> {

    const section5Answers: OasysAnswer[] = [
        { q: '5.2', a: mapping5_2(test) },
        { q: '5.3', a: mapping5_3(test) },
        { q: '5.4', a: mapping5_4(test) },
        { q: '5.5', a: mapping5_5(test) },
        { q: '5.6', a: mapping5_6(test) },
        { q: '5.97', a: null },
        { q: '5.98', a: null },
        { q: '5.99', a: null },
    ]
    const scAnswers: OasysAnswer[] = [
        { q: 'SC8', a: mappingSc8(test) },
    ]
    const expectedSanSectionAnswers: OasysAnswer[] = [
        { q: 'FI_SAN_SECTION_COMP', a: 'NO' },
    ]
    const section5Failed = await assessment.queries.checkSectionAnswers(assessmentPk, '5', section5Answers, true)
    const scFailed = await assessment.queries.checkSectionAnswers(assessmentPk, 'SKILLSCHECKER', scAnswers, true)
    const sanSectionFailed = await assessment.queries.checkSectionAnswers(assessmentPk, 'SAN', expectedSanSectionAnswers, true)
    return section5Failed || scFailed || sanSectionFailed
}

function mapping5_2(test: TestCase): string {

    return test.anyIssues == 'no' ? '0' : null
}

function mapping5_3(test: TestCase): string {

    if (test.anyIssues == 'no') {
        return '0'
    }
    switch (test.howGoodManaging) {
        case 'good':
        case 'fairlyGood':
            return '0'
        case 'fairlyBad':
            return '1'
        case 'bad':
            return '2'
        default:
            return null
    }
}

function mapping5_4(test: TestCase): string {

    if (test.incomeSource == null) {
        return null
    }
    if (test.incomeSource.includes('offending')) {
        return test.incomeSource.length == 1 ? '2' : '1'
    }
    if (test.incomeSource.includes('unknown')) {
        return 'M'
    }
    return '0'
}

function mapping5_5(test: TestCase): string {

    if (test.incomeSource == null) {
        return null
    }
    if (test.incomeSource.includes('family')) {
        switch (test.overReliant) {
            case 'yes':
                return '2'
            case 'no':
                return '0'
            case 'unknown':
                return 'M'
        }
    }
    return '0'
}

function mapping5_6(test: TestCase): string {

    if (test.anyIssues == 'no') {
        return '0'
    }
    if (test.howGoodManaging == 'fairlyGood' || test.howGoodManaging == 'good') {
        return '0'
    }
    return null
}

function mappingSc8(test: TestCase): string {

    switch (test.howGoodManaging) {
        case 'good':
            return 'YES'
        case 'fairlyGood':
            return 'SOMETIMES'
        case 'fairlyBad':
        case 'bad':
            return 'NOTCONFIDENT'
        default:
            return null
    }
}
