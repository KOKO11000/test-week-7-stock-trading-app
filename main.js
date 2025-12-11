import func from "./exports.js"
import input from "analiza-sync"
import { filterStocksByPrice } from "./filterFunc.js";

export function menu() { 
    let flag = true
    while (flag) {
        let menu = input(`Welcom to stocks market:
        1. search stock by id or name.
        2. show all stocks above or below your price:
        3. Buy or Sell a stock.
        4. show table
        5. Exit
        : `)
    
    switch (menu) {
        case "1":
            console.log("search stock by id or name!"); 
            func.askHowSearch()
            break;
        case "2" :
            console.log("show all stocks above or below your price!"); 
            const filtering = func.filterStocksByPrice(input("Enter a price: "), input("Enter true or false: "))    
            console.table(filtering)
            break;
        case "3":
            console.log("Buy or Sell a stock!");
            func.askForBuyOrSell()            
            break;
        case "4":
            console.table(func.stockMarket.stocks)
            break;    
        case "5":
            flag = false
            break;    
        default:
            console.log("worng answer ");
            menu
            break;
    }}
}
    

menu()