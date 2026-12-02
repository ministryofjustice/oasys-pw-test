import { Element } from 'classes'
import { BaseSanEditPage } from '../pages/baseSanEditPage'
import { sanWantChangesOptions } from '../sanSection'


export class Page6 extends BaseSanEditPage {

    wantChanges = new Element.Radiogroup<SanWantChanges>(this.page, '#finance_changes', sanWantChangesOptions)
}
