let a= 10;
console.log(`${a} is Global scope`)
const outer = ()=>{
    let b= 20;
    console.log(`${b} is Outer Function scope`)
    const inner =()=>{
        let c= 30
        console.log(`${c} is Inner Function scope`)
        console.log(a,b,c)
    }
    inner()
}
outer()