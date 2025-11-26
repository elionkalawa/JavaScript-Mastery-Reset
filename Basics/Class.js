class Producer {
    constructor(fname,lname){
        this.firstname=fname,
        this.lastname = lname
    }
    sayMyName(){
        console.log(`My name is ${this.firstname} ${this.lastname}`);
        
    }
}

class Beats extends Producer{
    constructor(fname,lname){
      super(fname,lname)
      this.isBeatProducer=true
    }
    makesBeats(type){
console.log(`${this.firstname} ${this.lastname} makes ${type} beats`);

    }
}

const producer1 = new Beats("Metro","Boomin")
producer1.sayMyName()
producer1.makesBeats("Trap")


