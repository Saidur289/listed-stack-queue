class Node{
    constructor(value){
        this.value = value;
        this.next = null;
    }
}

class LinkedList{
    constructor(){
        this.head = null;
        this.tail = null;
        this.length = 0
    }
    append(value){
        const newNode = new Node(value)
        console.log(newNode);
        if(this.head === null){
            this.head = newNode;
            this.tail = newNode
        }else{
            this.tail.next = newNode;
            this.tail = newNode
           
        }
         this.length++;
         return this;
    }
    prepend(value){
        const newNode = new Node(value)
        console.log(newNode);
        // if list is empty
        if(this.head === null){
            this.head = newNode;
            this.tail = newNode
        }else{               // list not empty 
      
          newNode.next = this.head
          this.head = newNode;
          
        }
         this.length++;
         return this;
    }
    insert(index,value){
        if(index < 0 || index > this.length){
            return undefined
        }
        if(index === 0){
          return  this.prepend(value)
        }
        if(index === this.length){
          return   this.append(value)
        }
       const leadingNode = this._traverseToIndex(index - 1)
       console.log("ager Node", leadingNode);
       const holdingNode = leadingNode.next 
       const newNode = new Node(value)
       leadingNode.next = newNode;
       newNode.next = holdingNode;
       console.log("porer ", leadingNode);
       return this.length++
        
        

    }
    remove(index){
        if(index === 0){
            const removeValue = this.head.value
            this.head = this.head.next
            if(this.length === 1){
            this.tail = null
            }
            this.length--;
            return removeValue;
        }
        const leadingNode = this._traverseToIndex(index - 1)
        const nodeToRemove = leadingNode.next 
        leadingNode.next = nodeToRemove.next 
       if(leadingNode.next === null){
        this.tail = null
       }
        return nodeToRemove.value
    }
     _traverseToIndex(index){
         let currentNode = this.head;
        let count = 0;
        if(count !== index){
            currentNode = currentNode.next ;
            count++;
        }
        return currentNode
     }
     
    print(){
        let arr = []
        let currentNode = this.head
        while(currentNode !== null){
            console.log(currentNode.value);
            arr.push(currentNode.value)
            currentNode = currentNode.next;
        }
        console.log(arr.join(" =>"), " <= null");
    }
}
const linkedList = new LinkedList()
linkedList.append(3)
linkedList.append(4)
linkedList.append(5)

console.log(linkedList.remove(2));
linkedList.print()