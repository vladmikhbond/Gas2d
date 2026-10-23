import {Measurer} from '../model/Measurer.js'
import {Heater} from '../model/Heaters.js';
import {glo} from '../globals/globals.js';
import Handler from './Handlers.js';
import { getParams } from './params.js';


export default class DeviceHandler extends Handler 
{
 
    mousedown(e: MouseEvent) {
        super.mousedown(e);
        // якщо курсор в середені обраного девайсу - таскати його
        let dev = this.space.selectedDevice;
        if (dev && dev.isInside(e.offsetX, e.offsetY)) {
            this.draggingObject = dev;
        }  
    }


    mouseup(e: MouseEvent) {
        if (!this.isDrawing) 
            return;
        this.isDrawing = false;

        if (this.draggingObject) {
            this.draggingObject.justify();
            this.view.draw();
            this.draggingObject = null;
            return;
        }
        let x1 = this.currentX, y1 = this.currentY;
        let x2 = e.offsetX, y2 = e.offsetY;
 
        if (x2 - x1 < glo.quant && y2 - y1 < glo.quant) 
        {
            // just mouse click
            this.selectObject(x1, y1);
        } 
        else 
        {
            // create device
            const ps = getParams("devsParams");  // "type: 'm', c: 'red', r: 1.001"
                        
            if (ps.type == 'm') {
                this.space.addDevice(new Measurer(x1, y1, x2, y2, ps.c));
            } 
            else if (ps.type == 'h')
            {
                this.space.addDevice(new Heater(x1, y1, x2, y2, ps.r, ps.c));                    
            }
        }
        this.view.draw();    
    }

    keydown(e: KeyboardEvent) {

        super.keydown(e);

        switch (e.key) {
            case 'Delete':
                if (this.space.selectedDevice) {
                    this.space.removeSelectedDevice();
                } else {
                    this.space.clearDevices()
                }
                this.view.draw();
                break;
               
        }
    }

}
