import '@mreownya/mreow-nya-i/fonts';
import '@mreownya/mreow-nya-i/themes/base.css';
import '@mreownya/mreow-nya-i/themes/everbloom.css';
import './account.css';
import { mount } from 'svelte';
import AccountPage from './AccountPage.svelte';

const target = document.getElementById('app');
if (target) {
	mount(AccountPage, { target });
}
