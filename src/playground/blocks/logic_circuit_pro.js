'use strict';

/**
 * Logic Circuit PRO - logic gate reporter blocks.
 * EntryJS's category list is supplied by the host application, so these
 * blocks are temporarily grouped with Calculation blocks.
 */
const COLOR = '#C93625';
const OUTLINE = '#9B251B';

function bit(value) {
    return Number(value) !== 0;
}

function gateBlock(type, label, inputCount, operation) {
    const params = [{
        type: 'Text',
        text: label,
        color: '#FFF',
    }];
    const defParams = [null];
    const paramsKeyMap = {};

    for (let i = 0; i < inputCount; i += 1) {
        const key = String.fromCharCode(65 + i);
        params.push({
            type: 'Block',
            accept: 'string',
            defaultType: 'number',
        });
        defParams.push({
            type: 'number',
            params: ['0'],
        });
        paramsKeyMap[key] = i + 1;
    }

    return {
        color: COLOR,
        outerLine: OUTLINE,
        skeleton: 'basic_boolean_field',
        statements: [],
        params,
        events: {},
        def: {
            params: defParams,
            type,
        },
        paramsKeyMap,
        class: 'calc',
        isNotFor: [],
        func(sprite, script) {
            const values = [];
            for (let i = 0; i < inputCount; i += 1) {
                const key = String.fromCharCode(65 + i);
                values.push(bit(script.getNumberValue(key, script)));
            }
            return operation(...values);
        },
        syntax: { js: [], py: [] },
    };
}

module.exports = {
    getBlocks() {
        return {
            logic_input: {
                color: COLOR,
                outerLine: OUTLINE,
                skeleton: 'basic_boolean_field',
                statements: [],
                params: [{
                    type: 'Dropdown',
                    options: [['OFF', '0'], ['ON', '1']],
                    value: '0',
                    fontSize: 10,
                    bgColor: OUTLINE,
                }],
                events: {},
                def: { params: ['0'], type: 'logic_input' },
                paramsKeyMap: { VALUE: 0 },
                class: 'calc',
                isNotFor: [],
                func(sprite, script) {
                    return script.getField('VALUE', script) === '1';
                },
                syntax: { js: [], py: [] },
            },
            logic_and: gateBlock('logic_and', 'AND', 2, (a, b) => a && b),
            logic_or: gateBlock('logic_or', 'OR', 2, (a, b) => a || b),
            logic_not: gateBlock('logic_not', 'NOT', 1, (a) => !a),
            logic_nand: gateBlock('logic_nand', 'NAND', 2, (a, b) => !(a && b)),
            logic_nor: gateBlock('logic_nor', 'NOR', 2, (a, b) => !(a || b)),
            logic_xor: gateBlock('logic_xor', 'XOR', 2, (a, b) => a !== b),
            logic_xnor: gateBlock('logic_xnor', 'XNOR', 2, (a, b) => a === b),
        };
    },
};
