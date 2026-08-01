import React from "react";

export function Button({
  children,
  className = "",
  variant = "default",
  size = "default",
  type = "button",
  asChild = false,
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 disabled:pointer-events-none disabled:opacity-50 rounded-xl text-sm cursor-pointer active:scale-[0.98]";

  const variants = {
    // الزرار الأساسي (Primary)
    default:
      "bg-primary-600 text-primary-50 hover:bg-primary-500 active:bg-primary-700",

    // زرار التمييز الرئيسية (Accent) - ممتاز لأزرار الـ CTA مثل تسجيل الدخول
    accent:
      "bg-accent-500 text-primary-950 font-semibold hover:bg-accent-400 active:bg-accent-600",

    // زرار الحدود (Outline) - متناسق جداً مع الخلفيات الداكنة
    outline:
      "border border-primary-800 bg-primary-950/40 text-primary-100 hover:bg-primary-900/80 hover:border-primary-700",

    // زرار شفاف (Ghost)
    ghost: "hover:bg-primary-800/50 text-primary-300 hover:text-primary-50",

    // زرار فرعي كحلي داكن (Secondary)
    secondary:
      "bg-primary-900 text-primary-100 hover:bg-primary-800 border border-primary-800/60",
  };

  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3 text-xs",
    lg: "h-11 rounded-xl px-8 text-base font-medium",
  };

  const combinedClassName = `${baseStyles} ${variants[variant] || variants.default} ${sizes[size] || sizes.default} ${className}`;

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      className: `${combinedClassName} ${children.props.className || ""}`,
      ...props,
    });
  }

  return (
    <button type={type} className={combinedClassName} {...props}>
      {children}
    </button>
  );
}
