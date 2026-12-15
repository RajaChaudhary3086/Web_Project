  let i=0;
        let btn1=document.getElementById("btn1");
         let btn2=document.getElementById("btn2");
          let btn3=document.getElementById("btn3");
          let display=document.getElementById("display")

          btn1.addEventListener("click",()=>{
            i++;
            if(i%2==0){
                display.style.color="green";
            }
            else display.style.color="orange";
              display.textContent=i;
          })
            btn3.addEventListener("click",()=>{
                i--;
                if(i<0){
                    i=0;
                    display.style.color="red";
                }
              display.textContent=i;
          })

            btn2.addEventListener("click",()=>{
                i=0
              display.textContent=i;
          })