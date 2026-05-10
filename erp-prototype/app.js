document.addEventListener('DOMContentLoaded', () => {
  const controls = document.querySelectorAll('.date-control');

  function closeAll(except = null) {
    controls.forEach(ctrl => {
      if (ctrl !== except) ctrl.classList.remove('open');
    });
  }

  controls.forEach(ctrl => {
    const trigger = ctrl.querySelector('.date-picker, .date-range');
    if (!trigger) return;

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !ctrl.classList.contains('open');
      closeAll(ctrl);
      ctrl.classList.toggle('open', willOpen);
    });

    ctrl.querySelectorAll('.date-shortcut, .calendar-cell').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        ctrl.classList.remove('open');
      });
    });
  });

  document.addEventListener('click', () => closeAll());
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
});
