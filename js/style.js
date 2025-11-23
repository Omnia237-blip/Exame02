const sidebar = document.querySelector('.side-nav-menu');
const sidebarToggel = document.querySelector('.side-nav-menu-toggel');
const links = document.querySelectorAll(".link-item");
const sectionContent = document.getElementById('sectionContent');
const contentSearchDiv = document.querySelector('.content-search-div');
const searchLink = document.querySelector('.search-link');
const categoryLink = document.querySelector('.categories-link');
const categoryData = document.querySelector('.category-data');
const areaLink = document.querySelector('.area-link');
const areaData = document.querySelector('.area-data');
const ingredientsLink = document.querySelector('.intredients-link');
const ingredientsData = document.querySelector('.ingredients-data');
const contactLink = document.querySelector('.contactus-link')

// start load animation
window.addEventListener("load", () => {
    setTimeout(() => {
        document.querySelector(".loader-overlay").style.display = "none";
    }, 500);
})
// end load animation

// start animation of sidebartoggel
sidebarToggel.addEventListener('click', () => {
    if (sidebar.style.left === "0px") {
        sidebar.style.left = "-256.562px";
        links.forEach(link => {
            link.style.top = "300px";
        });
    } else {
        sidebar.style.left = "0px";
        links.forEach((link, i) => {
            setTimeout(() => {
                link.style.top = "0px";
            }, i * 100);
        });
    }

    sidebarToggel.classList.toggle("fa-bars");
    sidebarToggel.classList.toggle("fa-x");
})
// end animation of sidebartoggel

// start close sidenavbar function
links.forEach(link => {
    link.addEventListener('click', () => {
        sidebar.style.left = "-256.562px";
        sidebarToggel.classList.remove("fa-x");
        sidebarToggel.classList.add("fa-bars");
        links.forEach(link => link.style.top = "300px");
    });
});
// end close sidenavbar function


// start clear page
function clearPages() {
    if (document.getElementById('searchInputs')) {
        document.getElementById('searchInputs').innerHTML = "";
    }
    if (displayData) {
        displayData.innerHTML = "";
    }
    if (sectionContent) {
        sectionContent.innerHTML = "";
    }
    if (categoryData) {
        categoryData.innerHTML = "";
    }
    if (document.querySelector('.area-data')) {
        document.querySelector('.area-data').innerHTML = "";
    }
    if (ingredientsData) {
        ingredientsData.innerHTML = "";
    }
}
// end clear page


// start show details of imgs
async function showDetailOfImg(id) {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    const data = await res.json();
    const meal = data.meals[0];
    clearPages()
    const recipesList = getRecipes(meal);


    if (sectionContent) {
        sectionContent.innerHTML = `

                <div class="col-md-4">
                    <div class='py-5 m-1'>
                        <img src="${meal.strMealThumb}" class="w-100 rounded-2">
                        <h2 class='text-white m-2'>${meal.strMeal}</h2>
                    </div>
                </div>

                <div class="col-md-8">

                  <div class="text-white py-5 m-1">  
                    <h3 class="fs-3 ">Instructions</h3>
                    <p><strong class='fw-bold'></strong> ${meal.strInstructions}</p>
                    <h3><strong class='fw-bold d-inline-block'>Area : </strong> ${meal.strArea}</h3>
                     <h3><srtong class='fw-bold d-inline-block'>Category : </srtong> ${meal.strCategory}</h3>
                     <h3><srtong class='fw-bold d-inline-block'>Recipes  : </srtong> </h3>
                       <ul class='list-unstyled d-flex flex-wrap'>${recipesList}</ul>
                     <h3 class='fs-4'><strong class='fw-bold '>Tags : </strong> ${meal.strTags || "No Tags"}</h3>
                     <a href="${meal.strSource}" target="_blank" class="btn btn-success m-1">Source</a>
                     <a href="${meal.strYoutube}" target="_blank" class="btn btn-danger m-1">YouTube</a>

                  </div>

                </div>
 `;

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}
// end show details of imgs


// start getRecipes function
function getRecipes(meal) {
    let recipes = "";
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];
        if (ingredient && ingredient.trim() !== "") {
            recipes += `<li class='bg-secondary m-2 p-1 rounded-2 text-light'>${ingredient} - ${measure}</li>`;
        }
    }
    return recipes;
}
// end getRecipes function


// Start getmeal function
window.addEventListener('load', async () => {
    let api = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=`);
    let finalResult = await api.json();

    let cartona = "";

    finalResult.meals.forEach(meal => {
        cartona += `
           <div class="col-md-3 ">
                <div class="meal ">
                    <figure class="position-relative overflow-hidden meal-img">
                        <img src="${meal.strMealThumb}" alt="" class="w-100 rounded-2 overflow-hidden" data-id="${meal.idMeal}">
                        <div
                            class="meal-layer position-absolute top-0 bottom-0 end-0 start-0 d-flex  align-items-center p-2 text-opacity-50">
                            <h3 class="text-black">${meal.strMeal}</h3>

                        </div>
                    </figure>

                </div>
            </div>
        `;
    });

    document.getElementById("displayData").innerHTML = cartona;



    // start show details of the meal in getmeal function
    let homeImgs = document.querySelectorAll('.meal .meal-img img');
    homeImgs.forEach((img) => {
        img.addEventListener('click', async function () {
            const id = this.dataset.id;
            console.log(id);

            if (!id) return;

            showDetailOfImg(id)

        })
    })
    // end show details of the meal in getmeal function

})
// end getmeal function



//start Search link
searchLink.addEventListener('click', async () => {
    clearPages()
    contentSearchDiv.innerHTML = `
     <div class="container">
    <div class="row">

      <div class=" " id='searchInputs'>
        <div class="row g-3 ">
          <div class="col-md-5">
            <input id="searchInput" type="text"  class="mb-5 ms-5 form-control bg-transparent text-white" placeholder="Search By Name" aria-label="Search By Name">
          </div>
          <div class="col-md-5">
            <input id="searchInputByFirstLetter" type="text" class="mb-5 ms-5 form-control bg-transparent text-white" placeholder="Search By First Letter" aria-label="Search By First Letter">
          </div>
        </div>
        </div>
     </div>
     <div id="searchResults" class='d-flex row'></div>
  </div>
  
        
    `;

    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const searchInputByFirstLetter = document.getElementById('searchInputByFirstLetter');

    searchInput.scrollIntoView({ behavior: 'smooth', block: 'start' });
    searchInputByFirstLetter.scrollIntoView({ behavior: 'smooth', block: 'start' });


    searchInput.addEventListener('keyup', async () => {
        const query = searchInput.value.trim();
        if (!query) {
            searchResults.innerHTML = '';
            return;
        }

        try {
            const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
            const data = await res.json();
            searchResults.innerHTML = '';

            if (data.meals) {
                data.meals.forEach(meal => {
                    const div = document.createElement('div');
                    div.className = 'col-md-3';
                    div.innerHTML = `
                    
                               <div class="meal">
                                     <figure class="position-relative overflow-hidden meal-img">
                                        <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="w-100 rounded-2 overflow-hidden" data-id="${meal.idMeal}">
                                        <div class="meal-layer position-absolute top-0 bottom-0 end-0 start-0 d-flex align-items-center p-2 text-opacity-50">
                                          <h3 class="text-black">${meal.strMeal}</h3>
                                        </div>
                                    </figure>
                                 </div>   `;


                    searchResults.appendChild(div);

                    let homeImgs = document.querySelectorAll('.meal .meal-img img');
                    homeImgs.forEach((img) => {
                        img.addEventListener('click', async function () {
                            const id = this.dataset.id;
                            console.log(id);

                            if (!id) return;
                            document.getElementById("searchResults").innerHTML = "";
                            document.getElementById('searchInputs').innerHTML = "";

                            showDetailOfImg(id)

                        })
                    })
                });


            } else {
                searchResults.textContent = 'No results found';
            }
        } catch (error) {
            console.error(error);
        }
    });


    searchInputByFirstLetter.addEventListener('keyup', async () => {
        const query = searchInputByFirstLetter.value.trim();
        if (!query) {
            searchResults.innerHTML = '';
            return;
        }

        try {
            const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${query}`);
            const data = await res.json();
            searchResults.innerHTML = '';

            if (data.meals) {
                data.meals.forEach(meal => {
                    const div = document.createElement('div');
                    div.className = 'col-md-3';
                    div.innerHTML = `
                    
                               <div class="meal">
                                     <figure class="position-relative overflow-hidden meal-img">
                                        <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="w-100 rounded-2 overflow-hidden" data-id="${meal.idMeal}">
                                        <div class="meal-layer position-absolute top-0 bottom-0 end-0 start-0 d-flex align-items-center p-2 text-opacity-50">
                                          <h3 class="text-black">${meal.strMeal}</h3>
                                        </div>
                                    </figure>
                                 </div>   `;


                    searchResults.appendChild(div);

                    let homeImgs = document.querySelectorAll('.meal .meal-img img');
                    homeImgs.forEach((img) => {
                        img.addEventListener('click', async function () {
                            const id = this.dataset.id;
                            console.log(id);

                            if (!id) return;
                            document.getElementById("searchResults").innerHTML = "";
                            document.getElementById('searchInputs').innerHTML = "";

                            showDetailOfImg(id)

                        })
                    })
                });


            } else {
                searchResults.textContent = 'No results found';
            }
        } catch (error) {
            console.error("error");
        }

    })

});
// end Search link


// start category functions
categoryLink.addEventListener('click', async () => {
    clearPages()


    try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`);
        const data = await res.json();

        let cartona = "";

        data.categories.forEach(cat => {
            cartona += `
                 <div class="col-md-3">
        <div class="meal mb-5">
          <figure class="position-relative overflow-hidden meal-img rounded-3 category-img">
            <img src="${cat.strCategoryThumb}" alt="${cat.strCategory}" class="w-100 rounded-2 overflow-hidden" data-category="${cat.strCategory}">
            <div class="meal-layer position-absolute top-0 bottom-0 end-0 start-0 d-flex  align-items-center flex-column p-3  text-black">
              <h4>${cat.strCategory}</h4>
              <p>${cat.strCategoryDescription.substring(0, 100)}</p>
            </div>

          </figure>
        </div>
      </div>
            `;
        });


        categoryData.innerHTML = cartona;

        const categoryImgs = document.querySelectorAll('.category-img img');
        categoryImgs.forEach(img => {
            img.addEventListener('click', () => {
                const category = img.dataset.category;
                fetchMealsByCategory(category)

            });
        });




    } catch (error) {
        console.error(error);
    }
});

async function fetchMealsByCategory(category) {
    clearPages()
    try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(category)}`);
        const data = await res.json();
        const meals = data.meals;

        const display = document.getElementById('displayData');
        display.innerHTML = '';

        meals.forEach(meal => {
            const div = document.createElement('div');
            div.className = 'col-md-3';
            div.innerHTML = `
                <div class="meal mb-4">
                  <figure class="position-relative overflow-hidden meal-img">
                    <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="w-100 rounded-2" data-id="${meal.idMeal}">
                    <div
                            class="meal-layer position-absolute top-0 bottom-0 end-0 start-0 d-flex  align-items-center p-2 text-opacity-50">
                      <h4 class="text-black mt-2">${meal.strMeal}</h4>
                    </div>
                  </figure>
                    
                </div>
            `;
            display.appendChild(div);

            div.querySelector('img').addEventListener('click', () => {
                showDetailOfImg(meal.idMeal);
            });
        });

    } catch (err) {
        console.error('Error fetching meals by category:', err);
    }
}
// end category functions



// start area functions
areaLink.addEventListener('click', async () => {
    clearPages();

    try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`);
        const data = await res.json();

        let cartona = "";

        data.meals.forEach(area => {
            cartona += `
                <div class="col-md-3 ">
                    <div class="meal  m-5 p-1 area-img mb-5 text-center">
                           <i class="fa-solid fa-house-laptop fa-4x text-white" style="cursor:pointer"></i>  
                            <div class="text-white">
                                <h4>${area.strArea}</h4>
                            </div>
                    </div>
                </div>
            `;
        });

        areaData.innerHTML = cartona;


        const areaDivs = document.querySelectorAll('.area-img');
        areaDivs.forEach(div => {
            div.addEventListener('click', () => {
                const area = div.querySelector('h4').textContent;
                fetchMealsByArea(area);
            });
        });

    } catch (error) {
        console.error(error);
    }
});

async function fetchMealsByArea(area) {
    clearPages();
    try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${encodeURIComponent(area)}`);
        const data = await res.json();
        const meals = data.meals;

        const display = document.getElementById('displayData');
        display.innerHTML = '';

        meals.forEach(meal => {
            const div = document.createElement('div');
            div.className = 'col-md-3';
            div.innerHTML = `
                <div class="meal mb-4">
                  <figure class="position-relative overflow-hidden meal-img">
                    <img src="${meal.strMealThumb}" alt="${meal.strMeal}"class="w-100 rounded-2 overflow-hidden" data-id="${meal.idMeal}">
                    <div
                            class="meal-layer position-absolute top-0 bottom-0 end-0 start-0 d-flex  align-items-center p-2 text-opacity-50">
                        <h4 class="text-black mt-2">${meal.strMeal}</h4>
                    </div>
                  </figure>

                </div>
            `;
            display.appendChild(div);

            div.querySelector('img').addEventListener('click', () => {
                showDetailOfImg(meal.idMeal);
            });
        });

    } catch (err) {
        console.error('Error fetching meals by area:', err);
    }
}
// end area functions


// start ingredients functions
ingredientsLink.addEventListener('click', async () => {
    clearPages();

    try {
        const res = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?i=list');
        const data = await res.json();

        let cartona = '';

        data.meals.slice(0, 20).forEach(ing => {
            cartona += `
                <div class="col-md-3">
                    <div class="meal mt-5 p-1  ingredient-img text-center" style="cursor:pointer">
                        <i class="fa-solid fa-drumstick-bite fa-4x text-white"></i>
                        <h4 class="text-white mt-1">${ing.strIngredient}</h4>
                         <p class="text-white">
                            ${ing.strDescription ? ing.strDescription.substring(0, 80) + "..." : ""}
                         </p>
                    </div>
                </div>
            `;
        });

        ingredientsData.innerHTML = cartona;


        const ingredientDivs = document.querySelectorAll('.ingredient-img');
        ingredientDivs.forEach(div => {
            div.addEventListener('click', () => {
                const ingredient = div.querySelector('h4').textContent;
                fetchMealsByIngredient(ingredient);
            });
        });

    } catch (err) {
        console.error('Error fetching ingredients:', err);
    }
});

async function fetchMealsByIngredient(ingredient) {
    clearPages()
    try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(ingredient)}`);
        const data = await res.json();
        const meals = data.meals;

        const display = document.getElementById('displayData');
        display.innerHTML = '';

        meals.forEach(meal => {
            const div = document.createElement('div');
            div.className = 'col-md-3';
            div.innerHTML = `
                <div class="meal mb-4">
                   <figure class="position-relative overflow-hidden meal-img">
                      <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="w-100 rounded-2 overflow-hidden" data-id="${meal.idMeal}">
                       <div
                            class="meal-layer position-absolute top-0 bottom-0 end-0 start-0 d-flex  align-items-center p-2 text-opacity-50">
                            <h4 class="text-black mt-2">${meal.strMeal}</h4>
                       </div>
                    </figure>
                </div>
            `;
            display.appendChild(div);

            div.querySelector('img').addEventListener('click', () => {
                showDetailOfImg(meal.idMeal);
            });
        });

    } catch (err) {
        console.error('Error fetching meals by ingredient:', err);
    }
}
// end ingredients functions





// start contactUs function
 // start validation form
function setupFormValidation() {
    const inputs = [
        {
            element: document.getElementById("nameInput"),
            regex: /^[A-Za-z ]{3,}$/,
            error: document.getElementById("nameError"),
            message: "Special characters and numbers not allowed"
        },
        {
            element: document.getElementById("emailInput"),
            regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            error: document.getElementById("emailError"),
            message: "Email not valid *exemple@yyy.zzz"
        },
        {
            element: document.getElementById("phoneInput"),
            regex: /^01[0-2,5]{1}[0-9]{8}$/,
            error: document.getElementById("phoneError"),
            message: "Enter valid Phone Number"
        },
        {
            element: document.getElementById("ageInput"),
            regex: /^(?:[1-9][0-9]?|100)$/,
            error: document.getElementById("ageError"),
            message: "Enter valid age"
        },
        {
            element: document.getElementById("passInput"),
            regex: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
            error: document.getElementById("passError"),
            message: "Enter valid password *Minimum eight characters, at least one letter and one number:*"
        }
    ];

    function validateAll() {
        let isValid = true;

        inputs.forEach(input => {
            const value = input.element.value.trim();
            if (!input.regex.test(value)) {
                input.error.textContent = input.message;
                input.error.classList.remove("d-none");
                input.error.classList.add("d-block");
                input.element.classList.add("is-invalid");
                input.element.classList.remove("is-valid");
                isValid = false;
            } else {
                input.error.classList.add("d-none");
                input.error.classList.remove("d-block");
                input.element.classList.remove("is-invalid");
                input.element.classList.add("is-valid");
            }
        });

        const passwordValue = document.getElementById("passInput").value.trim();
        const repasswordValue = document.getElementById("repassInput").value.trim();
        const repasswordError = document.getElementById("repassError");

        if (repasswordValue === "" || repasswordValue !== passwordValue) {
            repasswordError.textContent = "Enter valid repassword";
            repasswordError.classList.remove("d-none");
            repasswordError.classList.add("d-block");
            document.getElementById("repassInput").classList.add("is-invalid");
            document.getElementById("repassInput").classList.remove("is-valid");
            isValid = false;
        } else {
            repasswordError.classList.add("d-none");
            repasswordError.classList.remove("d-block");
            document.getElementById("repassInput").classList.remove("is-invalid");
            document.getElementById("repassInput").classList.add("is-valid");
        }

        return isValid;
    }

    const contactForm = document.getElementById("contactForm");
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (validateAll()) {
            alert("Form Submitted Successfully!");
            contactForm.reset();
            inputs.forEach(input => input.element.classList.remove("is-valid"));
            document.getElementById("repassInput").classList.remove("is-valid");
        }
    });
}
 // end validation form

contactLink.addEventListener('click', () => {
    clearPages();

    sectionContent.innerHTML = `
        <section class="for-forme my-5 w-75 m-auto d-flex flex-wrap align-items-center p-5 my-5 m-1">
  <div class="container">
    <form id="contactForm">
      <div class="row g-3 justify-content-center align-items-center mt-5 py-5">

        <div class="col-md-6">
          <input id="nameInput" type="text" class="form-control" placeholder="Enter Your Name">
          <small id="nameError" class="text-danger d-none"></small>
        </div>

        <div class="col-md-6">
          <input id="emailInput" type="email" class="form-control" placeholder="Enter Your Email">
          <small id="emailError" class="text-danger d-none"></small>
        </div>

        <div class="col-md-6">
          <input id="phoneInput" type="tel" class="form-control" placeholder="Enter Your Phone">
          <small id="phoneError" class="text-danger d-none"></small>
        </div>

        <div class="col-md-6">
          <input id="ageInput" type="number" class="form-control" placeholder="Enter Your Age">
          <small id="ageError" class="text-danger d-none"></small>
        </div>

        <div class="col-md-6">
          <input id="passInput" type="password" class="form-control" placeholder="Enter Your Password">
          <small id="passError" class="text-danger d-none"></small>
        </div>

        <div class="col-md-6">
          <input id="repassInput" type="password" class="form-control" placeholder="Repassword">
          <small id="repassError" class="text-danger d-none"></small>
        </div>

        <div class="col-1">
          <button class="btn btn-outline-danger mt-3" >Submit</button>
        </div>

      </div>
    </form>
  </div>
</section>

    `;

    setupFormValidation()
});
// end contatctUs function

