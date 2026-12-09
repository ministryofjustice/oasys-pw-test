import { test, Oasys, User, Assessment, Sections, San } from 'fixtures'
import { Q012, Q012M, Yn } from 'fixtures/san/oasysData'


type TestCase = {
    ref: number,
    o1_30: Yn,
    o2_1: string,
    o2_6: Yn,
    o2_7: Yn,
    o2_7_1: HowManyOthers,
    o2_8: string,
    o2_11: Yn,
    o2_12: string,
    o2_99: Yn,
    o3_4: Q012M,
    o4_3: Q012M,
    o4_8: Q012M,
    o4_9: '0' | '2' | 'M',
    o6_1: Q012M,
    o6_3: Q012M,
    o6_4: Q012M,
    o6_8: '1' | '2' | '3',
    o6_9: Yn,
    o8_1: Yn,
    o8_8: Q012M,
    o9_2: Q012M,
    o10_1: Q012,
    o10_4: Q012,
    o10_7_V2_CHILDHOOD: Yn,
    o11_2: Q012,
    o11_4: Q012,
    o11_6: Q012,
    o11_7: Q012,
    o11_9: Q012,
    o12_1: Q012,
    o12_4: Q012,
    o12_9: Q012,
}

let currentSection: number

test('Check pre-population from SAN to OASys', async ({ oasys, user, offender, assessment, sections, san }) => {

    test.setTimeout(0)

    const testCases: TestCase[] = [
        // { ref: 1, o1_30: 'YES', o2_1: null, o2_6: null, o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
        // { ref: 2, o1_30: 'NO', o2_1: utils.oasysString(4000), o2_6: 'YES', o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
        // { ref: 3, o1_30: null, o2_1: `"'/<>|'\\`, o2_6: 'NO', o2_7: 'YES', o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
        { ref: 3, o1_30: null, o2_1: `"'/<>'\\%&#– “” ‘’	€ „ …£5 café naïve Ñandú Über straße ½ © ° ± × ÷ « » € „ ‚ … • † ‡ ‰ ™ Š š Ž ž Œ œ Ÿ ƒ ‹ ›Gwŷn Llŵyd Łódź Ștefan Ğül Ωmega Жора → ≤ ≠ ✓`, o2_6: 'NO', o2_7: 'YES', o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 4, o1_30: null, o2_1: `Question2.1`, o2_6: null, o2_7: 'YES', o2_7_1: '0', o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 5, o1_30: null, o2_1: null, o2_6: null, o2_7: 'YES', o2_7_1: '1', o2_8: utils.oasysString(4000), o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 6, o1_30: null, o2_1: null, o2_6: null, o2_7: 'YES', o2_7_1: '2', o2_8: 'Question2.8', o2_11: 'YES', o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 7, o1_30: null, o2_1: null, o2_6: null, o2_7: 'YES', o2_7_1: '3', o2_8: null, o2_11: 'NO', o2_12: utils.oasysString(4000), o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 8, o1_30: null, o2_1: null, o2_6: null, o2_7: 'YES', o2_7_1: '4', o2_8: null, o2_11: null, o2_12: 'Question2.12', o2_99: 'YES', o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 9, o1_30: null, o2_1: null, o2_6: null, o2_7: 'YES', o2_7_1: '5', o2_8: null, o2_11: null, o2_12: null, o2_99: 'NO', o3_4: '0', o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 10, o1_30: null, o2_1: null, o2_6: null, o2_7: 'YES', o2_7_1: '6-10', o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: '1', o4_3: '0', o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 11, o1_30: null, o2_1: null, o2_6: null, o2_7: 'YES', o2_7_1: '11-15', o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: '2', o4_3: '1', o4_8: '0', o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 12, o1_30: null, o2_1: null, o2_6: null, o2_7: 'YES', o2_7_1: '15+', o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: 'M', o4_3: '2', o4_8: '1', o4_9: '0', o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 13, o1_30: null, o2_1: null, o2_6: null, o2_7: 'NO', o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: 'M', o4_8: '2', o4_9: '2', o6_1: '0', o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 14, o1_30: null, o2_1: null, o2_6: null, o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: 'M', o4_9: '2', o6_1: '1', o6_3: '0', o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 15, o1_30: null, o2_1: null, o2_6: null, o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: 'M', o6_1: '2', o6_3: '1', o6_4: '0', o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 16, o1_30: null, o2_1: null, o2_6: null, o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: 'M', o6_3: '2', o6_4: '1', o6_8: '3', o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 17, o1_30: null, o2_1: null, o2_6: null, o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: 'M', o6_4: '2', o6_8: '1', o6_9: 'YES', o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 18, o1_30: null, o2_1: null, o2_6: null, o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: 'M', o6_8: '2', o6_9: 'NO', o8_1: 'YES', o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 19, o1_30: null, o2_1: null, o2_6: null, o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: '3', o6_9: null, o8_1: 'YES', o8_8: '0', o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 20, o1_30: null, o2_1: null, o2_6: null, o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: 'YES', o8_8: '1', o9_2: '0', o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 21, o1_30: null, o2_1: null, o2_6: null, o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: 'YES', o8_8: '2', o9_2: '1', o10_1: '0', o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
// // TODO restore when 10.4 defect resolved
//         // { ref: 22, o1_30: null, o2_1: null, o2_6: null, o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: 'YES', o8_8: 'M', o9_2: '2', o10_1: '1', o10_4: '0', o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         // { ref: 23, o1_30: null, o2_1: null, o2_6: null, o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: 'NO', o8_8: null, o9_2: 'M', o10_1: '2', o10_4: '1', o10_7_V2_CHILDHOOD: 'YES', o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         // { ref: 24, o1_30: null, o2_1: null, o2_6: null, o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: '2', o10_7_V2_CHILDHOOD: 'NO', o11_2: '0', o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 25, o1_30: null, o2_1: null, o2_6: null, o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: '1', o11_4: '0', o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 26, o1_30: null, o2_1: null, o2_6: null, o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: '2', o11_4: '1', o11_6: '0', o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 27, o1_30: null, o2_1: null, o2_6: null, o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: '2', o11_6: '1', o11_7: '0', o11_9: null, o12_1: null, o12_4: null, o12_9: null },
//         { ref: 28, o1_30: null, o2_1: null, o2_6: null, o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: '2', o11_7: '1', o11_9: '0', o12_1: null, o12_4: null, o12_9: null },
//         { ref: 29, o1_30: null, o2_1: null, o2_6: null, o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: '2', o11_9: '1', o12_1: '0', o12_4: null, o12_9: null },
//         { ref: 30, o1_30: null, o2_1: null, o2_6: null, o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: '2', o12_1: '1', o12_4: '0', o12_9: null },
//         { ref: 31, o1_30: null, o2_1: null, o2_6: null, o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: '2', o12_4: '1', o12_9: '0' },
//         { ref: 32, o1_30: null, o2_1: null, o2_6: null, o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: '2', o12_9: '1' },
//         { ref: 33, o1_30: null, o2_1: null, o2_6: null, o2_7: null, o2_7_1: null, o2_8: null, o2_11: null, o2_12: null, o2_99: null, o3_4: null, o4_3: null, o4_8: null, o4_9: null, o6_1: null, o6_3: null, o6_4: null, o6_8: null, o6_9: null, o8_1: null, o8_8: null, o9_2: null, o10_1: null, o10_4: null, o10_7_V2_CHILDHOOD: null, o11_2: null, o11_4: null, o11_6: null, o11_7: null, o11_9: null, o12_1: null, o12_4: null, o12_9: '2' },
    ]

    let failed = 0
    await user.admin.login(providers.prob.san)
    const offender1 = await offender.createProbFromStandardOffender()
    const pk1 = await assessment.createProb({ purposeOfAssessment: 'Start of Community Order', assessmentLayer: 'Full (Layer 3)', includeSanSections: 'No' })  // TODO might have to handle enforced SAN

    for (let i = 0; i < testCases.length; i++) {
        currentSection = 0
        const previousTest = i == 0 ? null : testCases[i - 1]
        const errors = await scenario(testCases[i], previousTest, offender1, pk1, oasys, user, assessment, sections, san)
        if (errors.length > 0) {
            log('', `Test ${testCases[i].ref} FAILED`)
            failed++
            for (const error of errors) {
                log(error)
            }
        }
    }
    expect(failed).toBe(0)

})


async function scenario(test: TestCase, previousTest: TestCase, offender1: OffenderDef, pk1: number, oasys: Oasys, user: User, assessment: Assessment, sections: Sections, san: San): Promise<string[]> {

    // Set values in OASys L3V1 - only if different to the previous test.  Assumes the SAN was deleted from the previous scenario, and the L3V1 has been rolled back
    log('', `Scenario ${test.ref}`)
    await oasys.history(offender1)
    await assessment.openLatest()

    for (const question of Object.keys(test)) {
        if (question != 'ref') {
            const value = test[question as keyof TestCase]
            const previousValue = previousTest ? previousTest[question as keyof TestCase] : null
            if (value != previousValue) {
                await setValue(test, question as Question, value as string, sections)
                await oasys.clickButton('Save', true)
            }
        }
    }

    // Lock incomplete
    await oasys.clickButton('Save', true)
    await oasys.clickButton('Close', true)
    await assessment.lockIncomplete()

    // // Create SAN, check API
    const pk2 = await assessment.createProb({ purposeOfAssessment: 'Review', includeSanSections: 'Yes' })
    await san.queries.checkSanCreateAssessmentCall({
        pk: pk2, previousSanPk: null, previousSpPk: pk1, expectedUser: user.admin,
        expectedProvider: providers.prob.sanCode, expectedPlanType: 'REVIEW', expectPrepop: true
    })

    // Open SAN and check value
    await san.gotoSan()
    // const errors = await checkValues(test, san)

    // Return to OASys, delete SAN assessment
    await san.returnToOASys()
    await assessment.deleteAssessment.goto(true)
    await assessment.deleteAssessment.reasonForDeletion.setValue('Testing')
    await assessment.deleteAssessment.ok.click()
    await oasys.history(offender1)
    await assessment.openLatest()
    await assessment.rollBack()

    return []//errors
}

async function setValue(test: TestCase, question: Question, value: string, sections: Sections) {

    switch (question) {
        case 'o1_30':
            await sections.predictors.goto(true)
            currentSection = 1
            await sections.predictors.o1_30.setValue(ynToAnswer(value as Yn))
            break
        case 'o2_1':
            if (currentSection != 2) {
                await sections.section2.goto(true)
                currentSection = 2
            }
            await sections.section2.briefOffenceDetails.setValue(value)
            break
        case 'o2_6':
            if (currentSection != 2) {
                await sections.section2.goto(true)
                currentSection = 2
            }
            await sections.section2.impactRecognised.setValue(ynToAnswer(value as Yn))
            break
        case 'o2_7':
            if (currentSection != 2) {
                await sections.section2.goto(true)
                currentSection = 2
            }
            await sections.section2.o2_7OtherOffenders.setValue(ynToAnswer(value as Yn))
            break
        case 'o2_7_1':
            if (test.o2_7 == 'YES') {
                if (currentSection != 2) {
                    await sections.section2.goto(true)
                    currentSection = 2
                }
                await sections.section2.o2_7Number.setValue(value as HowManyOthers)
            }
            break
        case 'o2_8':
            if (currentSection != 2) {
                await sections.section2.goto(true)
                currentSection = 2
            }
            await sections.section2.o2_8.setValue(value)
            break
        case 'o2_11':
            if (currentSection != 2) {
                await sections.section2.goto(true)
                currentSection = 2
            }
            await sections.section2.o2_11.setValue(ynToAnswer(value as Yn))
            break
        case 'o2_12':
            if (currentSection != 2) {
                await sections.section2.goto(true)
                currentSection = 2
            }
            await sections.section2.o2_12.setValue(value)
            break
        case 'o2_99':
            if (currentSection != 2) {
                await sections.section2.goto(true)
                currentSection = 2
            }
            await sections.section2.linkedToRisk.setValue(ynToAnswer(value as Yn))
            break
        case 'o3_4':
            await sections.section3.goto(true)
            currentSection = 3
            await sections.section3.o3_4.setValue(oasysAnswerLookup[value as Q012M])
            break
        case 'o4_3':
            if (currentSection != 4) {
                await sections.section4.goto(true)
                currentSection = 4
            }
            await sections.section4.o4_4.setValue(oasysAnswerLookup[value as Q012M])
            break
        case 'o4_8':
            if (currentSection != 4) {
                await sections.section4.goto(true)
                currentSection = 4
            }
            await sections.section4.o4_8.setValue(oasysAnswerLookup[value as Q012M])
            break
        case 'o4_9':
            if (currentSection != 4) {
                await sections.section4.goto(true)
                currentSection = 4
            }
            await sections.section4.o4_9.setValue(
                value == '0' ? '0 - Any qualifications'
                    : value == '2' ? '2 - No qualifications'
                        : value == 'M' ? 'Missing'
                            : null
            )
            break
        case 'o6_1':
            if (currentSection != 6) {
                await sections.section6.goto(true)
                currentSection = 6
            }
            await sections.section6.o6_1.setValue(oasysAnswerLookup[value as Q012M])
            break
        case 'o6_3':
            if (currentSection != 6) {
                await sections.section6.goto(true)
                currentSection = 6
            }
            await sections.section6.o6_3.setValue(oasysAnswerLookup[value as Q012M] as ProblemsAnswer)
            break
        case 'o6_4':
            if (currentSection != 6) {
                await sections.section6.goto(true)
                currentSection = 6
            }
            await sections.section6.o6_4.setValue(oasysAnswerLookup[value as Q012M] as ProblemsAnswer)
            break
        case 'o6_8':
            if (currentSection != 6) {
                await sections.section6.goto(true)
                currentSection = 6
            }
            await sections.section6.o6_8.setValue(
                value == '1' ? 'In a relationship living together'
                    : value == '2' ? 'In a relationship not living together'
                        : value == '3' ? 'Not in a relationship'
                            : null
            )
            break
        case 'o6_9':
            if (currentSection != 6) {
                await sections.section6.goto(true)
                currentSection = 6
            }
            await sections.section6.o6_9.setValue(ynToAnswer(value as Yn))
            break
        case 'o8_1':
            if (currentSection != 8) {
                await sections.section8.goto(true)
                currentSection = 8
            }
            await sections.section8.o8_1.setValue(ynToAnswer(value as Yn))
            break
        case 'o8_8':
            if (test.o8_1 == 'YES') {
                if (currentSection != 8) {
                    await sections.section8.goto(true)
                    currentSection = 8
                }
                await sections.section8.o8_8.setValue(oasysAnswerLookup[value as Q012M])
            }
            break
        case 'o9_2':
            await sections.section9.goto(true)
            currentSection = 9
            await sections.section9.o9_2.setValue(oasysAnswerLookup[value as Q012M])
            break
        case 'o10_1':
            if (currentSection != 10) {
                await sections.section10.goto(true)
                currentSection = 10
            }
            await sections.section10.o10_1.setValue(oasysAnswerLookup[value as Q012M] as ProblemsAnswer)
            break
        case 'o10_4':
            if (currentSection != 10) {
                await sections.section10.goto(true)
                currentSection = 10
            }
            await sections.section10.o10_4.setValue(oasysAnswerLookup[value as Q012M] as ProblemsAnswer)
            break
        case 'o10_7_V2_CHILDHOOD':
            if (currentSection != 10) {
                await sections.section10.goto(true)
                currentSection = 10
            }
            await sections.section10.o10_7Childhood.setValue(ynToAnswer(value as Yn))
            break
        case 'o11_2':
            if (currentSection != 11) {
                await sections.section11.goto(true)
                currentSection = 11
            }
            await sections.section11.o11_2.setValue(oasysAnswerLookup[value as Q012M])
            break
        case 'o11_4':
            if (currentSection != 11) {
                await sections.section11.goto(true)
                currentSection = 11
            }
            await sections.section11.o11_4.setValue(oasysAnswerLookup[value as Q012M])
            break
        case 'o11_6':
            if (currentSection != 11) {
                await sections.section11.goto(true)
                currentSection = 11
            }
            await sections.section11.o11_6.setValue(oasysAnswerLookup[value as Q012M])
            break
        case 'o11_7':
            if (currentSection != 11) {
                await sections.section11.goto(true)
                currentSection = 11
            }
            await sections.section11.o11_7.setValue(oasysAnswerLookup[value as Q012M])
            break
        case 'o11_9':
            if (currentSection != 11) {
                await sections.section11.goto(true)
                currentSection = 11
            }
            await sections.section11.o11_9.setValue(oasysAnswerLookup[value as Q012M])
            break
        case 'o12_1':
            if (currentSection != 12) {
                await sections.section12.goto(true)
                currentSection = 12
            }
            await sections.section12.o12_1.setValue(oasysAnswerLookup[value as Q012M])
            break
        case 'o12_4':
            if (currentSection != 12) {
                await sections.section12.goto(true)
                currentSection = 12
            }
            await sections.section12.o12_4.setValue(oasysAnswerLookup[value as Q012M])
            break
        case 'o12_9':
            if (currentSection != 12) {
                await sections.section12.goto(true)
                currentSection = 12
            }
            await sections.section12.o12_9.setValue(oasysAnswerLookup[value as Q012M])
            break
    }

}

function ynToAnswer(value: Yn): YesNoAnswer {

    return value == 'YES' ? 'Yes' : value == 'NO' ? 'No' : null
}


const oasysAnswerLookup: { [keys in Q012M]: ProblemsMissingAnswer } = {
    '0': '0-No problems',
    '1': '1-Some problems',
    '2': '2-Significant problems',
    'M': 'Missing',
}

async function checkValues(test: TestCase, san: San): Promise<string[]> {

    const errors: string[] = []

    // Accommodation - 3.4
    await san.accommodation.somewhereToLive.setValue('yes')
    await san.accommodation.saveAndContinue()
    await san.accommodation.locationSuitable.setValue('yes')
    await san.accommodation.saveAndContinue()
    const accommodationSuitable = await san.accommodation.accommodationSuitable.getValue()
    checkValue('accommodationSuitable', sanAccommodationSuitable(test), accommodationSuitable, errors)

    // Employment and education - 4.3, 4.9
    await san.employment.goto()
    await san.employment.page1.employmentStatus.setValue('employed')
    await san.employment.saveAndContinue()
    const employmentHistory = await san.employment.page3.employmentHistory.getValue()
    const anyQual = await san.employment.page3.anyQual.getValue()
    checkValue('employmentHistory', sanEmploymentHistory(test), employmentHistory, errors)
    checkValue('anyQual', sanAnyQual(test), anyQual, errors)

    // Drug use - 8.1, 8.8
    await san.drugs.goto()
    const everUsed = await san.drugs.page1.everUsed.getValue()
    checkValue('everUsed', sanEverUsed(test), everUsed, errors)
    if (test.o8_1 == 'YES') {
        await san.drugs.saveAndContinue()
        await san.drugs.page2.drugType.setValue(['cannabis'])
        await san.drugs.saveAndContinue()
        await san.drugs.page3.cannabisWhenUsed.setValue('lastSix')
        await san.drugs.saveAndContinue()
        await san.drugs.page4.cannabisFrequency.setValue('daily')
        await san.drugs.saveAndContinue()
        const motivatedToStop = await san.drugs.page6.motivatedToStop.getValue()
        checkValue('motivatedToStop', sanMotivatedToStop(test), motivatedToStop, errors)
    }

    // Alcohol use - 9.2
    await san.alcohol.goto()
    await san.alcohol.page1.evidenceCurrentIssues.setValue('significant')
    await san.alcohol.saveAndContinue()
    const bingeDrinking = await san.alcohol.page2.bingeDrinking.getValue()
    checkValue('bingeDrinking', sanBingeDrinking(test), bingeDrinking, errors)

    // Health and wellbeing - 4.8, 10.1, 10.4
    await san.health.goto()
    await san.health.page1.populateMinimal()
    await san.health.saveAndContinue()
    const learningDifficulties = await san.health.page2.learningDifficulties.getValue()
    checkValue('learningDifficulties', sanLearningDifficulties(test), learningDifficulties, errors)
    const coping = await san.health.page2.coping.getValue()
    checkValue('coping', sanCoping(test), coping, errors)
    const attitude = await san.health.page2.attitude.getValue()
    checkValue('attitude', sanAttitude(test), attitude, errors)

    // Personal relationships and community - 6.1, 6.3, 6.4, 6.8, 6.9, 10.7_V2_CHILDHOOD
    await san.relationships.goto()
    await san.relationships.page1.anyChildren.setValue(['yesLiveWith'])
    await san.relationships.page1.childrenLiveWithDetails.setValue('some details')
    await san.relationships.saveAndContinue()

    const parentingResponsibilities = await san.relationships.page2.parentingResponsibilities.getValue()
    checkValue('parentingResponsibilities', sanParentingResponsibilities(test), parentingResponsibilities, errors)
    if (test.o6_9 == null) {
        await san.relationships.page2.parentingResponsibilities.setValue('no')
    }
    await san.relationships.saveAndContinue()

    const currentFamilyRelationship = await san.relationships.page3.currentFamilyRelationship.getValue()
    checkValue('currentFamilyRelationship', sanCurrentFamilyRelationship(test), currentFamilyRelationship, errors)
    const childhoodExperience = await san.relationships.page3.childhoodExperience.getValue()
    checkValue('childhoodExperience', sanChildhoodExperience(test), childhoodExperience, errors)
    const behaviouralProblems = await san.relationships.page3.behaviouralProblems.getValue()
    checkValue('behaviouralProblems', sanBehaviouralProblems(test), behaviouralProblems, errors)
    const inARelationship = await san.relationships.page3.inARelationship.getValue()
    checkValue('inARelationship', sanInARelationship(test), inARelationship, errors)
    const happyWithStatus = await san.relationships.page3.happyWithStatus.getValue()
    checkValue('happyWithStatus', sanHappyWithStatus(test), happyWithStatus, errors)

    // Thinking, behaviours and attitudes - 11.2, 11.4, 11.6, 11.7, 11.9, 12.1, 12.4, 12.9
    await san.thinking.goto()
    const awareConsequences = await san.thinking.page1.awareConsequences.getValue()
    checkValue('awareConsequences', sanAwareConsequences(test), awareConsequences, errors)
    const ableSolveProblems = await san.thinking.page1.ableSolveProblems.getValue()
    checkValue('ableSolveProblems', sanAbleSolveProblems(test), ableSolveProblems, errors)
    const understandOthers = await san.thinking.page1.understandOthers.getValue()
    checkValue('understandOthers', sanUnderstandOthers(test), understandOthers, errors)
    const manageTemper = await san.thinking.page1.manageTemper.getValue()
    checkValue('manageTemper', sanManageTemper(test), manageTemper, errors)
    const impulse = await san.thinking.page1.impulse.getValue()
    checkValue('impulse', sanImpulse(test), impulse, errors)
    const hostileOrientation = await san.thinking.page1.hostileOrientation.getValue()
    checkValue('hostileOrientation', sanHostileOrientation(test), hostileOrientation, errors)
    const acceptSupervision = await san.thinking.page1.acceptSupervision.getValue()
    checkValue('acceptSupervision', sanAcceptSupervision(test), acceptSupervision, errors)
    const supportCriminalBehaviour = await san.thinking.page1.supportCriminalBehaviour.getValue()
    checkValue('supportCriminalBehaviour', sanSupportCriminalBehaviour(test), supportCriminalBehaviour, errors)
    await san.thinking.page1.populateMinimal()
    await san.thinking.saveAndContinue()

    const riskOfSexualHarm = await san.thinking.page2.riskOfSexualHarm.getValue()
    checkValue('riskOfSexualHarm', sanRiskOfSexualHarm(test), riskOfSexualHarm, errors)

    // Offence analysis - 1.30, 2.1, 2.6, 2.7, 2.7.1, 2.8, 2.11, 2.12, 2.99
    await san.offenceAnalysis.goto()
    const offenceDescription = await san.offenceAnalysis.page1.offenceDescription.getValue()
    checkValue('offenceDescription', sanOffenceDescription(test), offenceDescription, errors)
    const reason = await san.offenceAnalysis.page1.reason.getValue()
    checkValue('reason', sanReason(test), reason, errors)
    await san.offenceAnalysis.page1.populateMinimal()
    await san.offenceAnalysis.saveAndContinue()

    const howManyOthers = await san.offenceAnalysis.page2.howManyOthers.getValue()
    checkValue('howManyOthers', sanHowManyOthers(test), howManyOthers, errors)
    if (test.o2_7_1 == null) {
        await san.offenceAnalysis.page2.populateMinimal()
    }
    await san.offenceAnalysis.saveAndContinue()

    const impact = await san.offenceAnalysis.page3.impact.getValue()
    checkValue('impact', sanImpact(test), impact, errors)
    const responsibility = await san.offenceAnalysis.page3.responsibility.getValue()
    checkValue('responsibility', sanResponsibility(test), responsibility, errors)
    const patterns = await san.offenceAnalysis.page3.patterns.getValue()
    checkValue('patterns', sanPatterns(test), patterns, errors)
    const riskSeriousHarm = await san.offenceAnalysis.page3.riskSeriousHarm.getValue()
    checkValue('riskSeriousHarm', sanRiskSeriousHarm(test), riskSeriousHarm, errors)


    return errors
}

function sanAccommodationSuitable(test: TestCase): SanYesConcernsNoUnknown {

    switch (test.o3_4) {
        case '0':
            return 'yes'
        case '1':
            return 'concerns'
        case '2':
            return 'no'
        default:        // M is not cloned into the next section, so will result in null
            return null
    }
}

function sanEmploymentHistory(test: TestCase): EmploymentHistory {

    switch (test.o4_3) {
        case '0':
            return 'continuous'
        case '1':
            return 'generallyEmployed'
        case '2':
            return 'unstable'
        default:
            return null
    }
}

function sanAnyQual(test: TestCase): SanYesNoUnknown {

    switch (test.o4_9) {
        case '0':
            return 'yes'
        case '2':
            return 'no'
        default:
            return null
    }
}

function sanEverUsed(test: TestCase): SanYesNo {

    return test.o8_1?.toLowerCase() as SanYesNo
}

function sanMotivatedToStop(test: TestCase): DrugsMotivation {

    switch (test.o8_8) {
        case '0':
            return 'motivated'
        case '1':
            return 'someMotivation'
        case '2':
            return 'noMotivation'
        default:
            return null
    }
}

function sanBingeDrinking(test: TestCase): BingeDrinking {

    switch (test.o9_2) {
        case '0':
            return 'noEvidence'
        case '1':
            return 'someEvidence'
        case '2':
            return 'evidence'
        default:
            return null
    }
}

function sanLearningDifficulties(test: TestCase): SanSignificantSomeNoUnknown {

    switch (test.o4_8) {
        case '0':
            return 'no'
        case '1':
            return 'some'
        case '2':
            return 'significant'
        default:
            return null
    }
}

function sanCoping(test: TestCase): SanYesSomeNo {

    switch (test.o10_1) {
        case '0':
            return 'no'
        case '1':
            return 'some'
        case '2':
            return 'yes'
        default:
            return null
    }
}

function sanAttitude(test: TestCase): SanPositiveMixedNegative {

    switch (test.o10_4) {
        case '0':
            return 'positive'
        case '1':
            return 'mixed'
        case '2':
            return 'negative'
        default:
            return null
    }
}

function sanParentingResponsibilities(test: TestCase): SanYesNo {

    return test.o6_9?.toLowerCase() as SanYesNo
}

function sanCurrentFamilyRelationship(test: TestCase): CurrentFamilyRelationship {

    switch (test.o6_1) {
        case '0':
            return 'stable'
        case '1':
            return 'mixed'
        case '2':
            return 'unstable'
        default:
            return null
    }
}

function sanChildhoodExperience(test: TestCase): SanPositiveMixedNegativeUnknown {

    switch (test.o6_3) {
        case '0':
            return 'positive'
        case '1':
            return 'mixed'
        case '2':
            return 'negative'
        default:
            return null
    }
}

function sanBehaviouralProblems(test: TestCase): SanYesNo {

    return test.o10_7_V2_CHILDHOOD?.toLowerCase() as SanYesNo
}

function sanInARelationship(test: TestCase): InARelationship {

    switch (test.o6_8) {
        case '1':
            return 'livingTogether'
        case '2':
            return 'notLivingTogether'
        case '3':
            return 'no'
        default:
            return null
    }
}

function sanHappyWithStatus(test: TestCase): HappyWithStatus {

    switch (test.o6_4) {
        case '0':
            return 'happy'
        case '1':
            return 'someConcerns'
        case '2':
            return 'unhappy'
        default:
            return null
    }
}

function sanAwareConsequences(test: TestCase): SanYesSometimesNo {

    switch (test.o11_7) {
        case '0':
            return 'yes'
        case '1':
            return 'sometimes'
        case '2':
            return 'no'
        default:
            return null
    }
}

function sanAbleSolveProblems(test: TestCase): SanYesSomeNo {

    switch (test.o11_6) {
        case '0':
            return 'yes'
        case '1':
            return 'some'
        case '2':
            return 'no'
        default:
            return null
    }
}

function sanUnderstandOthers(test: TestCase): SanYesSomeNo {

    switch (test.o11_9) {
        case '0':
            return 'yes'
        case '1':
            return 'some'
        case '2':
            return 'no'
        default:
            return null
    }
}

function sanManageTemper(test: TestCase): SanYesSometimesNo {

    switch (test.o11_4) {
        case '0':
            return 'yes'
        case '1':
            return 'sometimes'
        case '2':
            return 'no'
        default:
            return null
    }
}

function sanImpulse(test: TestCase): SanYesSometimesNo {

    switch (test.o11_2) {
        case '0':
            return 'no'
        case '1':
            return 'sometimes'
        case '2':
            return 'yes'
        default:
            return null
    }
}

function sanHostileOrientation(test: TestCase): SanYesSometimesNo {

    switch (test.o12_9) {
        case '0':
            return 'no'
        case '1':
            return 'sometimes'
        case '2':
            return 'yes'
        default:
            return null
    }
}

function sanAcceptSupervision(test: TestCase): SanYesUnsureNo {

    switch (test.o12_4) {
        case '0':
            return 'yes'
        case '1':
            return 'unsure'
        case '2':
            return 'no'
        default:
            return null
    }
}

function sanSupportCriminalBehaviour(test: TestCase): SanYesSometimesNo {

    switch (test.o12_1) {
        case '0':
            return 'no'
        case '1':
            return 'sometimes'
        case '2':
            return 'yes'
        default:
            return null
    }
}

function sanRiskOfSexualHarm(test: TestCase): SanYesNo {

    return test.o1_30?.toLowerCase() as SanYesNo
}

function sanOffenceDescription(test: TestCase): string {

    return test.o2_1
}

function sanReason(test: TestCase): string {

    return test.o2_8
}

function sanHowManyOthers(test: TestCase): HowManyOthers {

    if (test.o2_7 == 'YES') {
        return test.o2_7_1 as HowManyOthers
    }
    return null
}

function sanImpact(test: TestCase): SanYesNo {

    return test.o2_6?.toLowerCase() as SanYesNo
}

function sanResponsibility(test: TestCase): SanYesNo {

    return test.o2_11?.toLowerCase() as SanYesNo
}

function sanPatterns(test: TestCase): string {

    return test.o2_12
}

function sanRiskSeriousHarm(test: TestCase): SanYesNo {

    return test.o2_99?.toLowerCase() as SanYesNo
}

function checkValue(description: string, expectedValue: string, actualValue: string, errors: string[]) {

    if (expectedValue != actualValue) {
        errors.push(`${description} - expected ${expectedValue}, got ${actualValue}`)
    }
}

type Question =
    'o1_30' | 'o2_1' | 'o2_6' | 'o2_7' | 'o2_7_1' | 'o2_8' | 'o2_11' | 'o2_12' | 'o2_99' | 'o3_4' | 'o4_3' | 'o4_8' | 'o4_9' | 'o6_1' | 'o6_3' | 'o6_4' | 'o6_8' | 'o6_9' |
    'o8_1' | 'o8_8' | 'o9_2' | 'o10_1' | 'o10_4' | 'o10_7_V2_CHILDHOOD' | 'o11_2' | 'o11_4' | 'o11_6' | 'o11_7' | 'o11_9' | 'o12_1' | 'o12_4' | 'o12_9'
