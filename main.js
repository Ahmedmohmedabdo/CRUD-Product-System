let titel= document.getElementById('titel');
let price= document.getElementById('price');
let taxes= document.getElementById('taxes');
let ads= document.getElementById('ads');
let descound= document.getElementById('descound');
let total= document.getElementById('total');
let cound= document.getElementById('cound');
let category= document.getElementById('category');
let submet= document.getElementById('submet');
let mode="create"
let temp;
// get total
function getTotal(){
    if( price.value != ''){
        let resoult= ( +price.value + +taxes.value + +ads.value )- +descound.value;
        total.innerHTML= resoult;
        total.style.backgroundColor='#040';
    }else{
        total.innerHTML= '';
         total.style.backgroundColor='#a00d02';
     }
}
// create PRODECT
let dataPro;
if(localStorage.prodect != null){
    dataPro= JSON.parse(localStorage.prodect)
}else{
    dataPro=[]
}
submet.onclick=function () {
    let nwePro ={
        titel: titel.value.toLowerCase() ,
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        descound: descound.value,
        total: total.innerHTML,
        cound: cound.value,
        category: category.value.toLowerCase(), 
    }
    // count + cline Dada
    if(titel.value != ''
       && price.value != '' 
       && category.value!= ''
       && nwePro.cound < 100  ){
        if(mode === "create"){
            if(nwePro.cound > 1){
                for(let i=0 ; i < nwePro.cound ;i++){
                    dataPro.push(nwePro);
                }
            } else{
                dataPro.push(nwePro);
            }
        }else{
            dataPro[temp]=nwePro
            mode="create"
            submet.innerHTML="create"
            cound.style.display="block"
        }
        claerData()

    }

    // seve localStorage
    localStorage.setItem('prodect', JSON.stringify(dataPro))
    ShowdTata();
}
// cler input
function claerData(){
    titel.value='',
    price.value='',
    taxes.value='',
    ads.value='',
    descound.value='',
    total.innerHTML='',
    cound.value='',
    category.value=''
}
// read
function ShowdTata(){
    getTotal();
    let tebole='';
    for(let i =0;i<dataPro.length ; i++){
        tebole +=`
        <tr> 
            <td>${i}</td>
            <td>${dataPro[i].titel}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].taxes}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].descound}</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].cound}</td>
            <td>${dataPro[i].category}</td>
            <td><button onclick="UpdateData(${i})" id="Update">Update</button></td>
            <td><button onclick="Deletedata(${i})" id="Delete">Delete</button></td>
        </tr> `
    }
    document.getElementById('tbody').innerHTML=tebole;
    let btnDelete = document.getElementById('deleteAll');
        if(dataPro.length > 0){
            btnDelete.innerHTML=
            `<button onclick="deleteAll()">Delete All (${dataPro.length}) </button>`
        }else{
            btnDelete.innerHTML=""
        };
}
ShowdTata();
// Delete
function Deletedata(i) {
    dataPro.splice(i,1);
    localStorage.prodect= JSON.stringify(dataPro);
    ShowdTata();
}
// delete All
function deleteAll(){
    dataPro.splice(0);
    localStorage.clear();
    ShowdTata();
}
// Update
function UpdateData(i){
   titel.value= dataPro[i].titel,
   price.value= dataPro[i].price,
   taxes.value= dataPro[i].taxes,
   ads.value= dataPro[i].ads,
   descound.value= dataPro[i].descound,
   getTotal(),
   cound.style.display="none",
   category.value= dataPro[i].category,
   submet.innerHTML="Update",
   mode="Update",
   temp=i,
   scroll({
    top:0,
    behavior:"smooth"
   })
}
// Search
let searchMode="titel";
function getSearchMode(id){
    let search=document.getElementById("search")
   if(id == "searchTitel"){
    searchMode="titel";
   }else{
    searchMode="category";
   }
   search.placeholder="Search By " + searchMode;
   search.value="";
   ShowdTata();
   search.focus()
}
function searchData(value){
   let tebole="";
   for(let i=0;i<dataPro.length;i++){
    if(searchMode == "titel"){
        if(dataPro[i].titel.includes(value.toLowerCase())){
            tebole +=`
            <tr> 
                <td>${i}</td>
                <td>${dataPro[i].titel}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].descound}</td>
                <td>${dataPro[i].total}</td>
                <td>${dataPro[i].cound}</td>
                <td>${dataPro[i].category}</td>
                <td><button onclick="UpdateData(${i})" id="Update">Update</button></td>
                <td><button onclick="Deletedata(${i})" id="Delete">Delete</button></td>
            </tr> `
        }
   }else{
        if(dataPro[i].category.includes(value.toLowerCase())){
            tebole +=`
            <tr> 
                <td>${i}</td>
                <td>${dataPro[i].titel}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].descound}</td>
                <td>${dataPro[i].total}</td>
                <td>${dataPro[i].cound}</td>
                <td>${dataPro[i].category}</td>
                <td><button onclick="UpdateData(${i})" id="Update">Update</button></td>
                <td><button onclick="Deletedata(${i})" id="Delete">Delete</button></td>
            </tr> `
        
        }
   }
   }

   document.getElementById('tbody').innerHTML=tebole;
}






