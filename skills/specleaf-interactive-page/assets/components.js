/* global document, window */
(() => {
  "use strict";

  function element(tag, text, parent, className) {
    const node = document.createElement(tag);
    if (text !== undefined && text !== null) node.textContent = String(text);
    if (className) node.className = className;
    if (parent) parent.append(node);
    return node;
  }

  function button(parent, label, onClick, className = "btn") {
    const node = element("button", label, parent, className);
    node.type = "button";
    node.addEventListener("click", onClick);
    return node;
  }

  function resourceLink(parent, label, target, className = "") {
    const text = label || target;
    let url;
    try { url = new window.URL(target); } catch { /* Keep the label as text. */ }
    if (!url || !["http:", "https:"].includes(url.protocol) || url.username || url.password
      || parent.closest("button, summary, label, a")) {
      return element("span", text, parent, className);
    }
    const link = element("a", text, parent, `resource-link ${className}`.trim());
    link.href = url.href;
    link.title = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.dataset.specleafExternal = "";
    return link;
  }

  function timelineStep(list, label, className = "") {
    const step = element("li", undefined, list, `reading-step ${className}`.trim());
    element("span", label, step, "reading-step-number").setAttribute("aria-hidden", "true");
    const content = element("div", undefined, step, "reading-step-content");
    return { step, content };
  }

  function statusPill(parent, status, text, className = "status-pill") {
    if (!status && !text) return null;
    const node = element("span", text || status || "", parent, className);
    if (status) node.dataset.status = status;
    return node;
  }

  const iconPaths = {
    moon: "M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z",
    sun: "M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
    expand: "M8 4H4v4m12-4h4v4m0 8v4h-4M4 16v4h4",
    list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
    diagram: "M3 5h6v6H3zM15 5h6v6h-6zM9 15h6v6H9zM9 8h6M12 11v4",
    copy: "M8 8h12v12H8zM4 16H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v1",
    check: "M20 6 9 17l-5-5",
    sparkles: "M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z",
    arrowRight: "M5 12h14m-6-6 6 6-6 6",
    filter: "M4 6h16M7 12h10M10 18h4",
  };

  function icon(name, parent) {
    const namespace = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(namespace, "svg");
    for (const [key, value] of Object.entries({
      viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.7",
      "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true", class: "ui-icon",
    })) svg.setAttribute(key, value);
    const path = document.createElementNS(namespace, "path");
    path.setAttribute("d", iconPaths[name]);
    svg.append(path);
    parent.append(svg);
    return svg;
  }

  function bindTheme(toggle, t) {
    const root = document.documentElement;
    const isEmbedded = window.parent !== window;
    if (isEmbedded) root.dataset.embedded = "1";

    function applyTheme(theme) {
      root.dataset.theme = theme;
      if (!toggle) return;
      const dark = theme === "dark";
      toggle.classList.add("theme-switch");
      toggle.replaceChildren();
      icon(dark ? "sun" : "moon", toggle);
      element("span", dark ? t("浅色", "Light") : t("深色", "Dark"), toggle);
      toggle.setAttribute("aria-label", dark ? t("切换到浅色主题", "Switch to Light theme") : t("切换到深色主题", "Switch to Dark theme"));
    }

    applyTheme(window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    if (toggle) {
      toggle.hidden = isEmbedded;
      toggle.addEventListener("click", () => applyTheme(root.dataset.theme === "dark" ? "light" : "dark"));
    }
    window.addEventListener("message", event => {
      if (event.source !== window.parent || event.data?.type !== "specleaf-theme") return;
      const { theme } = event.data;
      if (theme === "light" || theme === "dark") applyTheme(theme);
    });
    return isEmbedded;
  }

  function createCitations(t, openSource) {
    const numbers = new Map();

    function link(parent, alias, label, className) {
      const trigger = button(parent, label, event => {
        event.stopPropagation();
        openSource(alias, trigger);
      }, className);
      trigger.dataset.alias = alias;
      trigger.title = `${t("查看原文", "View source")} (${alias})`;
      return trigger;
    }

    function append(parent, aliases) {
      if (!Array.isArray(aliases)) return;
      const unique = [...new Set(aliases)].filter(alias => typeof alias === "string" && alias.trim());
      if (!unique.length) return;
      const group = element("sup", undefined, parent, "cite-group");
      for (const alias of unique) {
        if (!numbers.has(alias)) numbers.set(alias, numbers.size + 1);
        const number = numbers.get(alias);
        const trigger = link(group, alias, `[${number}]`, "cite");
        trigger.setAttribute("aria-label", t("查看来源 ", "View source ") + number);
      }
    }

    return { append, link, numberFor: alias => numbers.get(alias) };
  }

  let toastNode = null;
  let toastTimer = 0;
  function showToast(message) {
    if (!message) return;
    if (!toastNode) {
      toastNode = element("div", "", document.body, "specleaf-toast");
      toastNode.setAttribute("role", "status");
      toastNode.setAttribute("aria-live", "polite");
    }
    toastNode.textContent = String(message);
    toastNode.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastNode?.classList.remove("is-visible"), 2400);
  }

  async function copyHandoffText(text, successMessage, fallbackMessage) {
    const content = String(text || "").trim();
    if (!content) return false;
    if (window.parent !== window) {
      window.parent.postMessage({ type: "specleaf-copy-handoff", text: content }, "*");
    }
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(content);
        if (successMessage) showToast(successMessage);
        return true;
      }
    } catch { /* Sandboxed iframe clipboard may be blocked; parent viewer handles postMessage. */ }
    if (window.parent !== window) {
      if (successMessage) showToast(successMessage);
      return true;
    }
    if (fallbackMessage) showToast(fallbackMessage);
    return false;
  }

  function deltaBadge(parent, delta, t) {
    if (!delta) return null;
    const labels = {
      added: t("本轮新增", "New"),
      changed: t("本轮更新", "Updated"),
      reverted: t("已推翻", "Reverted"),
    };
    const label = labels[delta];
    if (!label) return null;
    const node = element("span", label, parent, "delta-badge");
    node.dataset.delta = delta;
    return node;
  }

  window.SpecLeafUI = Object.freeze({
    element, button, resourceLink, timelineStep, statusPill, deltaBadge,
    bindTheme, createCitations, icon, showToast, copyHandoffText,
  });
})();
