import {describe, it, expect} from 'vitest';
import {createApp, h, nextTick, reactive} from 'vue';
import {createI18n} from 'vue-i18n';

import FieldDMYRange from '../src/components/FormGenerator/FieldDMYRange.vue';

async function renderField(model: Record<string, unknown>) {
    const el = document.createElement('div');
    const app = createApp({render: () => h(FieldDMYRange, {model, schema: {model: 'dating'}})});
    app.use(createI18n({legacy: false, locale: 'en', messages: {en: {}}}));
    app.mount(el);
    await nextTick();
    return el;
}

const inputValues = (el: HTMLElement) => [...el.querySelectorAll('input')].map((input) => input.value);

describe('FieldDMYRange', () => {
    it('shows the range of the model', async () => {
        const model = reactive({dating: {from: {year: '1200'}, till: {year: '1210'}}});
        const el = await renderField(model);
        expect(inputValues(el)).toEqual(['', '', '1200', '', '', '1210']);
    });

    it('empties its inputs when the model value is reset to null', async () => {
        const model = reactive<Record<string, unknown>>({dating: {from: {year: '1200'}, till: {year: '1210'}}});
        const el = await renderField(model);

        model.dating = null;
        await nextTick();

        expect(inputValues(el)).toEqual(['', '', '', '', '', '']);
    });
});
