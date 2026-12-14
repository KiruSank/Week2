function fibonacci(n:number){
    
    let x:number = 0;
    let y:number = 1;
    let z:number = 2;
  
  for(let i=1;i<n;i++)
  {
    z = x+y;
    x=y;
    y=z;
    
  }

  console.log("The fibonacci value is" ,z);
  
}

fibonacci(4);