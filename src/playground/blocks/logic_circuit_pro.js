'use strict';

/**
 * Logic Circuit PRO - logic gates and a clocked D flip-flop.
 * EntryJS receives its palette categories from the host application, so
 * these custom blocks are currently grouped with Calculation blocks.
 */
const COLOR = '#C93625';
const OUTLINE = '#9B251B';

// One D flip-flop state per Entry sprite. Q and Q-bar reporters share it.
const flipFlopStates = new Map();

function bit(value) {
    return Boolean(value);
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
            accept: 'boolean',
        });
        defParams.push({
            type: 'boolean',
            params: ['FALSE'],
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
        class: 'boolean',
        isNotFor: [],
        func(sprite, script) {
            const values = [];
            for (let i = 0; i < inputCount; i += 1) {
                const key = String.fromCharCode(65 + i);
                values.push(bit(script.getBooleanValue(key, script)));
            }
            return operation(...values);
        },
        syntax: { js: [], py: [] },
    };
}

function flipFlopState(sprite) {
    const key = sprite && sprite.id ? sprite.id : sprite;
    if (!flipFlopStates.has(key)) {
        flipFlopStates.set(key, { q: false, clock: false });
    }
    return flipFlopStates.get(key);
}

function dFlipFlopBlock(type, label, inverted) {
    return {
        color: COLOR,
        outerLine: OUTLINE,
        skeleton: 'basic_boolean_field',
        statements: [],
        params: [
            { type: 'Text', text: label, color: '#FFF' },
            { type: 'Block', accept: 'boolean' },
            { type: 'Text', text: 'CLK', color: '#FFF' },
            { type: 'Block', accept: 'boolean' },
        ],
        events: {},
        def: {
            params: [
                null,
                { type: 'boolean', params: ['FALSE'] },
                null,
                { type: 'boolean', params: ['FALSE'] },
            ],
            type,
        },
        paramsKeyMap: { D: 1, CLK: 3 },
        class: 'boolean',
        isNotFor: [],
        func(sprite, script) {
            const state = flipFlopState(sprite);
            const data = bit(script.getBooleanValue('D', script));
            const clock = bit(script.getBooleanValue('CLK', script));

            // Capture D only on a rising clock edge.
            if (clock && !state.clock) {
                state.q = data;
            }
            state.clock = clock;
            return inverted ? !state.q : state.q;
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
                class: 'boolean',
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
            logic_d_flip_flop_q: dFlipFlopBlock(
                'logic_d_flip_flop_q',
                'D 플립플롭 Q',
                false
            ),
            logic_d_flip_flop_qbar: dFlipFlopBlock(
                'logic_d_flip_flop_qbar',
                'D 플립플롭 Q̅',
                true
            ),
        };
    },
};
