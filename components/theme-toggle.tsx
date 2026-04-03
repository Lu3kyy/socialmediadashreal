type ThemeToggleProps = {
  checked: boolean;
  onToggle: () => void;
};

export function ThemeToggle({ checked, onToggle }: ThemeToggleProps) {
  return (
    <div className="theme-toggle-row">
      <span>{checked ? "Dark Mode" : "Light Mode"}</span>
      <button
        type="button"
        className="theme-toggle"
        role="switch"
        aria-checked={checked}
        aria-label="Toggle color theme"
        onClick={onToggle}
      >
        <span className="theme-toggle-thumb" />
      </button>
    </div>
  );
}