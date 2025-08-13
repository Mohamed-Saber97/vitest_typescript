import { describe, it, expect } from "vitest";
import { BankAccount } from "../src/bank_account";

describe("Bank Account", () => {
  describe("Bank Account Creation", () => {
    it("Should craete bank account", () => {
      const bankAccount = new BankAccount();
      expect(bankAccount).toBeDefined();
      expect(bankAccount.getBalance()).toBe(0);
    });
  });
  describe("Bank Account Deposit", () => {
    it("Should deposit funds to bank account successfully", () => {
      const bank_account = new BankAccount();
      expect(bank_account).toBeDefined();

      bank_account.deposit(100);
      expect(bank_account.getBalance()).toBe(100);
    });
    it("Should throw when deposit funds that's is equal to zero or negative", () => {
      const bank_account = new BankAccount();
      expect(bank_account).toBeDefined();
      expect(() => bank_account.deposit(0)).toThrow(
        "Can not deposit value of zero"
      );
      expect(() => bank_account.deposit(-10)).toThrow(
        "Can not deposit negative value"
      );
    });
  });

  describe("Bank Account Withdrawal", () => {
    it("Should throw when withdrawal 0 or negative", () => {
      const bank_account = new BankAccount();
      expect(bank_account).toBeDefined();
      expect(() => bank_account.withdraw(0)).toThrow(
        "Can't withdraw amount less or equal to 0"
      );
      expect(() => bank_account.withdraw(-50)).toThrow(
        "Can't withdraw amount less or equal to 0"
      );
    });
    it("Should throw when withdrawal funds is insufficient", ()=> {
        const bank_account = new BankAccount();
        expect(bank_account).toBeDefined();
        expect(()=> bank_account.withdraw(150)).toThrow("insufficient funds to withdraw");
    });
    it("should withdraw funds sucessfully ", ()=> {
        const bank_account = new BankAccount();
        expect(bank_account).toBeDefined();
        bank_account.deposit(200);
        bank_account.withdraw(100);
        expect(bank_account.getBalance()).toBe(100);
    });
  });


  describe("Bank account transfer", ()=> {
    
  })
});
