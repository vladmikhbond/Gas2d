import Space from './model/Space.js';
import View from './view/View.js';
import Controller from './controller/Controller.js';

const space = new Space(600, 800);
const view = new View(space);
view.draw();
export const controller = new Controller(space, view);
export const KEY_PREFIX = "carno2d.";


