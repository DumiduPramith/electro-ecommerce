import {Component, Input} from '@angular/core'
import {FormGroup} from '@angular/forms'

@Component({
  selector: 'app-btn-bank-transfer',
  templateUrl: './btn-bank-transfer.component.html',
  styleUrls: ['./btn-bank-transfer.component.scss'],
})
export class BtnBankTransferComponent {
  @Input({required: true}) form!: FormGroup
}
