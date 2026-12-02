import { Element } from 'classes'
import { BaseSanEditPage } from '../pages/baseSanEditPage'
import { sanWantChangesOptions } from '../sanSection'


export class Page3 extends BaseSanEditPage {

    wantChanges = new Element.Radiogroup<SanWantChanges>(this.page, '#health_wellbeing_changes', sanWantChangesOptions)
}
