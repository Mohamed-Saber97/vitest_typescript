import { BankAccount } from "./bank_account";
export class TransferService{
    transfer(from : BankAccount, to: BankAccount, amount: number){
        if( from === to) {
            throw new Error("Cannot transfer to the same account");
        }
        from.withdraw(amount);
        to.deposit(amount);
    }
}