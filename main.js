
// var myname="mohammad";
// console.log(typeof(myname));
let mynum=[-1,2,-3,-4,5];
let maxd="A8Bad42M8";
// let mynew=[];
// sum=0;
// for(let i=0;i<mynum.length;i++)
// {if(i==mynum.length-1)
//     {
//         mynew[i]=mynum[i]+1;
//     }
//     else{
//       mynew[i]=mynum[i]+mynum[i+1];
//      }
// }
// console.log(mynum);
// console.log(mynew);let add
//===============================================================================================
// let add =mynum.map((element,index,arr)=>element+element)
// console.log(add)
let inv=mynum.map((a)=>-a);
console.log(inv);
let mul=maxd.split("").filter((ele)=>!isNaN(parseInt(ele))).map((ele)=>ele*ele).join("*");
console.log(mul);
let user=new Object({
name:"ahmad"
})
user.age=39;
console.log(user)
  console.log("hello")