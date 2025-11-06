class Stack{
    constructor(){
        this.items= []
    }
    pop(){
        if(this.isEmpty()) return undefined
        this.items.pop()
    }
    push(value){
        this.items.push(value)
    }
    peek(){
        if(this.isEmpty()) return undefined;
        return this.items[this.items.length - 1]
    }
    isEmpty(){
        return this.items.length === 0
    }
    print(){
        console.log(this.items.slice().reverse().join("=>"));
    }
}
const stack = new Stack()
stack.push(3)
stack.push(4)
stack.print()
console.log(stack.peek());
stack.print()