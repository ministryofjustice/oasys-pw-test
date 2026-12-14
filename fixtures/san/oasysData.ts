import { OasysDb } from 'fixtures/oasysDb/oasysDb'

export type Q012 = '0' | '1' | '2'
export type Q012M = '0' | '1' | '2' | 'M'
export type Yn = 'YES' | 'NO'

export class OasysData {

    'o1-30': Yn
    'o2-1': string
    'o2-6': Yn
    'o2-7': Yn
    'o2-7-1': HowManyOthers
    'o2-8': string
    'o2-11': Yn
    'o2-12': string
    'o2-99': Yn
    'o3-4': Q012M
    'o4-3': Q012M
    'o4-8': Q012M
    'o4-9': '0' | '2' | 'M'
    'o6-1': Q012M
    'o6-3': Q012M
    'o6-4': Q012M
    'o6-8': '1' | '2' | '3'
    'o6-9': Yn
    'o8-1': Yn
    'o8-8': Q012M
    'o9-2': Q012M
    'o10-1': Q012
    'o10-4': Q012
    'o10-7_V2_CHILDHOOD': Yn
    'o11-2': Q012
    'o11-4': Q012
    'o11-6': Q012
    'o11-7': Q012
    'o11-9': Q012
    'o12-1': Q012
    'o12-4': Q012
    'o12-9': Q012


    async getOasysData(assessmentPk: number, oasysDb: OasysDb) {

        const query = `select oq.ref_question_code, oa.ref_answer_code, oq.free_format_answer, oq.additional_note
                            from eor.oasys_set os
                            left outer join eor.oasys_section osec
                            on osec.oasys_set_pk = os.oasys_set_pk
                            left outer join eor.oasys_question oq
                            on oq.oasys_section_pk = osec.oasys_section_pk
                            left outer join eor.oasys_answer oa
                            on oa.oasys_question_pk = oq.oasys_question_pk
                            where os.oasys_set_pk = ${assessmentPk}
                            and oq.currently_hidden_ind = 'N'
                            and oq.ref_question_code in (
                                '1.30','2.1','2.6','2.7','2.7.1','2.8','2.11','2.12','2.99',
                                '3.4','4.3','4.8','4.9',
                                '6.1','6.3','6.4','6.8','6.9',
                                '8.1','8.8','9.2',
                                '10.1','10.4','10.7_V2_CHILDHOOD',
                                '11.2','11.4','11.6','11.7','11.9',
                                '12.1','12.4','12.9'
                            ) `

        const qaData: string[][] = await oasysDb.getData(query)

        qaData.forEach((q) => {
            switch (q[0]) {
                case '1.30':
                    this['o1-30'] = q[1] as Yn
                    break
                case '2.1':
                    this['o2-1'] = q[3]
                    break
                case '2.6':
                    this['o2-6'] = q[1] as Yn
                    break
                case '2.7':
                    this['o2-7'] = q[1] as Yn
                    break
                case '2.7.1':
                    this['o2-7-1'] = o2_7_1Lookup[q[1]]
                    break
                case '2.8':
                    this['o2-8'] = q[3]
                    break
                case '2.11':
                    this['o2-11'] = q[1] as Yn
                    break
                case '2.12':
                    this['o2-12'] = q[3]
                    break
                case '2.99':
                    this['o2-99'] = q[1] as Yn
                    break
                case '3.4':
                    this['o3-4'] = q[1] == 'M' ? null : q[1] as Q012
                    break
                case '4.3':
                    this['o4-3'] = q[1] == 'M' ? null : q[1] as Q012
                    break
                case '4.8':
                    this['o4-8'] = q[1] == 'M' ? null : q[1] as Q012
                    break
                case '4.9':
                    this['o4-9'] = q[1] == 'M' ? null : q[1] as '0' | '2'
                    break
                case '6.1':
                    this['o6-1'] = q[1] == 'M' ? null : q[1] as Q012
                    break
                case '6.3':
                    this['o6-3'] = q[1] == 'M' ? null : q[1] as Q012
                    break
                case '6.4':
                    this['o6-4'] = q[1] == 'M' ? null : q[1] as Q012
                    break
                case '6.8':
                    this['o6-8'] = q[1] as '1' | '2' | '3'
                    break
                case '6.9':
                    this['o6-9'] = q[1] as Yn
                    break
                case '8.1':
                    this['o8-1'] = q[1] as Yn
                    break
                case '8.8':
                    this['o8-8'] = q[1] == 'M' ? null : q[1] as Q012
                    break
                case '9.2':
                    this['o9-2'] = q[1] == 'M' ? null : q[1] as Q012
                    break
                case '10.1':
                    this['o10-1'] = q[1] as Q012
                    break
                case '10.4':
                    this['o10-4'] = q[1] as Q012
                    break
                case '10.7_V2_CHILDHOOD':
                    this['o10-7_V2_CHILDHOOD'] = q[1] as Yn
                    break
                case '11.2':
                    this['o11-2'] = q[1] as Q012
                    break
                case '11.4':
                    this['o11-4'] = q[1] as Q012
                    break
                case '11.6':
                    this['o11-6'] = q[1] as Q012
                    break
                case '11.7':
                    this['o11-7'] = q[1] as Q012
                    break
                case '11.9':
                    this['o11-9'] = q[1] as Q012
                    break
                case '12.1':
                    this['o12-1'] = q[1] as Q012
                    break
                case '12.4':
                    this['o12-4'] = q[1] as Q012
                    break
                case '12.9':
                    this['o12-9'] = q[1] as Q012
                    break
            }
        })

    }

}

const o2_7_1Lookup: { [key: string]: HowManyOthers } = {
    '100': '0',
    '110': '1',
    '120': '2',
    '130': '3',
    '140': '4',
    '150': '5',
    '160': '6-10',
    '170': '11-15',
    '180': '15+',
}
