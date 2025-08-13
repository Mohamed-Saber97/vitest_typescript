import { describe, it, expect, beforeEach } from "vitest";
import { BankAccount } from "../src/bank_account";
import { TransferService } from "../src/transferService";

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
        "Can not deposit value of zero or negative"
      );
      expect(() => bank_account.deposit(-10)).toThrow(
        "Can not deposit value of zero or negative"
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
    it("Should throw when withdrawal funds is insufficient", () => {
      const bank_account = new BankAccount();
      expect(bank_account).toBeDefined();
      expect(() => bank_account.withdraw(150)).toThrow(
        "insufficient funds to withdraw"
      );
    });
    it("should withdraw funds sucessfully ", () => {
      const bank_account = new BankAccount();
      expect(bank_account).toBeDefined();
      bank_account.deposit(200);
      bank_account.withdraw(100);
      expect(bank_account.getBalance()).toBe(100);
    });
  });

  describe("Bank account transfer", () => {
    

    it("shoud throw error if the two account are the same", () => {
        
      const bank_account_A = new BankAccount();
      const bank_account_B = new BankAccount();
      const transferService = new TransferService();
      expect(() =>
        transferService.transfer(bank_account_A, bank_account_A, 100)
      ).toThrow("Cannot transfer to the same account");
    });


    it("should throw error for insufficient funds", () => {
        
      const bank_account_A = new BankAccount();
      const bank_account_B = new BankAccount();
      const transferService = new TransferService();
      bank_account_A.deposit(100);
      bank_account_B.deposit(100);
      expect(() =>
        transferService.transfer(bank_account_A, bank_account_B, 1000)
      ).toThrow("insufficient funds to withdraw");
    });

    it("should throw error negative or zero", () => {
      const bank_account_A = new BankAccount();
      const bank_account_B = new BankAccount();
      const transferService = new TransferService();
      bank_account_A.deposit(100);
      bank_account_B.deposit(100);
      expect(() =>
        transferService.transfer(bank_account_A, bank_account_B, 0)
      ).toThrow("Can't withdraw amount less or equal to 0");
    });


    it("should trasnfer  funds successfully", ()=> {
        
      const bank_account_A = new BankAccount();
      const bank_account_B = new BankAccount();
      const transferService = new TransferService();
        bank_account_A.deposit(100);
        bank_account_B.deposit(100);
        transferService.transfer(bank_account_A, bank_account_B, 100);
        expect(bank_account_A.getBalance()).toBe(0);
        expect(bank_account_B.getBalance()).toBe(200);
    })
  });
});
