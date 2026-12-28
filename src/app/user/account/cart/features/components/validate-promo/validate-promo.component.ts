import {Component, inject} from '@angular/core'
import {ShopService} from '../../../../../core/services/shop.service'

@Component({
  selector: 'app-validate-promo',
  templateUrl: './validate-promo.component.html',
  styleUrls: ['./validate-promo.component.scss'],
})
export class ValidatePromoComponent {
  private shop = inject(ShopService)
  message = ''

  submit(code: string) {
    this.message = this.shop.applyPromo(code)
      ? 'Promo code applied'
      : 'This promo code is not valid'
  }
}
