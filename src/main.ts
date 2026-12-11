import './styles/global.css';
import { SITE_NAME } from './config/site.ts';

const appElement = document.querySelector<HTMLDivElement>('#app');

if (appElement) {
  const heading = document.createElement('h1');
  heading.textContent = SITE_NAME;

  const container = document.createElement('main');
  container.className = 'container';
  container.append(heading);

  appElement.replaceChildren(container);
}
