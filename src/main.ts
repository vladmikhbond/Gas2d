import Space from './model/Space.js';
import View from './view/View.js';
import Controller from './controller/Controller.js';

const space = new Space(600, 800);
const view = new View(space);
new Controller(space, view);

view.draw();




