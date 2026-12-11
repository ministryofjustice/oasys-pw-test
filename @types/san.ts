declare type SanPopulationParams = {

    from?: 'assessment' | 'offender',
    o1_30Yes?: boolean,
    offenceDescription?: string,
}

declare type SanSection = 'accommodation' | 'employment' | 'finance' | 'drugs' | 'alcohol' | 'health'
    | 'relationships' | 'thinking' | 'offenceAnalysis'

declare type SanSectionTitle = 'Accommodation' | 'Employment and education' | 'Finances' | 'Drug use' | 'Alcohol use' | 'Health and wellbeing'
    | 'Personal relationships and community' | 'Thinking, behaviours and attitudes' | 'Offence analysis'

declare type SanSection = 'Accommodation' | 'Employment and education' | 'Finances' | 'Drug use' | 'Alcohol use' | 'Health and wellbeing'
    | 'Personal relationships and community' | 'Thinking, behaviours and attitudes' | 'Offence analysis' | 'Sentence plan'


// Generic
declare type SanYesNo = 'yes' | 'no'
declare type SanYesNoNa = 'yes' | 'no' | 'na'
declare type SanYesConcernsNo = 'yes' | 'concerns' | 'no'
declare type SanYesConcernsNoUnknown = 'yes' | 'concerns' | 'no' | 'unknown'
declare type SanYesNoUnknown = 'yes' | 'no' | 'unknown'
declare type SanYesSometimesNo = 'yes' | 'sometimes' | 'no'
declare type SanYesPartlyNo = 'yes' | 'partly' | 'no'
declare type SanYesHasBeenNo = 'yes' | 'hasBeen' | 'no'
declare type SanYesUnsureNo = 'yes' | 'unsure' | 'no'
declare type SanYesSometimesNoUnknown = 'yes' | 'sometimes' | 'no' | 'unknown'
declare type SanYesSomeNo = 'yes' | 'some' | 'no'
declare type SanSignificantSome = 'significant' | 'some'
declare type SanSignificantSomeNoUnknown = 'significant' | 'some' | 'no' | 'unknown'
declare type SanExperience = 'positive' | 'mostlyPositive' | 'positiveNegative' | 'mostlyNegative' | 'negative' | 'unknown'
declare type SanPositiveMixedNegative = 'positive' | 'mixed' | 'negative'
declare type SanPositiveMixedNegativeUnknown = 'positive' | 'mixed' | 'negative' | 'unknown'
declare type SanGoodToBad = 'good' | 'fairlyGood' | 'fairlyBad' | 'bad'
declare type SanWantChanges = 'madeChanges' | 'makingChanges' | 'wantToChange' | 'needHelp' | 'thinking' | 'notWanted' | 'notAnswering' | 'notPresent' | 'notApplicable'

// Accommodation
declare type CurrentAccommodation = 'settled' | 'temporary' | 'noAccommodation'
declare type TemporaryAccommodation = 'approvedPremises' | 'cas2' | 'cas3' | 'immigration' | 'shortTerm' | 'unknown'
declare type LivingWith = 'family' | 'friends' | 'partner' | 'child' | 'other' | 'unknown' | 'alone'

// Alcohol
declare type EvidenceCurrentIssues = 'significant' | 'someProblems' | 'noCurrentProblems' | 'neverDrank'
declare type BingeDrinking = 'noEvidence' | 'someEvidence' | 'evidence'

// Drugs
declare type DrugsWhenUsed = 'lastSix' | 'moreThanSix'
declare type DrugsFrequency = 'daily' | 'weekly' | 'monthly' | 'occasionally'
declare type DrugType = 'amphetamines' | 'benzodiazepines' | 'cannabis' | 'cocaine' | 'crack' | 'ecstasy' | 'hallucinogenics' | 'heroin' | 'ketamine' | 'mephedrone' | 'methadone' | 'prescribed' | 'opiates' | 'solvents' | 'steroids' | 'spice' | 'other'
declare type InjectableDrugType = 'amphetamines' | 'benzodiazepines' | 'cocaine' | 'crack' | 'heroin' | 'ketamine' | 'mephedrone' | 'methadone' | 'prescribed' | 'opiates' | 'steroids' | 'other'
declare type DrugsMotivation = 'noMotivation' | 'someMotivation' | 'motivated' | 'unknown'

// Employment
declare type EmploymentStatus = 'employed' | 'retired' | 'unavailable' | 'unemployed'
declare type EmploymentHistory = 'continuous' | 'generallyEmployed' | 'unstable' | 'unknown'
declare type SanDifficulties = 'reading' | 'writing' | 'numeracy' | 'none'

// Finance
declare type IncomeSource = 'carersAllowance' | 'disabilityBenefits' | 'employment' | 'family' | 'offending' | 'pension' | 'studentLoan' | 'undeclared' | 'workBenefits' | 'other' | 'unknown' | 'noMoney'
declare type IncomeSourceInCustody = 'employment' | 'family' | 'pension' | 'unemploymentPay' | 'other' | 'unknown' | 'noMoney'

// Health
declare type MentalHealthCondition = 'diagnosedEvidenceOfImpact' | 'diagnosedNoEvidence' | 'past' | 'undiagnosed'
declare type Gambling = 'own' | 'someoneElse' | 'no' | 'unknown'

// Relationships
declare type AnyChildren = 'yesLiveWith' | 'yesLiveElsewhere' | 'no'
declare type HappyWithStatus = 'happy' | 'someConcerns' | 'unhappy'
declare type RelationshipHistory = 'stable' | 'mixed' | 'unstable'
declare type CurrentFamilyRelationship = 'stable' | 'mixed' | 'unstable' | 'unknown'
declare type InARelationship = 'livingTogether' | 'notLivingTogether' | 'no'
declare type FamilyPartner = 'family' | 'partner'

// Offence analysis
declare type OffenceElements = 'arson' | 'domesticAbuse' | 'excessiveViolence' | 'sexualElement' | 'stalking' | 'victimTargeted' | 'violence' | 'weapon' | 'none'
declare type Motivations = 'addictions' | 'pressure' | 'emotional' | 'financial' | 'hatred' | 'power' | 'sexual' | 'thrill' | 'other'
declare type VictimType = 'people' | 'other'
declare type HowManyOthers = '0' | '1' | '2' | '3' | '4' | '5' | '6-10' | '11-15' | '15+'

// Victims
declare type VictimRelationship = 'stranger' | 'staff' | 'parent' | 'partner' | 'exPartner' | 'child' | 'otherFamily' | 'friend' | 'other'
declare type VictimAge = '0to4' | '5to11' | '12to15' | '16to17' | '18to20' | '21to25' | '26to49' | '50to64' | '65plus' | 'unknown'
declare type VictimSex = 'male' | 'female' | 'intersex' | 'unknown'
declare type VictimRace =
    'White - English, Welsh, Scottish, Northern Irish or British' |
    'White - Irish' |
    'White - Gypsy or Irish Traveller' |
    'White - Roma' |
    'White - Any other White background' |
    'Mixed - White and Black Caribbean' |
    'Mixed - White and Black African' |
    'Mixed - White and Asian' |
    'Mixed - Any other Mixed or multiple ethnic background' |
    'Asian or Asian British - Indian' |
    'Asian or Asian British - Pakistani' |
    'Asian or Asian British - Bangladeshi' |
    'Asian or Asian British - Chinese' |
    'Asian or Asian British - Any other Asian background' |
    'Black, Black British, Caribbean or African - Caribbean' |
    'Black, Black British, Caribbean or African - African' |
    'Black, Black British, Caribbean or African - Any other Black, Black British, or Caribbean background' |
    'Arab' |
    'Any other ethnic group' |
    'Unknown'

declare type VictimDetails = { relationship: VictimRelationship, relationshipOther?: string, age: VictimAge, sex: VictimSex, race: VictimRace }