const DsSidebar = (function () {
  const defaults = {
    navSelector: '.ds-sidebar-nav',
    triggerSelector: '.ds-sidebar-menu-trigger',
    itemSelector: '.ds-sidebar-menu-item',
    activeClass: 'is-active'
  };

  function init(options = {}) {
    const config = Object.assign({}, defaults, options);
    
    const sidebarNav = document.querySelector(config.navSelector);
    if (!sidebarNav) return;

    sidebarNav.addEventListener('click', function (event) {
      const trigger = event.target.closest(config.triggerSelector);
      
      if (!trigger || !sidebarNav.contains(trigger)) return;

      const menuItem = trigger.closest(config.itemSelector);
      if (!menuItem) return;

      const hasActive = menuItem.classList.toggle(config.activeClass);
      
      trigger.setAttribute('aria-expanded', hasActive ? 'true' : 'false');
    });
  }

  return {
    init: init
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  DsSidebar.init();
});
