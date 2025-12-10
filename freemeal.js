const searchinput = document.getElementById('search-bar')
const searbtn = document.getElementById('search-btn')
const resultarea = document.getElementById("result-container")

searbtn.addEventListener("click",(e)=>{
    searchmain();
})

searchinput.addEventListener("keypress",(e)=>{
    if(e.key == 'Enter'){
        searchmain()
    }
})



const searchmain = ()=>{
    const inputvalue = searchinput.value;
    
    if(inputvalue==""){
      resultarea.innerHTML = 
      `
      <div class="error">
        <p>please enter a meal name</p>
      </div>
    `;
      return ;
    }

    resultarea.innerHTML = 
        `<div class="loading">
        <i class="fas fa-spinner fa-spin"></i>
        <p>Searching for "${inputvalue}"...</p>
        </div>`;

    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${inputvalue}`)
    .then(res=>res.json())
    .then(data => {
          
           console.log(data)

           
          resultarea.innerHTML = "" ;

          if(!data.meals){

            let div = document.createElement('div')
            div.classList.add("no-results")

            div.innerHTML =`

            <h3>No Item found</h3>`;
            
            resultarea.appendChild(div)

            return;

            };
         
          data.meals.forEach(meal => {
            let div = document.createElement('div')
            div.classList.add("meal-card")


             div.innerHTML =`
             
               <img class ="card-img img-fluid"src="${meal.strMealThumb}" alt="logo">
               <h3>${meal.strMeal}</h3>
               <p>${meal.strCategory}</p>

             `;
            
             div.addEventListener("click",()=>{
                  const modalbody = document.getElementById("modal-body")
                  modalbody.innerHTML= `

                  <img class="img-fluid" src="${meal.strMealThumb}" alt="logo">
                   <h2>${meal.strMeal}</h2>
                   <h6>How to make</h6> 
                   <p>${meal.strInstructions}</p>
                   <h6>Youtube link :</h6>
                  <a href="${meal.strYoutube}" target="_blank" class="btn btn-primary">Watch on YouTube</a>
                  `;
                  const modale1 = document.getElementById("modal");
                  const modal = new bootstrap.Modal(modale1);
                  modal.show()
             })
              resultarea.appendChild(div)
              
              
          });  
          







        
        });
    };
