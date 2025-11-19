var productNameInput= document.getElementById("prodectName")
var productPriceInput= document.getElementById("prodectPrice")
var productCategoryInput= document.getElementById("prodectCategory")
var productDescribtionInput= document.getElementById("prodectDescribtion")
var productImageInput= document.getElementById("prodectImage")
var productOptionElment = document.getElementById("productOption")
var containeElment = document.getElementById("containeElment")
var buttonAddProduct = document.getElementById("buttonAddProduct")
var buttonUpdateProduct= document.getElementById("buttonUpdateProduct")

 


var productList =[]

// restore prodicts array
if(localStorage.getItem("prodict"))
{
  productList = JSON.parse(localStorage.getItem("prodict"))  
  display(productList)
}
function addProduct(){


if(validateInput(productInputRegex.prodectName ,productNameInput ) &
 validateInput(productInputRegex.productPrice , productPriceInput) &
validateInput(productInputRegex.productDescribtion ,productDescribtionInput )&
validateImage() ){

    var product ={
       prodectName: productNameInput.value ,
       prodectPrice: productPriceInput.value,
       prodectCategory: productCategoryInput.value,
       prodectDescribtion: productDescribtionInput.value,
       prodectImage:productImageInput.files[0].name,
    }

    productList.push(product)
 resetALLInputs();
    

 // local storage
localStorage.setItem("prodict" , JSON.stringify(productList))
    // console.dir(productList )
    display(productList);
}

}




// rest elment
function resetALLInputs(){
    productNameInput.value =null;
    productPriceInput.value= null;
    productOptionElment.selected = true;
    productDescribtionInput.value = null;
    productImageInput.files[0].name = null;
    productNameInput.classList.remove("is-valid" , "is-invalid");
    productPriceInput.classList.remove("is-valid" , "is-invalid");
    productOptionElment.classList.remove("is-valid" , "is-invalid");
    productDescribtionInput.classList.remove("is-valid" , "is-invalid");
}

  function display (targetProduct)
  {

var elements = ``
for(var i=0 ; i< targetProduct.length ;i++)
elements += ` <div class="col-md-3">
           <div class="inner border shadow-sm p-3">
           <div class="image mb-3">
             <img class="w-100 h-100 object-fit-contain" src="./images/${targetProduct[i].prodectImage}"/>
           </div>
            <h3 class="fs-4">${targetProduct[i].prodectName}</h3>
            <p class="text-secondary">${targetProduct[i].prodectDescribtion}</p>
            <p> <span class="fw-semibold">category:</span> ${targetProduct[i].prodectCategory}</p>
            <div class="d-flex justify-content-between">
                <p>${targetProduct[i].prodectPrice}</p>
                <div>
                    <i onclick="deletProduct(${targetProduct.length == productList.length ? i :targetProduct[i].oldindex })" class="fa-solid fa-trash-can  text-danger"></i>
                    <i onclick="moveProduct(${targetProduct.length == productList.length ? i :targetProduct[i].oldindex })" class="fa-solid fa-pen-to-square text-success"></i>
                </div>
            </div>
           </div>
        </div>`
     


        containeElment.innerHTML =  elements;

          }
// delet
function deletProduct(deletIndex)
{
    productList.splice(deletIndex , 1)

    // save array inside localstorage
    localStorage.setItem("prodict" ,JSON.stringify(productList) )

    display(productList)

}

// real time search

function searchProduct(searchValue){


  // creat a new array
  var filterProductList =[]
  // loop of each product
  for(var i =0 ; i<productList.length ; i++)
  {
    // cheek
    if(productList[i].prodectName.toLowerCase().includes(searchValue.toLowerCase()))
    {
     
      productList[i].oldindex = i;
      filterProductList.push(productList[i])
    }
  }
  display(filterProductList)
}

// update
var updateIndex;
function moveProduct(index){

productNameInput.value = productList[index]. prodectName;
 productPriceInput.value= productList[index]. prodectPrice;
productCategoryInput.value= productList[index].prodectCategory;
productDescribtionInput.value = productList[index]. prodectDescribtion;

// hidde add product button
buttonAddProduct.classList.replace("d-block" , "d-none");
buttonUpdateProduct.classList.replace("d-none" ,"d-block")

updateIndex=index;
}

function updateProduct(){
productList[updateIndex].prodectName = productNameInput.value; 
  productList[updateIndex].prodectPrice = productPriceInput.value;
   productList[updateIndex].prodectCategory = productCategoryInput.value;
 productList[updateIndex]. prodectDescribtion =productDescribtionInput.value;

//  update img
if(productImageInput.files.length > 0){

  productList[updateIndex].prodectImage =productImageInput.files[0].name;
}


// save update array in local storage
    localStorage.setItem("prodict" ,JSON.stringify(productList) )

 display(productList);

//  reast all inputs
resetALLInputs()
// hidde update product
buttonAddProduct.classList.replace("d-none" , "d-block");
buttonUpdateProduct.classList.replace("d-block" ,"d-none");
}



    var productInputRegex = {
    prodectName : /^[A-Z][\sa-z0-9]{2,}$/,
    productPrice :/^[0-9]{2,6}$/ ,
    productCategory : /^(Mobile Phone |Laptop |TV| Camera| Speaker| HeadPhones)$/,
    productDescribtion : /^[a-z].{2,}$/
}
function validateInput(regex , productInput) {

  if(regex.test(productInput.value)){
     productInput.classList.add("is-valid")
         productInput.classList.remove("is-invalid")
             productInput.nextElementSibling.classList.replace("d-block" , "d-none")
         return true;
  }
else{
    productInput.classList.add("is-invalid")
         productInput.classList.remove("is-valid")
         productInput.nextElementSibling.classList.replace("d-none" , "d-block")
         return false;
}

}
function validateImage(){

  if(productImageInput.files.length > 0){
   productImageInput.nextElementSibling.classList.replace("d-block" , "d-none")
    return true;

  }
else{
     productImageInput.nextElementSibling.classList.replace("d-none" , "d-block")
  return false;
} 
}