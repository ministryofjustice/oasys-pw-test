import { BaseAssessmentPage, Element } from 'classes'
import * as CommonTables from 'classes/commonTables'

export class SummarySheet extends BaseAssessmentPage {

    name = 'SummarySheet'
    title = 'Summary Sheet'
    menu: Menu = { type: 'Floating', level1: 'Summary Sheet' }

    summarySheet = new Element.Button(this.page, 'Summary Sheet')
    crimTable = new CommonTables.SummarySheetCrimTable(this.page, 'R4170407686105861', 'Summary Sheet Criminogenic Needs')
    sanCrimTable = new SanCrimTable(this.page, 'R3727391167347737', 'Summary Sheet SAN Criminogenic Needs')

    lowScoringSection1 = new Element.Select(this.page, '#f01_0001')
    lowScoringSection2 = new Element.Select(this.page, '#f01_0002')
    lowScoringSection3 = new Element.Select(this.page, '#f01_0003')
    lowScoringSection4 = new Element.Select(this.page, '#f01_0004')
    lowScoringSection5 = new Element.Select(this.page, '#f01_0005')
    lowScoringSection6 = new Element.Select(this.page, '#f01_0006')
    lowScoringSection7 = new Element.Select(this.page, '#f01_0007')
    lowScoringSection8 = new Element.Select(this.page, '#f01_0008')
    lowScoringSection9 = new Element.Select(this.page, '#f01_0009')
    lowScoringSection10 = new Element.Select(this.page, '#f01_0010')
    reasonsForLowScoringAreas = new Element.Textbox(this.page, '#P1_LOW_SCORE_REASON')

    predictorsTable = new CommonTables.PredictorsTable(this.page, 'R152474483953316113', 'Summary Sheet Predictor Scores')
    weighedScoresTable = new CommonTables.WeightedScoresTable(this.page, 'R4262411784053323', 'Summary Sheet Weighted Scores')
    likelihoodHarmOthersTable = new SummarySheetLikelihoodHarmOthersTable(this.page, 'R4310220450481626', 'Summary Sheet Likelihood of Serious Harm to Others')
    concernsTable = new SummarySheetConcernsTable(this.page, 'R3161211058051917', 'Summary Sheet Concerns')
    maturityScreening = new Element.Text(this.page, '#R8016111128177844')
    learningScreeningTool = new Element.Text(this.page, '#R4877071776276308')

    opd = new Element.Text(this.page, '#P1_MESSAGE_LABEL')
    opdOverrideMessage = new Element.Text(this.page, '#P1_OVERRIDE_MESSAGE_LABEL')
    opdOverride = new Element.Select(this.page, '#P1_OPD_SCREEN_OUT_OVERRIDE')
    opdOverrideReason = new Element.Textbox(this.page, '#P1_OPD_SCREEN_OUT_OVERRIDE_REASON')
    dateCompleted = new Element.Text(this.page, '#R4282622772349750 > div.regionbuttonstop > h2 > span')
}

export class SummarySheetLikelihoodHarmOthersTable extends Element.Table {

    risk = new Element.Column(this.page, Element.ColumnType.Column, `#PARENT_SECTION_QUESTION_${this.id}`, this.id)
    community = new Element.Column(this.page, Element.ColumnType.Column, `#RISK_IN_COMMUNITY_${this.id}`, this.id)
    custody = new Element.Column(this.page, Element.ColumnType.Column, `#RISK_IN_CUSTODY_${this.id}`, this.id)
}

export class SummarySheetConcernsTable extends Element.Table {

    concern = new Element.Column(this.page, Element.ColumnType.Column, '', this.id)
}


type TableRow = { section: string, values: string[] }

export class SanCrimTable extends CommonTables.SummarySheetCrimTable {

    override async checkData(expectedValues: ColumnValues[]) {
        // This table can be in an indeterminite order, therefore need to sort rows before comparing
        // Section name column is mandatory as the first item in the expectedValues

        log('', `Checking values on ${this.name} table`)
        let failed = false

        // Need to convert expected values to an array of rows for sorting
        const expectedRows: TableRow[] = []
        const cols = expectedValues.length

        for (let row = 0; row < expectedValues[0].values.length; row++) {
            const values: string[] = []
            for (let col = 1; col < cols; col++) {
                values.push(expectedValues[col].values[row])
            }
            expectedRows.push({ section: expectedValues[0].values[row], values: values })
        }

        // Get the actual values - retrieve as columns, convert to array of rows as above
        const actualColumns: string[][] = []
        for (let col = 0; col < cols; col++) {
            const columnValues = await (this[expectedValues[col].name as keyof this] as Element.Column).getValues()
            actualColumns.push(columnValues)
        }

        const actualRows: TableRow[] = []

        for (let row = 0; row < actualColumns[0].length; row++) {
            const values: string[] = []
            for (let col = 1; col < cols; col++) {
                values.push(actualColumns[col][row])
            }
            actualRows.push({ section: actualColumns[0][row], values: values })
        }

        // Sort both, and compare
        expectedRows.sort((a, b) => (a.section > b.section) ? 1 : ((b.section > a.section) ? -1 : 0))
        actualRows.sort((a, b) => (a.section > b.section) ? 1 : ((b.section > a.section) ? -1 : 0))


        if (actualRows.length != expectedRows.length) {
            log(`Mismatched row count: expected ${expectedRows.length}, found ${actualRows.length}`)
            failed = true
        } else {
            for (let row = 0; row < expectedRows.length; row++) {
                if (JSON.stringify(actualRows[row]) != JSON.stringify(expectedRows[row])) {
                    log(`Section ${expectedRows[row].section}: expected ${JSON.stringify(expectedRows[row])}, found ${JSON.stringify(actualRows[row])}`)
                    failed = true
                }
            }
        }

        expect(failed).toBeFalsy()
    }
}