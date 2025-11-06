class counter {
    constructor(count){
        this.count = count;
    }
    add(value){
        this.count = this.count + value;
    }
    print(){
        console.log(this.count);
    }
}
const counter1 = new counter(0)
counter1.add(2)
counter1.add(2)
counter1.print()