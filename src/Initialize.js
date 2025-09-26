export default class Initialize {

  constructor() {

    const button = document.createElement('button');
button.textContent = 'Opret DIV';

document.body.appendChild(button);

button.addEventListener('click', () => {
    const div = document.createElement('div');
    div.textContent = 'Jeg er et nyt DIV-element!';
    document.body.appendChild(div);
});



  } // END constructor
} // END class
