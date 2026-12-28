import {Component, Input} from '@angular/core'

@Component({
  selector: 'app-add-wishlist',
  templateUrl: './add-wishlist.component.html',
  styleUrls: ['./add-wishlist.component.scss'],
})
export class AddWishlistComponent {
  @Input() active = false
}
