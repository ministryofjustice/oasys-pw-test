import { Element } from 'classes'
import { BaseSanEditPage } from '../pages/baseSanEditPage'
import { sanWantChangesOptions } from '../sanSection'


export class Page5 extends BaseSanEditPage {

    wantChanges = new Element.Radiogroup<SanWantChanges>(this.page, '#employment_education_changes', sanWantChangesOptions)
}
