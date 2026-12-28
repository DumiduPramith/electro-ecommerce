import {Component, Input} from '@angular/core'
import {FormGroup} from '@angular/forms'

@Component({
  selector: 'app-billing-address',
  templateUrl: './billing-address.component.html',
  styleUrls: ['./billing-address.component.scss'],
})
export class BillingAddressComponent {
  @Input({required: true}) form!: FormGroup

  fields = [
    {name: 'firstName', label: 'First Name', autocomplete: 'given-name'},
    {name: 'lastName', label: 'Last Name', autocomplete: 'family-name'},
    {name: 'email', label: 'Email', autocomplete: 'email', type: 'email'},
    {name: 'address', label: 'Address', autocomplete: 'street-address'},
    {name: 'city', label: 'City', autocomplete: 'address-level2'},
    {name: 'country', label: 'Country', autocomplete: 'country-name'},
    {name: 'zip', label: 'Zip Code', autocomplete: 'postal-code'},
    {name: 'phone', label: 'Telephone', autocomplete: 'tel', type: 'tel'},
  ]

  hasError(name: string) {
    const control = this.form.get(name)
    return !!control?.touched && control.invalid
  }
}
