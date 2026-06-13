/* @ds-bundle: {"format":3,"namespace":"IndicoEngageDesignSystem_4ab909","components":[{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"IconButton","sourcePath":"components/buttons/IconButton.jsx"},{"name":"Avatar","sourcePath":"components/data-display/Avatar.jsx"},{"name":"Card","sourcePath":"components/data-display/Card.jsx"},{"name":"Label","sourcePath":"components/data-display/Label.jsx"},{"name":"Alert","sourcePath":"components/feedback/Alert.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/buttons/Button.jsx":"a525ec9df616","components/buttons/IconButton.jsx":"e7cce711d37e","components/data-display/Avatar.jsx":"8488f864a51b","components/data-display/Card.jsx":"4b88a0e16ced","components/data-display/Label.jsx":"b46a833fddf6","components/feedback/Alert.jsx":"ba00d8e0d676","components/forms/Checkbox.jsx":"5a87a13daad0","components/forms/Input.jsx":"130c204f75cb","components/forms/Switch.jsx":"fdb7912a1057","components/navigation/Tabs.jsx":"54220142c61e"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.IndicoEngageDesignSystem_4ab909 = window.IndicoEngageDesignSystem_4ab909 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Engage Button — the primary call-to-action primitive.
 * Variants: contained (default), outlined, soft, text.
 * Colors: primary (default), secondary, info, success, warning, error, inherit.
 */
function Button({
  variant = 'contained',
  color = 'primary',
  size = 'md',
  disabled = false,
  startIcon,
  endIcon,
  className = '',
  children,
  ...rest
}) {
  const cls = ['eng-btn', `eng-btn--${variant}`, `eng-btn--${color}`, `eng-btn--${size}`, disabled ? 'eng-btn--disabled' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("button", _extends({
    className: cls,
    disabled: disabled
  }, rest), startIcon ? /*#__PURE__*/React.createElement("span", {
    className: "eng-btn__icon",
    "aria-hidden": "true"
  }, startIcon) : null, children, endIcon ? /*#__PURE__*/React.createElement("span", {
    className: "eng-btn__icon",
    "aria-hidden": "true"
  }, endIcon) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/buttons/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Engage IconButton — a circular, icon-only action (table rows, toolbars, nav).
 * Pass an icon node as children (e.g. an <iconify-icon>).
 */
function IconButton({
  color = 'inherit',
  size = 'md',
  disabled = false,
  className = '',
  children,
  ...rest
}) {
  const cls = ['eng-iconbtn', `eng-iconbtn--${color}`, `eng-iconbtn--${size}`, className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("button", _extends({
    className: cls,
    disabled: disabled
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Engage Avatar — circular user image / initials with optional status dot. */
function Avatar({
  src,
  alt,
  name,
  size = 'md',
  status,
  className = '',
  children,
  ...rest
}) {
  const initials = name ? name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase() : null;
  const cls = ['eng-avatar', `eng-avatar--${size}`, className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt || name || ''
  }) : children || initials, status ? /*#__PURE__*/React.createElement("span", {
    className: `eng-avatar__dot eng-avatar__dot--${status}`
  }) : null);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Engage Card — white surface, 16px radius, signature soft shadow. */
function Card({
  title,
  subheader,
  action,
  children,
  className = '',
  bodyless = false,
  ...rest
}) {
  const hasHeader = title || subheader || action;
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['eng-card', className].filter(Boolean).join(' ')
  }, rest), hasHeader ? /*#__PURE__*/React.createElement("div", {
    className: "eng-card__header"
  }, /*#__PURE__*/React.createElement("div", null, title ? /*#__PURE__*/React.createElement("h3", {
    className: "eng-card__title"
  }, title) : null, subheader ? /*#__PURE__*/React.createElement("p", {
    className: "eng-card__subheader"
  }, subheader) : null), action ? /*#__PURE__*/React.createElement("div", {
    className: "eng-card__action"
  }, action) : null) : null, bodyless ? children : /*#__PURE__*/React.createElement("div", {
    className: "eng-card__body"
  }, children));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Card.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Label.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Engage Label — compact status chip. The portal's status-vocabulary primitive. */
function Label({
  color = 'default',
  variant = 'soft',
  startIcon,
  className = '',
  children,
  ...rest
}) {
  const cls = ['eng-label', `eng-label--${variant}`, `eng-label--${color}`, className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), startIcon ? /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: 'inline-flex',
      fontSize: 14
    }
  }, startIcon) : null, children);
}
Object.assign(__ds_scope, { Label });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Label.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Alert.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const ICONS = {
  info: 'solar:info-circle-bold',
  success: 'solar:check-circle-bold',
  warning: 'solar:danger-triangle-bold',
  error: 'solar:close-circle-bold'
};

/** Engage Alert — inline status message (info/success/warning/error). */
function Alert({
  severity = 'info',
  title,
  icon,
  className = '',
  children,
  ...rest
}) {
  const cls = ['eng-alert', `eng-alert--${severity}`, className].filter(Boolean).join(' ');
  const iconName = ICONS[severity] || ICONS.info;
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls,
    role: "alert"
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "eng-alert__icon"
  }, icon !== undefined ? icon : /*#__PURE__*/React.createElement("iconify-icon", {
    icon: iconName
  })), /*#__PURE__*/React.createElement("div", {
    className: "eng-alert__body"
  }, title ? /*#__PURE__*/React.createElement("div", {
    className: "eng-alert__title"
  }, title) : null, children));
}
Object.assign(__ds_scope, { Alert });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Alert.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Engage Checkbox — square check with optional label. */
function Checkbox({
  checked,
  defaultChecked,
  disabled = false,
  onChange,
  label,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", _extends({
    className: ['eng-check', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: checked,
    defaultChecked: defaultChecked,
    disabled: disabled,
    onChange: onChange
  }), /*#__PURE__*/React.createElement("span", {
    className: "eng-check__box"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 12.5l5 5L20 6.5",
    stroke: "currentColor",
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), label ? /*#__PURE__*/React.createElement("span", null, label) : null);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Engage Input — labelled text field with optional adornments, helper text,
 * and error state. Wraps a native <input>.
 */
function Input({
  label,
  placeholder,
  value,
  defaultValue,
  type = 'text',
  startIcon,
  endIcon,
  helperText,
  error = false,
  disabled = false,
  fullWidth = false,
  className = '',
  inputProps = {},
  ...rest
}) {
  const wrapCls = ['eng-field', className].filter(Boolean).join(' ');
  const boxCls = ['eng-input', error ? 'eng-input--error' : '', disabled ? 'eng-input--disabled' : ''].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("label", _extends({
    className: wrapCls,
    style: fullWidth ? {
      display: 'flex',
      width: '100%'
    } : undefined
  }, rest), label ? /*#__PURE__*/React.createElement("span", {
    className: "eng-field__label"
  }, label) : null, /*#__PURE__*/React.createElement("span", {
    className: boxCls
  }, startIcon ? /*#__PURE__*/React.createElement("span", {
    className: "eng-input__icon"
  }, startIcon) : null, /*#__PURE__*/React.createElement("input", _extends({
    type: type,
    placeholder: placeholder,
    value: value,
    defaultValue: defaultValue,
    disabled: disabled
  }, inputProps)), endIcon ? /*#__PURE__*/React.createElement("span", {
    className: "eng-input__icon"
  }, endIcon) : null), helperText ? /*#__PURE__*/React.createElement("span", {
    className: 'eng-field__help' + (error ? ' eng-field__help--error' : '')
  }, helperText) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Engage Switch — on/off toggle. Controlled or uncontrolled. */
function Switch({
  checked,
  defaultChecked,
  disabled = false,
  onChange,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", _extends({
    className: ['eng-switch', className].filter(Boolean).join(' ')
  }, rest), /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: checked,
    defaultChecked: defaultChecked,
    disabled: disabled,
    onChange: onChange
  }), /*#__PURE__*/React.createElement("span", {
    className: "eng-switch__track"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eng-switch__thumb"
  })));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Engage Tabs — underline tab bar. Controlled via `value`/`onChange`, or
 * uncontrolled with `defaultValue`.
 * Pass items as [{ value, label, icon }].
 */
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  className = '',
  ...rest
}) {
  const [internal, setInternal] = React.useState(defaultValue ?? items[0]?.value);
  const active = value !== undefined ? value : internal;
  const select = v => {
    if (value === undefined) setInternal(v);
    onChange && onChange(v);
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ['eng-tabs', className].filter(Boolean).join(' '),
    role: "tablist"
  }, rest), items.map(it => /*#__PURE__*/React.createElement("button", {
    key: it.value,
    role: "tab",
    "aria-selected": active === it.value,
    className: 'eng-tab' + (active === it.value ? ' eng-tab--active' : ''),
    onClick: () => select(it.value)
  }, it.icon ? /*#__PURE__*/React.createElement("span", {
    style: {
      marginRight: 6,
      verticalAlign: '-2px'
    }
  }, it.icon) : null, it.label)));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Label = __ds_scope.Label;

__ds_ns.Alert = __ds_scope.Alert;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
