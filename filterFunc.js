import input from "analiza-sync"
import stockMarket from "./data.js"
export function filterStocksByPrice(givenPrice, above){
    let result
    if(above == "true") {
        result = stockMarket.stocks.filter((price)=>price.currentPrice > givenPrice)        
    }
    else if(above == "false") {
        result = stockMarket.stocks.filter((price)=>price.currentPrice < givenPrice)
    }
    else{
        console.log("NOT FOUND!!!");    
    }
    return result
}






