// const counter = (amount) => {
//     let count = 0 
//     return count = count + amount
// }
// console.log(counter(2));
// console.log(counter(3));  // cannot hold data function 

// function clousures 
// const counter = () =>{
//   let count = 0 ;
//   return (amount) => {
//     return count += amount;
//   }
// }
// const counts = counter()
// console.log(counts(2));
// console.log(counts(3));
const counter = {
   count : 0,
    add(amount){
        this.count = this.count + amount;
    },
    print(){
        console.log(this.count);
    }

}
counter.add(2)
counter.add(3)
counter.print()