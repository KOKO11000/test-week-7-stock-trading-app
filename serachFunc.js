import input from "analiza-sync";
import stockMarket from "./data.js"
export function searchStock(identifier){  
    return stockMarket.stocks.find((name)=>name.name == identifier)||
    stockMarket.stocks.find((id)=>id.id == identifier)
}
