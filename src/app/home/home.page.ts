import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';
import { AddTransactionModalComponent } from './add-transaction-modal.component';
import { Transaction } from './add-transaction-model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage {
  transactions: Transaction[] = [];
  balance = 0;
  totalIncome = 0;
  totalExpense = 0;

  constructor(private modalController: ModalController) {}

  async openAddTransactionModal() {
    const modal = await this.modalController.create({
      component: AddTransactionModalComponent
    });

    modal.onDidDismiss().then(res => {
      const data = res.data;
      if (!data) return;

      if (data.action === 'delete') {
        this.transactions = this.transactions.filter(t => t.id !== data.data.id);
      } else {
        this.transactions.push(data);
      }

      this.updateSummary();
    });

    await modal.present();
  }

  quickDeleteTransaction(t: Transaction) {
    this.transactions = this.transactions.filter(x => x.id !== t.id);
    this.updateSummary();
  }

  updateSummary() {
    this.totalIncome = this.transactions
      .filter(t => t.type === 'income')
      .reduce((a, b) => a + b.amount, 0);

    this.totalExpense = this.transactions
      .filter(t => t.type === 'expense')
      .reduce((a, b) => a + b.amount, 0);

    this.balance = this.totalIncome - this.totalExpense;
  }
}
