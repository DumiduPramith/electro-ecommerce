import {Component, Input, inject} from '@angular/core'
import {ShopItem, ShopService} from '../../../../../core/services/shop.service'

@Component({
  selector: 'app-remove-btn',
  templateUrl: './remove-btn.component.html',
  styleUrls: ['./remove-btn.component.scss'],
})
export class RemoveBtnComponent {
  @Input({required: true}) item!: ShopItem
  shop = inject(ShopService)
}
