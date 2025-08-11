// names=["hassan", "kadre" ,84884 , 8848];

// names.forEach((item , index )=>{

//     console.log(index);
    


// });

// console.dir(document);
// console.dir(document.all[8]);
// any attrubut is proptrs js 

// let x = document.getElementById('heading_h1_1');
// console.dir(x);

// let h1 =document.getElementsByClassName('heading_h1');
// console.log(h1);

// for (let i = 0; i < h1.length; i++) {
//     h1[i].style.color='red'
    
// }

let item = document.querySelectorAll('.item');
let body = document.querySelector('body');


let btn =document.querySelectorAll('button');
user=1;
function darkmode(){
    if (user===1) {
        for (let i = 0; i < item.length; i++) {
         item[i].style.color ='white';
         item[i].style.background ='black';
            
        }

        body.style.background='black';
        user=0;
        
    }else{
          for (let i = 0; i < item.length; i++) {
         item[i].style.color ='black';
         item[i].style.background='white';
            
        }

        body.style.background='white';
        user=1;
    }
    
}

btn[0].addEventListener('click', darkmode);





// function updateclock(){
//     const now =new Date();
//     const hours =String(now.getHours()).padStart(2,'0');
//     const mins =String(now.getMinutes()).padStart(2,'0');
//     const secs =String(now.getSeconds()).padStart(2,'0');
//     document.getElementById('clock').textContent='${hours}:${mins}:${secs}';
// }
// setInterval(updateclock,10);
// updateclock();

