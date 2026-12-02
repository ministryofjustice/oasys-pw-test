import { Element } from 'classes'
import { BaseSanEditPage } from '../pages/baseSanEditPage'
import { sanWantChangesOptions } from '../sanSection'


export class Page9 extends BaseSanEditPage {

    wantChanges = new Element.Radiogroup<SanWantChanges>(this.page, '#personal_relationships_community_changes', sanWantChangesOptions)
}
