class BankAccount{
    #balance = 1000
    // private property : accessable only inside the class
    checkBalance(){
        console.log(this.#balance)
    }
}

const account = new BankAccount();
account.checkBalance()
console.log(account.#balance) // error