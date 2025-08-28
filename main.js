let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");

let mood = "creat";
let npt;


function gettotal(){
    if(price.value != ""){
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;

        total.innerHTML = result;
        total.style.background = "green";

    }else{
        total.innerHTML = "";
        total.style.background = "rgb(132, 9, 0)";
    }
}



let data ; 
if(localStorage.mystorage != null){
    data = JSON.parse(localStorage.mystorage);
}else{
     data = [];
}







submit.onclick = function(){
    let data1 = {
        title:title.value,
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value,

    }
    if(mood === "creat"){
          if(data1.count > 1){
        for(i=0 ; i < data1.count ; i++){
              data.push(data1);
        }
    }else{
        data.push(data1);
    }
  
    }else{
        // data [ npt] = data1;

        data[npt].title = title.value ;
        data[npt].price = price.value ;
        data[npt].taxes = taxes.value ;
        data[npt].ads = ads.value ;
        data[npt].discount = discount.value ;
        data[npt].category = category.value ;
    

        count.style.display = "block";
        submit.innerHTML = "creat";
        mood = "creat";
    }
  
    localStorage.setItem("mystorage" , JSON.stringify(data));
    autodel()
    disdata()
}



function autodel(){
    title.value = "";
    price.value = "";
    taxes.value = "";
    ads.value = "";
    discount.value = "";
    total.innerHTML = "";
    count.value = "";
    category.value = "";
}





function disdata(){
    let table = "";
    for( i = 0 ; i < data.length ; i++){
        table += `
        <tr>
        <td> ${i+1}</td>
         <td>${data[i].title}</td>
          <td> ${data[i].price}</td>
           <td>${data[i].taxes} </td>
            <td>${data[i].ads} </td>
             <td>${data[i].discount} </td>
              <td>${data[i].total} </td>
               <td> ${data[i].category}</td>
             <td>  <button onclick="upd(${i})">update</button></td>
             <td>  <button  onclick="del(${i})">delet</button></td>
               </tr>

        `
    }

    document.getElementById("tbody").innerHTML = table  ;
    gettotal()
    let  deletall = document.getElementById("deletall");

    if(data.length > 0){
        deletall.innerHTML = `
        <button onclick="deleall()" > deletall (${data.length}) </button>
        `
    }else{
        deletall.innerHTML = "";
    }
}


disdata()




function del(i){
    data.splice(i,1);
    localStorage.mystorage = JSON.stringify(data);
    disdata();
}


function deleall(){
    localStorage.clear();
    data.splice(0);
    disdata();
   

}





function upd(i){
    title.value = data[i].title;
    price.value = data[i].price;
    taxes.value = data[i].taxes;
    ads.value = data[i].ads;
    discount.value = data[i].discount;
    category.value = data[i].category;
    gettotal()

    count.style.display = "none";
    category.value = data[i].category;
    submit.innerHTML = "update";
    mood = "update";
    npt = i;

    scroll({
        top:0,
        behavior:"smooth",

    })
   


    
}


let mod = "title";


function getmod(id){
   let search =  document.getElementById("search");
    if(id == "searchtitle"){
        mod = "title";
        search.placeholder = "search by title";
        
    }else if(id == "searchcategory"){
        mod = "category";
        search.placeholder = "search by category";
    }
    search.value = ""
    search.focus();
}



function disticat(value){
let table = "";
        if(mod == "title"){
            for(i= 0 ; i< data.length ; i++){
               if(data[i].title.includes(value)) {
                      table += `
                <tr>
                <td> ${i+1}</td>
                 <td>${data[i].title}</td>
                  <td> ${data[i].price}</td>
                   <td>${data[i].taxes} </td>
                    <td>${data[i].ads} </td>
                     <td>${data[i].discount} </td>
                      <td>${data[i].total} </td>
                       <td> ${data[i].category}</td>
                     <td>  <button onclick="upd(${i})">update</button></td>
                     <td>  <button  onclick="del(${i})">delet</button></td>
                       </tr>
        
                `
               }
          
            }
        }else if (mod == "category"){
            for(i= 0 ; i< data.length ; i++){
               if(data[i].category.includes(value)) {
                 table += `
                <tr>
                <td> ${i+1}</td>
                 <td>${data[i].title}</td>
                  <td> ${data[i].price}</td>
                   <td>${data[i].taxes} </td>
                    <td>${data[i].ads} </td>
                     <td>${data[i].discount} </td>
                      <td>${data[i].total} </td>
                       <td> ${data[i].category}</td>
                     <td>  <button onclick="upd(${i})">update</button></td>
                     <td>  <button  onclick="del(${i})">delet</button></td>
                       </tr>
        
                `
               }
               
            }
          
        }
  document.getElementById("tbody").innerHTML = table ;
    }

