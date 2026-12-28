import {Component, inject} from '@angular/core'
import {ShopService} from '../../core/services/shop.service'

@Component({
  selector: 'app-tracking',
  templateUrl: './tracking.component.html',
  styleUrls: ['./tracking.component.scss'],
})
export class TrackingComponent {
  shop = inject(ShopService)
}
