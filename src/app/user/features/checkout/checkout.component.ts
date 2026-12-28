import {Component, inject} from '@angular/core'
import {FormBuilder, Validators} from '@angular/forms'
import {Router} from '@angular/router'
import {ShopService} from '../../core/services/shop.service'

// not empty and not only spaces
const filled = [Validators.required, Validators.pattern(/\S/)]

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss'],
})
export class CheckoutComponent {
  shop = inject(ShopService)
  private router = inject(Router)

  form = inject(FormBuilder).nonNullable.group({
    firstName: ['', filled],
    lastName: ['', filled],
    email: ['', [Validators.required, Validators.email]],
    address: ['', filled],
    city: ['', filled],
    country: ['', filled],
    zip: ['', filled],
    phone: ['', [Validators.required, Validators.pattern(/^\+?[\d\s()-]{7,}$/)]],
    notes: [''],
    payment: ['', Validators.required],
  })

  placeOrder() {
    if (this.form.invalid) {
      this.form.markAllAsTouched()
      return
    }
    this.shop.placeOrder(this.form.getRawValue())
    this.router.navigate(['/orders'])
  }
}
