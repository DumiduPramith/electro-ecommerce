import {Component, inject} from '@angular/core'
import {ShopService} from '../../../../core/services/shop.service'

@Component({
  selector: 'app-order-details',
  templateUrl: './order-details.component.html',
  styleUrls: ['./order-details.component.scss'],
})
export class OrderDetailsComponent {
  shop = inject(ShopService)
}
