const testinglogical = () =>{
  console.log("I'm inside testing logial error");

  let x = 8;

  if(x = 10){
    console.log(`the number is ${x}`);
  }
}

module.exports = testinglogical;