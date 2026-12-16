import { test } from 'fixtures'


test('Example test - create a probtion offender and a SAN 3.2 assessment', async ({ oasys, user, offender, assessment, signing }) => {

    await user.prob.probSanHeadPdu.login()

    const offender1 = await offender.createProbFromStandardOffender()
    await assessment.createProb({ purposeOfAssessment: 'Start of Community Order', assessmentLayer: 'Full (Layer 3)', includeSanSections: 'Yes' })

    await assessment.populateMinimal({ layer: 'Layer 3V2' })

    await signing.signAndLock()

    await user.logout()

})
