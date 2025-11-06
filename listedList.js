class Node{
    constructor(value){
        this.value = value;
        this.next = null
    }
}
const node = new Node(10)
node.next = new Node(20)
node.next = new Node(30)
console.log(node);