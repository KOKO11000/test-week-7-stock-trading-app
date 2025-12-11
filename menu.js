import  input  from "analiza-sync"
import func from "./exports.js"

export function askForBuyOrSell() {
    let flag = true
    while (flag) {
        let askUser = input(`
            1. A buy stock.
            2. A sell stock.
            3. Exit
            : `)
        
            switch (askUser) {
                case "1":
                    console.log("A buy stock.");
                                    
                    break;
                case "2":
                    console.log("A sell stock.");
                    break;
                case "3":
                    console.log("Exit...");
                    flag = false
                    break;
                default:
                    console.log("Wrong! answer please enter correct answer.");
                    askUser
                    break;
            }
    }
};


export function buyStock() {
    
}


export function askHowSearch() {
    let flag = true
    while (flag) {
        let askUser = input(`
            1. search by id.
            2. search by stock name.
            3. Exit.
            : `)
        switch (askUser) {
            case "1":
                console.log("search by stock id.");  
                console.table(func.searchStock(input("Enter ID: ")))              
                break;
            case "2":
                console.log("search by stock name.");    
                console.table(func.searchStock(input("Enter stock name: ")))           
                break;
            case "3":
                console.log("Exit...");  
                flag = false              
                break;
            default:
                console.log("Wrong! answer please enter correct answer.");
                askUser
                break;
        }
    }
}

