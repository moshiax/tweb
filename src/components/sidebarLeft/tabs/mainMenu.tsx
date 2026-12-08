import {onCleanup, onMount} from 'solid-js';
import {useSuperTab} from '@components/solidJsTabs/superTabProvider';
import {CLICK_EVENT_NAME, simulateClickEvent} from '@helpers/dom/clickEvent';
import ButtonIcon from '@components/buttonIcon';
import {useHotReloadGuard} from '@lib/solidjs/hotReloadGuard';
import contextMenuController from '@helpers/contextMenuController';

export default function MainMenu() {
  const [tab] = useSuperTab();
  const {appSidebarLeft} = useHotReloadGuard();
  let trigger: HTMLElement;
  const closeOutside = (e: Event) => {
    const target = e.target as HTMLElement;
    if(
      tab.container.contains(target) ||
      target.closest('.btn-menu, .sidebar-left-overlay')
    ) return;

    tab.close();
  };

  onMount(() => {
    document.addEventListener(CLICK_EVENT_NAME, closeOutside);
    trigger = ButtonIcon(undefined, {asDiv: true});
    trigger.style.display = 'none';
    tab.scrollable.container.append(trigger);
    appSidebarLeft.createToolsMenu(trigger, undefined, tab.scrollable.container);
    void tab.shown.then(() => {
      if(trigger.isConnected) simulateClickEvent(trigger);
    });
  });

  onCleanup(() => {
    document.removeEventListener(CLICK_EVENT_NAME, closeOutside);
    const menu = tab.scrollable.container.querySelector<HTMLElement>('.sidebar-main-menu-content');
    if(menu) contextMenuController.closeInlineBtnMenu(menu);
    trigger?.remove();
  });

  return <></>;
}
