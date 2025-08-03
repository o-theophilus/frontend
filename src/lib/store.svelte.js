import { Canvas, FabricObject } from 'fabric';
export const canvas = $state({
    value: null,
    get canvas() { return this.value },
    set canvas(v) { this.value = v }
});


export let layer = $state({
    objects: [],
    refresh(objs) {
        this.objects = []
        for (const x of objs) {
            if (["guideline", 'artboard'].includes(x._type)) continue
            this.objects.push(x)
        }
        this.objects.reverse()

    }
});

export let setting = $state({
    paste_offset: { x: 10, y: 10 },
    canvas: {
        background: '#E7EDEF'
    },
    space: {
        top: {
            name: 'top',
            dir: 'row',
            num: 1
        },
        right: {
            name: 'right',
            dir: 'col',
            num: 4
        }
    },
    bar: {
        file: {
            name: 'file',
            location: 'right',
            index: 0
        },
        object: {
            name: 'object',
            location: 'top',
            index: 0
        },
        operation: {
            name: 'operation',
            location: 'right',
            index: 0
        },
        align: {
            name: 'align',
            location: 'right',
            index: 0
        },
        distribute: {
            name: 'distribute',
            location: 'right',
            index: 0
        },
        flip: {
            name: 'flip',
            location: 'right',
            index: 0
        },
        group: {
            name: 'group',
            location: 'right',
            index: 0
        },
        stack: {
            name: 'stack',
            location: 'right',
            index: 0
        },
        zoom: {
            name: 'stack',
            location: 'right',
            index: 0
        },
    }
});
