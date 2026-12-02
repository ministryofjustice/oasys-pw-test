import { test, Oasys, User, Assessment, Sections, San } from 'fixtures'
import { Q012, Q012M, Q271, Yn } from 'fixtures/san/oasysData'


type TestCase = {
    ref: number,
    '1.30': Yn,
    '2.1': string,
    '2.6': Yn,
    '2.7': Yn,
    '2.7.1': Q271,
    '2.8': string,
    '2.11': Yn,
    '2.12': string,
    '2.99': Yn,
    '3.4': Q012M,
    '4.3': Q012M,
    '4.8': Q012M,
    '4.9': '0' | '2' | 'M',
    '6.1': Q012M,
    '6.3': Q012M,
    '6.4': Q012M,
    '6.8': '1' | '2' | '3',
    '6.9': Yn,
    '8.1': Yn,
    '8.8': Q012M,
    '9.2': Q012M,
    '10.1': Q012,
    '10.4': Q012,
    '10.7_V2_CHILDHOOD': Yn,
    '11.2': Q012,
    '11.4': Q012,
    '11.6': Q012,
    '11.7': Q012,
    '11.9': Q012,
    '12.1': Q012,
    '12.4': Q012,
    '12.9': Q012,
}

let currentSection: number

test('Check pre-population from SAN to OASys', async ({ oasys, user, offender, assessment, sections, san }) => {

    test.setTimeout(0)
    
    const testCases: TestCase[] = [
        { ref: 1, '1.30': 'YES', '2.1': null, '2.6': null, '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 2, '1.30': 'NO', '2.1': utils.oasysString(4000), '2.6': 'YES', '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 3, '1.30': null, '2.1': `"'/<>|'\\`, '2.6': 'NO', '2.7': 'YES', '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 4, '1.30': null, '2.1': `Question2.1`, '2.6': null, '2.7': 'YES', '2.7.1': '100', '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 5, '1.30': null, '2.1': null, '2.6': null, '2.7': 'YES', '2.7.1': '110', '2.8': utils.oasysString(4000), '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 6, '1.30': null, '2.1': null, '2.6': null, '2.7': 'YES', '2.7.1': '120', '2.8': 'Question2.8', '2.11': 'YES', '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 7, '1.30': null, '2.1': null, '2.6': null, '2.7': 'YES', '2.7.1': '130', '2.8': null, '2.11': 'NO', '2.12': utils.oasysString(4000), '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 8, '1.30': null, '2.1': null, '2.6': null, '2.7': 'YES', '2.7.1': '140', '2.8': null, '2.11': null, '2.12': 'Question2.12', '2.99': 'YES', '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 9, '1.30': null, '2.1': null, '2.6': null, '2.7': 'YES', '2.7.1': '150', '2.8': null, '2.11': null, '2.12': null, '2.99': 'NO', '3.4': '0', '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 10, '1.30': null, '2.1': null, '2.6': null, '2.7': 'YES', '2.7.1': '160', '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': '1', '4.3': '0', '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 11, '1.30': null, '2.1': null, '2.6': null, '2.7': 'YES', '2.7.1': '170', '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': '2', '4.3': '1', '4.8': '0', '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 12, '1.30': null, '2.1': null, '2.6': null, '2.7': 'YES', '2.7.1': '180', '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': 'M', '4.3': '2', '4.8': '1', '4.9': '0', '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 13, '1.30': null, '2.1': null, '2.6': null, '2.7': 'NO', '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': 'M', '4.8': '2', '4.9': '2', '6.1': '0', '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 14, '1.30': null, '2.1': null, '2.6': null, '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': 'M', '4.9': '2', '6.1': '1', '6.3': '0', '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 15, '1.30': null, '2.1': null, '2.6': null, '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': 'M', '6.1': '2', '6.3': '1', '6.4': '0', '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 16, '1.30': null, '2.1': null, '2.6': null, '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': 'M', '6.3': '2', '6.4': '1', '6.8': '3', '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 17, '1.30': null, '2.1': null, '2.6': null, '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': 'M', '6.4': '2', '6.8': '1', '6.9': 'YES', '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 18, '1.30': null, '2.1': null, '2.6': null, '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': 'M', '6.8': '2', '6.9': 'NO', '8.1': 'YES', '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 19, '1.30': null, '2.1': null, '2.6': null, '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': '3', '6.9': null, '8.1': 'YES', '8.8': '0', '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 20, '1.30': null, '2.1': null, '2.6': null, '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': 'YES', '8.8': '1', '9.2': '0', '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 21, '1.30': null, '2.1': null, '2.6': null, '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': 'YES', '8.8': '2', '9.2': '1', '10.1': '0', '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 22, '1.30': null, '2.1': null, '2.6': null, '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': 'YES', '8.8': 'M', '9.2': '2', '10.1': '1', '10.4': '0', '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 23, '1.30': null, '2.1': null, '2.6': null, '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': 'NO', '8.8': null, '9.2': 'M', '10.1': '2', '10.4': '1', '10.7_V2_CHILDHOOD': 'YES', '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 24, '1.30': null, '2.1': null, '2.6': null, '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': '2', '10.7_V2_CHILDHOOD': 'NO', '11.2': '0', '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 25, '1.30': null, '2.1': null, '2.6': null, '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': '1', '11.4': '0', '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 26, '1.30': null, '2.1': null, '2.6': null, '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': '2', '11.4': '1', '11.6': '0', '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 27, '1.30': null, '2.1': null, '2.6': null, '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': '2', '11.6': '1', '11.7': '0', '11.9': null, '12.1': null, '12.4': null, '12.9': null },
        { ref: 28, '1.30': null, '2.1': null, '2.6': null, '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': '2', '11.7': '1', '11.9': '0', '12.1': null, '12.4': null, '12.9': null },
        { ref: 29, '1.30': null, '2.1': null, '2.6': null, '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': '2', '11.9': '1', '12.1': '0', '12.4': null, '12.9': null },
        { ref: 30, '1.30': null, '2.1': null, '2.6': null, '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': '2', '12.1': '1', '12.4': '0', '12.9': null },
        { ref: 31, '1.30': null, '2.1': null, '2.6': null, '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': '2', '12.4': '1', '12.9': '0' },
        { ref: 32, '1.30': null, '2.1': null, '2.6': null, '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': '2', '12.9': '1' },
        { ref: 33, '1.30': null, '2.1': null, '2.6': null, '2.7': null, '2.7.1': null, '2.8': null, '2.11': null, '2.12': null, '2.99': null, '3.4': null, '4.3': null, '4.8': null, '4.9': null, '6.1': null, '6.3': null, '6.4': null, '6.8': null, '6.9': null, '8.1': null, '8.8': null, '9.2': null, '10.1': null, '10.4': null, '10.7_V2_CHILDHOOD': null, '11.2': null, '11.4': null, '11.6': null, '11.7': null, '11.9': null, '12.1': null, '12.4': null, '12.9': '2' },
    ]

    await user.admin.login(providers.prob.san)
    const offender1 = await offender.createProbFromStandardOffender()
    const pk1 = await assessment.createProb({ purposeOfAssessment: 'Start of Community Order', assessmentLayer: 'Full (Layer 3)', includeSanSections: 'No' })  // TODO might have to handle enforced SAN

    for (let i = 0; i < testCases.length; i++) {
        currentSection = 0
        const previousTest = i == 0 ? null : testCases[i - 1]
        await scenario(testCases[i], previousTest, offender1, pk1, oasys, user, assessment, sections, san)
    }

})


async function scenario(test: TestCase, previousTest: TestCase, offender1: OffenderDef, pk1: number, oasys: Oasys, user: User, assessment: Assessment, sections: Sections, san: San) {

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
                await oasys.clickButton('Save')
            }
        }
    }

    // Lock incomplete
    await oasys.clickButton('Save')
    await oasys.clickButton('Close')
    await assessment.lockIncomplete()

    // // Create SAN, check API
    const pk2 = await assessment.createProb({ purposeOfAssessment: 'Review', includeSanSections: 'Yes' })
    await san.queries.checkSanCreateAssessmentCall({
        pk: pk2, previousSanPk: null, previousSpPk: pk1, expectedUser: user.admin,
        expectedProvider: providers.prob.sanCode, expectedPlanType: 'REVIEW', expectPrepop: true
    })

    // Open SAN and check value
    await san.gotoSan()
    await checkValues(test, san)

    // Return to OASys, delete SAN assessment
    await san.returnToOASys()
    await assessment.deleteAssessment.goto(true)
    await assessment.deleteAssessment.reasonForDeletion.setValue('Testing')
    await assessment.deleteAssessment.ok.click()
    await oasys.history(offender1)
    await assessment.openLatest()
    await assessment.rollBack()

}

async function setValue(test: TestCase, question: Question, value: string, sections: Sections) {

    switch (question) {
        case '1.30':
            await sections.predictors.goto()
            currentSection = 1
            await sections.predictors.o1_30.setValue(ynToAnswer(value as Yn))
            break
        case '2.1':
            if (currentSection != 2) {
                await sections.section2.goto()
                currentSection = 2
            }
            await sections.section2.briefOffenceDetails.setValue(value)
            break
        case '2.6':
            if (currentSection != 2) {
                await sections.section2.goto()
                currentSection = 2
            }
            await sections.section2.impactRecognised.setValue(ynToAnswer(value as Yn))
            break
        case '2.7':
            if (currentSection != 2) {
                await sections.section2.goto()
                currentSection = 2
            }
            await sections.section2.o2_7OtherOffenders.setValue(ynToAnswer(value as Yn))
            break
        case '2.7.1':
            if (test['2.7'] == 'YES') {
                if (currentSection != 2) {
                    await sections.section2.goto()
                    currentSection = 2
                }
                await sections.section2.o2_7Number.setValue(o2_7_1Lookup[value as Q271])
            }
            break
        case '2.8':
            if (currentSection != 2) {
                await sections.section2.goto()
                currentSection = 2
            }
            await sections.section2.o2_8.setValue(value)
            break
        case '2.11':
            if (currentSection != 2) {
                await sections.section2.goto()
                currentSection = 2
            }
            await sections.section2.o2_11.setValue(ynToAnswer(value as Yn))
            break
        case '2.12':
            if (currentSection != 2) {
                await sections.section2.goto()
                currentSection = 2
            }
            await sections.section2.o2_12.setValue(value)
            break
        case '2.99':
            if (currentSection != 2) {
                await sections.section2.goto()
                currentSection = 2
            }
            await sections.section2.linkedToRisk.setValue(ynToAnswer(value as Yn))
            break
        case '3.4':
            await sections.section3.goto()
            currentSection = 3
            await sections.section3.o3_4.setValue(oasysAnswerLookup[value as Q012M])
            break
        case '4.3':
            if (currentSection != 4) {
                await sections.section4.goto()
                currentSection = 4
            }
            await sections.section4.o4_4.setValue(oasysAnswerLookup[value as Q012M])
            break
        case '4.8':
            if (currentSection != 4) {
                await sections.section4.goto()
                currentSection = 4
            }
            await sections.section4.o4_8.setValue(oasysAnswerLookup[value as Q012M])
            break
        case '4.9':
            if (currentSection != 4) {
                await sections.section4.goto()
                currentSection = 4
            }
            await sections.section4.o4_9.setValue(
                value == '0' ? '0 - Any qualifications'
                    : value == '2' ? '2 - No qualifications'
                        : value == 'M' ? 'Missing'
                            : null
            )
            break
        case '6.1':
            if (currentSection != 6) {
                await sections.section6.goto()
                currentSection = 6
            }
            await sections.section6.o6_1.setValue(oasysAnswerLookup[value as Q012M])
            break
        case '6.3':
            if (currentSection != 6) {
                await sections.section6.goto()
                currentSection = 6
            }
            await sections.section6.o6_3.setValue(oasysAnswerLookup[value as Q012M] as ProblemsAnswer)
            break
        case '6.4':
            if (currentSection != 6) {
                await sections.section6.goto()
                currentSection = 6
            }
            await sections.section6.o6_4.setValue(oasysAnswerLookup[value as Q012M] as ProblemsAnswer)
            break
        case '6.8':
            if (currentSection != 6) {
                await sections.section6.goto()
                currentSection = 6
            }
            await sections.section6.o6_8.setValue(
                value == '1' ? 'In a relationship living together'
                    : value == '2' ? 'In a relationship not living together'
                        : value == '3' ? 'Not in a relationship'
                            : null
            )
            break
        case '6.9':
            if (currentSection != 6) {
                await sections.section6.goto()
                currentSection = 6
            }
            await sections.section6.o6_9.setValue(ynToAnswer(value as Yn))
            break
        case '8.1':
            if (currentSection != 8) {
                await sections.section8.goto()
                currentSection = 8
            }
            await sections.section8.o8_1.setValue(ynToAnswer(value as Yn))
            break
        case '8.8':
            if (test['8.1'] == 'YES') {
                if (currentSection != 8) {
                    await sections.section8.goto()
                    currentSection = 8
                }
                await sections.section8.o8_8.setValue(oasysAnswerLookup[value as Q012M])
            }
            break
        case '9.2':
            await sections.section9.goto()
            currentSection = 9
            await sections.section9.o9_2.setValue(oasysAnswerLookup[value as Q012M])
            break
        case '10.1':
            if (currentSection != 10) {
                await sections.section10.goto()
                currentSection = 10
            }
            await sections.section10.o10_1.setValue(oasysAnswerLookup[value as Q012M] as ProblemsAnswer)
            break
        case '10.4':
            if (currentSection != 10) {
                await sections.section10.goto()
                currentSection = 10
            }
            await sections.section10.o10_4.setValue(oasysAnswerLookup[value as Q012M] as ProblemsAnswer)
            break
        case '10.7_V2_CHILDHOOD':
            if (currentSection != 10) {
                await sections.section10.goto()
                currentSection = 10
            }
            await sections.section10.o10_7Childhood.setValue(ynToAnswer(value as Yn))
            break
        case '11.2':
            if (currentSection != 11) {
                await sections.section11.goto()
                currentSection = 11
            }
            await sections.section11.o11_2.setValue(oasysAnswerLookup[value as Q012M])
            break
        case '11.4':
            if (currentSection != 11) {
                await sections.section11.goto()
                currentSection = 11
            }
            await sections.section11.o11_4.setValue(oasysAnswerLookup[value as Q012M])
            break
        case '11.6':
            if (currentSection != 11) {
                await sections.section11.goto()
                currentSection = 11
            }
            await sections.section11.o11_6.setValue(oasysAnswerLookup[value as Q012M])
            break
        case '11.7':
            if (currentSection != 11) {
                await sections.section11.goto()
                currentSection = 11
            }
            await sections.section11.o11_7.setValue(oasysAnswerLookup[value as Q012M])
            break
        case '11.9':
            if (currentSection != 11) {
                await sections.section11.goto()
                currentSection = 11
            }
            await sections.section11.o11_9.setValue(oasysAnswerLookup[value as Q012M])
            break
        case '12.1':
            if (currentSection != 12) {
                await sections.section12.goto()
                currentSection = 12
            }
            await sections.section12.o12_1.setValue(oasysAnswerLookup[value as Q012M])
            break
        case '12.4':
            if (currentSection != 12) {
                await sections.section12.goto()
                currentSection = 12
            }
            await sections.section12.o12_4.setValue(oasysAnswerLookup[value as Q012M])
            break
        case '12.9':
            if (currentSection != 12) {
                await sections.section12.goto()
                currentSection = 12
            }
            await sections.section12.o12_9.setValue(oasysAnswerLookup[value as Q012M])
            break
    }

}

function ynToAnswer(value: Yn): YesNoAnswer {

    return value == 'YES' ? 'Yes' : value == 'NO' ? 'No' : null
}

const o2_7_1Lookup: { [keys in Q271]: string } = {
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

const oasysAnswerLookup: { [keys in Q012M]: ProblemsMissingAnswer } = {
    '0': '0-No problems',
    '1': '1-Some problems',
    '2': '2-Significant problems',
    'M': 'Missing',
}

async function checkValues(test: TestCase, san: San) {

    //Accommodation - 3.4 maps to accommodationSuitable
    // await san.accommodation.backToStart()
    // await san.accommodation.somewhereToLive.setValue('yes')
    // await san.accommodation.saveAndContinue()
    // await san.accommodation.locationSuitable.setValue('yes')
    // await san.accommodation.saveAndContinue()
    // const accommodationSuitable = await san.accommodation.accommodationSuitable.getValue()
    // expect(accommodationSuitable).toBe(sanAccommodationSuitable(test['3.4']))

    // Employment and education - 4.3, 4.9
    await san.employment.goto()

    // Drug use - 8.1, 8.8
    await san.drugs.goto()


    // Alcohol use - 9.2
    await san.alcohol.goto()


    // Health and wellbeing - 4.8, 10.1, 10.4
    await san.health.goto()


    // Personal relationships and community - 6.1, 6.3, 6.4, 6.8, 6.9, 10.7_V2_CHILDHOOD
    await san.relationships.goto()


    // Thinking, behaviours and attitudes - 11.2, 11.4, 11.6, 11.7, 11.9, 12.1, 12.4, 12.9
    await san.thinking.goto()


    // Offence analysis - 1.30, 2.1, 2.6, 2.7, 2.7.1, 2.8, 2.11, 2.12, 2.99
    await san.offenceAnalysis.goto()
 


}

function sanAccommodationSuitable(value: Q012M): SanYesConcernsNoUnknown {

    switch (value) {
        case '0':
            return 'yes'
        case '1':
            return 'concerns'
        case '2':
            return 'no'
        case 'M':
            return 'unknown'
        default:
            return null
    }
}


type Question =
    '1.30' | '2.1' | '2.6' | '2.7' | '2.7.1' | '2.8' | '2.11' | '2.12' | '2.99' | '3.4' | '4.3' | '4.8' | '4.9' | '6.1' | '6.3' | '6.4' | '6.8' | '6.9' |
    '8.1' | '8.8' | '9.2' | '10.1' | '10.4' | '10.7_V2_CHILDHOOD' | '11.2' | '11.4' | '11.6' | '11.7' | '11.9' | '12.1' | '12.4' | '12.9'
