const IDList = JSON.parse(localStorage.getItem('saved-IDlist')) || [{
      name: 'Jakayak',
      sex: 'Male',
      age: 67,
      powerClass: 'THE MAGE',
      imageSource: 'Mahito'
    },{
      name: 'Matt Dion',
      sex: 'Male',
      age: 42,
      powerClass: 'THE KING',
      imageSource: 'HD-kenpachi-zaraki'
    },{
      name: 'Ayla',
      sex: 'Female',
      age: 27,
      powerClass: 'THE SEER',
      imageSource: 'Vision'
    }
    ];

function renderIDList(){
  let htmlComponentList = [];

  IDList.forEach((individual, index) => {
    const { name, sex, age, powerClass, imageSource} = individual; //Destructuring.

    const html = `
      <div class="cards" style="
      background-image: url('images/${imageSource}-horizontal.jpg');">
        <div class="card-darker-end"></div>
        <div class="css-Individual cards-grid">
          <div><p>Name:</p> ${name}</div>
          <div><p>Age:</p> ${age}</div>            
          <button class="js-individual-remove-button">Remove</button>
          <div><p>Sex:</p> ${sex}</div>
          <div><p>Class:</p> ${powerClass}</div>
          <img src="images/${imageSource}.jpg">
        </div>
      </div>
    `;
    
    htmlComponentList.push(html);
    //htmlComponentList += html;

  });
  //console.log(htmlComponentList);
  document.querySelector('.js-ID-display').innerHTML = htmlComponentList;

  //removing individuals.
  document.querySelectorAll('.js-individual-remove-button').forEach(
    (removeButton, index) => {
      removeButton.addEventListener('click', () => {
        IDList.splice(index, 1);
        renderIDList();
        saveToLocalStorage();
      })
    }
  )

}

renderIDList();

function addToIDList(){

  const name = document.querySelector('.js-name-input').value;
  const sex = document.querySelector('.js-sex-dropdown').value;
  const Class = getRandomCLass();
  const {powerClass, imageSource} = Class;
  let age = '';
  if(document.querySelector('.js-age-input').value != ''){
    age = JSON.parse(document.querySelector('.js-age-input').value);
  }else{
    age = '-';
  }

  //console.log(powerClass);
  //console.log(imageSource);
  if((name != '') && (sex != '')){
      IDList.push({
      name,
      sex,
      age,
      powerClass,
      imageSource
    });

    document.querySelector('.js-name-input').value = '';
    document.querySelector('.js-sex-dropdown').value = '';
    document.querySelector('.js-age-input').value = '';

    renderIDList();
    saveToLocalStorage();

  }else{
    document.querySelector('.js-warning').innerHTML = '<div class="input-warning">Both the Name and Age feilds must be filled <button class="js-warning-button input-warning-button">Okay</button></div>';

    document.querySelector('.js-warning-button').addEventListener('click', () => {
      document.querySelector('.js-warning').innerHTML = '';
    });
  }
  //console.log(IDList);
}

function getRandomCLass(){
  let affintiy = Math.random();
  let powerClass;
  let imageSource;
  if (affintiy >= 0 && affintiy <= 0.125){
    powerClass = 'THE KING';
    imageSource = 'HD-kenpachi-zaraki';
  }else if(affintiy > 0.125 && affintiy <= 0.25){
    powerClass = 'THE QUEEN';
    imageSource = 'Saint-Pearl'
  }else if(affintiy > 0.25 && affintiy <= 0.375){
    powerClass = 'THE KNIGHT';
    imageSource = 'White-Robe-Knights'
  }else if(affintiy > 0.375 && affintiy <= 0.5){
    powerClass = 'THE JACK';
    imageSource = 'aizen-unsealed';
  }else if(affintiy > 0.5 && affintiy <= 0.625){
    powerClass = 'THE TANK';
    imageSource = 'Basilov';
  }else if(affintiy > 0.625 && affintiy <= 0.75){
    powerClass = 'THE MAGE';
    imageSource = 'Mahito'
  }else if(affintiy > 0.75 && affintiy <= 0.875){
    powerClass = 'THE VARLET';
    imageSource = 'Toji-smile';
  }else if(affintiy > 0.875 && affintiy <= 1){
    powerClass = 'THE SEER';
    imageSource = 'Vision'
  }

  return {powerClass, imageSource};

}

// console.log(getRandomCLass());
function saveToLocalStorage(){
  localStorage.setItem('saved-IDlist', JSON.stringify(IDList));
}

//Adding event listeners.

//...for the save button.
document.querySelector('.js-save-button').addEventListener('click', () => {
  addToIDList();
});

//...for the page itself.
document.body.addEventListener('keydown', (event) => {
  if(event.key === 'Enter'){
    addToIDList();
  }
});