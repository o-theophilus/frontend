
import {
    Group,
    ActiveSelection,

    Rect,
    Circle,
    Triangle,
    Polygon,
    Polyline,
    Line,
    Textbox,
    Image, Point
} from 'fabric';
import { canvas, setting, layer } from '$lib/store.svelte';

// FILE


export const save = {
    name: 'save',
    icon: 'save',
    fn: () => {
        const json = canvas.canvas.toJSON();
        console.log("save to db", json);
    }
}

export const _export = {
    name: 'export',
    icon: 'export',
    fn: () => {
        let imageSrc = '';
        imageSrc = canvas.canvas.toDataURL({
            format: 'png'
        });
        const a = document.createElement('a');
        a.href = imageSrc;
        a.download = 'image.png';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

    }
}
export const add_image = {
    name: 'add image',
    icon: 'image',
    fn: () => {


    }
}



// ALIGN



export const align_left = {
    name: 'align left',
    icon: 'align_left',
    fn: () => {


    }
}
export const align_center = {
    name: 'align center',
    icon: 'align_center',
    fn: () => {


    }
}
export const align_right = {
    name: 'align right',
    icon: 'align_right',
    fn: () => {


    }
}
export const align_top = {
    name: 'align top',
    icon: 'align_top',
    fn: () => {


    }
}
export const align_middle = {
    name: 'align middle',
    icon: 'align_middle',
    fn: () => {


    }
}
export const align_bottom = {
    name: 'align bottom',
    icon: 'align_bottom',
    fn: () => {


    }
}



// Distribute

export const distribute_space_horizontal = {
    name: 'distribute space horizontal',
    icon: 'distribute_space_horizontal',
    fn: () => {


    }
}

export const distribute_space_vertical = {
    name: 'distribute space vertical',
    icon: 'distribute_space_vertical',
    fn: () => {


    }
}



export const distribute_left = {
    name: 'distribute left',
    icon: 'distribute_left',
    fn: () => {


    }
}

export const distribute_center = {
    name: 'distribute center',
    icon: 'distribute_center',
    fn: () => {


    }
}
export const distribute_right = {
    name: 'distribute right',
    icon: 'distribute_right',
    fn: () => {


    }
}
export const distribute_top = {
    name: 'distribute top',
    icon: 'distribute_top',
    fn: () => {


    }
}
export const distribute_middle = {
    name: 'distribute middle',
    icon: 'distribute_middle',
    fn: () => {


    }
}
export const distribute_bottom = {
    name: 'distribute bottom',
    icon: 'distribute_bottom',
    fn: () => {


    }
}

//  FLIP

export const flip_horizontal = {
    name: 'flip horizontal',
    icon: 'flip_horizontal',
    fn: () => {


    }
}

export const flip_vertical = {
    name: 'flip vertical',
    icon: 'flip_vertical',
    fn: () => {


    }
}



// GROUP

export const group = {
    name: 'group',
    icon: 'group',
    fn: () => {
        const activeObjects = canvas.canvas.getActiveObjects();
        if (activeObjects.length <= 1) return;

        const group = new Group(activeObjects);
        group.id = crypto.randomUUID();
        group.name = group.type;


        canvas.canvas.remove(...activeObjects);
        canvas.canvas.add(group);
        canvas.canvas.setActiveObject(group);
        canvas.canvas.renderAll();
    }
}


export const ungroup = {
    name: 'ungroup',
    icon: 'ungroup',
    fn: () => {
        const group = canvas.canvas.getActiveObject();
        if (!group || group.type !== 'group') return;

        const ungrouped = group.removeAll();
        canvas.canvas.add(...ungrouped);
        canvas.canvas.remove(group);

        canvas.canvas.setActiveObject(new ActiveSelection(ungrouped, { canvas: canvas.canvas }));
        canvas.canvas.renderAll();
    }
}


export const ungroup_all = {
    name: 'ungroup all',
    icon: 'ungroup_all',
    fn: () => { }
}


// NEW OBJECT


export const square = {
    name: 'square',
    icon: 'square',
    fn: () => {
        const obj = new Rect({
            top: 10,
            left: 10,
            width: 100,
            height: 100,
            fill: '#D81B60',
            strokeWidth: 2,
            stroke: '#880E4F',
            rx: 10,
            ry: 10,
        });
        obj.id = crypto.randomUUID()
        obj.name = obj.type;
        canvas.canvas.add(obj);
    }
}

export const circle = {
    name: 'circle',
    icon: 'circle',
    fn: () => {
        const obj = new Circle({
            top: 10,
            left: 10,
            radius: 50,
            fill: '#D81B60',
            strokeWidth: 2,
            stroke: '#880E4F',
        });
        obj.id = crypto.randomUUID()
        obj.name = obj.type;
        canvas.canvas.add(obj);
    }
}

export const triangle = {
    name: 'triangle',
    icon: 'triangle',
    fn: () => {
        const obj = new Triangle({
            top: 10,
            left: 10,
            width: 100,
            height: 100,
            fill: '#D81B60',
            strokeWidth: 2,
            stroke: '#880E4F',
        });
        obj.id = crypto.randomUUID()
        obj.name = obj.type;
        canvas.canvas.add(obj);
    }
}

export const polygon = {
    name: 'polygon',
    icon: 'hexagon',
    fn: () => {
        const obj = new Polygon(
            [
                { x: 50, y: 0 },
                { x: 100, y: 25 },
                { x: 100, y: 75 },
                { x: 50, y: 100 },
                { x: 0, y: 75 },
                { x: 0, y: 25 }
            ],
            {
                left: 10,
                top: 10,
                fill: '#D81B60',
                strokeWidth: 2,
                stroke: '#880E4F',
            }
        );
        obj.id = crypto.randomUUID()
        obj.name = obj.type;
        canvas.canvas.add(obj);
    }
}

export const polyline = {
    name: 'polyline',
    icon: 'polyline',
    fn: () => {
        const obj = new Polyline(
            [
                { x: 0, y: 0 },
                { x: 100, y: 50 },
                { x: 150, y: 100 },
                { x: 200, y: 50 }
            ],
            {
                left: 10,
                top: 10,
                fill: '',
                // fill: '#D81B60',
                stroke: '#880E4F',
                strokeWidth: 2,
            }
        );
        obj.id = crypto.randomUUID()
        obj.name = obj.type;
        canvas.canvas.add(obj);
    }
}

export const line = {
    name: 'line',
    icon: 'minus',
    fn: () => {
        const obj = new Line([50, 100, 200, 100], {
            left: 10,
            top: 10,
            stroke: '#880E4F',
            strokeWidth: 2,
        });
        obj.id = crypto.randomUUID()
        obj.name = obj.type;
        canvas.canvas.add(obj);
    }
}

export const textbox = {
    name: 'textbox',
    icon: 'type',
    fn: () => {
        const obj = new Textbox('Hello world!', {
            left: 10,
            top: 10,
            width: 200,
            fontSize: 20,
            fill: '#000000',
        });
        obj.id = crypto.randomUUID()
        obj.name = obj.type;
        canvas.canvas.add(obj);
    }
}

export const image_url = {
    name: 'image-url',
    icon: 'image',
    fn: () => {
        Image.fromURL(
            'https://via.placeholder.com/150',
            (img) => {
                img.set({
                    left: 10,
                    top: 10,
                });
                obj.id = crypto.randomUUID()
                img.name = img.type;
                canvas.canvas.add(img);
            },
            { crossOrigin: 'anonymous' }
        );
    }
}

export const image_file = {
    name: 'image-file',
    icon: 'image',
    fn: () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (f) => {
                Image.fromURL(f.target.result, (img) => {
                    img.set({
                        left: 10,
                        top: 10,
                    });
                    obj.id = crypto.randomUUID()
                    img.name = img.type;
                    canvas.canvas.add(img);
                });
            };
            reader.readAsDataURL(file);
        };
        input.click();
    }
}


// OBJECT OPS


let clipboard = null;

export const pasteHandler = async (clone) => {
    canvas.canvas.discardActiveObject();

    clone.top += setting.paste_offset.y;
    clone.left += setting.paste_offset.x;

    if (clone instanceof ActiveSelection) {
        clone.canvas = canvas.canvas;
        clone.setCoords();
        clone.forEachObject((o) => {
            o.id = crypto.randomUUID();
            canvas.canvas.add(o);
        });
    } else {
        clone.id = crypto.randomUUID();
        canvas.canvas.add(clone);
    }

    canvas.canvas.setActiveObject(clone);
    canvas.canvas.requestRenderAll();
};

export const copy = {
    name: 'copy',
    icon: 'copy',
    fn: async () => {
        const active = canvas.canvas.getActiveObject();
        if (!active) return;
        clipboard = await active.clone();
    }
}

export const cut = {
    name: 'cut',
    icon: 'cut',
    fn: async () => {
        await copy.fn();
        _delete.fn()
    }
}

export const paste = {
    name: 'paste',
    icon: 'paste',
    fn: async () => {
        if (!clipboard) return
        const clone = await clipboard.clone();
        pasteHandler(clone);
        clipboard.top += setting.paste_offset.y;
        clipboard.left += setting.paste_offset.x;
    }
}

export const duplicate = {
    name: 'duplicate',
    icon: 'duplicate',
    fn: async () => {
        const active = canvas.canvas.getActiveObject();
        if (!active) return;
        pasteHandler(await active.clone());
    }
}

export const _delete = {
    name: 'delete',
    icon: 'delete',
    fn: () => {
        let to_delete = canvas.canvas.getActiveObjects();
        if (!to_delete.length) return;
        canvas.canvas.remove(...to_delete);
        canvas.canvas.discardActiveObject();
        canvas.canvas.requestRenderAll();
    }
}

export const rename = {
    name: 'rename',
    icon: 'rename',
    fn: () => { }
}


// STACK


export const move_up = {
    name: 'move up',
    icon: 'move_up',
    fn: () => {
        for (const o of canvas.canvas.getActiveObjects()) {
            canvas.canvas.bringObjectForward(o);
        }
        layer.refresh(canvas.canvas._objects);
        canvas.canvas.requestRenderAll();
    }
}

export const move_down = {
    name: 'move down',
    icon: 'move_down',
    fn: () => {
        for (const o of canvas.canvas.getActiveObjects()) {
            canvas.canvas.sendObjectBackwards(o);
        }
        layer.refresh(canvas.canvas._objects);
        canvas.canvas.requestRenderAll();
    }
}

export const move_top = {
    name: 'move top',
    icon: 'move_top',
    fn: () => {
        for (const o of canvas.canvas.getActiveObjects()) {
            canvas.canvas.bringObjectToFront(o);
        }
        layer.refresh(canvas.canvas._objects);
        canvas.canvas.requestRenderAll();
    }
}

export const move_bottom = {
    name: 'move bottom',
    icon: 'move_bottom',
    fn: () => {
        for (const o of canvas.canvas.getActiveObjects()) {
            canvas.canvas.sendObjectToBack(o);
        }
        layer.refresh(canvas.canvas._objects);
        canvas.canvas.requestRenderAll();
    }
}


// ZOOM


const zoom_fit_reset = (fit = false) => {
    const padding = 100
    // let abs = []

    let bb = {
        left: Infinity,
        top: Infinity,
        width: 0,
        height: 0
    };
    for (const x of canvas.canvas.getObjects()) {
        if (x._type != "artboard") continue
        // abs.push(x)
        bb = {
            left: Math.min(bb.left, x.left),
            top: Math.min(bb.top, x.top),
            width: Math.min(bb.left + bb.width, x.left + x.width) -
                Math.min(bb.left, x.left),
            height: Math.min(bb.top + bb.height, x.top + x.height) -
                Math.min(bb.top, x.top)
        };
    }
    // let ab = abs[0]

    const scaleX = canvas.canvas.width / (bb.width + padding);
    const scaleY = canvas.canvas.height / (bb.height + padding);
    const scale = fit ? Math.min(scaleX, scaleY) : 1;
    canvas.canvas.setZoom(scale);

    const center = canvas.canvas.getCenter();
    const left = center.left - ((bb.width / 2) * scale)
    const top = center.top - ((bb.height / 2) * scale)
    canvas.canvas.setViewportTransform([scale, 0, 0, scale, left, top]);
}

export const zoom_reset = {
    name: 'zoom reset',
    icon: 'zoom_reset',
    fn: () => zoom_fit_reset()
}

export const zoom_fit = {
    name: 'zoom fit',
    icon: 'zoom_fit',
    fn: () => zoom_fit_reset(true)
}



