import Form from "next/form";

export function SearchForm({ action, placeholder, button, defaultValue, large }: { action: string; placeholder: string; button: string; defaultValue?: string; large?: boolean }) {
  return (
    <Form action={action} role="search" className="flex w-full gap-2">
      <input
        name="q"
        type="search"
        defaultValue={defaultValue}
        placeholder={placeholder}
        aria-label={placeholder}
        className={`field min-w-0 flex-1 ${large ? "h-14! text-lg!" : ""}`}
      />
      <button type="submit" className={`btn-primary ${large ? "h-14! px-6!" : ""}`}>
        {button}
      </button>
    </Form>
  );
}
