import { Sections, test } from 'fixtures'


test('SAN assessment with excess text in PA sections', async ({ oasys, user, offender, assessment, sections, risk, san, sentencePlan, signing, api }) => {

    await user.prob.probSanHeadPdu.login()

    const offender1 = await offender.createProbFromStandardOffender()
    await assessment.createProb({ purposeOfAssessment: 'Start of Community Order', assessmentLayer: 'Full (Layer 3)', includeSanSections: 'Yes' })

    await sections.offendingInformation.populateMinimal()
    await sections.predictors.populateMinimal()

    await san.gotoSan()
    await san.accommodation.populateMinimal(true)
    await san.accommodation.completePractitionerAnalysisFullText()
    await san.employment.populateMinimal(true)
    await san.employment.completePractitionerAnalysisFullText()
    await san.finance.populateWithMinimalIssues(true)
    await san.finance.completePractitionerAnalysisFullText()
    await san.drugs.populateWithSomeDrugs(true)
    await san.drugs.completePractitionerAnalysisFullText()
    await san.alcohol.populateForSara(true)
    await san.alcohol.completePractitionerAnalysisFullText()
    await san.health.populateMinimal(true)
    await san.health.completePractitionerAnalysisFullText()
    await san.relationships.populateMinimal(true)
    await san.relationships.completePractitionerAnalysisFullText()
    await san.thinking.populateMinimal(null, true)
    await san.thinking.completePractitionerAnalysisFullText()
    await san.offenceAnalysis.populateMinimal()
    await san.returnToOASys()

    await risk.populateWithSpecificRiskLevel('Low', null, true)
    await sentencePlan.populateMinimal()
    await signing.signAndLock()

    let apiFailed = await api.testOneOffender(offender1.probationCrn, 'prob', false, false)
    expect(apiFailed).toBeFalsy()

    await oasys.history(offender1)
    await assessment.createProb({ purposeOfAssessment: 'Review', assessmentLayer: 'Full (Layer 3)', includeSanSections: 'No' })

    apiFailed = await api.testOneOffender(offender1.probationCrn, 'prob', false, false)
    expect(apiFailed).toBeFalsy()

    await checkSection('section3', sections)
    await checkSection('section4', sections)
    await checkSection('section5', sections)
    await checkSection('section6', sections)
    await checkSection('section7', sections)
    await checkSection('section8', sections)
    await checkSection('section9', sections)
    await checkSection('section10', sections)
    await checkSection('section11', sections)
    await checkSection('section12', sections)

    await user.logout()
})

async function checkSection(section: NeedsSection, sections: Sections) {

    const paText = `Strengths and protective factor notes - ${utils.oasysString(1425)}\nArea linked to serious harm notes - ${utils.oasysString(1425)}\nRisk of reoffending notes - ${utils.oasysString(1000)}`

    await sections[section].goto()
    const issues = await sections[section].identifyIssues.getValue()
    expect(issues).toBe(paText)

    await sections[section].markCompleteExpectError('length greater than 4000 characters please reduce the text')
    await sections[section].identifyIssues.setValue(issues.substring(0, 4000))
}

type NeedsSection = 'section3' | 'section4' | 'section5' | 'section6' | 'section7' | 'section8' | 'section9' | 'section10' | 'section11' | 'section12'