function createAccount(AHolderName,Anumber,Balance=0)
{
    return{
        AHolderName,
        Anumber,
        Balance,
    }
}
function deposit(account,amount)
{
    this.Balance+=amount;
    console.log(`the deposit amount is ${this.amount} and balance is ${this.Balance}`);   
}

function withdrawal(account,amount)
{
    if(amount>this.Balance)
    {
        console.log(`insufficient balance`);
        
    }else{
        this.Balance -= amount;
        console.log(`the withdrawal amount is ${this.withdrawal}`);
    }
}

let amounts=[
    createAccount('surya',1234,39449),
    createAccount('karya',3422,444443),
    createAccount('Raj',2222,34444)
]

function findAccount(account,AHolderName)
{
    return account.find(account=> account.AHolderName===AHolderName)
}

let findone=findAccount(account,"surya")
console.log(findone);


deposit(findone,3000)
withdrawal(findone,333)
withdrawal(findone,2444)