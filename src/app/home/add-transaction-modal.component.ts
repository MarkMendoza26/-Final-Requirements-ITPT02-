import { Component, CUSTOM_ELEMENTS_SCHEMA, Input, OnInit } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Transaction } from './add-transaction-model';

@Component({
  selector: 'app-add-transaction-modal',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start">
          <ion-button (click)="dismiss()">Cancel</ion-button>
        </ion-buttons>
        <ion-title>{{ isEditMode ? 'Edit' : 'Add' }} Transaction</ion-title>
        <ion-buttons slot="end">
          <ion-button *ngIf="isEditMode" color="danger" (click)="deleteTransaction()">
            <ion-icon slot="icon-only" name="trash-outline"></ion-icon>
          </ion-button>
          <ion-button strong (click)="addTransaction()">
            {{ isEditMode ? 'Update' : 'Add' }}
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <ion-item>
        <ion-label position="floating">Category</ion-label>
        <ion-input [(ngModel)]="transaction.category" placeholder="Enter category"></ion-input>
      </ion-item>

      <ion-item>
        <ion-label position="floating">Amount</ion-label>
        <ion-input [(ngModel)]="transaction.amount" type="number" placeholder="Enter amount"></ion-input>
      </ion-item>

      <ion-item>
        <ion-label position="floating">Type</ion-label>
        <ion-select [(ngModel)]="transaction.type">
          <ion-select-option value="income">Income</ion-select-option>
          <ion-select-option value="expense">Expense</ion-select-option>
        </ion-select>
      </ion-item>

      <ion-item>
        <ion-label position="floating">Date</ion-label>
        <ion-input [(ngModel)]="transaction.date" type="date"></ion-input>
      </ion-item>

      <ion-item>
        <ion-label position="floating">Note (Optional)</ion-label>
        <ion-textarea [(ngModel)]="transaction.note" placeholder="Enter note"></ion-textarea>
      </ion-item>

      <ion-button expand="block" color="light" (click)="clearForm()" style="margin-top: 16px;">
        <ion-icon slot="start" name="trash-outline"></ion-icon>
        Clear Form
      </ion-button>
    </ion-content>
  `,
  styles: [`
    ion-item { margin-bottom: 16px; }
  `]
})
export class AddTransactionModalComponent implements OnInit {
  @Input() existingTransaction?: Transaction;

  transaction: Partial<Transaction> = {
    type: 'expense',
    date: new Date().toISOString().split('T')[0]
  };

  isEditMode = false;

  constructor(private modalController: ModalController) {}

  ngOnInit(): void {
    if (this.existingTransaction) {
      this.isEditMode = true;
      this.transaction = { ...this.existingTransaction };
    }
  }

  dismiss(): void {
    this.modalController.dismiss();
  }

  clearForm(): void {
    this.transaction = {
      type: 'expense',
      date: new Date().toISOString().split('T')[0]
    };
  }

  deleteTransaction(): void {
    this.modalController.dismiss({
      action: 'delete',
      data: this.existingTransaction
    });
  }

  addTransaction(): void {
    if (!this.transaction.category || !this.transaction.amount || !this.transaction.date) {
      alert('Please fill in all required fields');
      return;
    }

    const newTransaction: Transaction = {
      id: this.isEditMode ? this.existingTransaction!.id : Date.now().toString(),
      category: this.transaction.category!,
      amount: Number(this.transaction.amount),
      type: this.transaction.type as 'income' | 'expense',
      date: this.transaction.date!,
      note: this.transaction.note || ''
    };

    this.modalController.dismiss(newTransaction);
  }
}
