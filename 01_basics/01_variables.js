// once assigned , cannot be changed 
const accountId = 22445 

// modern way to declare variables , that can be changed 
let accountUser = "Chandu"

// old way to declare variable . not used these day 
var accountEmail = "myemail@email.com"

// still acceptible by runtime , but it is not preferred without declaration
accountCity = "Hyderabad"

// we let variable is used without value , it holds undefined 
let accountState ; 


// ❌ runtime node doesn't take new assignment under const variables 
// accountId = 33445 

accountUser = "ChanduVenkat"
accountEmail = "heyItsMyCorrectEmail@email.com"
accountCity = "Bengaluru"

console.log(accountId);

console.table([accountId,accountUser,accountEmail,accountCity,accountState])
