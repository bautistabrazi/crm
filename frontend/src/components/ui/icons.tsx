type IconProps = React.SVGProps<SVGSVGElement>;

export function PlusIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true" className="size-4" {...props}>
      <path d="M10 4v12M4 10h12" />
    </svg>
  );
}
