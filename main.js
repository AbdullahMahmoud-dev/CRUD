    var title = document.getElementById("title");
    var price = document.getElementById("price");
    var taxes = document.getElementById("taxes");
    var ads = document.getElementById("ads");
    var discount = document.getElementById("discount");
    var total = document.getElementById("total");
    var count = document.getElementById("count");
    var category = document.getElementById("category");
    var submit = document.getElementById("submit");
    let mood= 'create'
    let tmp;

    function gettotal() {
        if (price.value !== '') {
            var result = (+price.value + +taxes.value + +ads.value) - +discount.value;
            total.innerHTML = result;
            total.style.background = 'green';
        } else {
            total.style.background = 'rgb(168, 11, 11)';
            total.innerHTML = '';
        }
    }

    var datapro;
    if (localStorage.product != null) {
        datapro = JSON.parse(localStorage.product);
    } else {
        datapro = [];
    }

    submit.onclick = function() {
        var newpro = {
            title: title.value.toLowerCase(),
            price: price.value,
            taxes: taxes.value,
            ads: ads.value,
            discount: discount.value,
            total: total.innerHTML,
            count: count.value,
            category: category.value.toLowerCase() ,
        };
      if(title.value!=''&& newpro.count<100){
        if(mood==='create'){
            if(newpro.count>1){
                for(var i=0; i < newpro.count; i++){
                    var newProCopy = { ...newpro };
                        datapro.push(newProCopy);
                }
            }else{
                datapro.push(newpro);
            }
        }else{
            datapro[tmp]=newpro;
            mood='create'
            submit.innerHTML='create'
            count.style.display='block';

        }
        cleardata();
    }
        localStorage.setItem('product', JSON.stringify(datapro));
        
        readData();
        console.log(newpro);
    };

    function cleardata() {
        title.value = '';
        price.value = '';
        taxes.value = '';
        ads.value = '';
        discount.value = '';
        total.innerHTML = '';
        count.value = '';
        category.value = '';
    }

    function readData() {
        var table = '';
        for (var i = 0; i < datapro.length; i++) {
            table += `
            <tr>
                <td>${i + 1}</td>
                <td>${datapro[i].title}</td>
                <td>${datapro[i].price}</td>
                <td>${datapro[i].taxes}</td>
                <td>${datapro[i].ads}</td>
                <td>${datapro[i].discount}</td>
                <td>${datapro[i].total}</td>
                <td>${datapro[i].category}</td>
                <td><button onclick="updatedata(${i})" id="update">update</button></td>
                <td><button onclick="deletepro(${i})" id="delete">delete</button></td>
            </tr>`;
        }
        document.getElementById("Tbody").innerHTML = table;

        if(datapro.length != ""){
            document.getElementById("deleteall").innerHTML=`<button onclick="deleteall()">delete All (${datapro.length})</button>`
        }else{
            document.getElementById("deleteall").innerHTML='';
        }
        gettotal();
    }

    readData();


function deletepro(i){
    datapro.splice(i,1)
    localStorage.product = JSON.stringify(datapro)

    readData();
}
function deleteall(){
    localStorage.clear()
    datapro=[]
    readData()
}
function updatedata(i) {
    title.value = datapro[i].title;
    price.value = datapro[i].price;
    taxes.value = datapro[i].taxes;
    ads.value = datapro[i].ads;
    discount.value = datapro[i].discount;
    count.value = datapro[i].count;
    category.value = datapro[i].category;
    count.style.display='none'
    gettotal();
    submit.innerHTML='update'
    mood='update'
    tmp=i;
    scroll({
        top:0,
        behavior:"smooth"
    })
    
}
let searchmood=''
function searchpro(id){
    let search=document.getElementById("Search")
    if(id=='Searchtitle'){
        searchmood='title' 
        

    }else{
        searchmood='category'
        
    }
    search.placeholder ='Search By '+ searchmood
    search.focus()
    search.value=''
    readData()
}

function searchdata(value){      
  let table="";
    if(searchmood == 'title'){
        for(let i = 0; i < datapro.length; i++){
            if(datapro[i].title.includes(value.toLowerCase() )){
                table += `
                <tr>
                    <td>${i + 1}</td>
                    <td>${datapro[i].title}</td>
                    <td>${datapro[i].price}</td>
                    <td>${datapro[i].taxes}</td>
                    <td>${datapro[i].ads}</td>
                    <td>${datapro[i].discount}</td>
                    <td>${datapro[i].total}</td>
                    <td>${datapro[i].category}</td>
                    <td><button onclick="updatedata(${i})" id="update">update</button></td>
                    <td><button onclick="deletepro(${i})" id="delete">delete</button></td>
                </tr>`;

            }
        }
    }else{
        for(let i = 0; i < datapro.length; i++){
            if(datapro[i].title.includes(value.toLowerCase() )){
                table += `
                <tr>
                    <td>${i + 1}</td>
                    <td>${datapro[i].title}</td>
                    <td>${datapro[i].price}</td>
                    <td>${datapro[i].taxes}</td>
                    <td>${datapro[i].ads}</td>
                    <td>${datapro[i].discount}</td>
                    <td>${datapro[i].total}</td>
                    <td>${datapro[i].category}</td>
                    <td><button onclick="updatedata(${i})" id="update">update</button></td>
                    <td><button onclick="deletepro(${i})" id="delete">delete</button></td>
                </tr>`;

            }
        }
    }
    document.getElementById("Tbody").innerHTML = table;
}

