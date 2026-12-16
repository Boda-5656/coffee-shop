import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ToastService {
  show(message: string, duration = 3000) {
    const containerId = 'toast-container';
    let container = document.getElementById(containerId);
    if (!container) {
      container = document.createElement('div');
      container.id = containerId;
      // Force consistent container styles so component-scoped CSS cannot move it
      container.style.cssText = `position:fixed;right:24px;bottom:24px;z-index:340;display:flex;flex-direction:column;gap:12px;pointer-events:none;align-items:flex-end;`;
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.cssText = `display:flex;align-items:center;gap:12px;min-width:260px;max-width:420px;padding:12px 16px;background:linear-gradient(135deg, rgba(216, 182, 107,0.10), rgba(185, 207, 177,0.10));border:1px solid rgba(255,255,255,0.06);color:#fff;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,0.45);backdrop-filter:blur(6px);transform:translateY(20px) scale(0.98);opacity:0;transition:all 360ms cubic-bezier(.2,.8,.2,1);pointer-events:auto;position:relative;overflow:hidden;`;

    const icon = document.createElement('i');
    icon.className = 'fa-solid fa-circle-check';
    icon.style.cssText =
      'display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;font-size:1.05rem;color:#fff;background:linear-gradient(180deg,#b9cfb1,#42a5f5);border-radius:50%;box-shadow:0 6px 18px rgba(185, 207, 177,0.18);flex-shrink:0;';

    const msg = document.createElement('span');
    msg.className = 'message';
    msg.textContent = message;
    msg.style.cssText =
      'display:block;font-size:0.95rem;line-height:1.2;color:rgba(245,245,245,0.95);';

    const progress = document.createElement('div');
    // set initial full width, then animate to 0
    progress.style.cssText = `position:absolute;left:0;bottom:0;height:4px;width:100%;background:linear-gradient(90deg,#b9cfb1,#42a5f5);transform-origin:left;transition:width ${duration}ms linear;`;

    toast.appendChild(icon);
    toast.appendChild(msg);
    toast.appendChild(progress);

    // insert at top so newest appears above older toasts
    container.insertBefore(toast, container.firstChild);

    // animate in
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateY(0) scale(1)';
      // start progress animation: shrink to 0
      progress.style.width = '0%';
    });

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px) scale(0.98)';
      toast.addEventListener('transitionend', () => {
        if (toast.parentElement) toast.remove();
        // remove container if empty
        if (container && container.childElementCount === 0) container.remove();
      });
    }, duration);
  }
}
