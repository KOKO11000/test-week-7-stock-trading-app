import  input  from "analiza-sync"
export function menu() { 
    let flag = true
    while (flag) {
        let menu = input(`Welcom to stocks market:
        1. search stock by id or name.
        2. show all stocks above or below your price:
        3. Buy or Sell a stock.
        4. Exit
        : `)
    
    switch (menu) {
        case "1":
            console.log("search stock by id or name:"); 
            break;
        case "2" :
            console.log("show all stocks above or below your price:");            
            break;
        case "3":
            console.log("Buy or Sell a stock");            
            break;
        case "4":
            flag = false
            break;    
        default:
            console.log("worng answer ");
            menu
            break;
    }}
}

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
                break;
            case "2":
                console.log("search by stock name.");                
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

