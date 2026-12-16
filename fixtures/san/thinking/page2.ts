import { Element } from 'classes'
import { BaseSanEditPage } from '../pages/baseSanEditPage'
import { sanWantChangesOptions } from '../sanSection'


export class Page2 extends BaseSanEditPage {

    wantChanges = new Element.Radiogroup<SanWantChanges>(this.page, '#thinking_behaviours_attitudes_changes', sanWantChangesOptions)
}
