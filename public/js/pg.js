class ComponentPlayground {
  constructor({ prefix, defaultState, renderTemplate }) {
    this.prefix = prefix;
    this.state = { ...defaultState };
    this.renderTemplate = renderTemplate;

    this.init();
  }

  getClasses() {
    const cs = [this.prefix];
    const skipValues = ['primary', 'text', 'md', 'default'];

    Object.keys(this.state).forEach(key => {
      const val = this.state[key];
      if (['state', 'label'].includes(key)) return; 

      if (typeof val === 'boolean' && val) {
        cs.push(`${this.prefix}--${key}`);
      } else if (typeof val === 'string' && !skipValues.includes(val)) {
        cs.push(`${this.prefix}--${val}`);
      }
    });
    return cs.join(' ');
  }

  render() {
    const stage = document.querySelector(`.pg-stage`);
    const snippetCode = document.querySelector(`.pg-snippet`);
    
    if (!stage || !snippetCode) return;

    const cls = this.getClasses();
    const s = this.state.state || 'default';
    const isDisabled = s === 'disabled';

    const dataState = (!isDisabled && s !== 'default') ? ` data-state="${s}"` : '';
    const disabledAttr = isDisabled ? ' disabled' : '';
    const label = this.state.label || 'Button';

    stage.innerHTML = this.renderTemplate({ cls, dataState, disabledAttr, label });

    snippetCode.textContent = this.renderTemplate({ cls, dataState: '', disabledAttr, label });
  }

  init() {
    const ctrlPanel = document.querySelector('.pg-ctrl');
    if (!ctrlPanel) return;

    ctrlPanel.addEventListener('change', (e) => {
      const target = e.target;
      
      if (target.classList.contains('pg-field-options') && target.dataset.key) {
        const key = target.dataset.key;
        const value = target.value;

        this.state[key] = value;

        this.render();
      }
    });

    this.render();
  }
}

window.ComponentPlayground = ComponentPlayground;
