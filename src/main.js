import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/roboto/latin-400.css';
import '@fontsource/roboto/latin-500.css';
import '@fontsource/roboto/latin-700.css';
import './styles.css';

const tabList = document.querySelector('.demo-tabs');
const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));

function selectTab(activeTab, moveFocus = false) {
  for (const tab of tabs) {
    const active = tab === activeTab;
    const panel = document.getElementById(tab.getAttribute('aria-controls'));

    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    panel.hidden = !active;
  }

  if (moveFocus) activeTab.focus();
}

tabList.addEventListener('click', (event) => {
  const tab = event.target.closest('[role="tab"]');
  if (tab) selectTab(tab);
});

tabList.addEventListener('keydown', (event) => {
  const index = tabs.indexOf(event.target);
  if (index === -1) return;

  const nextIndex = {
    ArrowDown: (index + 1) % tabs.length,
    ArrowUp: (index + tabs.length - 1) % tabs.length,
    Home: 0,
    End: tabs.length - 1,
  }[event.key];

  if (nextIndex === undefined) return;

  event.preventDefault();
  selectTab(tabs[nextIndex], true);
});
